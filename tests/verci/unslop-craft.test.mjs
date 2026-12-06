import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {JSDOM} from 'jsdom';
const read=path=>fs.readFileSync(path,'utf8');
test('Focus mixer exposes named volume sliders and toggle state without starting audio',()=>{
 const dom=new JSDOM('',{runScripts:'outside-only',url:'https://aether.test'}),w=dom.window;
 w.os={};w.extendOS=defs=>Object.assign(w.os,defs);w.eval(read('src/modules/focus-and-devpad.js'));
 w.document.body.innerHTML=w.WindowContents.focus;w.os.initFocusStudio();
 const sliders=[...w.document.querySelectorAll('#focus-sound-channels input[type=range]')];
 assert.equal(sliders.length,4);assert.equal(new Set(sliders.map(el=>el.getAttribute('aria-label'))).size,4);
 for(const slider of sliders){assert.match(slider.getAttribute('aria-label'),/volume$/);assert.equal(slider.min,'0');assert.equal(slider.max,'100');}
 for(const toggle of w.document.querySelectorAll('#focus-sound-channels .os-switch'))assert.equal(toggle.getAttribute('aria-pressed'),'false');
 assert.equal(w.document.querySelector('h2').textContent,'Focus session');assert.equal(w.document.querySelector('.studio-eyebrow'),null);dom.window.close();
});
test('craft rules preserve Webamp slider ownership, system-color escape hatch and named control scope',()=>{
 const css=read('styles/design-system.css');
 assert.ok(css.includes('input[type=range]:not(#webamp input)::-webkit-slider-runnable-track'));
 assert.ok(css.includes('input[type=range]:not(#webamp input)::-moz-range-track'));
 assert.ok(css.includes('forced-color-adjust:auto'));
 assert.ok(css.includes('.os-switch::before'));
 assert.ok(css.includes('--aether-control-radius:8px'));
 assert.ok(css.includes('heydamir/unslop by Damir Sokolovsky, CC BY 4.0'));
});
