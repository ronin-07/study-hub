'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, LoaderCircle, Moon, Sun } from 'lucide-react';
import { AcademicInterior } from '@/components/auleno-art';
import { AulenoMark } from '@/components/auleno-mark';
import { aulenoBrand } from '@/lib/brand';

export function WebEntry({ theme, onToggleTheme, onSignIn }: {
  theme: 'dark' | 'light'; onToggleTheme: () => void; onSignIn: () => Promise<void>;
}) {
  const [login, setLogin] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(false);
  const mainHeading = useRef<HTMLHeadingElement>(null);
  const navigated = useRef(false);
  useEffect(() => {
    if (navigated.current) mainHeading.current?.focus();
  }, [login]);

  function changePage(showLogin: boolean) {
    navigated.current = true;
    setError(false);
    setLogin(showLogin);
  }

  async function authenticate() {
    setPending(true);
    setError(false);
    try { await onSignIn(); }
    catch { setError(true); }
    finally { setPending(false); }
  }

  return <main className={`app-shell theme-${theme} premium-entry${login ? ' is-login' : ''}`}>
    <div className="premium-entry-copy">
      <div className="premium-entry-brand">
        <AulenoMark size={30} plain/><span>{aulenoBrand.name}</span>
        <button type="button" className="icon-btn" onClick={onToggleTheme}
          aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}>
          {theme === 'light' ? <Moon size={18}/> : <Sun size={18}/>}
        </button>
      </div>
      <div className="premium-entry-content">
        {login ? <>
          <button type="button" className="text-button premium-entry-back" disabled={pending} onClick={() => changePage(false)}>
            <ArrowLeft size={16} aria-hidden="true"/> Back
          </button>
          <h1 ref={mainHeading} tabIndex={-1}>Sign in to Auleno</h1>
          <p>Use your Google account to open your academic workspace.</p>
          <button type="button" className="btn primary" disabled={pending} onClick={() => void authenticate()}>
            {pending && <LoaderCircle size={16} className="spin" aria-hidden="true"/>}
            {pending ? 'Signing in…' : 'Sign in with Google'}
          </button>
          {error && <p className="alert" role="alert">Sign-in did not complete. Try again and allow the Google sign-in window to open.</p>}
        </> : <>
          <h1 ref={mainHeading} tabIndex={-1}>{aulenoBrand.tagline}</h1>
          <p>Organize your courses, read and annotate PDFs, plan study sessions, and prepare for exams.</p>
          <button type="button" className="btn primary" onClick={() => changePage(true)}>Sign in <ArrowRight size={17} aria-hidden="true"/></button>
        </>}
      </div>
    </div>
    <AcademicInterior portrait={login}/>
  </main>;
}
