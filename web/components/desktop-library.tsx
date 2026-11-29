'use client';

import { useState, type ComponentProps } from 'react';
import { BookOpen, FileText, Folder, HardDrive, Link2, LoaderCircle, Trash2 } from 'lucide-react';
import { Card, FormRow, SectionTitle } from '@/components/common';
import { ResourceRemovalDialog } from '@/components/resource-removal-dialog';
import { openDesktopDataFolder, pickDesktopPdfs, type DesktopDestination } from '@/lib/desktop';
import type { Course, Resource } from '@/lib/types';

function DataLocation({ path }: { path: string }) {
  const [error, setError] = useState('');
  return <div className="desktop-data-location">
    <div><strong>Workspace location</strong><span>{path}</span></div>
    <button type="button" className="btn secondary small" onClick={() => {
      setError('');
      void openDesktopDataFolder().catch((failure: Error) => setError(failure.message));
    }}><Folder size={15} aria-hidden="true"/> Open folder</button>
    {error && <p role="alert">{error}</p>}
  </div>;
}

export function DesktopWelcome({ directory, theme, onSetup }: {
  directory: string; theme: 'light' | 'dark'; onSetup: (mode: 'blank' | 'sample') => Promise<void>;
}) {
  const [pending, setPending] = useState<'blank' | 'sample' | null>(null);
  const [error, setError] = useState('');
  const setup = async (mode: 'blank' | 'sample') => {
    setPending(mode);
    setError('');
    try { await onSetup(mode); }
    catch (failure) { setError(failure instanceof Error ? failure.message : 'Setup could not finish. Try again.'); }
    finally { setPending(null); }
  };
  return <main className={`app-shell theme-${theme} desktop-welcome`}>
    <Card className="desktop-welcome-card">
      <span className="brand-mark"><BookOpen size={22} aria-hidden="true"/></span>
      <h1>Welcome to Study Hub</h1>
      <p>Your courses, tasks, and PDFs are available offline on this device.</p>
      <DataLocation path={directory}/>
      {error && <p role="alert" className="exam-attempt-error">{error}</p>}
      <div className="desktop-storage-actions">
        <button type="button" className="btn primary" disabled={!!pending} onClick={() => void setup('blank')}>
          {pending === 'blank' && <LoaderCircle size={16} className="spin" aria-hidden="true"/>} Start blank
        </button>
        <button type="button" className="btn secondary" disabled={!!pending} onClick={() => void setup('sample')}>
          {pending === 'sample' && <LoaderCircle size={16} className="spin" aria-hidden="true"/>} Try sample workspace
        </button>
      </div>
    </Card>
  </main>;
}

