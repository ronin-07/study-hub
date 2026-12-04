import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
const read=(path)=>fs.readFileSync(new URL(path,import.meta.url),'utf8');
const page=read('../app/page.tsx');
const reader=read('../components/pdf-workspace.tsx');
const opening=read('../components/pdf-opening-overlay.tsx');
const api=read('../lib/api.ts');
const css=read('../app/globals.css');
const profile=read('../components/profile-name.tsx');
const require=createRequire(import.meta.url);
// Node strips TypeScript from the pure request coordinator, matching other project tests.
const {createPdfRequestGate}=require('../lib/pdf-preview.ts');
const {pdfBlob}=require('../lib/api.ts');

test('PDF request gate aborts the older request, and only the latest selection may win',()=>{
  const gate=createPdfRequestGate();
  const first=gate.begin();
  assert.equal(gate.isCurrent(first.requestId),true);
  const second=gate.begin();
  assert.equal(first.controller.signal.aborted,true);
  assert.equal(gate.isCurrent(first.requestId),false);
  assert.equal(gate.isCurrent(second.requestId),true);
  gate.release(first.requestId,first.controller);
  assert.equal(gate.isCurrent(second.requestId),true);
  gate.cancel();
  assert.equal(second.controller.signal.aborted,true);
  assert.equal(gate.isCurrent(second.requestId),false);
});

test('open starts loading immediately and stale requests cannot cache bytes or create a blob URL',()=>{
  assert.match(page,/pdfPendingRequestRef\.current===requestKey\)return/);
  assert.match(page,/setPdfOpening\(\{requestId,fileId,title,resourceId,page,context,status:'loading'\}\)/);
  assert.match(page,/pdfBlob\(`\/api\/drive\/files\/\$\{encodeURIComponent\(fileId\)\}\/pdf`,user,controller\.signal,cached,progress=>/);
  assert.match(page,/current\?\.requestId===requestId&&current\.status==='loading'\?\{\.\.\.current,progress\}:current/);
  assert.match(page,/if\(controller\.signal\.aborted\|\|!pdfRequestGateRef\.current\.isCurrent\(requestId\)\)return;[\s\S]*?pdfCache\.store[\s\S]*?URL\.createObjectURL\(body\.blob\)/);
  assert.match(page,/PDF_FETCH_TIMEOUT_MS/);
  assert.match(api,/signal\?: AbortSignal/);
  assert.match(api,/cache: 'no-store', signal/);
});

test('PDF download reports measured bytes and preserves verified cache metadata', async t=>{
  const etag='"sha256-'+'a'.repeat(64)+'"';
  const bytes=new TextEncoder().encode('%PDF-test');
  const progress=[];
  t.mock.method(globalThis,'fetch',async()=>new Response(new ReadableStream({
    start(controller) {
      controller.enqueue(bytes.slice(0,3));
      controller.enqueue(bytes.slice(3));
      controller.close();
    },
  }),{headers:{'content-type':'application/pdf','content-length':String(bytes.length),etag}}));
  const result=await pdfBlob('/api/pdf',null,undefined,undefined,fraction=>progress.push(fraction));
  assert.deepEqual(progress,[3/bytes.length,1]);
  assert.equal(await result.blob.text(),'%PDF-test');
  assert.equal(result.etag,etag);
});

test('PDF download stays indeterminate without a trustworthy response length', async t=>{
  const progress=[];
  t.mock.method(globalThis,'fetch',async()=>new Response('%PDF-test',{
    headers:{'content-type':'application/pdf','content-length':'5','content-encoding':'gzip'},
  }));
  const result=await pdfBlob('/api/pdf',null,undefined,undefined,fraction=>progress.push(fraction));
  assert.deepEqual(progress,[]);
  assert.equal(await result.blob.text(),'%PDF-test');
});

test('PDF load failure has retry, cancel, file identity and no fake percentage',()=>{
  assert.match(opening,/aria-label=\{`Opening \$\{title\}`\}/);
  assert.match(opening,/className="pdf-opening-filename"/);
  assert.match(opening,/onClick=\{onCancel\}/);
  assert.match(opening,/onClick=\{onRetry\}/);
  assert.match(opening,/20[0]{3}/);
  assert.doesNotMatch(opening,/\d+% complete/);
});

test('reader uses native PDF for hyperlinks and zoom, with explicit saved-page control',()=>{
  assert.match(reader,/pdf\.url}#page=\$\{pdf\.page\}/);
  assert.match(reader,/Bookmarked PDF page/);
  assert.match(reader,/Enter a PDF page number in Saved page to return to it later/);
  assert.match(reader,/Hide Study Mode sidebar/);
  assert.match(reader,/onLoad=\{\(\)=>/);
  assert.match(reader,/Retry viewer/);
  assert.doesNotMatch(reader,/zoom=\$\{zoom\}/);
});

test('profile tooltip uses a viewport-clamped portal and branding stays readable',()=>{
  assert.match(profile,/createPortal/);
  assert.match(profile,/Math\.max\(12,window\.innerWidth-332\)/);
  assert.match(profile,/onPointerEnter=\{show\}/);
  assert.match(profile,/onFocus=\{show\}/);
  assert.match(css,/\.sidebar-profile-tooltip/);
  assert.match(css,/\.sidebar-collapse-button\{flex:0 0 40px/);
});

test('Focus and Resources text-entry focus ring uses one sage-green outline',()=>{
  assert.match(css,/\.app-shell \.focus-duration-fields label:focus-within\{[\s\S]*?border-color:var\(--control-focus\)/);
  assert.match(css,/\.app-shell \.resources-search:focus-within\{[\s\S]*?border-color:var\(--control-focus\)/);
  assert.match(css,/\.app-shell \.resources-search :is\(input:focus,input:focus-visible\)/);
});
