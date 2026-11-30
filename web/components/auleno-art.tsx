import { AulenoMark } from '@/components/auleno-mark';
import { aulenoBrand } from '@/lib/brand';

export type AulenoScene = 'welcome' | 'empty-courses' | 'empty-activities' | 'empty-resources' |
  'empty-exam-prep' | 'empty-notes' | 'no-results' | 'not-found' | 'offline' | 'sync-paused' |
  'resource-unavailable' | 'pdf-unavailable' | 'session-complete' | 'calendar-empty' |
  'calendar-unscheduled' | 'empty-drive' | 'empty-library' | 'empty-search' |
  'tasks-empty' | 'tasks-complete' | 'history-empty';

const finalIllustrations: Partial<Record<AulenoScene, string>> = {
  'not-found': 'not-found', offline: 'offline', 'sync-paused': 'recovery',
  'resource-unavailable': 'recovery', 'pdf-unavailable': 'document',
  'session-complete': 'session-complete', 'calendar-empty': 'calendar-empty',
  'calendar-unscheduled': 'calendar-unscheduled', 'empty-drive': 'empty-drive',
  'empty-library': 'empty-library', 'empty-search': 'empty-search',
  'tasks-empty': 'tasks-empty', 'tasks-complete': 'tasks-complete', 'history-empty': 'history-empty',
};

export function AulenoIllustration({ scene }: { scene: AulenoScene }) {
  const artwork = finalIllustrations[scene];
  if (artwork) return <span className="auleno-illustration" aria-hidden="true">
    <img src={`/brand/final/${artwork}.webp`} width={160} height={108} alt="" loading="lazy" decoding="async"/>
  </span>;
  return <span className="auleno-illustration" aria-hidden="true">
    <img className="art-light" src={`/brand/illustrations/${scene}-light.svg`} width={160} height={108} alt="" loading="lazy" decoding="async"/>
    <img className="art-dark" src={`/brand/illustrations/${scene}-dark.svg`} width={160} height={108} alt="" loading="lazy" decoding="async"/>
  </span>;
}

const workspaceArt = {
  today: 'home', courses: 'study', tasks: 'tasks', calendar: 'calendar', library: 'resources', focus: 'focus',
} as const;

type ArtworkTheme = 'light' | 'dark';
type ArtworkName = 'home' | 'study' | 'tasks' | 'calendar' | 'resources' | 'focus' | 'splash' | 'courtyard' | 'auth';

export function EnvironmentArtwork({ scene, theme, className = '', compact, priority = false }: {
  scene: ArtworkName; theme: ArtworkTheme; className?: string; compact?: boolean; priority?: boolean;
}) {
  const source = '/brand/final/' + scene + (theme === 'dark' ? '-night' : '-day');
  return <picture className={className} aria-hidden="true">
    {compact && <source media="(max-width: 960px)" srcSet={source+'-960.webp'}/>}
    <img src={source+'.webp'} alt="" decoding="async" fetchPriority={priority ? 'high' : undefined}/>
  </picture>;
}

export function WorkspaceEnvironment({ tab, theme }: { tab: string; theme: ArtworkTheme }) {
  const scene = workspaceArt[tab as keyof typeof workspaceArt];
  if (!scene) return null;
  return <EnvironmentArtwork scene={scene} theme={theme} className={'workspace-environment environment-'+scene}
    compact={scene==='home'||scene==='focus'}/>;
}


export function AcademicInterior({ portrait = false, priority = false }: { portrait?: boolean; priority?: boolean }) {
  return <picture className="auleno-interior" aria-hidden="true">
    <source media="(max-width: 600px)" srcSet="/brand/backgrounds/academic-interior-compact.webp"/>
    <img src={portrait ? '/brand/backgrounds/academic-interior-portrait.webp' : '/brand/backgrounds/academic-interior-wide.webp'}
      alt="" loading={priority ? 'eager' : 'lazy'} decoding="async" fetchPriority={priority ? 'high' : 'auto'}/>
  </picture>;
}

export function AulenoStartup({ theme, status }: { theme: 'light' | 'dark'; status: string }) {
  return <main className={`app-shell theme-${theme} au-scene au-splash auleno-startup`}>
    <AcademicInterior priority/>
    <div className="au-splash-content">
      <AulenoMark size={112} plain/>
      <h1 className="au-wordmark">{aulenoBrand.name}</h1>
      <p className="au-splash-tag">{aulenoBrand.tagline}</p>
      <div className="au-loader" data-indeterminate="true" aria-hidden="true"><span className="au-loader-fill"/></div>
      <p className="au-status" role="status">{status}</p>
    </div>
  </main>;
}
