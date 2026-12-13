// Check repository-backed documentation facts. Does not certify remote providers.
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import vm from 'node:vm';
import {createHash} from 'node:crypto';
const read=p=>readFileSync(p,'utf8');
const json=p=>JSON.parse(read(p));
const checks=[];
function check(name,fn){fn();checks.push(name);console.log(`PASS ${name}`);}
const context={window:{}};
vm.createContext(context);
vm.runInContext(read('src/core/system-state.js').split('function buildDefaultEnabledModules')[0],context);
const registry=Object.values(context.window.AETHER_MODULE_REGISTRY),audit=json('assets/app-audit.json').apps;
check('66 registry entries match 66 unique audit IDs',()=>{
 assert.equal(registry.length,66);assert.equal(new Set(audit.map(a=>a.id)).size,66);
 assert.deepEqual(registry.map(a=>a.id).sort(),audit.map(a=>a.id).sort());
});
check('all audit source paths exist and labels match the registry',()=>{
 for(const a of audit){assert.ok(existsSync(a.file),a.file);assert.equal(a.label,registry.find(r=>r.id===a.id).label);}
});
check('52 default-enabled apps; 14 opt-in apps',()=>assert.equal(registry.filter(a=>a.required||a.defaultEnabled).length,52));
check('app modes: local 24, hybrid 10, network 18, embed 12, api 2',()=>{
 for(const [mode,n] of Object.entries({local:24,hybrid:10,network:18,embed:12,api:2}))assert.equal(audit.filter(a=>a.mode===mode).length,n);
});
check('app reference includes exact audit capability and limitation text',()=>{
 const page=read('docs/apps.md');const detailed=read('docs/app-audit.md');
 for(const a of audit){assert.ok(page.includes(a.mechanism),a.id);assert.ok(page.includes(a.limitations),a.id);assert.ok(detailed.includes(a.mechanism),a.id);assert.ok(detailed.includes(a.limitations),a.id);}
});
check('catalog and tracker record exactly three dedicated rebuilds',()=>{
 const rows=read('docs/app-redesign-tracker.md').split('\n').filter(l=>l.startsWith('|')&&l.includes('| Rebuilt;'));
 assert.equal(rows.length,3);for(const id of ['anime','manga','worldfactbook'])assert.ok(rows.some(l=>l.includes('`'+id+'`')));
});
const pkg=json('package.json'),lock=json('package-lock.json');
check('documented build dependency versions match lockfile root',()=>{
 assert.deepEqual(pkg.devDependencies,lock.packages[''].devDependencies);
 for(const [name,version] of Object.entries(pkg.devDependencies))assert.equal(lock.packages['node_modules/'+name].version,version);
 for(const [name,version] of Object.entries(pkg.devDependencies))assert.ok(read('assets/vendor/README.md').includes(version),name);
});
check('documented npm commands exist',()=>{
 for(const file of ['README.md','docs/getting-started.md','docs/testing.md']){
  for(const m of read(file).matchAll(/npm run ([\w:-]+)/g))assert.ok(pkg.scripts[m[1]],file+': '+m[1]);
 }
});
check('development server command binds 0.0.0.0:4174',()=>assert.equal(pkg.scripts.dev,'python3 scripts/serve.py --host 0.0.0.0 --port 4174'));
check('five pinned local boot scripts exist and are precached',()=>{
 const html=read('index.html'),sw=read('sw.js');
 const paths=[...html.matchAll(/<script[^>]+src="(assets\/vendor\/[^"?]+)/g)].map(m=>m[1]);
 assert.equal(paths.length,5);for(const p of paths){assert.ok(existsSync(p));assert.ok(sw.includes(p));}
 assert.doesNotMatch(html,/<script[^>]+src="https:\/\//);
});
check('catalog CSS follows design system; the Aether shell sheet is final',()=>{
 const paths=[...read('index.html').matchAll(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)/g)].map(m=>m[1].split('?')[0]);
 assert.equal(paths.at(-1),'styles/aether-shell.css');
 assert.ok(paths.includes('styles/catalog-studios.css'));
 assert.ok(paths.length>=3 && paths.slice(-3).includes('styles/aether-icons.css') && paths.slice(-3).includes('styles/portfolio.css'));
 const cache=read('sw.js').match(/const CACHE_NAME = '([^']+)'/)[1];assert.ok(read('docs/current-status.md').includes('`'+cache+'`')); assert.ok(paths.indexOf('styles/design-system.css')>paths.indexOf('styles/system-glass.css'));
});
check('regex tester has a 750ms worker timeout and no main-thread fallback',()=>{
 const s=read('src/modules/focus-and-devpad.js');assert.match(s,/new Worker\('src\/workers\/regex-runner.js'\)/);assert.match(s,/},750\)/);assert.match(s,/No unsafe main-thread fallback/);
 assert.match(read('src/workers/regex-runner.js'),/rows.length>=500/);
});
check('appearance accepts day/night/auto and clear/balanced/solid',()=>{
 const s=read('src/ui/system-appearance.js');assert.ok(s.includes("['day','night','auto']"));assert.ok(s.includes("['clear','balanced','solid']"));
});
check('custom domain, static manifest paths and truthful description',()=>{
 assert.equal(read('CNAME').trim(),'yashardcore.devs.surf');const m=json('manifest.json');assert.equal(m.start_url,'./index.html');assert.equal(m.scope,'./');
 assert.doesNotMatch(m.description,/native macOS|GaragePad|operating system/i);
 for(const i of m.icons)assert.ok(existsSync(i.src));
});
check('repository-wide license is not misrepresented as MIT',()=>{
 assert.equal(existsSync('LICENSE'),false);assert.match(read('README.md'),/do not infer a blanket MIT grant/);
});
check('four bespoke READMEs use existing, unmodified Fluent app artwork',()=>{
 const source=json('assets/app-icons/SOURCES.json');
 for(const file of ['README.md','docs/README.md','assets/vendor/README.md','docs/images/README.md']){
  const text=read(file);assert.ok(text.includes('<!-- readme-design:custom -->'),file);
  assert.ok(!text.includes('<!-- docs-visual:start -->'),file+' must not regain a generic cover');
  const icons=[...text.matchAll(/(?:assets\/)?app-icons\/([a-z0-9-]+)\.svg/g)].map(m=>m[1]);
  assert.ok(icons.length>0,file);
  for(const icon of icons){
   assert.ok(source.icons[icon],icon);
   assert.equal(createHash('sha256').update(readFileSync('assets/app-icons/'+icon+'.svg')).digest('hex'),source.icons[icon].sha256,icon);
  }
 }
});
console.log(`\n${checks.length} repository-fact checks passed. No network or hardware certification.`);
