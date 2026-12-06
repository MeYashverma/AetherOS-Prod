import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {JSDOM} from 'jsdom';
function setup(){
 const dom=new JSDOM('<div id="root" data-pane="list"><button data-pane-target="list" aria-pressed="true"></button><button data-pane-target="reader" aria-pressed="false"></button><section id="list" tabindex="0"><button aria-current="true">Selected result</button></section><section id="reader" tabindex="0">Keep this text</section></div>',{runScripts:'outside-only'});
 dom.window.eval(fs.readFileSync('src/ui/split-view-navigation.js','utf8'));return dom;
}
test('split views preserve reader content and move focus to the requested pane',()=>{
 const dom=setup(),w=dom.window,reader=w.document.getElementById('reader');
 assert.equal(w.AetherSplitView.show('root','reader','reader'),true);
 assert.equal(w.document.activeElement,reader);assert.equal(reader.textContent,'Keep this text');
 assert.equal(w.document.querySelector('[data-pane-target=reader]').getAttribute('aria-pressed'),'true');
 assert.equal(w.document.querySelector('[data-pane-target=list]').getAttribute('aria-pressed'),'false');dom.window.close();
});
test('returning to results restores the selected item, without selector interpolation',()=>{
 const dom=setup(),w=dom.window;w.AetherSplitView.show('root','list','list');
 assert.equal(w.document.activeElement.textContent,'Selected result');dom.window.close();
});
test('unknown roots and views do not mutate pane state',()=>{
 const dom=setup(),w=dom.window;assert.equal(w.AetherSplitView.show('missing','list'),false);assert.equal(w.AetherSplitView.show('root','unknown'),false);assert.equal(w.document.getElementById('root').dataset.pane,'list');dom.window.close();
});
