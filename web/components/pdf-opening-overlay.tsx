'use client';
import { useEffect, useRef, useState } from 'react';
import { FileText, RotateCcw } from 'lucide-react';

import { AulenoIllustration } from '@/components/auleno-art';

type OpeningProps = {
  title: string; status: 'loading'|'error'; error?: string; requestId: number;
  placement: 'workspace'|'reader'|'dock';
  onCancel: () => void; onRetry: () => void;
  local?: boolean; onLocate?: () => void; locating?: boolean;
  offline?: boolean; progress?: number;
};

/** Shown as soon as Preview is clicked, before the authorized download starts.
 * Chrome's native PDF viewer gives us no accurate byte-level render progress.
 */
export function PdfOpeningOverlay({ title, status, error, requestId, placement, local, offline, progress, onLocate, locating, onCancel, onRetry }: OpeningProps) {
  const [slow,setSlow] = useState(false);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const modal = placement === 'workspace';
  useEffect(() => {
    setSlow(false);
    if(status !== 'loading')return;
    const timer=window.setTimeout(()=>setSlow(true),20000);
    return ()=>window.clearTimeout(timer);
  },[status,requestId]);
  useEffect(()=>{cancelRef.current?.focus();},[requestId]);
  useEffect(()=>{
    const onKey=(event:KeyboardEvent)=>{
      if(!modal&&(!(event.target instanceof Node)||!cardRef.current?.contains(event.target)))return;
      if(event.key==='Escape'){event.preventDefault();onCancel();return;}
      if(event.key!=='Tab'||!modal)return;
      const controls=Array.from(cardRef.current?.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')||[]);
      if(!controls.length)return;
      const first=controls[0],last=controls[controls.length-1];
      if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
    };
    document.addEventListener('keydown',onKey);
    return ()=>document.removeEventListener('keydown',onKey);
  },[modal,onCancel]);
  return <div className={`pdf-opening pdf-opening--${placement}`} role={modal?'dialog':'region'}
    aria-modal={modal||undefined} aria-label={`Opening ${title}`}>
    <div ref={cardRef} className="pdf-opening-card">
      {status === 'loading' ? <div className="pdf-opening-icon"><FileText size={27} aria-hidden="true"/></div> :
        <AulenoIllustration scene={offline ? 'offline' : onLocate ? 'resource-unavailable' : 'pdf-unavailable'}/>}
      <h2>{offline?'Connection interrupted':status==='error'?'Could not open this PDF':'Opening your PDF'}</h2>
      <strong className="pdf-opening-filename" title={title}>{title}</strong>
      {status==='loading'?<>
        <p role="status">{slow?'This document is taking longer than usual. You can cancel safely.':local?'Reading your PDF from this device…':'Retrieving your document from Google Drive…'}</p>
        {progress === undefined ? <span className="pdf-opening-indicator" aria-hidden="true"/> :
          <progress className="pdf-opening-progress" aria-label="PDF download progress" value={progress} max={1}/>}
      </>:<p role="alert">{error||'Please try again.'}</p>}
      <div className="pdf-opening-actions">
        <button ref={cancelRef} type="button" className="btn secondary" onClick={onCancel}>{status==='loading'?'Cancel':'Return'}</button>
        {status==='error'&&onLocate&&<button type="button" className="btn primary" disabled={locating} onClick={onLocate}>
          {locating?'Choosing file…':'Locate file'}
        </button>}
        {status==='error'&&<button type="button" className={`btn ${onLocate?'secondary':'primary'}`} disabled={locating} onClick={onRetry}><RotateCcw size={16}/> Retry</button>}
      </div>
    </div>
  </div>;
}

