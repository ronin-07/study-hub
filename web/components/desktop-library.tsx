'use client';

import { useEffect, useEffectEvent, useState, type ComponentProps } from 'react';
import { FileDown, FileText, HardDrive, Link2, LoaderCircle, Plus, X } from 'lucide-react';
import { Card, SectionTitle } from '@/components/common';
import { ResourceRemovalDialog } from '@/components/resource-removal-dialog';
import { ResourceAssignmentFields, ResourceLibrary, ResourcesView } from '@/components/resources-view';
import { isExamResource } from '@/lib/resource-links';
import {
  addDesktopPdfs, desktopLibraryId, listenDesktopPdfDrops, selectDesktopPdfs, takeDesktopPdfDrop,
  type DesktopDestination, type DesktopPdfDrop, type DesktopPdfMode, type DesktopPdfSelection,
} from '@/lib/desktop';
import type { Course, Resource } from '@/lib/types';

const fileModes = [
  { id: 'link', title: 'Link to original', detail: 'Keep the PDFs in their current folder.', icon: Link2 },
  { id: 'copy', title: 'Import a copy', detail: 'Store a copy in Auleno.', icon: HardDrive },
] as const;

export function DesktopLibrary({ courses, resources, destination, busy, canDrop, run, onUpdated, onOpen, onUploading }: {
  courses: Course[]; resources: Resource[]; destination: DesktopDestination | null;
  busy: boolean; run: ComponentProps<typeof ResourceRemovalDialog>['run'];
  canDrop: boolean;
  onUpdated: () => Promise<boolean>; onOpen: (resource: Resource) => void; onUploading: (pending: boolean) => void;
}) {
  const [open, setOpen] = useState(destination !== null);
  const [courseId, setCourse] = useState(destination?.courseId ?? '');
  const [week, setWeek] = useState(destination?.weekNumber ?? 0);
  const [kind, setKind] = useState<Resource['kind']>(destination?.kind ?? 'other');
  const [mode, setMode] = useState<DesktopPdfMode>('link');
  const [selection, setSelection] = useState<DesktopPdfSelection | null>(null);
  const [selectedFiles, setSelectedFiles] = useState<number[]>([]);
  const [pending, setPending] = useState<'selecting' | 'adding' | null>(null);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('');
  const [removing, setRemoving] = useState<Resource | null>(null);
  const [dragging, setDragging] = useState(false);
  const libraryCourses = courses.filter(entry => entry.id !== desktopLibraryId);
  const activeCourses = libraryCourses.filter(entry => !entry.archived);
  const course = activeCourses.find(entry => entry.id === courseId);
  const examPaperId = kind === 'exam_solution' && course && course.id === destination?.courseId
    ? destination?.examPaperId : undefined;
  const blocked = busy || pending !== null;
  const isDropTarget = canDrop && !removing;
  const dropAvailable = isDropTarget && !blocked;
  const noun = selectedFiles.length === 1 ? 'PDF' : 'PDFs';

  const select = async (pick: () => Promise<DesktopPdfSelection | null>) => {
    setPending('selecting');
    setError('');
    setStatus('');
    try {
      const result = await pick();
      if (result) {
        setSelection(result);
        setSelectedFiles(result.names.map((_, index) => index));
      }
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : 'Could not select PDFs.');
    } finally {
      setPending(null);
    }
  };

  const onDropEvent = useEffectEvent((event: DesktopPdfDrop) => {
    setDragging(event.type === 'enter' && dropAvailable);
    if (event.type === 'drop' && dropAvailable) {
      setOpen(true);
      void select(() => takeDesktopPdfDrop(event.target, event.id, Boolean(examPaperId)));
    }
  });

  useEffect(() => {
    if (!isDropTarget) return;
    const controller = new AbortController();
    void listenDesktopPdfDrops(event => onDropEvent(event), controller.signal)
      .catch(() => { if (!controller.signal.aborted) setError('Drag and drop is unavailable. Use Select files to add PDFs.'); });
    return () => controller.abort();
  }, [isDropTarget]);

  const add = async () => {
    if (!selection || !selectedFiles.length || blocked) return;
    setPending('adding');
    onUploading(true);
    setError('');
    setStatus('');
    try {
      const result = await addDesktopPdfs(selection.id, selectedFiles, mode, {
        courseId: course?.id, weekNumber: course && week && !isExamResource(kind) ? week : undefined, kind, examPaperId,
      });
      setSelectedFiles([]);
      setSelection(null);
      setOpen(false);
      const refreshed = await onUpdated();
      const added = mode === 'link' ? 'linked' : 'imported';
      setStatus(`${result.added} PDF${result.added === 1 ? '' : 's'} ${added}${result.skipped ? ` · ${result.skipped} already added` : ''}`);
      if (!refreshed) setError('Refresh Resources to see the added PDFs.');
      if (filter && filter !== (course?.id ?? desktopLibraryId)) setFilter('');
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : 'Could not add the selected PDFs.');
    } finally {
      setPending(null);
      onUploading(false);
    }
  };

  return <ResourcesView dropping={dragging && dropAvailable} action={
    <button type="button" className="btn secondary" aria-expanded={open} aria-controls={open ? 'desktop-upload-panel' : undefined}
        disabled={blocked} onClick={() => setOpen(current => !current)}>
        <Plus size={16} aria-hidden="true"/> Upload file
    </button>
  }>
    {!open && <p className="resource-drop-hint"><FileDown size={16} aria-hidden="true"/> Drop PDFs here to add them</p>}
    {open && <Card className="resource-upload-panel">
      <form id="desktop-upload-panel" onSubmit={event => { event.preventDefault(); void add(); }}>
        <SectionTitle title="Upload file"/>
        <fieldset className="desktop-storage-options" aria-label="How to store the PDFs" disabled={blocked}>
          {fileModes.map(({ id, title, detail, icon: Icon }) =>
            <label key={id} className={`btn small desktop-storage-option ${mode === id ? 'primary' : 'secondary'}`}>
              <input type="radio" name="desktop-pdf-mode" checked={mode === id} onChange={() => setMode(id)}/>
              <Icon size={15} aria-hidden="true"/> {title}
            </label>)}
        </fieldset>
        <p className="desktop-storage-detail muted">{fileModes.find(option => option.id === mode)?.detail}</p>
        <div className="desktop-file-selection">
          <button type="button" className="btn secondary small" disabled={blocked}
            onClick={() => void select(() => selectDesktopPdfs(Boolean(examPaperId)))}>
            {pending === 'selecting' && <LoaderCircle size={15} className="spin" aria-hidden="true"/>}
            {examPaperId ? 'Select file' : 'Select files'}
          </button>
          {selection && selectedFiles.length > 0 ? <ul aria-label="Selected PDFs">
            {selectedFiles.map(index => <li key={index}>
              <FileText size={15} aria-hidden="true"/><span>{selection.names[index]}</span>
              <button type="button" className="icon-btn" aria-label={`Remove ${selection.names[index]} from selection`}
                disabled={blocked} onClick={() => setSelectedFiles(files => files.filter(file => file !== index))}>
                <X size={15} aria-hidden="true"/>
              </button>
            </li>)}
          </ul> : <span className="resource-drop-hint">or drop PDFs here</span>}
        </div>
        <fieldset className="desktop-destination form-grid" aria-label="PDF destination" disabled={blocked || !selectedFiles.length}>
          <ResourceAssignmentFields courses={activeCourses} allowPersonal courseId={courseId} week={week} kind={kind}
            onCourse={id => { setCourse(id); setWeek(0); }} onWeek={setWeek} onKind={setKind}/>
        </fieldset>
        <div className="desktop-upload-footer">
          <button type="submit" className="btn primary" disabled={blocked || !selectedFiles.length || (Boolean(examPaperId) && selectedFiles.length !== 1)}>
            {pending === 'adding' && <LoaderCircle size={15} className="spin" aria-hidden="true"/>}
            {selectedFiles.length ? `Add ${selectedFiles.length} ${noun}` : 'Add PDFs'}
          </button>
        </div>
        {examPaperId && selectedFiles.length > 1 && <p className="muted">Choose one solution PDF for this exam paper.</p>}
      </form>
    </Card>}
    {status && <p className="desktop-library-feedback muted" role="status">{status}</p>}
    {error && <p className="desktop-library-feedback exam-attempt-error" role="alert">{error}</p>}
    <ResourceLibrary courses={libraryCourses} resources={resources} personalId={desktopLibraryId} selection={filter}
      onFilter={setFilter} onOpen={onOpen} onRemove={setRemoving} onAdd={open?undefined:()=>setOpen(true)} busy={blocked}/>
    {removing && <ResourceRemovalDialog resource={removing} user={null} busy={busy} run={run} onClose={() => setRemoving(null)}/>}
  </ResourcesView>;
}
