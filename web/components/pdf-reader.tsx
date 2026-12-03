'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Bookmark, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, FileText, ListTree, Minus, PanelLeft, Plus, Scan, Search, StretchHorizontal, X } from 'lucide-react';
import type { PDFDocumentLoadingTask, PDFDocumentProxy } from 'pdfjs-dist';
import { createPortal } from 'react-dom';
import type { EventBus, PDFLinkService, PDFViewer } from 'pdfjs-dist/web/pdf_viewer.mjs';
import type { PdfPageMark } from '@/lib/types';
import { defaultPdfZoom, maxPdfPage, maxPdfZoom, minPdfZoom, normalizePdfZoom, safePdfLink, type PdfMarkChange, type StudyPdf } from '@/lib/pdf-study';
import 'pdfjs-dist/web/pdf_viewer.css';
import './pdf-reader.css';
import { PdfThumbnails } from './pdf-thumbnails';
import { PdfOutline, type PdfDestination } from './pdf-outline';
import { PdfMarks } from './pdf-marks';

type Props = {
  toolbarHost: HTMLDivElement | null;
  url: string;
  title: string;
  initialPage: number;
  initialZoom: string;
  compact?: boolean;
  onZoom: (zoom: string) => void;
  marks: PdfPageMark[];
  marksStatus: StudyPdf['marksStatus'];
  onLoadMarks: () => void;
  autoFocus?: boolean;
  onPage: (page: number) => void;
  onMark: (change: PdfMarkChange) => Promise<void>;
  onFailure: () => void;
  onCancel: () => void;
};
type ViewerRuntime = { events: EventBus; viewer: PDFViewer; links: PDFLinkService };
type Matches = { current: number; total: number };
type ViewportJump = { pageNumber: number; destArray?: unknown[] };
const assets = '/pdfjs/';

function layoutZoom(viewer: PDFViewer, zoom: string) {
  viewer.container.toggleAttribute('data-fit-page', zoom === 'page-fit');
  viewer.currentScaleValue = zoom;
}

function centerFitPage(viewer: PDFViewer, pageNumber: number) {
  const scrolling = viewer.container;
  const paper = viewer.getPageView(pageNumber - 1)?.div;
  if (!paper || !scrolling.clientHeight || !paper.offsetHeight) return;
  const margin = Math.max(0, Math.floor((scrolling.clientHeight - paper.offsetHeight) / 2));
  scrolling.style.setProperty('--pdf-fit-space', `${margin}px`);
  const top = paper.getBoundingClientRect().top - scrolling.getBoundingClientRect().top;
  scrolling.scrollTop += top - margin;
}

function fitPage(viewer: PDFViewer, pageNumber: number) {
  // Apply the fit viewport before scaling, so PDF.js uses its final dimensions.
  viewer.container.setAttribute('data-fit-page', '');
  if (viewer.currentPageNumber !== pageNumber) viewer.currentPageNumber = pageNumber;
  viewer.currentScaleValue = 'page-fit';
  if (viewer.currentPageNumber !== pageNumber) viewer.currentPageNumber = pageNumber;
  centerFitPage(viewer, pageNumber);
}

