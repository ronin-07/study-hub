'use client';

import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { FocusDurationFields } from '@/components/focus-duration-fields';
import { formatFocusDuration } from '@/lib/focus-display';
import { duration } from '@/lib/types';

export function FocusReviewDialog({ seconds, maximum, paused, busy, issue, onChange, onClose, onSave }: {
  seconds: string;
  maximum: number;
  paused: boolean;
  busy: boolean;
  issue: string;
  onChange: (seconds: string) => void;
  onClose: () => void;
  onSave: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const counted = Number(seconds);
  const canSave = paused && !busy && Number.isInteger(counted) && counted >= 0 && counted <= maximum;

  useEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
    return () => { if (element?.open) element.close(); };
  }, []);

  const dismiss = () => {
    dialog.current?.close();
    onClose();
  };

  return <dialog ref={dialog} className="dialog focus-review-dialog" aria-labelledby="focus-review-title"
    onCancel={event => { event.preventDefault(); dismiss(); }}>
    <button type="button" className="dialog-close" onClick={dismiss} aria-label="Cancel and keep paused"><X size={18}/></button>
    <h2 id="focus-review-title">Review focus session</h2>
    <p>How much of this session was focused study?</p>
    <div className="focus-review-duration"><span>Recorded active time</span><strong>{duration(maximum)}</strong></div>
    <FocusDurationFields seconds={seconds} maximum={maximum} onChange={onChange}/>
    <p className="focus-review-help">Adjust for idle time if needed. Maximum: {formatFocusDuration(maximum)}</p>
    {issue && <p className="focus-review-error" role="alert">{issue}</p>}
    <div className="dialog-actions">
      <button type="button" className="btn secondary" onClick={dismiss}>Keep paused</button>
      <button type="button" className="btn primary" disabled={!canSave} aria-busy={busy} onClick={onSave}>
        {busy ? (counted === 0 ? 'Discarding…' : 'Saving timer…') : counted === 0 ? 'Discard empty session' : 'Save session'}
      </button>
    </div>
  </dialog>;
}
