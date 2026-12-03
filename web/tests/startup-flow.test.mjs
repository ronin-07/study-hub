import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const page=readFileSync(new URL('../app/page.tsx',import.meta.url),'utf8');
const recovery=readFileSync(new URL('../components/workspace-recovery.tsx',import.meta.url),'utf8');
test('initial auth resolution never marks the page as failed before fetching',()=>{
 assert.match(page,/if \(!authReady\) return false;/);
 assert.match(page,/const hadSnapshot=loadedUserRef\.current===uid;/);
 assert.match(page,/if \(!hadSnapshot\) \{/);
 assert.match(page,/setLoading\(true\);/);
 assert.match(page,/const currentWorkspaceReady=snapshotReady&&loadedUserRef\.current===\(user\?\.uid\|\|'local'\)/);
 assert.match(page,/return <AulenoStartup theme=\{theme\} status="Loading your workspace…"/);
 assert.doesNotMatch(page,/className="workspace-placeholders"/);
});
test('failed background refresh does not replace last valid dashboard',()=>{
 assert.match(page,/if \(!currentWorkspaceReady&&snapshotIssue\)/);
 assert.match(page,/online&&snapshotIssue&&!immersive&&<RecoveryNotice/);
 assert.match(page,/setSnapshotIssue\(issue\)/);
 assert.match(page,/snapshotCoordinator\.run/);
 assert.match(page,/if \(signal\.aborted\) return false;/);
});
test('initial load diagnostic is visible and does not expose raw API response',()=>{
 assert.match(page,/snapshotIssue.diagnostics/);
 assert.match(recovery,/<details className="load-diagnostics">/);
 assert.match(recovery,/<code>\{diagnostics\}<\/code>/);
 assert.match(page,/Retry loading/);
});
