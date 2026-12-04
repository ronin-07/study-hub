'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AulenoIllustration, type AulenoScene } from '@/components/auleno-art';
import { AulenoMark } from '@/components/auleno-mark';
import { NotificationIcon, type NotificationIconName } from '@/components/notification-icon';

type Theme = 'dark' | 'light';

export function WorkspaceRecovery({ theme, label, title, detail, scene, diagnostics, children }: {
  theme?: Theme; label: string; title: string; detail: string; scene: AulenoScene;
  diagnostics?: string; children: ReactNode;
}) {
  const [storedTheme, setStoredTheme] = useState<Theme>('dark');
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (theme) return;
    try {
      const saved = window.localStorage.getItem('studyhub-theme');
      if (saved === 'light' || saved === 'dark') {
        setStoredTheme(saved);
        document.documentElement.dataset.studyHubTheme = saved;
        document.documentElement.style.colorScheme = saved;
      }
    } catch { /* The default remains available without browser storage. */ }
  }, [theme]);

  useEffect(() => { heading.current?.focus({ preventScroll: true }); }, []);

  return <main className={`app-shell workspace-recovery theme-${theme ?? storedTheme}`} aria-labelledby="workspace-recovery-title">
    <div className="workspace-recovery-brand"><AulenoMark size={28} plain/><span>Auleno</span></div>
    <div className="auleno-recovery-layout">
      <AulenoIllustration scene={scene}/>
      <div className="workspace-recovery-copy">
        <span className="eyebrow">{label}</span>
        <h1 id="workspace-recovery-title" ref={heading} tabIndex={-1}>{title}</h1>
        <p>{detail}</p>
        <div className="workspace-recovery-actions">{children}</div>
        {diagnostics&&<details className="load-diagnostics">
          <summary>Technical details for troubleshooting</summary>
          <code>{diagnostics}</code>
        </details>}
      </div>
    </div>
  </main>;
}

export function RecoveryNotice({ title, detail, icon, scene, children }: {
  title: string; detail?: string; icon: NotificationIconName; scene?: AulenoScene; children?: ReactNode;
}) {
  return <aside className="workspace-service-issue" data-notice-kind={icon}>
    {scene ? <AulenoIllustration scene={scene}/> : <span className="workspace-service-icon"><NotificationIcon name={icon}/></span>}
    <div className="workspace-service-copy" role={icon === 'offline' ? 'status' : 'alert'}>
      <strong>{title}</strong>
      {detail&&<p>{detail}</p>}
    </div>
    {children&&<div className="workspace-service-actions">{children}</div>}
  </aside>;
}
