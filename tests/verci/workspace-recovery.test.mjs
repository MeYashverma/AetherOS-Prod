import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { JSDOM } from 'jsdom';
function setup(file,key,value){
 const dom=new JSDOM('',{runScripts:'outside-only',url:'https://aether.test'}),w=dom.window;
 w.os={};w.extendOS=defs=>Object.assign(w.os,defs);w.localStorage.setItem(key,JSON.stringify(value));
 w.eval(fs.readFileSync(file,'utf8'));return {w,dom,os:w.os};
}
test('malformed stored Focus objectives recover without mutating their original storage',()=>{
 const key='AetherOS_Focus_v1',value={tasks:{bad:1},volumes:null};
 const {w,dom,os}=setup('src/modules/focus-and-devpad.js',key,value);
 w.document.body.innerHTML=w.WindowContents.focus;os.initFocusStudio();
 assert.equal(os.focusState.tasks.length,0);assert.match(w.document.getElementById('focus-save-status').textContent,/could not be restored/);
 assert.equal(w.localStorage.getItem(key),JSON.stringify(value));dom.window.close();
});
test('Focus restores valid tasks while bounding volumes and rejecting injected IDs',()=>{
 let x=setup('src/modules/focus-and-devpad.js','AetherOS_Focus_v1',{tasks:[{id:'ft-1',text:'Read',done:false}],volumes:{rain:9,brown:-3},sessionsCompleted:-1});
 assert.equal(x.os.focusState.volumes.rain,1);assert.equal(x.os.focusState.volumes.brown,0);assert.equal(x.os.focusState.sessionsCompleted,0);x.dom.window.close();
 x=setup('src/modules/focus-and-devpad.js','AetherOS_Focus_v1',{tasks:[{id:"');alert(1)//",text:'bad',done:false}]});assert.equal(x.os.focusState.tasks.length,0);x.dom.window.close();
});
test('Dev Studio rejects malformed documents and preserves valid content and codec preference',()=>{
 let x=setup('src/modules/focus-and-devpad.js','AetherOS_DevPad_v1',{tabs:[null]});
 x.w.document.body.innerHTML=x.w.WindowContents.devpad;x.os.initDevPad();assert.match(x.w.document.getElementById('devpad-save-status').textContent,/could not be restored/);x.dom.window.close();
 x=setup('src/modules/focus-and-devpad.js','AetherOS_DevPad_v1',{tabs:[{id:'doc-1',title:'Draft',content:'# A note'}],activeTabId:'missing',layout:'bad',suite:'devtools',activeTool:'codec'});
 assert.equal(x.os.devpadActiveDoc().content,'# A note');assert.equal(x.os.devpadState.layout,'split');assert.equal(x.os.devpadState.activeTool,'codec');assert.equal(x.os.devpadState.activeTabId,'doc-1');x.dom.window.close();
});
test('Kanban rejects invalid card structure, columns, duplicates and executable IDs',()=>{
 const duplicate={id:'c1',title:'Task',col:'todo',tag:'Feature'};
 for(const cards of [[duplicate,duplicate],[null],[{id:'c1',title:'Task',col:'unknown',tag:'Feature'}],[{id:"x'",title:'Task',col:'todo',tag:'Feature'}]]){
 const key='AetherOS_Kanban_v1',value={boards:[{id:'b1',name:'Work',cards}]};const {w,dom,os}=setup('src/modules/power-tools.js',key,value);
 w.document.body.innerHTML=w.WindowContents.kanban;os.initKanban();assert.equal(os.kanbanActiveBoard().cards.length,0);assert.match(w.document.getElementById('kanban-save-status').textContent,/could not be restored/);assert.equal(w.localStorage.getItem(key),JSON.stringify(value));dom.window.close();}
});

test('a successful replacement save clears stale recovery warnings on reopen',()=>{
 const {w,dom,os}=setup('src/modules/focus-and-devpad.js','AetherOS_DevPad_v1',{tabs:[null]});
 w.document.body.innerHTML=w.WindowContents.devpad;os.initDevPad();assert.match(w.document.getElementById('devpad-save-status').textContent,/could not/);
 assert.equal(os.saveDevPadState(),true);os.initDevPad();assert.doesNotMatch(w.document.getElementById('devpad-save-status').textContent,/could not/);dom.window.close();
});
