// Optional Playwright material/state checks. Same environment as test-workspaces-browser.mjs.
import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:JSON.parse(process.env.CHROMIUM_ARGS||'[]')});
const base=process.env.AETHER_URL||'http://localhost:4174';
const errors=[];
async function setup(options={},reducedTransparency=false){
 const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce',...options});
 page.setDefaultNavigationTimeout(60000);
 page.on('pageerror',error=>errors.push(error.message));
 await page.route('**/*',route=>new URL(route.request().url()).origin===new URL(base).origin?route.continue():route.abort());
 await page.addInitScript(()=>{const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){return /webgl/.test(type)?null:get.call(this,type,...args);};});
 if(reducedTransparency)await page.addInitScript(()=>{const match=window.matchMedia.bind(window);window.matchMedia=query=>query==='(prefers-reduced-transparency: reduce)'?{matches:true,media:query,addEventListener(){},removeEventListener(){}}:match(query);});
 await page.goto(base,{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.winManager&&window.AetherAppearance);return page;
}
function luminance(color){const channels=color.match(/[\d.]+/g).slice(0,3).map(Number).map(value=>{const n=value/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4;});return channels[0]*.2126+channels[1]*.7152+channels[2]*.0722;}
const alpha=color=>color.startsWith('rgba')?Number(color.slice(color.lastIndexOf(',')+1,-1)):1;
try{
 const page=await setup();await page.evaluate(()=>os.openWindow('settings'));await page.waitForTimeout(450);
 await page.locator('#settings-tab-list').getByRole('button',{name:'Appearance',exact:true}).click();
 for(const mode of ['night','day']){
  await page.getByRole('combobox',{name:'System appearance',exact:true}).selectOption(mode);
  const values={};
  for(const clarity of ['clear','balanced','solid']){
   await page.getByRole('combobox',{name:'Glass clarity',exact:true}).selectOption(clarity);await page.waitForTimeout(150);
   const paint=await page.evaluate(()=>{const frame=document.getElementById('win-settings'),css=getComputedStyle(frame);return {fill:css.backgroundColor,blur:css.backdropFilter,body:getComputedStyle(frame.querySelector('.aether-window-body')).backgroundColor,header:getComputedStyle(frame.querySelector('.window-header')).backgroundColor,opacity:css.opacity};});
   assert.equal(paint.opacity,'1','Never fade whole-window text');assert.equal(alpha(paint.body),0,'No opaque full-size inner rectangle');
   values[clarity]=alpha(paint.fill);
   if(clarity==='solid'){assert.equal(values[clarity],1);assert.equal(paint.blur,'none');}
   else {assert.ok(values[clarity]>0&&values[clarity]<1);assert.match(paint.blur,/blur/);assert.ok(alpha(paint.header)<1);}
  }
  assert.ok(values.clear<values.balanced&&values.balanced<values.solid,mode+' clarity changes actual paint');
 }
 await page.getByRole('combobox',{name:'Glass clarity',exact:true}).selectOption('clear');await page.reload({waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.winManager);
 assert.equal(await page.evaluate(()=>document.documentElement.dataset.glassClarity),'clear');
 await page.evaluate(()=>{if(!os.isModuleEnabled('gutendex'))os.toggleModuleEnabled('gutendex');os.openWindow('gutendex');});await page.waitForTimeout(450);
 const reader=await page.locator('#gd-reader-body').evaluate(el=>({fill:getComputedStyle(el).backgroundColor,color:getComputedStyle(el).color}));assert.equal(alpha(reader.fill),1,'Text surface stays opaque within glass');
 const pair=[luminance(reader.fill),luminance(reader.color)].sort((a,b)=>b-a),contrast=(pair[0]+.05)/(pair[1]+.05);assert.ok(contrast>=4.5);
 console.log('Reading-plane pair (computed, not whole-app contrast certification):',reader,'contrast',contrast.toFixed(2)+':1');
 await page.emulateMedia({forcedColors:'active'});
 assert.equal(await page.locator('#win-gutendex').evaluate(el=>getComputedStyle(el).backdropFilter),'none');
 assert.equal(await page.locator('#gd-reader-body').evaluate(el=>getComputedStyle(el).backgroundColor),await page.evaluate(()=>{const probe=document.createElement('div');probe.style.background='Canvas';document.body.append(probe);const value=getComputedStyle(probe).backgroundColor;probe.remove();return value;}));
 await page.close();
 const touch=await setup({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 await touch.evaluate(()=>os.openWindow('focus'));await touch.waitForTimeout(450);
 assert.equal(await touch.evaluate(()=>matchMedia('(hover:hover)').matches),false);
 const button=touch.locator('#focus-studio-root .os-seg-btn').nth(1);const before=await button.evaluate(el=>getComputedStyle(el).backgroundColor);await button.tap();
 assert.equal(await button.evaluate(el=>el.classList.contains('active')),true,'Selected state survives hover guards');
 const inactive=touch.locator('#focus-studio-root .os-seg-btn').nth(2);const initial=await inactive.evaluate(el=>getComputedStyle(el).backgroundColor);await inactive.dispatchEvent('mouseover');assert.equal(await inactive.evaluate(el=>getComputedStyle(el).backgroundColor),initial);
 assert.ok(before);await touch.close();
 const reduced=await setup({},true);await reduced.evaluate(()=>{AetherAppearance.set('glass_clarity','clear');os.openWindow('settings');});await reduced.waitForTimeout(450);
 assert.deepEqual(await reduced.evaluate(()=>({preference:SystemState.settings.glass_clarity,effective:document.documentElement.dataset.glassClarity,blur:getComputedStyle(document.getElementById('win-settings')).backdropFilter})),{preference:'clear',effective:'solid',blur:'none'});await reduced.close();
 assert.deepEqual(errors,[]);
 console.log('PASS actual Settings appearance/clarity controls (6 combinations), frame/body/titlebar ownership, reload persistence, opaque reading surface, forced-colors fallback and touch selected-state smoke check.');
}finally{await browser.close();}
