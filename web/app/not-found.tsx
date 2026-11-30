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
    <div className="premium-not-found-brand"><AulenoMark size={30} plain/><span>Auleno</span></div>
    <AulenoIllustration scene="not-found"/>
    <h1>We couldn’t find that page.</h1>
    <p>The page may have moved or the address may have changed.</p>
    <a className="btn primary" href="/">Go to Auleno</a>
  </main>;
}
