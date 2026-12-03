'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CalendarDays, FolderOpen, Globe2, Laptop, LoaderCircle, Moon, Sun, Timer } from 'lucide-react';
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

export function AuthFrame({ theme, screen, onToggleTheme, children }: {
  theme: Theme; screen: 'login' | 'welcome'; onToggleTheme?: () => void; children: ReactNode;
}) {
  return <main className={'app-shell auth-frame theme-'+theme} data-entry-screen={screen}>
    <div className="auth-scene">
      <EnvironmentArtwork scene="auth" theme={theme} compact className="auth-scene-picture" priority/>
      <div className="auth-scene-caption" aria-hidden="true">
        <span className="eyebrow">A space of your own</span>
        <p>Plan with clarity.<br/>Learn with purpose.</p>
      </div>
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
const workflow=[
  { title:'Organize your semester', description:'Keep weekly activities, lecture slides, and exam preparation in one course workspace.', icon:BookOpen },
  { title:'Keep resources close', description:'Link PDFs and Google Drive materials to the learning activities that need them.', icon:FolderOpen },
  { title:'Know what comes next', description:'See planned study and submission deadlines together, with each date tracked separately.', icon:CalendarDays },
  { title:'Find your focus', description:'Choose a session length or switch to immersive focus.', icon:Timer },
];
const previewPages=['Home','Study','Tasks','Calendar','Resources','Focus'] as const;
type PreviewPage = (typeof previewPages)[number];

function WorkspacePreview({ page, theme, hero }: { page: PreviewPage; theme: Theme; hero?: boolean }) {
  const asset = `/brand/final/preview-${page.toLowerCase()}-${theme}`;
  return <img src={asset+'.webp'} srcSet={`${asset}-704.webp 704w, ${asset}.webp 1120w`}
    sizes={hero?'(max-width: 760px) calc(100vw - 36px), (max-width: 1899px) 57vw, 982px':'(max-width: 1235px) 94vw, 1180px'}
    width={1120} height={630} alt={`Auleno ${page} with example study data`}
    decoding="async" loading={hero?'eager':'lazy'} fetchPriority={hero?'high':undefined}/>;
}

function GoogleMark() {
  return <svg className="google-provider" viewBox="0 0 48 48" aria-hidden="true">
    <path d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.8 6C12.2 13.6 17.6 9.5 24 9.5Z" fill="#EA4335"/>
    <path d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.2 5.5-4.7 7.2l7.4 5.8c4.4-4.1 7.1-10.2 7.1-17.5Z" fill="#4285F4"/>
    <path d="M10.4 28.8a14.5 14.5 0 0 1 0-9.6l-7.8-6a24 24 0 0 0 0 21.6Z" fill="#FBBC05"/>
    <path d="M24 48c6.5 0 12-2.1 16-6l-8-6c-2.2 1.5-4.9 2.5-8 2.5-6.4 0-11.8-4.1-13.6-9.7l-7.8 6C6.5 42.6 14.6 48 24 48Z" fill="#34A853"/>
  </svg>;
}

export function WebEntry({ theme, onToggleTheme, onSignIn }: {
  theme: Theme; onToggleTheme: () => void; onSignIn: () => Promise<void>;
}) {
  const [login, setLogin] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(false);
  const [previewPage, setPreviewPage] = useState<PreviewPage>('Home');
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

  if(login)return <AuthFrame theme={theme} screen="login" onToggleTheme={onToggleTheme}>
    <button type="button" className="text-button auth-back" disabled={pending} onClick={()=>changePage(false)}>
      <ArrowLeft size={15} aria-hidden="true"/> Back to Auleno
    </button>
    <span className="eyebrow">Welcome to your workspace</span>
    <h1 ref={mainHeading} tabIndex={-1}>Sign in to Auleno.</h1>
    <p className="auth-lead">Use your Google account to open your academic workspace and get back to learning.</p>
    <button type="button" className="btn auth-google" disabled={pending} onClick={()=>void authenticate()}>
      {pending?<LoaderCircle size={23} className="spin" aria-hidden="true"/>:<GoogleMark/>}
      {pending?'Signing in…':'Continue with Google'}
      <ArrowRight size={16} aria-hidden="true"/>
    </button>
    <div className="auth-feedback">
      {error&&<p className="alert" role="alert">Sign-in did not complete. Try again and allow the Google sign-in window to open.</p>}
    </div>
  </AuthFrame>;

  return <main className={'app-shell public-entry theme-'+theme}>
    <header className="public-entry-nav">
      <a className="entry-home-link" href="#auleno"><EntryBrand/></a>
      <nav aria-label="About Auleno"><a href="#features">Features</a><a href="#platforms">Platforms</a><a href="#preview">Workspace</a></nav>
      <div><EntryTheme theme={theme} onToggle={onToggleTheme}/><button type="button" className="btn primary small" onClick={()=>changePage(true)}>Sign in <ArrowRight size={14} aria-hidden="true"/></button></div>
    </header>
    <section id="auleno" className="public-entry-hero">
      <EnvironmentArtwork scene="courtyard" theme={theme} compact className="public-courtyard" priority/>
      <div className="public-entry-inner entry-wrap">
        <div className="public-entry-copy">
          <span className="eyebrow">Your academic workspace</span>
          <h1 ref={mainHeading} tabIndex={-1}>A calm space for<br className="entry-heading-break"/> focused learning.</h1>
          <p>Bring your courses, PDFs, study plans, and focus sessions together in one workspace.</p>
          <div className="public-entry-actions">
            <button type="button" className="btn primary" onClick={()=>changePage(true)}>Get started <ArrowRight size={16} aria-hidden="true"/></button>
            <a className="btn secondary" href="#preview">Explore the workspace</a>
          </div>
          <div className="public-entry-availability">
            <Laptop size={17} aria-hidden="true"/>
            <span>Web access · Private preview for Windows and macOS</span>
          </div>
        </div>
        <figure className="public-product-preview">
          <div className="public-preview-label"><span>Home dashboard</span><span>Workspace preview</span></div>
          <WorkspacePreview page="Home" theme={theme} hero/>
          <figcaption>Example workspace</figcaption>
        </figure>
      </div>
    </section>
    <section className="public-entry-features entry-wrap" aria-label="Core features">
      {features.map(({title,description,icon:Icon})=><article key={title}>
        <span className="entry-feature-icon"><Icon size={20} aria-hidden="true"/></span><div><h2>{title}</h2><p>{description}</p></div>
      </article>)}
    </section>
    <section id="features" className="public-entry-section entry-wrap">
      <header className="entry-section-heading">
        <h2>Make room for knowledge.</h2>
        <p className="entry-section-lead">Organize your courses, connect materials to study activities, and plan around deadlines.</p>
      </header>
      <div className="public-feature-layout">
        <img src="/brand/final/feature-books.webp" alt="" loading="lazy" decoding="async"/>
        <div className="public-feature-stack">
          {workflow.map(({title,description,icon:Icon})=><article key={title}>
            <span className="entry-feature-icon"><Icon size={20} aria-hidden="true"/></span>
            <div><h3>{title}</h3><p>{description}</p></div>
          </article>)}
        </div>
      </div>
    </section>
    <section id="preview" className="public-entry-section entry-wrap">
      <header className="entry-section-heading">
        <h2>One workspace, many ways to learn.</h2>
        <p className="entry-section-lead">Switch between six views of the same workspace.</p>
      </header>
      <div className="product-preview-pages" role="group" aria-label="Preview workspace pages">
        {previewPages.map(page=><button key={page} type="button" className="btn secondary small" aria-pressed={page===previewPage}
          onClick={()=>setPreviewPage(page)}>{page}</button>)}
      </div>
      <figure className="public-workspace-gallery">
        <WorkspacePreview page={previewPage} theme={theme}/>
        <figcaption>Example workspace</figcaption>
      </figure>
    </section>
    <section id="platforms" className="public-entry-section entry-wrap">
      <div className="public-entry-platforms auleno-feature">
        <div><h2>Settle in wherever you study.</h2>
          <ul className="public-platform-list">
            <li><Globe2 size={19} aria-hidden="true"/><div><strong>Web</strong><small>Open your workspace with Google sign-in.</small></div>
              <button type="button" className="btn primary small" onClick={()=>changePage(true)}>Open web workspace <ArrowRight size={15} aria-hidden="true"/></button></li>
            {['Windows','macOS'].map(platform=><li key={platform}><Laptop size={19} aria-hidden="true"/>
              <div><strong>{platform}</strong><small>Offline desktop workspace · Private preview</small></div>
            </li>)}
          </ul>
        </div>
        <img src="/brand/final/platform-desk.webp" alt="" loading="lazy" decoding="async"/>
      </div>
    </section>
    <footer className="public-entry-footer entry-wrap">
      <a className="entry-home-link" href="#auleno"><EntryBrand/></a>
      <p>{aulenoBrand.secondaryTagline}</p>
      <nav aria-label="Footer"><a href="#features">Features</a><a href="#platforms">Platforms</a></nav>
    </footer>
  </main>;
}
