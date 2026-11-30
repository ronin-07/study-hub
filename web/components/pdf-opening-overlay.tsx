'use client';
import { useEffect, useRef, useState } from 'react';
import { LoaderCircle, RotateCcw } from 'lucide-react';

import { AulenoIllustration } from '@/components/auleno-art';

type OpeningProps = {
  title: string; status: 'loading'|'error'; error?: string; requestId: number; compact?: boolean;
  onCancel: () => void; onRetry: () => void;
  local?: boolean; onLocate?: () => void; locating?: boolean;
};

/** Shown as soon as Preview is clicked, before the authorized download starts.
 * Chrome's native PDF viewer gives us no accurate byte-level render progress.
 */
export function PdfOpeningOverlay({ title, status, error, requestId, compact, local, onLocate, locating, onCancel, onRetry }: OpeningProps) {
  const [slow,setSlow] = useState(false);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    setSlow(false);
    if(status !== 'loading')return;
    const timer=window.setTimeout(()=>setSlow(true),20000);
    return ()=>window.clearTimeout(timer);
  },[status,requestId]);
  useEffect(()=>{cancelRef.current?.focus();},[requestId]);
  useEffect(()=>{
    const onKey=(event:KeyboardEvent)=>{
      if(compact&&(!(event.target instanceof Node)||!cardRef.current?.contains(event.target)))return;
      if(event.key==='Escape'){event.preventDefault();onCancel();return;}
      if(event.key!=='Tab'||compact)return;
      const controls=Array.from(cardRef.current?.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')||[]);
      if(!controls.length)return;
      const first=controls[0],last=controls[controls.length-1];
      if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
    };
    document.addEventListener('keydown',onKey);
    return ()=>document.removeEventListener('keydown',onKey);
  },[compact,onCancel]);
  return <div className={`pdf-overlay pdf-opening${compact?' pdf-dock-opening':''}`} role={compact?'region':'dialog'}
    aria-modal={compact?undefined:true} aria-label={`Opening ${title}`}>
    <div ref={cardRef} className="pdf-opening-card" aria-busy={status==='loading'}>
      {status === 'loading' ? <div className="pdf-opening-icon"><LoaderCircle className="spin" size={27} aria-hidden="true"/></div> :
        <AulenoIllustration scene={onLocate ? 'resource-unavailable' : 'pdf-unavailable'}/>}
      <h2>{status==='error'?'Could not open this PDF':'Opening your PDF'}</h2>
      <strong className="pdf-opening-filename" title={title}>{title}</strong>
      {status==='loading'?<>
        <p role="status">{slow?'This document is taking longer than usual. You can cancel safely.':local?'Reading your PDF from this device…':'Retrieving your document from Google Drive…'}</p>
        <span className="pdf-opening-indicator" aria-hidden="true"/>
      </>:<p role="alert">{error||'Please try again.'}</p>}
      <div className="pdf-opening-actions">
        <button ref={cancelRef} type="button" className="btn secondary" onClick={onCancel}>{status==='loading'?'Cancel':'Close'}</button>
        {status==='error'&&onLocate&&<button type="button" className="btn primary" disabled={locating} onClick={onLocate}>
          {locating?'Choosing file…':'Locate file'}
        </button>}
        {status==='error'&&<button type="button" className={`btn ${onLocate?'secondary':'primary'}`} disabled={locating} onClick={onRetry}><RotateCcw size={16}/> Retry</button>}
      </div>
    </div>
  </div>;
}

