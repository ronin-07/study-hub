'use client';

import { useRef, useState } from 'react';
import { ArrowRight, BookOpen, Cloud, ExternalLink, FileText, FolderOpen, Library, NotebookPen, Pencil, Plus, X } from 'lucide-react';
import { Card, FormRow, SectionTitle } from '@/components/common';
import { IllustratedEmptyState } from '@/components/illustrated-empty-state';
import { StudySearchField } from '@/components/study-search-field';
import { desktopBuild } from '@/lib/desktop';
import { resourcePdfId } from '@/lib/resource-links';
import { matchesStudySearch } from '@/lib/study-search';
import type { Resource } from '@/lib/types';

export const resourceKindLabels = {
  textbook: 'Textbook', handwritten: 'Handwritten notes', slides: 'Slides', annotated: 'Annotated slides',
  other: 'Other', exam_paper: 'Previous exam paper', exam_solution: 'Exam solution',
} satisfies Record<Resource['kind'], string>;

const resourceKinds = ['textbook', 'handwritten', 'slides', 'annotated', 'other'] as const;

export function StudyResourcePanel({ resources, week, sourceLabel, removeDisabled, onOpen, onLink, onBrowse, onEdit, onRemove, onLibrary }: {
  resources: Resource[];
  week?: number;
  sourceLabel: (resource: Resource) => string;
  removeDisabled: boolean;
  onOpen: (resource: Resource) => void;
  onLink?: () => void;
  onBrowse?: () => void;
  onEdit?: (resource: Resource) => void;
  onRemove?: (resource: Resource) => void;
  onLibrary?: () => void;
}) {
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState('all');
  const searchRef = useRef<HTMLInputElement>(null);
  const matching = resources.filter(resource => (kind === 'all' || resource.kind === kind)
    && matchesStudySearch(query, [resource.title, resource.chapter, resourceKindLabels[resource.kind], sourceLabel(resource)]));
  const editLabel = week === undefined ? 'Edit resource' : 'Edit resource or move to Course Library';
  const linkLabel = week === undefined ? 'Link resource' : 'Link week material';
  const browseLabel = desktopBuild ? 'Add local PDFs' : 'Browse Goodnotes backups';
  const BrowseIcon = desktopBuild ? FolderOpen : Cloud;
  const PanelIcon = week === undefined ? Library : FolderOpen;
  const clear = () => {
    setQuery('');
    setKind('all');
    searchRef.current?.focus();
  };

  return <>
    <Card className="planner-study-secondary-panel planner-study-resource-panel">
      <SectionTitle title={week === undefined ? 'Course Library' : `Week ${week} resources`} icon={PanelIcon}
        aside={onLink && resources.length > 0 && <button type="button" className="btn primary small" onClick={onLink}><Plus size={14}/>{linkLabel}</button>}/>
      <p className="planner-study-panel-description">{week === undefined
        ? 'Reference materials available throughout the course.'
        : 'Materials linked to this teaching week and its activities.'}</p>
      {resources.length > 0 ? <>
        <div className="planner-study-filterbar">
          <StudySearchField label={week === undefined ? 'Search course files' : 'Search week materials'} value={query} onChange={setQuery} inputRef={searchRef}/>
          <FormRow label="Document type"><select value={kind} onChange={event => setKind(event.target.value)}>
            <option value="all">All types</option>
            {resourceKinds.map(value => <option key={value} value={value}>{resourceKindLabels[value]}</option>)}
          </select></FormRow>
          <span className="planner-study-result-count" role="status">{matching.length} {matching.length === 1 ? 'file' : 'files'}</span>
        </div>
        {matching.length ? <div className="planner-study-secondary-list">{matching.map(resource => {
          const Icon = resource.kind === 'textbook' ? BookOpen : resource.kind === 'handwritten' ? NotebookPen : FileText;
          const pdf = resourcePdfId(resource);
          const action = pdf ? 'Preview' : 'Open link';
          return <div className="planner-file-row" key={resource.id}>
            <span className="planner-file-symbol"><Icon size={18} aria-hidden="true"/></span>
            <div className="planner-file-details"><strong>{resource.title}</strong>
              <small>{sourceLabel(resource)}{resource.chapter ? ` · ${resource.chapter}` : ''}</small>
            </div>
            <span className="planner-study-file-type">{resourceKindLabels[resource.kind]}</span>
            <span className="planner-study-file-scope">{week === undefined ? 'All weeks' : `Week ${week}`}</span>
            <div className="planner-study-row-actions">
              <button type="button" className="btn secondary small" aria-label={`${action} ${resource.title}`} onClick={() => onOpen(resource)}>
                {pdf ? <BookOpen size={15} aria-hidden="true"/> : <ExternalLink size={15} aria-hidden="true"/>}{action}
              </button>
              {onEdit && <button type="button" className="icon-btn" title={editLabel} aria-label={`Edit ${resource.title}`}
                onClick={() => onEdit(resource)}><Pencil size={15} aria-hidden="true"/></button>}
              {onRemove && <button type="button" className="icon-btn danger-hover" title="Remove resource" aria-label={`Remove ${resource.title}`}
                disabled={removeDisabled} onClick={() => onRemove(resource)}><X size={15} aria-hidden="true"/></button>}
            </div>
          </div>;
        })}</div> :
          <IllustratedEmptyState centered scene="empty-resources" title="No matching results."
            detail="Try a different search term or remove the current filters." actionLabel="Clear filters" onAction={clear}/>}
      </> :
        <IllustratedEmptyState centered scene="empty-resources"
          title={week === undefined ? 'Your academic library starts here.' : 'Add material for this week.'}
          detail={week === undefined ? 'Link textbooks, notes and reference files that you can use throughout the course.' : `Link lecture slides, readings or other files to Week ${week}.`}
          actionLabel={linkLabel} onAction={onLink} secondaryLabel={browseLabel} onSecondary={onBrowse}/>}
      {onBrowse && resources.length > 0 && <div className="planner-study-panel-footer">
        <button type="button" className="btn secondary small" onClick={onBrowse}><BrowseIcon size={15}/>{browseLabel}</button>
      </div>}
    </Card>
    {onLibrary && <div className="planner-study-context-note">
      <Library size={21} aria-hidden="true"/>
      <div><strong>Looking for course-wide references?</strong><small>Textbooks and other shared files live in the Course Library.</small></div>
      <button type="button" className="btn secondary small" onClick={onLibrary}>Course Library <ArrowRight size={14}/></button>
    </div>}
  </>;
}
