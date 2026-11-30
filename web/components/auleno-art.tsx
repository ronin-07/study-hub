import { AulenoMark } from '@/components/auleno-mark';
import { aulenoBrand } from '@/lib/brand';

const scenes = {
  welcome: <>
    <path className="art-fill" d="M33 78V48a27 27 0 0 1 54 0v30Z"/>
    <path d="M33 78V48a27 27 0 0 1 54 0v30M44 78V48a16 16 0 0 1 32 0v25"/>
    <path className="art-page" d="M44 83c14-18 30-26 51-28-7 7-11 15-11 23-16-1-27 1-40 5Z"/>
  </>,
  books: <>
    <path className="art-page" d="M35 58c-5 0-8 4-8 9s3 9 8 9h61V58Z"/>
    <path className="art-fill" d="M43 42c-5 0-8 3-8 8s3 8 8 8h47V42Z"/>
    <path className="art-page" d="M38 27c-4 0-7 3-7 7s3 8 7 8h58V27Z"/>
    <path d="M48 34h28M48 50h25M43 67h34"/>
    <path className="art-accent" d="M79 27v22l5-4 5 4V27Z"/>
  </>,
  notebook: <>
    <path className="art-fill" d="M28 36c14-3 24 1 32 9 8-8 18-12 32-9v36c-14-3-24 0-32 8-8-8-18-11-32-8Z"/>
    <path className="art-page" d="M60 45c-8-8-18-12-32-9v36c14-3 24 0 32 8 8-8 18-11 32-8V36c-14-3-24 1-32 9Z"/>
    <path d="M60 45v35M37 49c6 0 11 2 15 5M37 58c6 0 11 2 15 5M68 54c4-3 9-5 15-5M68 63c4-3 9-5 15-5"/>
  </>,
  papers: <>
    <path className="art-fill" d="m42 26 47 5-5 46-47-5Z"/>
    <path className="art-page" d="M31 33h38l12 12v34H31Z"/>
    <path d="M69 33v12h12M42 48h16M42 58h26M42 67h19"/>
  </>,
  interrupted: <>
    <path className="art-page" d="M33 29h36l12 12v37H33Z"/>
    <path d="M69 29v12h12M44 45h10M44 54h26"/>
    <path className="art-accent" d="M69 73a12 12 0 1 1 24 0 12 12 0 0 1-24 0Z"/>
    <path d="M81 68v6m0 4v1"/>
  </>,
};

export type AulenoScene = keyof typeof scenes;

export function AulenoIllustration({ scene }: { scene: AulenoScene }) {
  return <svg className="auleno-illustration" viewBox="0 0 120 96" aria-hidden="true" focusable="false">
    <path className="art-ground" d="M9 83c18-9 37-12 54-7 16 4 29 3 48-1v12H9Z"/>
    {scenes[scene]}
  </svg>;
}

export function AulenoLandscape() {
  return <svg className="auleno-landscape" viewBox="0 0 760 92" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <path d="M0 92c125-46 218-18 309-24 156-9 210-63 332-65 49-1 85 3 119 17v72Z"/>
    <path d="M0 92c173-9 288-39 432-50 119-9 226-19 328-6v56Z"/>
    <path d="M0 92c196-2 358-8 476-23 109-14 184-17 284-20v43Z"/>
  </svg>;
}

export function AulenoStartup({ theme, status }: { theme: 'light' | 'dark'; status: string }) {
  return <main className={`app-shell theme-${theme} auleno-startup`}>
    <AulenoLandscape/>
    <div className="auleno-startup-content">
      <AulenoMark size={72} plain/>
      <h1>{aulenoBrand.name}</h1>
      <p>{aulenoBrand.tagline}</p>
      <div className="auleno-loading-track" aria-hidden="true"><span/></div>
      <span className="workspace-sr-only" role="status">{status}</span>
    </div>
  </main>;
}
