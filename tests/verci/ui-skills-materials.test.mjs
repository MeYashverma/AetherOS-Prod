import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import postcss from 'postcss';
const read=path=>fs.readFileSync(path,'utf8');
test('appearance owns clarity while design rules preserve glass and explicit reading planes',()=>{
 const design=read('styles/design-system.css');
 assert.doesNotMatch(design,/--adaptive-alpha:/,'No later token silently defeats Clear/Solid');
 const root=postcss.parse(design),bodyRules=[];
 root.walkRules(rule=>{if(rule.parent.type==='root'&&rule.selector==='html[data-system-mode] #window-canvas .os-window>.aether-window-body'){rule.walkDecls('background',decl=>bodyRules.push(decl.value));}});
 assert.deepEqual(bodyRules,['transparent']);
 assert.ok(design.includes('[data-glass-clarity=solid] #window-canvas'));
 assert.ok(design.includes('#gd-reader-wrap[data-reading-theme=system] .books-reader-body'));
 assert.ok(design.includes('--glass-caption:'));assert.ok(design.includes('--reading-caption:'));
});
test('shared authored hover treatments are gated without hiding keyboard selection',()=>{
 for(const path of ['styles/system-glass.css','styles/design-system.css','styles/remaining-app-workspaces.css']){
  const root=postcss.parse(read(path));root.walkRules(rule=>{
   if(!rule.selector.includes(':hover'))return;
   let guarded=false;for(let p=rule.parent;p;p=p.parent)if(p.type==='atrule'&&/hover\s*:\s*hover/.test(p.params))guarded=true;
   assert.equal(guarded,true,`${path}: ${rule.selector}`);
  });
 }
 const root=postcss.parse(read('styles/system-glass.css'));let selected=false;
 root.walkRules(rule=>{if(rule.selector==='.cmd-item.cmd-selected'){selected=true;assert.equal(rule.parent.type,'root');}});
 assert.ok(selected);assert.ok(read('tailwind.config.cjs').includes('hoverOnlyWhenSupported: true'));
});
