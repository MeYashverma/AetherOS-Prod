// Real UI documentation captures. Uses a fresh context and demonstration inputs.
// Same optional Playwright environment variables as test-workspaces-browser.mjs.
// Remote requests are blocked; these captures never certify provider availability.
import {mkdirSync} from 'node:fs';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const base=process.env.AETHER_URL||'http://localhost:4174';
mkdirSync('docs/images',{recursive:true});
const b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:JSON.parse(process.env.CHROMIUM_ARGS||'[]')});const p=await b.newPage({viewport:{width:1440,height:960},reducedMotion:'reduce'});await p.route('**/*',r=>new URL(r.request().url()).origin===new URL(base).origin?r.continue():r.abort());await p.addInitScript(()=>{const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/.test(t)?null:get.call(this,t,...a)}});await p.goto(base,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.winManager&&window.AetherAppearance);await p.evaluate(()=>{AetherAppearance.set('system_appearance','night');AetherAppearance.set('glass_clarity','balanced')});await p.waitForTimeout(1200);await p.evaluate(()=>{for(const id of Object.keys(winManager.DOMWindows))winManager.closeWindow(id)});await p.waitForTimeout(700);
await p.screenshot({path:'docs/images/desktop.jpg',type:'jpeg',quality:85});
for(const id of ['focus','kanban','settings','devpad']){await p.evaluate(id=>{if(!os.isModuleEnabled(id))os.toggleModuleEnabled(id);os.openWindow(id)},id);await p.waitForTimeout(700);
if(id==='devpad'){await p.locator('#devpad-doc-title').fill('Project walkthrough.md');await p.locator('#devpad-editor').fill('# A workspace of your own\n\n## Start small\n\nOpen a tool, make something, and save a copy.\n\n- Draft notes in Dev Studio\n- Plan the next step in Kanban\n- Set a focused session\n\nBrowser storage is convenient, but exports are your backup.');}
if(id==='focus'){await p.locator('#focus-task-input').fill('Outline the project walkthrough');await p.locator('#focus-task-input').press('Enter');}
if(id==='kanban'){for(const title of ['Write the getting-started guide','Review keyboard navigation','Capture the desktop walkthrough']){await p.locator('#kanban-new-title').fill(title);await p.locator('#kanban-new-title').press('Enter');}}
await p.locator('#win-'+id).screenshot({path:`docs/images/${id}.jpg`,quality:90});if(id==='focus'){await p.setViewportSize({width:390,height:844});await p.waitForTimeout(300);await p.screenshot({path:'docs/images/focus-mobile.jpg',quality:88});await p.setViewportSize({width:1440,height:960});}await p.evaluate(id=>winManager.closeWindow(id),id);await p.waitForTimeout(400);}
await b.close();
