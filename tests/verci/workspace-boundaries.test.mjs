import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { JSDOM } from 'jsdom';
const read=p=>fs.readFileSync(p,'utf8');
const card={id:'wb1',type:'text',title:'Note',x:0,y:0,width:300,height:200,data:{text:'Keep this note'}};
function board(){const dom=new JSDOM('<main></main>',{url:'https://aether.test',runScripts:'outside-only'});dom.window.eval(read('src/engines/wikiboard-engine.js'));return {dom,w:dom.window,engine:new dom.window.WikiBoardEngine()};}
test('WikiBoard validates the entire import before changing current cards',()=>{
 const {dom,engine}=board();engine.cards.set('wb9',{...card,id:'wb9'});
 for(const data of [{cards:[card,null]},{cards:[card,card]},{cards:[{...card,x:Infinity}]},{cards:[card],zoom:0},{cards:[card],connections:[{from:'wb1',to:'missing'}]},{cards:[{...card,type:'image',data:{url:'javascript:alert(1)'}}]}])assert.throws(()=>engine.validateBoard(data));
 assert.equal(engine.cards.size,1);assert.ok(engine.cards.has('wb9'));
 const valid=engine.validateBoard({cards:[card],nextId:1});assert.equal(valid.nextId,2);assert.equal(valid.zoom,1);dom.window.close();
});
test('WikiBoard media rendering escapes attributes and rejects executable or unexpected embeds',()=>{
 const {dom,w,engine}=board();
 assert.equal(engine._mediaURL(undefined,'image'),'');
 assert.equal(engine._mediaURL('','image'),'');
 assert.equal(engine._mediaURL('javascript:alert(1)','image'),'');
 assert.equal(engine._mediaURL('data:image/svg+xml,<svg onload=alert(1)>','image'),'');
 assert.equal(engine._mediaURL('https://evil.test/embed/abcdefghijk','youtube'),'');
 assert.match(engine._mediaURL('https://www.youtube.com/embed/abcdefghijk','youtube'),/youtube\.com/);
 engine.canvasLayer=w.document.querySelector('main');engine._restoreCard({...card,type:'image',data:{url:'https://example.test/" onerror="alert(1)'},title:'" onload="alert(2)'});
 assert.equal(w.document.querySelector('img').hasAttribute('onerror'),false);assert.equal(w.document.querySelector('img').hasAttribute('onload'),false);dom.window.close();
});
test('ISS late position response after close cannot restart polling or mutate status',async()=>{
 const dom=new JSDOM('<div id="iss-content"></div>',{url:'https://aether.test',runScripts:'outside-only'}),w=dom.window;
 w.os={};w.extendOS=defs=>Object.assign(w.os,defs);w.eval(read('src/modules/space-and-weather.js'));w.eval(read('src/modules/radar-and-optics.js'));
 let resolve;w.os._fetchJson=()=>new Promise(r=>resolve=r);w.os._issInit=()=>{};
 const pending=w.os.initISS();w.os.killISS();resolve({latitude:1,longitude:2,altitude:400,velocity:27000});await pending;
 assert.ok(w.os._issTimer == null);assert.ok(w.os._iss3d == null);dom.window.close();
});
