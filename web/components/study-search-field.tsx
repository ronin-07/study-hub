'use client';

import type { Ref } from 'react';
import { Search } from 'lucide-react';

export function StudySearchField({ label, value, onChange, inputRef }: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  inputRef: Ref<HTMLInputElement>;
}) {
  return <div className="planner-study-search">
    <Search size={16} aria-hidden="true"/>
    <input ref={inputRef} type="search" aria-label={label} placeholder={label} value={value}
      onChange={event => onChange(event.target.value)}/>
  </div>;
}
