// Controlled-fixture interaction checks, not certification of remote providers.
// Uses the same optional Playwright environment variables as test-workspaces-browser.mjs.
import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:JSON.parse(process.env.CHROMIUM_ARGS||'[]')});
const base=process.env.AETHER_URL||'http://localhost:4174';
const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
const errors=[];page.on('pageerror',error=>errors.push(error.message));
await page.route('**/*',route=>new URL(route.request().url()).origin===new URL(base).origin?route.continue():route.abort());
await page.addInitScript(()=>{const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){return /webgl/.test(type)?null:get.call(this,type,...args);};});
async function open(id){await page.evaluate(id=>{if(!os.isModuleEnabled(id))os.toggleModuleEnabled(id);os.openWindow(id);},id);await page.waitForTimeout(450);}
async function close(id){await page.evaluate(id=>winManager.closeWindow(id),id);await page.waitForTimeout(350);}
async function visible(selector){const result=await page.locator(selector).evaluate(el=>{const r=el.getBoundingClientRect();return {height:r.height,width:r.width,bottom:r.bottom,right:r.right};});assert.ok(result.height>50,selector+' usable height');assert.ok(result.bottom<=844&&result.right<=390,selector+' stays in viewport');}
try{
 await page.goto(base,{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.AetherSplitView&&window.winManager);
 await open('gutendex');
 await page.evaluate(()=>{os.gdState.searchID++;os.gdState.books=[{id:123,title:'Fixture book',authors:[{name:'Test author'}],formats:{}}];os.gdRenderShelf();os.gdRequest=async()=>('Fixture reading text.\n').repeat(400);});
 await page.getByRole('button',{name:/Fixture book/}).click();
 assert.equal(await page.locator('#gd-root').getAttribute('data-pane'),'reader');await visible('#gd-reader-body');assert.equal(await page.evaluate(()=>document.activeElement.id),'gd-reader-body');
 await page.getByRole('button',{name:'Catalog',exact:true}).click();assert.equal(await page.evaluate(()=>document.activeElement.dataset.bookId),'123');
 await page.getByRole('button',{name:'Reader & local files',exact:true}).click();
 await page.locator('.books-import input').setInputFiles({name:'local.txt',mimeType:'text/plain',buffer:Buffer.from('Local fixture imported through the file control.')});
 await page.waitForFunction(()=>document.querySelector('#gd-reader-body').textContent.includes('Local fixture'));await close('gutendex');
 await open('feed');
 await page.evaluate(()=>{os.feedDispose();os._feedItems=[{id:'fixture',cat:'devto',source:'DEV',title:'Fixture story',subtitle:'A controlled summary',link:'https://dev.to/fixture'}];os._feedSourceFilter='all';os._feedSearchQuery='';os._feedUnreadOnly=false;os.feedRenderList();});
 await page.locator('.news-bookmark').focus();await page.keyboard.press('Enter');assert.equal(await page.evaluate(()=>document.activeElement.className),'news-bookmark');
 await page.locator('.news-story-open').click();await visible('#feed-reader-pane');assert.equal(await page.evaluate(()=>document.activeElement.id),'feed-reader-pane');
 await page.getByRole('button',{name:'Stories',exact:true}).click();assert.equal(await page.evaluate(()=>document.activeElement.dataset.storyId),'fixture');await close('feed');
 await open('ossradar');
 await page.evaluate(()=>{os.ossState.searchID++;os.ossState.readID++;os.ossState.repos=[{full_name:'fixture/project',description:'Controlled repository'}];os.ossRenderRepoList();os.ossRequest=async path=>path.includes('readme.txt')?{type:'file',encoding:'base64',size:14,content:btoa('Fixture source')}:[{type:'file',name:'readme.txt',path:'readme.txt'}];});
 await page.locator('.oss-repo-card').click();await page.getByRole('button',{name:'readme.txt',exact:true}).click();await page.waitForFunction(()=>document.querySelector('#oss-code-viewer').textContent==='Fixture source');await visible('#oss-code-viewer');assert.equal(await page.evaluate(()=>document.activeElement.id),'oss-code-viewer');
 await page.locator('#oss-root').getByRole('button',{name:'Files',exact:true}).click();await visible('#oss-file-tree');
 await page.setViewportSize({width:1440,height:900});await page.evaluate(()=>{const win=document.getElementById('win-ossradar');win.style.width='1100px';win.style.left='40px';});await page.waitForTimeout(250);assert.equal(await page.locator('#oss-repo-list').isVisible(),true);assert.equal(await page.locator('#oss-code-viewer').isVisible(),true);
 assert.deepEqual(errors,[]);console.log('PASS Books catalog / reader / local import; News save / focus / reader return; GitHub repository / files / source; narrow-window reachability and desktop simultaneous panes. Controlled fixtures; remote providers blocked.');
}finally{await browser.close();}
