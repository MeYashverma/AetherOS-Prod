// Optional real-browser QA. Install Playwright outside the runtime dependency tree.
// AETHER_URL=http://localhost:4174 PLAYWRIGHT_MODULE=/absolute/path/to/playwright/index.mjs node scripts/test-workspaces-browser.mjs
// CHROMIUM_EXECUTABLE and CHROMIUM_ARGS (JSON array) support sandbox Chromium.
import assert from 'node:assert/strict';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser = await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:JSON.parse(process.env.CHROMIUM_ARGS||'[]')});
const base = process.env.AETHER_URL || 'http://localhost:4174';
const page = await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
const errors=[];
page.on('pageerror',error=>errors.push(error.message));
await page.route('**/*',route=>new URL(route.request().url()).origin===new URL(base).origin?route.continue():route.abort());
await page.addInitScript(()=>{
 const original=HTMLCanvasElement.prototype.getContext;
 HTMLCanvasElement.prototype.getContext=function(type,...args){return /webgl/.test(type)?null:original.call(this,type,...args);};
});
async function boot(){await page.goto(base,{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.winManager&&window.AetherAppearance);}
async function open(id){await page.evaluate(id=>{if(!os.isModuleEnabled(id))os.toggleModuleEnabled(id);os.openWindow(id);},id);await page.waitForTimeout(450);}
async function close(id){await page.evaluate(id=>winManager.closeWindow(id),id);await page.waitForTimeout(350);}
try {
 await boot();
 await open('devpad');
 await page.locator('#devpad-doc-title').fill('Browser QA.md');
 await page.locator('#devpad-editor').fill('# Persistent document\n\nWritten through the real editor.');
 assert.match(await page.locator('#devpad-preview').textContent(),/Persistent document/);
 await close('devpad');
 await open('focus');
 await page.locator('#focus-task-input').fill('Complete a browser QA session');
 await page.locator('#focus-task-input').press('Enter');
 assert.match(await page.locator('#focus-task-list').textContent(),/Complete a browser QA session/);
 await page.locator('#focus-task-list button').first().click();
 assert.equal(await page.evaluate(()=>os.focusState.tasks[0].done),true);
 await close('focus');
 await open('kanban');
 await page.locator('#kanban-new-title').fill('Ship tested workspace');
 await page.locator('#kanban-new-title').press('Enter');
 assert.equal(await page.evaluate(()=>os.kanbanActiveBoard().cards[0].title),'Ship tested workspace');
 await page.getByRole('button',{name:'Move to In Progress',exact:true}).click();
 assert.equal(await page.locator('[data-card-id]:focus').count(),1);
 await page.getByRole('button',{name:'Delete card: Ship tested workspace',exact:true}).click();
 await page.getByRole('button',{name:'Undo',exact:true}).click();
 assert.equal(await page.evaluate(()=>os.kanbanActiveBoard().cards[0].col),'doing');
 await close('kanban');
 await page.evaluate(()=>AetherAppearance.set('system_appearance','day'));
 await page.reload({waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.winManager);
 assert.deepEqual(await page.evaluate(()=>({mode:document.documentElement.dataset.systemMode,note:os.devpadActiveDoc().title,task:os.focusState.tasks[0].done,card:os.kanbanActiveBoard().cards[0].col})),{mode:'day',note:'Browser QA.md',task:true,card:'doing'});
 console.log('PASS editor preview, focus completion, Kanban move/delete/undo and reload persistence');
 const ids=await page.evaluate(()=>Object.keys(AETHER_MODULE_REGISTRY));
 for(const width of [390,1024]){
  await page.setViewportSize({width,height:844});
  for(const id of ids){
   await open(id);
   const state=await page.evaluate(id=>{const el=document.getElementById('win-'+id),r=el.getBoundingClientRect();return {contained:r.left>=-1&&r.right<=innerWidth+1,document:document.documentElement.scrollWidth<=innerWidth,rendered:!!el.querySelector('.aether-window-body')};},id);
   assert.ok(state.contained&&state.document&&state.rendered,`${id} at ${width}px: ${JSON.stringify(state)}`);
   await close(id);
  }
  console.log(`PASS ${ids.length} app frames at ${width}px (network blocked, WebGL unavailable)`);
 }
 assert.deepEqual(errors,[],'No uncaught browser errors');
} finally { await browser.close(); }
