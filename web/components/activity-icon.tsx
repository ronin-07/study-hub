import { BookOpen, ClipboardCheck, Dumbbell, FileQuestion, ListTodo, NotebookPen, Presentation, Repeat2 } from 'lucide-react';
import type { Item } from '@/lib/types';

const icons = {
  lecture: Presentation,
  notes: NotebookPen,
  reading: BookOpen,
  questions: FileQuestion,
  exercise: Dumbbell,
  assignment: ClipboardCheck,
  revision: Repeat2,
  personal: ListTodo,
};

export function ActivityIcon({ kind }: { kind: Item['kind'] }) {
  const Icon = icons[kind];
  return <span className="activity-type-icon" data-kind={kind} aria-hidden="true"><Icon size={16}/></span>;
}
