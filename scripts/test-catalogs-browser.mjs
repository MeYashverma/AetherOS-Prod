// Native app redesign QA with controlled provider fixtures; never shipped app data.
import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:JSON.parse(process.env.CHROMIUM_ARGS||'[]')});
const base=process.env.AETHER_URL||'http://localhost:4174';
const anime={mal_id:11,title:'Test series',title_japanese:'Series alternate title',type:'TV',score:8.1,episodes:12,rank:25,year:2024,status:'Finished airing',synopsis:'A fixture synopsis used only in browser tests.',url:'https://myanimelist.net/anime/11',genres:[{name:'Adventure'}]};
const manga={...anime,mal_id:12,title:'Test manga',type:'Manga',chapters:40,volumes:5,url:'https://myanimelist.net/manga/12'};
const country=(cca3,cca2,name,capital)=>({cca3,cca2,name:{common:name,official:name},capital:[capital],region:'Asia',population:1230000,area:23000,currencies:{INR:{symbol:'₹'}},languages:{en:'English'},latlng:[0,0],borders:cca3==='IND'?['NPL']:['IND']});
const errors=[];
async function setup(width){
 const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});page.on('pageerror',error=>errors.push(error.message));
 await page.route('**/*',route=>{const url=new URL(route.request().url());if(url.origin===new URL(base).origin)return route.continue();let body;
  if(url.hostname==='api.jikan.moe')body={data:url.pathname.includes('/full')?(url.pathname.includes('/manga/')?manga:anime):url.pathname.includes('/episodes')?[{mal_id:1,title:'First episode'}]:url.pathname.includes('/streaming')?[{name:'Official provider',url:'https://example.com/watch'}]:[url.pathname.includes('manga')?manga:anime]};
  if(url.hostname==='restcountries.com')body=[country('IND','IN','India','New Delhi'),country('NPL','NP','Nepal','Kathmandu')];
  if(url.hostname==='api.frankfurter.app')body={date:'2026-11-20',rates:{INR:83}};
  if(url.hostname==='api.worldbank.org')body=[{},[{date:'2024',value:222000000000},{date:'2023',value:200000000000}]];
  return body?route.fulfill({contentType:'application/json',body:JSON.stringify(body)}):route.abort();
 });
 await page.addInitScript(()=>{const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){return /webgl/.test(type)?null:get.call(this,type,...args);};});
 await page.goto(base,{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.winManager&&window.AetherAppearance);return page;
}
async function open(page,id){await page.evaluate(id=>{if(!os.isModuleEnabled(id))os.toggleModuleEnabled(id);os.openWindow(id);},id);await page.waitForTimeout(450);}
async function close(page,id){await page.evaluate(id=>winManager.closeWindow(id),id);await page.waitForTimeout(350);}
async function screenshot(page,id,width){if(process.env.CATALOG_SCREENSHOTS)await page.screenshot({path:`${process.env.CATALOG_SCREENSHOTS}/${id}-${width}.png`});}
async function reachable(page,selector,width){const rect=await page.locator(selector).evaluate(el=>{const r=el.getBoundingClientRect();return {height:r.height,left:r.left,right:r.right,bottom:r.bottom};});assert.ok(rect.height>100&&rect.left>=0&&rect.right<=width&&rect.bottom<=900,JSON.stringify(rect));}
try{
 for(const width of [390,1280]){
  const page=await setup(width);
  await open(page,'anime');await page.locator('#anime-results .catalog-result-open').click();await page.locator('#anime-detail h2').waitFor();assert.equal(await page.locator('#anime-detail h2').textContent(),'Test series');await reachable(page,'#anime-detail',width);assert.equal(await page.evaluate(()=>document.activeElement.id),'anime-detail');await screenshot(page,'anime',width);
  if(width===390){await page.getByRole('button',{name:'Browse',exact:true}).click();assert.equal(await page.evaluate(()=>document.activeElement.dataset.catalogId),'11');}
  await page.locator('#anime-search').fill('test');await page.locator('#anime-search').press('Enter');await page.locator('#anime-results .catalog-result-open').waitFor();assert.equal(await page.locator('#anime-player iframe').count(),0);await close(page,'anime');
  await open(page,'manga');await page.locator('#manga-results .catalog-result-open').click();await page.getByRole('button',{name:'Save to reading list',exact:true}).click();if(width===390)await page.locator('#manga-root').getByRole('button',{name:'Browse',exact:true}).click();await page.getByRole('button',{name:/Reading list/}).click();assert.equal(await page.locator('#manga-results .catalog-result').count(),1);await page.locator('#manga-results .catalog-result-open').click();await page.getByRole('button',{name:'In reading list',exact:true}).waitFor();await reachable(page,'#manga-detail',width);await screenshot(page,'manga',width);
  await page.reload({waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.winManager);await open(page,'manga');await page.locator('#manga-results .catalog-result').waitFor();assert.equal(await page.locator('#manga-results .catalog-result').count(),1);await page.locator('#manga-results').getByRole('button',{name:'Remove',exact:true}).click();assert.match(await page.locator('#manga-results').textContent(),/empty/);await close(page,'manga');
  await open(page,'worldfactbook');await page.locator('#wfb-search').fill('Kathmandu');await page.locator('[data-country=NPL]').click();await page.waitForFunction(()=>document.querySelector('#wfb-gdp-bars').textContent.includes('222B'));assert.equal(await page.locator('#wfb-detail h2').textContent(),'Nepal');await reachable(page,'#wfb-detail',width);await screenshot(page,'worldfactbook',width);
  await page.getByRole('button',{name:'India',exact:true}).click();assert.equal(await page.locator('#wfb-detail h2').textContent(),'India');await page.waitForFunction(()=>document.querySelectorAll('.country-gdp-row').length===2);await close(page,'worldfactbook');await page.close();console.log('PASS catalog search/selection, Manga save/reload/remove, country filter/neighbors/GDP at '+width+'px');
 }
 assert.deepEqual(errors,[]);console.log('PASS no uncaught errors; controlled fixtures, blocked other remote traffic, no WebGL. No live-provider certification.');
}finally{await browser.close();}
