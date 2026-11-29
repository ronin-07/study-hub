'use client';

import { useState, type ComponentProps } from 'react';
import { BookOpen, FileText, HardDrive, Link2, LoaderCircle, Plus, Trash2, X } from 'lucide-react';
import { Card, FormRow, SectionTitle } from '@/components/common';
import { ResourceRemovalDialog } from '@/components/resource-removal-dialog';
import {
  addDesktopPdfs, desktopLibraryId, selectDesktopPdfs,
  type DesktopDestination, type DesktopPdfMode, type DesktopPdfSelection,
} from '@/lib/desktop';
import type { Course, Resource } from '@/lib/types';

const fileModes = [
  { id: 'link', title: 'Link to original', detail: 'Keep the PDFs in their current folder.', icon: Link2 },
  { id: 'copy', title: 'Import a copy', detail: 'Store a copy in Study Hub.', icon: HardDrive },
] as const;

export function DesktopLibrary({ courses, resources, destination, busy, run, onUpdated, onOpen, onUploading }: {
  courses: Course[]; resources: Resource[]; destination: DesktopDestination | null;
  busy: boolean; run: ComponentProps<typeof ResourceRemovalDialog>['run'];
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
  const libraryCourses = courses.filter(entry => entry.id !== desktopLibraryId);
  const activeCourses = libraryCourses.filter(entry => !entry.archived);
  const course = activeCourses.find(entry => entry.id === courseId);
  const examPaperId = kind === 'exam_solution' && course && course.id === destination?.courseId
    ? destination?.examPaperId : undefined;
  const files = resources.filter(resource => resource.source === 'local' ||
    (resource.source === 'drive' && resource.drive_file_id?.startsWith('prototype-')))
    .sort((a, b) => a.title.localeCompare(b.title, undefined, { numeric: true }));
  const filterCourses = libraryCourses.filter(entry => files.some(file => file.course_id === entry.id));
  const shownFiles = filter ? files.filter(file => file.course_id === filter) : files;
  const blocked = busy || pending !== null;
  const noun = selectedFiles.length === 1 ? 'PDF' : 'PDFs';

  const select = async () => {
    setPending('selecting');
    setError('');
    setStatus('');
    try {
      const result = await selectDesktopPdfs(Boolean(examPaperId));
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

  const add = async () => {
    if (!selection || !selectedFiles.length || blocked) return;
    setPending('adding');
    onUploading(true);
    setError('');
    setStatus('');
    try {
      const result = await addDesktopPdfs(selection.id, selectedFiles, mode, {
        courseId: course?.id, weekNumber: course && week ? week : undefined, kind, examPaperId,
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

  return <div className="desktop-library stack">
    <div className="page-heading desktop-library-heading">
      <h1>PDF resources</h1>
      <button type="button" className="btn secondary" aria-expanded={open} aria-controls="desktop-upload-panel"
        disabled={blocked} onClick={() => setOpen(current => !current)}>
        <Plus size={16} aria-hidden="true"/> Upload file
      </button>
    </div>
    {open && <Card className="desktop-storage-panel">
      <form id="desktop-upload-panel" onSubmit={event => { event.preventDefault(); void add(); }}>
        <SectionTitle title="Upload file"/>
        <fieldset className="desktop-storage-options" aria-label="How to store the PDFs" disabled={blocked}>
          {fileModes.map(({ id, title, detail, icon: Icon }) =>
            <label key={id} className="desktop-storage-option">
              <input type="radio" name="desktop-pdf-mode" checked={mode === id} onChange={() => setMode(id)}/>
              <span><strong><Icon size={15} aria-hidden="true"/> {title}</strong><small>{detail}</small></span>
            </label>)}
        </fieldset>
        <div className="desktop-file-selection">
          <button type="button" className="btn secondary" disabled={blocked} onClick={() => void select()}>
            {pending === 'selecting' && <LoaderCircle size={15} className="spin" aria-hidden="true"/>}
            {examPaperId ? 'Select file' : 'Select files'}
          </button>
          {selection && selectedFiles.length > 0 && <ul aria-label="Selected PDFs">
            {selectedFiles.map(index => <li key={index}>
              <FileText size={15} aria-hidden="true"/><span>{selection.names[index]}</span>
              <button type="button" className="icon-btn" aria-label={`Remove ${selection.names[index]} from selection`}
                disabled={blocked} onClick={() => setSelectedFiles(files => files.filter(file => file !== index))}>
                <X size={15} aria-hidden="true"/>
              </button>
            </li>)}
          </ul>}
        </div>
        <fieldset className="desktop-destination form-grid" aria-label="PDF destination" disabled={blocked || !selectedFiles.length}>
          <FormRow label="Save to"><select value={course?.id ?? ''} onChange={event => {
            setCourse(event.target.value);
            setWeek(0);
          }}>
            <option value="">My PDFs</option>
            {activeCourses.map(entry => <option key={entry.id} value={entry.id}>{entry.code} · {entry.title}</option>)}
          </select></FormRow>
          {course && <FormRow label="Location"><select value={week} onChange={event => setWeek(Number(event.target.value))}>
            <option value={0}>Course library · All weeks</option>
            {Array.from({ length: course.week_count }, (_, index) =>
              <option key={index + 1} value={index + 1}>Week {index + 1}</option>)}
          </select></FormRow>}
          <FormRow label="Document type"><select value={kind} onChange={event => setKind(event.target.value as Resource['kind'])}>
            <option value="other">PDF document</option><option value="textbook">Textbook</option><option value="slides">Slides</option>
            <option value="annotated">Annotated notes</option><option value="handwritten">Handwritten notes</option>
            <option value="exam_paper">Exam paper</option><option value="exam_solution">Exam solution</option>
          </select></FormRow>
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
    <Card>
      <div className="desktop-library-list-heading">
        <SectionTitle title="Added PDFs"/>
        <div className="desktop-pdf-filters" role="group" aria-label="Filter PDFs">
          <button type="button" className={`btn small ${filter === '' ? 'primary' : 'secondary'}`}
            aria-pressed={filter === ''} onClick={() => setFilter('')}>All PDFs</button>
          <button type="button" className={`btn small ${filter === desktopLibraryId ? 'primary' : 'secondary'}`}
            aria-pressed={filter === desktopLibraryId} onClick={() => setFilter(desktopLibraryId)}>My PDFs</button>
          <select aria-label="Filter by course" value={filter === desktopLibraryId ? '' : filter}
            onChange={event => setFilter(event.target.value)}>
            <option value="">Course</option>
            {filterCourses.map(entry => <option key={entry.id} value={entry.id}>{entry.code} · {entry.title}</option>)}
          </select>
        </div>
      </div>
      {shownFiles.length === 0 && <p className="muted">
        {filter ? 'No PDFs in this location yet.' : 'Add one or more PDFs to start reading.'}
      </p>}
      {shownFiles.map(resource => {
        const owner = libraryCourses.find(entry => entry.id === resource.course_id);
        const location = resource.course_id === desktopLibraryId ? 'My PDFs' : [
          owner?.code ?? 'Course', resource.week_number ? `Week ${resource.week_number}` : 'Course library',
        ].join(' · ');
        return <div key={resource.id} className="desktop-library-file">
          <button type="button" className="planner-resource-preview-row" onClick={() => onOpen(resource)}>
            <span className="planner-resource-preview-icon"><FileText size={17} aria-hidden="true"/></span>
            <span className="planner-resource-preview-copy">
              <strong>{resource.title}</strong>
              <small>{location}</small>
            </span>
            <small className="desktop-file-mode">{resource.local_mode === 'link' ? 'Linked' : resource.local_mode === 'copy' ? 'Imported' : 'Sample PDF'}</small>
            <BookOpen className="planner-resource-preview-open" size={16} aria-hidden="true"/>
          </button>
          {resource.source === 'local' && !owner?.archived && <button type="button" className="icon-btn danger-hover"
            disabled={blocked} aria-label={`Remove ${resource.title}`} onClick={() => setRemoving(resource)}>
            <Trash2 size={16} aria-hidden="true"/>
          </button>}
        </div>;
      })}
    </Card>
    {removing && <ResourceRemovalDialog resource={removing} user={null} busy={busy} run={run} onClose={() => setRemoving(null)}/>}
  </div>;
}
