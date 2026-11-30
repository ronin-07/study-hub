'use client';

import { useEffect } from 'react';
import { AulenoIllustration } from '@/components/auleno-art';
import { AulenoMark } from '@/components/auleno-mark';

export default function NotFound() {
  useEffect(() => {
    try {
      const theme = window.localStorage.getItem('studyhub-theme');
      if (theme === 'light' || theme === 'dark') {
        document.documentElement.dataset.studyHubTheme = theme;
        document.documentElement.style.colorScheme = theme;
      }
    } catch { /* Storage may be unavailable. The document uses the dark fallback. */ }
  }, []);

  return <main className="premium-not-found">
    <div className="premium-not-found-brand"><AulenoMark size={26} plain/><span>Auleno</span></div>
    <div className="auleno-recovery-layout">
      <AulenoIllustration scene="not-found"/>
      <div>
        <span className="eyebrow">404 · Page not found</span>
        <h1>This path leads somewhere else.</h1>
        <p>The page may have moved or the address may have changed.</p>
        <a className="btn primary" href="/">Return Home</a>
      </div>
    </div>
  </main>;
}
