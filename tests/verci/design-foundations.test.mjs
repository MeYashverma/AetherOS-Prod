import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { JSDOM } from 'jsdom';
const read = path => fs.readFileSync(path, 'utf8');

test('desktop boot libraries are pinned local files and precached', () => {
  const html = read('index.html'), sw = read('sw.js');
  assert.doesNotMatch(html, /<script[^>]+src="https:\/\//);
  assert.doesNotMatch(html, /cdn\.tailwindcss\.com|lucide@latest/);
  const scripts = [...html.matchAll(/<script[^>]+src="(assets\/vendor\/[^"]+)"/g)].map(m => m[1]);
  assert.equal(scripts.length, 5);
  for (const path of [...scripts, 'styles/utilities.css', 'styles/design-system.css']) {
    assert.ok(fs.statSync(path).size > 0, path);
    assert.ok(sw.includes(path), `precache ${path}`);
  }
  assert.ok(html.indexOf('styles/design-system.css') > html.indexOf('styles/music-glass.css'));
});

test('ambient WebGL failure degrades to CSS instead of aborting desktop boot', () => {
  const container = { dataset: {} };
  const warnings = [];
  const context = {
    document: { getElementById: () => container }, window: { innerWidth: 800, innerHeight: 600 },
    THREE: { Scene: class {}, PerspectiveCamera: class {}, WebGLRenderer: class { constructor() { throw Error('GPU unavailable'); } } },
    console: { warn: (...args) => warnings.push(args) },
  };
  vm.createContext(context);
  vm.runInContext(read('src/engines/ambient-engines.js') + '\nthis.background = new BackgroundEngine();', context);
  assert.equal(context.background.isRendering, false);
  assert.equal(container.dataset.unavailable, 'webgl');
  assert.equal(warnings.length, 1);
});

test('launcher offers independently keyboard-operable launch and pin actions', () => {
  const dom = new JSDOM('<div id="finder-grid"></div>', { runScripts: 'outside-only' });
  const w = dom.window;
  w.os = {}; w.extendOS = defs => Object.assign(w.os, defs);
  w.SystemState = { windows: {} }; w.lucide = { createIcons() {} };
  w.eval(read('src/modules/shell-and-theme.js'));
  w.os.finderModules = [{ id: 'weather', label: 'Weather', icon: 'cloud', category: 'Workspace' }];
  w.os.finderExtraActions = []; w.os.getPinnedDock = () => []; w.os.isModuleEnabled = () => true;
  w.os.renderFinderGrid();
  const launch = w.document.querySelector('.finder-launch'), pin = w.document.querySelector('.finder-pin-btn');
  assert.equal(launch.tagName, 'BUTTON');
  assert.equal(launch.getAttribute('aria-label'), 'Open Weather');
  assert.equal(pin.getAttribute('aria-label'), 'Pin Weather to Dock');
  assert.equal(launch.contains(pin), false);
  assert.equal(w.document.querySelector('.finder-app-item').hasAttribute('onclick'), false);
  w.os.renderFinderGrid('no-match');
  assert.match(w.document.getElementById('finder-grid').textContent, /No active modules match/);
  dom.window.close();
});

function luminance(hex) {
  const rgb = hex.match(/[a-f\d]{2}/gi).map(n => parseInt(n, 16) / 255).map(n => n <= .04045 ? n / 12.92 : ((n + .055) / 1.055) ** 2.4);
  return rgb[0] * .2126 + rgb[1] * .7152 + rgb[2] * .0722;
}
test('shared opaque reading-plane text tokens meet AA in day and night', () => {
  for (const [bg, fg] of [['090a0c', 'f1f3f5'], ['090a0c', 'a5adb7'], ['f7f8fa', '19212b'], ['f7f8fa', '526070']]) {
    const values = [luminance(bg), luminance(fg)].sort((a,b) => b-a);
    assert.ok((values[0] + .05) / (values[1] + .05) >= 4.5, `${fg} on ${bg}`);
  }
  const css = read('styles/design-system.css');
  for (const token of ['>.aether-window-body', 'prefers-reduced-motion', 'forced-colors', 'pointer:coarse', ':focus-visible']) assert.ok(css.includes(token));
});

test('own favicon and installation identity replace borrowed boot branding', () => {
  const html = read('index.html'), manifest = JSON.parse(read('manifest.json'));
  assert.doesNotMatch(html, /M318\.7 268\.7/);
  assert.ok(manifest.icons.every(icon => icon.src === 'assets/aether-mark.svg'));
  assert.ok(fs.existsSync('assets/aether-mark.svg'));
});

test('ISS renderer failure provides an honest retry state without destroying telemetry', () => {
  const dom = new JSDOM('<div id="iss-render-surface"></div><output id="t-lat">--</output>', { runScripts: 'outside-only' });
  const w = dom.window;
  w.os = {}; w.extendOS = defs => Object.assign(w.os, defs);
  w.THREE = { WebGLRenderer: class { constructor() { throw Error('GPU blocked'); } } };
  w.eval(read('src/modules/space-and-weather.js'));
  w.os._issInitThree();
  assert.equal(w.document.querySelector('#iss-canvas'), null);
  assert.match(w.document.querySelector('[role=status]').textContent, /3D view unavailable/);
  assert.ok(w.document.getElementById('t-lat'));
  const retry = w.document.querySelector('button');
  let calls = 0; w.os._issInitThree = () => calls++;
  retry.click(); assert.equal(calls, 1);
  dom.window.close();
});