export function DesktopLibrary({ directory, courses, resources, destination, busy, run, onUpdated, onOpen }: {
  directory: string; courses: Course[]; resources: Resource[]; destination: DesktopDestination;
  busy: boolean; run: ComponentProps<typeof ResourceRemovalDialog>['run'];
  onUpdated: () => Promise<boolean>; onOpen: (resource: Resource) => void;
}) {
  const [courseId, setCourse] = useState(destination.courseId ?? '');
  const [week, setWeek] = useState(destination.weekNumber ?? 0);
  const [kind, setKind] = useState<Resource['kind']>(destination.kind ?? 'other');
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [removing, setRemoving] = useState<Resource | null>(null);
  const course = courses.find(entry => entry.id === courseId && !entry.archived);
  const files = resources.filter(resource => resource.source === 'local' ||
    (resource.source === 'drive' && resource.drive_file_id?.startsWith('prototype-')))
    .sort((a, b) => a.title.localeCompare(b.title, undefined, { numeric: true }));
  const add = async (mode: 'link' | 'copy') => {
    setPending(true);
    setStatus('');
    setError('');
    try {
      const result = await pickDesktopPdfs(mode, {
        courseId: course?.id, weekNumber: course && week ? week : undefined, kind,
        examPaperId: kind === 'exam_solution' && course?.id === destination.courseId ? destination.examPaperId : undefined,
      });
      if (!result) return;
      await onUpdated();
      const added = mode === 'link' ? 'linked' : 'imported';
      setStatus(`${result.added} PDF${result.added === 1 ? '' : 's'} ${added}${result.skipped ? ` · ${result.skipped} already added` : ''}`);
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : 'Could not add the selected PDFs.');
    } finally {
      setPending(false);
    }
  };
  return <div className="desktop-library stack">
    <div className="page-heading"><div><h1>PDF resources</h1></div></div>
    <Card className="desktop-storage-panel">
      <SectionTitle title="Add PDFs"/>
      <div className="form-grid">
        <FormRow label="Course"><select value={course?.id === 'desktop-library' ? '' : course?.id ?? ''} disabled={pending} onChange={event => { setCourse(event.target.value); setWeek(0); }}>
          <option value="">My PDFs</option>
          {courses.filter(entry => !entry.archived && entry.id !== 'desktop-library').map(entry =>
            <option key={entry.id} value={entry.id}>{entry.code} · {entry.title}</option>)}
        </select></FormRow>
        {course && course.id !== 'desktop-library' && <FormRow label="Available in">
          <select value={week} disabled={pending} onChange={event => setWeek(Number(event.target.value))}>
            <option value={0}>All weeks</option>
            {Array.from({ length: course.week_count }, (_, index) =>
              <option key={index + 1} value={index + 1}>Week {index + 1}</option>)}
          </select>
        </FormRow>}
        <FormRow label="Document type"><select value={kind} disabled={pending} onChange={event => setKind(event.target.value as Resource['kind'])}>
          <option value="other">PDF document</option><option value="textbook">Textbook</option><option value="slides">Slides</option>
          <option value="annotated">Annotated notes</option><option value="handwritten">Handwritten notes</option>
          <option value="exam_paper">Exam paper</option><option value="exam_solution">Exam solution</option>
        </select></FormRow>
      </div>
      <div className="desktop-storage-options">
        <div>
          <button type="button" className="btn primary" disabled={pending} onClick={() => void add('link')}>
            <Link2 size={16} aria-hidden="true"/> Link to original
          </button>
          <small>Reads the PDF from its current folder. Changes appear when you reopen it.</small>
        </div>
        <div>
          <button type="button" className="btn secondary" disabled={pending} onClick={() => void add('copy')}>
            <HardDrive size={16} aria-hidden="true"/> Import a copy
          </button>
          <small>Stores an independent copy in the Study Hub folder.</small>
        </div>
      </div>
      {pending && <p className="muted" role="status">Waiting for your PDF selection…</p>}
      {status && <p className="muted" role="status">{status}</p>}
      {error && <p className="exam-attempt-error" role="alert">{error}</p>}
    </Card>
    <Card>
      <SectionTitle title="Added PDFs"/>
      {files.length === 0 && <p className="muted">Add one or more PDFs to start reading.</p>}
      {files.map(resource => <div key={resource.id} className="desktop-library-file">
        <button type="button" className="planner-resource-preview-row"
        onClick={() => onOpen(resource)}>
        <span className="planner-resource-preview-icon"><FileText size={17} aria-hidden="true"/></span>
        <span className="planner-resource-preview-copy">
          <strong>{resource.title}</strong>
          <small>{courses.find(entry => entry.id === resource.course_id)?.title} · {resource.local_mode === 'link' ? 'Linked original' : resource.local_mode === 'copy' ? 'Imported copy' : 'Sample PDF'}</small>
        </span>
        <BookOpen className="planner-resource-preview-open" size={16} aria-hidden="true"/>
        </button>
        {resource.source==='local' && !courses.find(entry=>entry.id===resource.course_id)?.archived&&
          <button type="button" className="icon-btn danger-hover" disabled={busy||pending}
            aria-label={`Remove ${resource.title}`} onClick={()=>setRemoving(resource)}><Trash2 size={16}/></button>}
      </div>)}
    </Card>
    <Card><DataLocation path={directory}/></Card>
    {removing && <ResourceRemovalDialog resource={removing} user={null} busy={busy} run={run} onClose={() => setRemoving(null)}/>}
  </div>;
}