export function PdfReader({ toolbarHost, url, title, initialPage, initialZoom, compact = false, onZoom, marks, marksStatus, onLoadMarks, autoFocus = true, onPage, onMark, onFailure, onCancel }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const pageSurface = useRef<HTMLDivElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const searchButton = useRef<HTMLButtonElement>(null);
  const pagesButton = useRef<HTMLButtonElement>(null);
  const runtime = useRef<ViewerRuntime | null>(null);
  const startPage = useRef(initialPage);
  const fullZoom = useRef(initialZoom);
  const compactRef = useRef(compact);
  const modePage = useRef<number | null>(null);
  const fitAnchor = useRef<number | null>(null);
  const pendingViewportJump = useRef<ViewportJump | null>(null);
  const onZoomRef = useRef(onZoom);
  const focusAtOpen = useRef(autoFocus && !compact);
  const lastReportedPage = useRef(initialPage);
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [page, setPage] = useState(initialPage);
  const [draft, setDraft] = useState(String(initialPage));
  const editingPage = useRef(false);
  const [scale, setScale] = useState(initialZoom);
  const [scalePercent, setScalePercent] = useState(100);
  const [panel, setPanel] = useState<'pages' | 'outline' | 'marks' | null>(null);
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const activeSearch = useRef(false);
  const [findStatus, setFindStatus] = useState('');
  const [matches, setMatches] = useState<Matches>({ current: 0, total: 0 });
  const [firstPaint, setFirstPaint] = useState(false);
  useEffect(() => { onZoomRef.current = onZoom; }, [onZoom]);
  const anchorFitPage = useCallback((viewer: PDFViewer, pageNumber: number) => {
    pendingViewportJump.current = null;
    fitAnchor.current = pageNumber;
    fitPage(viewer, pageNumber);
  }, []);
  useLayoutEffect(() => {
    if (searchOpen) searchInput.current?.focus();
  }, [searchOpen]);

  function closeSearch() {
    activeSearch.current = false;
    runtime.current?.events.dispatch('findbarclose', { source: searchInput.current });
    setSearchOpen(false);
    searchButton.current?.focus();
  }
  const restoreModePage = useCallback(() => {
    const target = modePage.current;
    const viewer = runtime.current?.viewer;
    if (target === null || !viewer?.pagesCount) return;
    if (viewer.currentScaleValue === 'page-fit') anchorFitPage(viewer, target);
    else viewer.currentPageNumber = target;
    setPage(target);
    setDraft(String(target));
  }, [anchorFitPage]);

  useLayoutEffect(() => {
    if (compactRef.current === compact) return;
    compactRef.current = compact;
    const viewer = runtime.current?.viewer;
    if (!viewer?.pagesCount) return;
    // Fit Page keeps its selected sheet through reflow while PDF.js recalculates the visible page.
    const target = modePage.current ?? fitAnchor.current ?? viewer.currentPageNumber;
    modePage.current = target;
    // Fit the mini-reader without overwriting the document's saved full-size zoom.
    const zoom = compact ? defaultPdfZoom : fullZoom.current;
    if (zoom === 'page-fit') anchorFitPage(viewer, target);
    else {
      layoutZoom(viewer, zoom);
      viewer.currentPageNumber = target;
    }
    const settle = window.setTimeout(() => {
      restoreModePage();
      modePage.current = null;
    }, 380);
    return () => window.clearTimeout(settle);
  }, [compact, restoreModePage, anchorFitPage]);

  useEffect(() => {
    const scrolling = container.current;
    const surface = pageSurface.current;
    if (!scrolling || !surface) return;
    const lifetime = new AbortController();
    const { signal } = lifetime;
    let task: PDFDocumentLoadingTask | undefined;
    let viewer: PDFViewer | undefined;
    let painted = false;
    let resizeTimer = 0;
    const resize = new ResizeObserver(() => {
      window.clearTimeout(resizeTimer);
      if (viewer?.pagesCount && viewer.currentScaleValue === 'page-fit') {
        anchorFitPage(viewer, modePage.current ?? fitAnchor.current ?? viewer.currentPageNumber);
        restoreModePage();
        return;
      }
      resizeTimer = window.setTimeout(() => {
        if (!viewer?.pagesCount) return;
        const jump = pendingViewportJump.current;
        pendingViewportJump.current = null;
        if (viewer.currentScaleValue === 'page-width') viewer.currentScaleValue = 'page-width';
        if (jump) viewer.scrollPageIntoView({ ...jump, ignoreDestinationZoom: true });
        restoreModePage();
      }, 80);
    });
    resize.observe(scrolling, { box: 'border-box' });
    const releaseAnchor = () => {
      modePage.current = null;
      fitAnchor.current = null;
      pendingViewportJump.current = null;
    };
    scrolling.addEventListener('pointerdown', releaseAnchor, { signal });
    scrolling.addEventListener('touchstart', releaseAnchor, { passive: true, signal });
    scrolling.addEventListener('wheel', event => {
      releaseAnchor();
      if ((!event.ctrlKey && !event.metaKey) || !event.deltaY) return;
      event.preventDefault();
      if (!viewer || !painted || compactRef.current) return;
      const units = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? scrolling.clientHeight : 1;
      const delta = Math.min(175, Math.max(-175, event.deltaY * units));
      const current = viewer.currentScale;
      if ((delta < 0 && current >= maxPdfZoom) || (delta > 0 && current <= minPdfZoom)) return;
      const next = Math.min(maxPdfZoom, Math.max(minPdfZoom, current * Math.exp(-delta / 640)));
      scrolling.removeAttribute('data-fit-page');
      viewer.updateScale({ scaleFactor: next / current, origin: [event.clientX, event.clientY], drawingDelay: 90 });
    }, { passive: false, signal });
    const fallback = () => { if (!signal.aborted) onFailure(); };
    const timer = window.setTimeout(fallback, 25000);
    if (focusAtOpen.current) scrolling.focus({ preventScroll: true });

    async function load() {
      // The viewer loads after the API module initializes its shared browser runtime.
      const engine = await import('pdfjs-dist');
      const { EventBus, FindState, LinkTarget, PDFFindController, PDFLinkService, PDFViewer } = await import('pdfjs-dist/web/pdf_viewer.mjs');
      if (!scrolling || !surface || signal.aborted) return;
      const assetUrl = new URL(assets, window.location.href);
      engine.GlobalWorkerOptions.workerSrc = new URL('pdf.worker.min.mjs', assetUrl).href;
      const events = new EventBus();
      const links = new PDFLinkService({ eventBus: events, externalLinkTarget: LinkTarget.BLANK, externalLinkRel: 'noopener noreferrer nofollow' });
      const linkAttributes = links.addLinkAttributes.bind(links);
      links.addLinkAttributes = (link, url, newWindow) => {
        if (safePdfLink(url)) linkAttributes(link, url, newWindow);
        else link.setAttribute('aria-disabled', 'true');
      };
      const finder = new PDFFindController({ eventBus: events, linkService: links });
      const options = {
        container: scrolling, viewer: surface, eventBus: events, linkService: links, findController: finder,
        imageResourcesPath: new URL('images/', assetUrl).href,
        annotationMode: engine.AnnotationMode.ENABLE,
        annotationEditorMode: engine.AnnotationEditorType.DISABLE,
        enablePermissions: true, enableAutoLinking: false,
        maxCanvasPixels: 8 * 1024 * 1024, maxCanvasDim: 4096,
        abortSignal: signal,
      };
      const activeViewer = new PDFViewer(options);
      viewer = activeViewer;
      links.setViewer(activeViewer);
      // Outlines and annotation links share this path, after PDF.js resolves named destinations.
      const scrollToDestination = activeViewer.scrollPageIntoView.bind(activeViewer);
      activeViewer.scrollPageIntoView = destination => {
        const type = destination.destArray?.[1]?.name;
        if (!destination.ignoreDestinationZoom && (type === 'Fit' || type === 'FitB')) {
          anchorFitPage(activeViewer, destination.pageNumber);
          return;
        }
        const changesZoom = type === 'XYZ' ? !!destination.destArray?.[4] : !!type;
        if (!destination.ignoreDestinationZoom && changesZoom) scrolling.removeAttribute('data-fit-page');
        scrollToDestination(destination);
      };
      let destinationRequest = 0;
      links.goToDestination = async dest => {
        const request = ++destinationRequest;
        const document: PDFDocumentProxy | null = links.pdfDocument;
        if (!document) return;
        const explicit = typeof dest === 'string' ? await document.getDestination(dest).catch(() => null) : await dest;
        if (signal.aborted || !Array.isArray(explicit)) return;
        const ref = explicit[0];
        const pageNumber = Number.isInteger(ref) ? ref + 1 : ref && typeof ref === 'object'
          ? document.cachedPageNumber(ref) ?? await document.getPageIndex(ref).then(index => index + 1, () => 0) : 0;
        if (signal.aborted || request !== destinationRequest || pageNumber < 1 || pageNumber > document.numPages) return;
        // Moving focus to the PDF.js text layer can scroll again after rendering.
        // Focus the reading surface without undoing the bookmark's destination.
        releaseAnchor();
        const beforeFit = activeViewer.currentScaleValue === 'page-fit';
        activeViewer.scrollPageIntoView({ pageNumber, destArray: explicit });
        if (beforeFit && activeViewer.currentScaleValue !== 'page-fit') {
          pendingViewportJump.current = { pageNumber, destArray: explicit };
        }
        scrolling.focus({ preventScroll: true });
      };
      const scrollToMatch = finder.scrollMatchIntoView.bind(finder);
      finder.scrollMatchIntoView = match => {
        const selected = finder.selected;
        const keepPage = activeViewer.currentScaleValue === 'page-fit' && match.element && selected &&
          match.pageIndex === selected.pageIdx && match.matchIndex === selected.matchIdx;
        scrollToMatch(match);
        // PDF.js aligns the text itself at the top. In Fit Page, keep the full sheet in view.
        if (keepPage && match.pageIndex !== undefined) anchorFitPage(activeViewer, match.pageIndex + 1);
      };
      runtime.current = { events, viewer: activeViewer, links };
      events.on('pagechanging', ({ pageNumber }: { pageNumber: number }) => {
        if (modePage.current !== null || (fitAnchor.current !== null && fitAnchor.current !== pageNumber)) return;
        setPage(pageNumber);
        if (!editingPage.current) setDraft(String(pageNumber));
      }, { signal });
      events.on('updateviewarea', () => {
        const target = fitAnchor.current;
        if (target !== null && activeViewer.currentScaleValue === 'page-fit') centerFitPage(activeViewer, target);
      }, { signal });
      events.on('scalechanging', ({ scale, presetValue }: { scale: number; presetValue?: string }) => {
        setScalePercent(Math.round(scale * 100));
        const next = presetValue || String(scale);
        scrolling.toggleAttribute('data-fit-page', next === 'page-fit');
        if (next !== 'page-fit') fitAnchor.current = null;
        setScale(next);
        const remembered = normalizePdfZoom(next);
        if (remembered && !compactRef.current) {
          fullZoom.current = remembered;
          onZoomRef.current(remembered);
        }
      }, { signal });
      events.on('pagesinit', () => {
        const zoom = compactRef.current ? defaultPdfZoom : fullZoom.current || defaultPdfZoom;
        const target = Math.min(activeViewer.pagesCount, Math.max(1, startPage.current));
        if (zoom === 'page-fit') anchorFitPage(activeViewer, target);
        else {
          layoutZoom(activeViewer, zoom);
          activeViewer.currentPageNumber = target;
        }
        setPage(target);
        setDraft(String(target));
      }, { signal });
      events.on('pagerendered', ({ pageNumber, cssTransform, error }: { pageNumber: number; cssTransform: boolean; error: unknown }) => {
        if (pageNumber !== activeViewer.currentPageNumber || cssTransform) return;
        if (error) { fallback(); return; }
        if (!painted) {
          painted = true;
          window.clearTimeout(timer);
          setFirstPaint(true);
        }
      }, { signal });
      events.on('updatefindmatchescount', ({ matchesCount }: { matchesCount: Matches }) => {
        if (!activeSearch.current) return;
        setMatches(matchesCount);
      }, { signal });
      events.on('updatefindcontrolstate', ({ state, matchesCount }: { state: number; matchesCount: Matches }) => {
        if (!activeSearch.current) return;
        setMatches(matchesCount);
        setFindStatus(state === FindState.PENDING ? 'Searching…' : state === FindState.NOT_FOUND ? 'No matches' : '');
      }, { signal });

      // The blob URL belongs to the already authorized open in Study Mode.
      const response = await fetch(url, { signal });
      const data = await response.arrayBuffer();
      if (signal.aborted) return;
      task = engine.getDocument({
        data,
        cMapUrl: new URL('cmaps/', assetUrl).href,
        iccUrl: new URL('iccs/', assetUrl).href,
        standardFontDataUrl: new URL('standard_fonts/', assetUrl).href,
        wasmUrl: new URL('wasm/', assetUrl).href,
        enableXfa: false,
      });
      task.onPassword = fallback;
      const document = await task.promise;
      if (signal.aborted) return;
      links.setDocument(document);
      activeViewer.setDocument(document);
      setPdf(document);
    }
    void load().catch(fallback);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(resizeTimer);
      resize.disconnect();
      lifetime.abort();
      scrolling.removeAttribute('data-fit-page');
      scrolling.style.removeProperty('--pdf-fit-space');
      runtime.current = null;
      modePage.current = null;
      fitAnchor.current = null;
      pendingViewportJump.current = null;
      viewer?.setDocument(null);
      void viewer?.l10n?.destroy().catch(() => {});
      if (task) void task.destroy().catch(() => {});
    };
  }, [url, onFailure, restoreModePage, anchorFitPage]);

  useEffect(() => {
    if (firstPaint && page <= maxPdfPage && lastReportedPage.current !== page) {
      lastReportedPage.current = page;
      onPage(page);
    }
  }, [firstPaint, onPage, page]);

  const go = useCallback((number: number) => {
    const viewer = runtime.current?.viewer;
    if (!viewer?.pagesCount) return;
    const target = Math.max(1, Math.min(viewer.pagesCount, Math.floor(number)));
    modePage.current = null;
    if (viewer.currentScaleValue === 'page-fit') anchorFitPage(viewer, target);
    else {
      if (pendingViewportJump.current) pendingViewportJump.current = { pageNumber: target };
      viewer.currentPageNumber = target;
    }
    setPage(target);
    setDraft(String(target));
  }, [anchorFitPage]);
  const finishThumbnail = useCallback((pageNumber: number) => {
    const active = runtime.current;
    if (!active) return;
    const view = active.viewer.getPageView(pageNumber - 1);
    if (view?.pdfPage && !active.viewer.getCachedPageViews().has(view)) view.pdfPage.cleanup();
  }, []);
  const jumpToOutline = useCallback((destination: PdfDestination) => {
    void runtime.current?.links.goToDestination(destination).catch(() => {});
  }, []);

  function find(previous = false) {
    const term = query.trim();
    if (!term) return;
    activeSearch.current = true;
    runtime.current?.events.dispatch('find', {
      source: searchInput.current, type: 'again', query: term, highlightAll: true,
      caseSensitive: false, entireWord: false, findPrevious: previous, matchDiacritics: false,
    });
  }

  function chooseZoom(zoom: string) {
    const viewer = runtime.current?.viewer;
    if (!viewer?.pagesCount) return;
    const currentPage = fitAnchor.current ?? viewer.currentPageNumber;
    if (zoom === 'page-fit') anchorFitPage(viewer, currentPage);
    else {
      const leavingFit = viewer.currentScaleValue === 'page-fit';
      if (leavingFit) pendingViewportJump.current = { pageNumber: currentPage };
      layoutZoom(viewer, zoom);
      if (leavingFit) viewer.currentPageNumber = currentPage;
    }
    setScale(zoom);
    onZoomRef.current(zoom);
  }

  function changeZoom(direction: -1 | 1) {
    const viewer = runtime.current?.viewer;
    if (!viewer?.pagesCount) return;
    const next = viewer.currentScale * (direction > 0 ? 1.2 : 1 / 1.2);
    chooseZoom(String(Number(Math.max(minPdfZoom, Math.min(maxPdfZoom, next)).toFixed(2))));
  }

  function shortcuts(event: KeyboardEvent<HTMLElement>) {
    const command = event.ctrlKey || event.metaKey;
    const key = event.key.toLowerCase();
    if (event.target === container.current && !command && ['arrowup', 'arrowdown', 'pageup', 'pagedown', 'home', 'end', ' '].includes(key)) {
      modePage.current = null;
      fitAnchor.current = null;
      pendingViewportJump.current = null;
    }
    if (!compact && firstPaint && command && key === 'f' && toolbarHost?.getClientRects().length) {
      event.preventDefault();
      if (searchOpen) { searchInput.current?.focus(); searchInput.current?.select(); }
      else setSearchOpen(true);
    } else if (!compact && firstPaint && command && ['=', '+', '-', '0'].includes(key)) {
      event.preventDefault();
      if (key === '0') chooseZoom(defaultPdfZoom);
      else changeZoom(key === '-' ? -1 : 1);
    } else if (firstPaint && event.target === container.current && !command && (key === 'arrowleft' || key === 'arrowright')) {
      event.preventDefault();
      go(page + (key === 'arrowright' ? 1 : -1));
    }
  }

  return <section className="pdfjs-reader" data-zoom={scale} data-search-open={searchOpen||undefined} aria-label={autoFocus ? 'PDF.js reader' : `PDF.js reader for ${title}`} onKeyDown={shortcuts}>
    {toolbarHost && createPortal(<div className="pdfjs-toolbar" role="group" aria-label="PDF controls">
      <div className="pdfjs-panel-tools" role="group" aria-label="Document panels">
      <button ref={pagesButton} type="button" className="btn secondary small" aria-label="Pages" title="Pages" disabled={!firstPaint} aria-expanded={panel === 'pages'} onClick={() => setPanel(value => value === 'pages' ? null : 'pages')}>
        <PanelLeft size={15} aria-hidden="true"/><span>Pages</span>
      </button>
      <button type="button" className="btn secondary small" aria-label="Outline" title="Outline" disabled={!firstPaint} aria-expanded={panel === 'outline'} onClick={() => setPanel(value => value === 'outline' ? null : 'outline')}>
        <ListTree size={15} aria-hidden="true"/><span>Outline</span>
      </button>
      <button type="button" className="btn secondary small" aria-label="Bookmarks &amp; notes" title="Bookmarks &amp; notes" disabled={!firstPaint} aria-expanded={panel === 'marks'} onClick={() => {
        setPanel(panel === 'marks' ? null : 'marks');
        if (panel !== 'marks' && marksStatus === 'idle') onLoadMarks();
      }}>
        <Bookmark size={15} aria-hidden="true"/><span>Bookmarks &amp; notes</span>
      </button>
      <button ref={searchButton} type="button" className="btn secondary small pdfjs-search-toggle" aria-label="Search document" title="Search document" disabled={!firstPaint} aria-expanded={searchOpen}
        onClick={() => searchOpen ? closeSearch() : setSearchOpen(true)}><Search size={16} aria-hidden="true"/></button>
      </div>
      <form className="pdfjs-page-controls" aria-label="Page navigation" onSubmit={event => {
        event.preventDefault();
        editingPage.current = false;
        const value = Number(draft);
        if (draft.trim() && Number.isFinite(value)) go(value);
        else setDraft(String(page));
      }}>
        <button type="button" className="btn secondary small" aria-label="Previous page" disabled={!firstPaint || page <= 1} onClick={() => go(page - 1)}><ChevronLeft size={15}/></button>
        <input aria-label="Current PDF page" type="text" inputMode="numeric" disabled={!firstPaint} value={draft}
          style={{ width: `calc(${Math.min(5, Math.max(3, draft.length))}ch + 10px)` }}
          onChange={event => { editingPage.current = true; setDraft(event.target.value); }}
          onBlur={() => { editingPage.current = false; setDraft(String(page)); }}/>
        <span aria-label={pdf ? `of ${pdf.numPages} pages` : undefined}>/ {pdf?.numPages ?? '–'}</span>
        <button type="button" className="btn secondary small" aria-label="Next page" disabled={!firstPaint || page >= (pdf?.numPages ?? 0)} onClick={() => go(page + 1)}><ChevronRight size={15}/></button>
      </form>
      <div className="pdfjs-zoom" role="group" aria-label="PDF zoom">
        <button type="button" className="btn secondary small" aria-label="Zoom out" disabled={!firstPaint || scalePercent <= 25} onClick={() => changeZoom(-1)}><Minus size={14}/></button>
        <span className="pdfjs-select">
          <select aria-label="Zoom level" value={scale} disabled={!firstPaint} onChange={event => chooseZoom(event.target.value)}>
            <option value="page-width">Fit width</option><option value="page-fit">Fit page</option><option value="1">100%</option>
            {!['page-width', 'page-fit', '1'].includes(scale) && <option value={scale}>{scalePercent}%</option>}
          </select>
          <ChevronDown size={13} aria-hidden="true"/>
        </span>
        <button type="button" className="btn secondary small" aria-label="Zoom in" disabled={!firstPaint || scalePercent >= 400} onClick={() => changeZoom(1)}><Plus size={14}/></button>
        <div className="pdfjs-fit-shortcuts" role="group" aria-label="Page fit">
          <button type="button" className="btn secondary small" aria-label="Fit page" aria-pressed={scale==='page-fit'} title="Fit page" disabled={!firstPaint} onClick={()=>chooseZoom('page-fit')}><Scan size={16} aria-hidden="true"/></button>
          <button type="button" className="btn secondary small" aria-label="Fit width" aria-pressed={scale==='page-width'} title="Fit width" disabled={!firstPaint} onClick={()=>chooseZoom('page-width')}><StretchHorizontal size={16} aria-hidden="true"/></button>
        </div>
      </div>
      {searchOpen&&<div className="pdfjs-search-row"><form className="pdfjs-find" role="search" aria-label="Find in PDF" onSubmit={event => { event.preventDefault(); find(); }}
        onKeyDown={event=>{if(event.key==='Escape'){event.preventDefault();closeSearch();}}}>
        <Search className="pdfjs-find-icon" size={15} aria-hidden="true"/>
        <input ref={searchInput} type="search" aria-label="Find in PDF" placeholder="Find in PDF" value={query} disabled={!firstPaint}
          onChange={event => {
            activeSearch.current = false;
            runtime.current?.events.dispatch('findbarclose', { source: searchInput.current });
            setQuery(event.target.value);
            setFindStatus('');
            setMatches({ current: 0, total: 0 });
          }}
          onKeyDown={event => { if (event.key === 'Enter' && event.shiftKey) { event.preventDefault(); find(true); } }}/>
        <output aria-live="polite">{findStatus || (matches.total ? `${matches.current} / ${matches.total}` : '')}</output>
        <div className="pdfjs-find-actions">
          <button type="button" className="btn secondary small" aria-label="Previous match" disabled={!firstPaint || !query.trim()} onClick={() => find(true)}><ChevronUp size={15}/></button>
          <button type="submit" className="btn secondary small" aria-label="Find next match" disabled={!firstPaint || !query.trim()}><ChevronDown size={15}/></button>
          <button type="button" className="btn secondary small" aria-label="Close search" onClick={closeSearch}><X size={15}/></button>
        </div>
      </form></div>}
    </div>, toolbarHost)}
    <div className="pdfjs-stage">
      {pdf && panel === 'pages' && <PdfThumbnails pdf={pdf} current={page} onPage={go} onRendered={finishThumbnail} onClose={()=>{setPanel(null);pagesButton.current?.focus();}}/>}
      {pdf && panel === 'outline' && <PdfOutline pdf={pdf} onJump={jumpToOutline}/>}
      {pdf && panel === 'marks' && (marksStatus === 'ready'
        ? <PdfMarks page={page} pages={pdf.numPages} marks={marks} onJump={go} onChange={onMark}/>
        : <aside className="pdfjs-marks" aria-label="Bookmarks and page notes">
          {marksStatus === 'error' ? <><p role="alert">Couldn’t load bookmarks and notes.</p>
            <button type="button" className="btn secondary small" onClick={onLoadMarks}>Retry</button></>
            : <p role="status">Loading bookmarks and notes…</p>}
        </aside>)}
      <div className="pdfjs-document">
        <div className="pdfjs-scroll" aria-label={`${title}, page ${page}`} tabIndex={0} ref={container}><div className="pdfViewer" ref={pageSurface}/></div>
        {!firstPaint && <div className="pdf-frame-loading pdfjs-loading">
          <div className="pdf-opening-card">
            <div className="pdf-opening-icon"><FileText size={23} aria-hidden="true"/></div>
            <strong role="status">Preparing your PDF</strong>
            <span className="pdf-opening-filename" title={title}>{title}</span>
            <span className="pdf-opening-indicator" aria-hidden="true"/>
            <button type="button" className="btn secondary small" onClick={onCancel}>Cancel</button>
          </div>
        </div>}
      </div>
    </div>
  </section>;
}
