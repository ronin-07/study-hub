'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CalendarDays, Globe2, Laptop, LoaderCircle, Moon, Sun, Timer } from 'lucide-react';
import { EnvironmentArtwork } from '@/components/auleno-art';
import { AulenoMark } from '@/components/auleno-mark';
import { aulenoBrand } from '@/lib/brand';

type Theme = 'dark' | 'light';

function EntryBrand() {
  return <span className="premium-entry-brand"><AulenoMark size={27} plain/><strong>{aulenoBrand.name}</strong></span>;
}

function EntryTheme({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  return <button type="button" className="icon-btn entry-theme" onClick={onToggle}
    aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}>
    {theme === 'light' ? <Moon size={17} aria-hidden="true"/> : <Sun size={17} aria-hidden="true"/>}
  </button>;
}

export function AuthFrame({ theme, onToggleTheme, children }: {
  theme: Theme; onToggleTheme?: () => void; children: ReactNode;
}) {
  return <main className={'app-shell auth-frame theme-'+theme}>
    <div className="auth-scene">
      <EnvironmentArtwork scene="auth" theme={theme} compact className="auth-scene-picture" priority/>
      <div className="auth-scene-caption" aria-hidden="true">Plan with clarity.<br/>Learn with purpose.</div>
    </div>
    <div className="auth-pane">
      <header className="auth-top"><EntryBrand/>{onToggleTheme&&<EntryTheme theme={theme} onToggle={onToggleTheme}/>}</header>
      <div className="auth-content">{children}</div>
    </div>
  </main>;
}

const features=[
  { title:'Study with structure', description:'Organize courses, follow weekly activities, and prepare with past papers.', icon:BookOpen },
  { title:'Plan with clarity', description:'See your plans, deadlines, and exams together on the study calendar.', icon:CalendarDays },
  { title:'Focus with purpose', description:'Time a study session and track your progress toward a weekly focus goal.', icon:Timer },
];
const previewPages=['Home','Study','Tasks','Calendar','Focus','Resources'] as const;

export function WebEntry({ theme, onToggleTheme, onSignIn }: {
  theme: Theme; onToggleTheme: () => void; onSignIn: () => Promise<void>;
}) {
  const [login, setLogin] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(false);
  const [previewPage, setPreviewPage] = useState<(typeof previewPages)[number]>('Home');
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

  if(login)return <AuthFrame theme={theme} onToggleTheme={onToggleTheme}>
    <button type="button" className="text-button auth-back" disabled={pending} onClick={()=>changePage(false)}>
      <ArrowLeft size={15} aria-hidden="true"/> Back to Auleno
    </button>
    <span className="eyebrow">Welcome to your workspace</span>
    <h1 ref={mainHeading} tabIndex={-1}>Sign in to Auleno.</h1>
    <p>Use your Google account to open your academic workspace.</p>
    <button type="button" className="btn auth-google" disabled={pending} onClick={()=>void authenticate()}>
      {pending?<LoaderCircle size={17} className="spin" aria-hidden="true"/>:<span className="google-provider" aria-hidden="true">G</span>}
      {pending?'Signing in…':'Continue with Google'}
      <ArrowRight size={16} aria-hidden="true"/>
    </button>
    {error&&<p className="alert" role="alert">Sign-in did not complete. Try again and allow the Google sign-in window to open.</p>}
  </AuthFrame>;

  return <main className={'app-shell public-entry theme-'+theme}>
    <header className="public-entry-nav">
      <a className="entry-home-link" href="#auleno"><EntryBrand/></a>
      <nav aria-label="About Auleno"><a href="#features">Features</a><a href="#platforms">Platforms</a></nav>
      <div><EntryTheme theme={theme} onToggle={onToggleTheme}/><button type="button" className="btn primary small" onClick={()=>changePage(true)}>Sign in <ArrowRight size={14} aria-hidden="true"/></button></div>
    </header>
    <section id="auleno" className="public-entry-hero">
      <EnvironmentArtwork scene="courtyard" theme={theme} compact className="public-courtyard" priority/>
      <div className="public-entry-copy">
        <span className="eyebrow">Your academic workspace</span>
        <h1 ref={mainHeading} tabIndex={-1}>{aulenoBrand.tagline}</h1>
        <p>Bring your courses, PDFs, study plans, and focus sessions together in one workspace.</p>
        <div className="public-entry-actions">
          <button type="button" className="btn primary" onClick={()=>changePage(true)}>Get started <ArrowRight size={16} aria-hidden="true"/></button>
          <a className="btn secondary" href="#features">Explore the workspace</a>
        </div>
      </div>
      <figure className="public-product-preview">
        <div className="product-preview-pages" role="group" aria-label="Preview workspace pages">
          {previewPages.map(page=><button key={page} type="button" className="btn secondary small" aria-pressed={page===previewPage}
            onClick={()=>setPreviewPage(page)}>{page}</button>)}
        </div>
        <img src={`/brand/final/preview-${previewPage.toLowerCase()}-${theme}.webp`} width={1000} height={562}
          alt={`Auleno ${previewPage} with example study data`} decoding="async"/>
        <figcaption>Example workspace</figcaption>
      </figure>
    </section>
    <section id="features" className="public-entry-features" aria-label="Features">
      {features.map(({title,description,icon:Icon})=><article key={title}>
        <Icon size={21} aria-hidden="true"/><div><h2>{title}</h2><p>{description}</p></div>
      </article>)}
    </section>
    <section id="platforms" className="public-entry-platforms">
      <img src="/brand/final/platform-desk.webp" alt="" loading="lazy" decoding="async"/>
      <div><span className="eyebrow">Study wherever you work</span><h2>One academic workspace.</h2>
        <p><Globe2 size={16} aria-hidden="true"/> <strong>Web.</strong> Open your workspace with Google sign-in.</p>
        <p><Laptop size={16} aria-hidden="true"/> <strong>Windows and macOS.</strong> Desktop builds support local workspaces for offline study.</p>
        <button type="button" className="btn primary" onClick={()=>changePage(true)}>Open web workspace <ArrowRight size={16} aria-hidden="true"/></button>
      </div>
    </section>
    <footer className="public-entry-footer"><span>{aulenoBrand.name}</span><a href="#features">Features</a><a href="#platforms">Platforms</a></footer>
  </main>;
}
