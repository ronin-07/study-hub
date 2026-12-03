'use client';

import { RotateCcw } from 'lucide-react';
import { WorkspaceRecovery } from '@/components/workspace-recovery';

export default function WorkspaceError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const diagnostics = error.digest && /^[\w.-]{1,120}$/.test(error.digest) ? `Error reference: ${error.digest}` : undefined;

  return <WorkspaceRecovery label="Workspace recovery" title="Something went wrong."
    detail="Auleno could not display this view. Try it again or return Home to reopen the workspace." scene="resource-unavailable"
    diagnostics={diagnostics}>
    <button className="btn primary" type="button" onClick={reset}><RotateCcw size={17} aria-hidden="true"/> Try again</button>
    <a className="btn secondary" href="/">Return Home</a>
  </WorkspaceRecovery>;
}
