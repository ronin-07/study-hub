import { Home } from 'lucide-react';
import { WorkspaceRecovery } from '@/components/workspace-recovery';

export default function NotFound() {
  return <WorkspaceRecovery label="404 · Page not found" title="This path leads somewhere else."
    detail="The page may have moved or the address may have changed." scene="not-found">
    <a className="btn primary" href="/"><Home size={17} aria-hidden="true"/> Return Home</a>
  </WorkspaceRecovery>;
}
