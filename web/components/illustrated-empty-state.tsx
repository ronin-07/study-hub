'use client';

import { AulenoIllustration, type AulenoScene } from '@/components/auleno-art';

export function IllustratedEmptyState({ scene, title, detail, actionLabel, onAction, secondaryLabel, onSecondary, compact = false, centered = false, disabled = false }: {
  scene: AulenoScene;
  title: string;
  detail: string;
  actionLabel?: string;
  onAction?: () => void;
  secondaryLabel?: string;
  onSecondary?: () => void;
  compact?: boolean;
  centered?: boolean;
  disabled?: boolean;
}) {
  return <section className={`illustrated-empty${compact ? ' is-compact' : ''}${centered ? ' is-centered' : ''}`}>
    <AulenoIllustration scene={scene}/>
    <div className="illustrated-empty-content">
      <h3>{title}</h3>
      <p>{detail}</p>
      {(onAction || onSecondary) && <div className="illustrated-empty-actions">
        {actionLabel && onAction && <button type="button" className="btn primary small" disabled={disabled} onClick={onAction}>{actionLabel}</button>}
        {secondaryLabel && onSecondary && <button type="button" className="btn secondary small" disabled={disabled} onClick={onSecondary}>{secondaryLabel}</button>}
      </div>}
    </div>
  </section>;
}
