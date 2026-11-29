import { BookOpen, GraduationCap } from 'lucide-react';

export function StudyHubMark({ size = 21, variant = 'book', plain = false }: {
  size?: number;
  variant?: 'book' | 'cap';
  plain?: boolean;
}) {
  const Icon = variant === 'cap' ? GraduationCap : BookOpen;
  const mark = <Icon size={size} aria-hidden="true"/>;
  return plain ? mark : <span className="brand-mark">{mark}</span>;
}
