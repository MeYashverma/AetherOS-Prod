import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {JSDOM} from 'jsdom';
const read=p=>fs.readFileSync(p,'utf8');
function setup(id,stored){
 const dom=new JSDOM('',{runScripts:'outside-only',url:'https://aether.test'}),w=dom.window;w.os={};w.WindowContents={};w.extendOS=x=>Object.assign(w.os,x);w.SystemState={settings:{}};w.TextEncoder=TextEncoder;
 if(stored!==undefined)w.localStorage.setItem('AetherOS_Manga_List',stored);
 w.eval(read('src/ui/split-view-navigation.js'));w.eval(read('src/ui/templates/media-space-templates.js'));
 w.eval(read('src/modules/anime-and-tv.js'));w.eval(read('src/modules/live-world-and-science-apis.js'));
 w.document.body.innerHTML=w.WindowContents[id];return {w,dom,os:w.os};
}
const item={mal_id:1,title:'One',url:'https://myanimelist.net/manga/1',images:{jpg:{image_url:'javascript:alert(1)'}},synopsis:'<img src=x onerror=alert(1)>'};
test('catalog renders provider text as text, rejects unsafe artwork and focuses selected details',async()=>{
 const {w,dom,os}=setup('anime');os._fetchJson=async url=>({data:url.includes('/full')?item:url.includes('/episodes')?[]:url.includes('/streaming')?[{url:'javascript:alert(1)',name:'Bad'}]:[item]});
 await os.animeTrending();assert.equal(w.document.querySelector('#anime-results img').hasAttribute('src'),false);
 await os.animeOpen(1);assert.equal(w.document.activeElement.id,'anime-detail');assert.match(w.document.querySelector('.catalog-synopsis').textContent,/<img/);assert.equal(w.document.querySelector('#anime-detail a[href^="javascript:"]'),null);
 os.catalogSetView('anime','list');assert.equal(w.document.activeElement.dataset.catalogId,'1');dom.window.close();
});
test('trailer embeds accept only validated YouTube embed paths',()=>{
 const {w,dom,os}=setup('anime');const player=w.document.createElement('div');player.id='anime-player';w.document.body.append(player);
 for(const url of ['javascript:alert(1)','https://evil.test/embed/abcdefghijk','https://www.youtube.com/watch?v=abcdefghijk'])os.animePlayTrailer(url);assert.equal(player.children.length,0);
 os.animePlayTrailer('https://www.youtube.com/embed/abcdefghijk');assert.equal(player.querySelector('iframe').title,'Anime trailer on YouTube');assert.match(player.querySelector('iframe').src,/youtube-nocookie/);dom.window.close();
});
test('malformed saved manga recovers visibly without silently overwriting original storage',()=>{
 const raw='{"broken":true}',{w,dom,os}=setup('manga',raw);os.mangaRenderList();assert.match(w.document.getElementById('manga-status').textContent,/could not be restored/);assert.equal(w.localStorage.getItem('AetherOS_Manga_List'),raw);dom.window.close();
});
test('saved manga supports session-only storage and removes without losing focus',()=>{
 const {w,dom,os}=setup('manga');Object.defineProperty(w,'localStorage',{get(){throw Error('denied');}});os.mangaAdd(item);os.mangaRenderList();assert.match(w.document.getElementById('manga-status').textContent,/Session-only/);assert.equal(w.document.querySelectorAll('.catalog-result').length,1);os.mangaRemove(0);assert.equal(w.document.activeElement.id,'manga-results');dom.window.close();
});
test('late manga chapter lookup cannot update a detached title panel',async()=>{
 const {w,dom,os}=setup('manga');os._fetchJson=async()=>({data:item});await os.mangaOpen(1);let resolve;os._fetchJson=()=>new Promise(r=>resolve=r);const old=w.document.getElementById('mangadex-panel'),request=os.mangaDexResolve('One');old.remove();resolve({data:[{id:'12345678-1234-1234-1234-123456789abc'}]});await request;assert.match(old.textContent,/Finding English chapters/);dom.window.close();
});
test('country profile preserves zero coordinates, unknown numbers and enables export only after selection',async()=>{
 const {w,dom,os}=setup('worldfactbook');assert.equal(w.document.getElementById('wfb-export').disabled,true);
 os.wfbState.all=[{cca3:'AAA',cca2:'AA',name:{common:"A 'quoted' country"},latlng:[0,0]}];w.fetch=async()=>({ok:true,json:async()=>[{},[]]});let coords;os.geoJump=(...args)=>coords=args;await os.wfbSelect('AAA');
 assert.equal(w.document.getElementById('wfb-export').disabled,false);assert.match(w.document.querySelector('.country-facts').textContent,/Not listed/);
 [...w.document.querySelectorAll('button')].find(b=>b.textContent==='Open in Atlas').click();assert.deepEqual(coords,[0,0,"A 'quoted' country"]);dom.window.close();
});
test('rebuilt apps own one toolbar rather than inheriting duplicate fleet toolbars',()=>{
 for(const id of ['anime','manga','worldfactbook']){const {w,dom}=setup(id);w.eval(read('src/ui/remaining-app-workspaces.js'));const frame=w.document.createElement('div');frame.innerHTML='<header></header><main>'+w.document.body.innerHTML+'</main>';w.document.body.replaceChildren(frame);w.AetherFleetWorkspaces.mount(frame,id);assert.equal(frame.querySelector('.fleet-tools'),null);assert.equal(frame.querySelectorAll('[data-app-design="2"]').length,1);dom.window.close();}
});
