import { BookOpen, ClipboardCheck, Dumbbell, FileQuestion, GraduationCap, ListTodo, NotebookPen, Presentation, Repeat2 } from 'lucide-react';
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

export function ActivityIcon({ kind, examQuestions = false }: { kind: Item['kind']; examQuestions?: boolean }) {
  const Icon = examQuestions ? GraduationCap : icons[kind];
  return <span className="activity-type-icon" data-kind={examQuestions ? 'exam-questions' : kind} aria-hidden="true"><Icon size={16}/></span>;
}
