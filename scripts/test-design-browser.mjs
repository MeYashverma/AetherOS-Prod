// Unslop regression checks. Optional external Playwright; no runtime dependency.
// Environment variables match scripts/test-workspaces-browser.mjs.
import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:JSON.parse(process.env.CHROMIUM_ARGS||'[]')});
const base=process.env.AETHER_URL||'http://localhost:4174';
const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
const errors=[];page.on('pageerror',error=>errors.push(error.message));
await page.route('**/*',route=>new URL(route.request().url()).origin===new URL(base).origin?route.continue():route.abort());
await page.addInitScript(()=>{const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){return /webgl/.test(type)?null:get.call(this,type,...args);};});
async function open(id){await page.evaluate(id=>{if(!os.isModuleEnabled(id))os.toggleModuleEnabled(id);os.openWindow(id);},id);await page.waitForTimeout(450);}
async function close(id){await page.evaluate(id=>winManager.closeWindow(id),id);await page.waitForTimeout(350);}
try{
 await page.goto(base,{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.winManager&&window.AetherAppearance);
 await open('focus');
 for(const mode of ['night','day']){
  await page.evaluate(mode=>AetherAppearance.set('system_appearance',mode),mode);await page.waitForTimeout(200);
  const styles=await page.evaluate(()=>{const css=id=>getComputedStyle(document.getElementById(id));const root=document.getElementById('focus-studio-root');return {heading:root.querySelector('h2').textContent,headingWeight:getComputedStyle(root.querySelector('h2')).fontWeight,statusCase:css('focus-status-label').textTransform,slider:getComputedStyle(root.querySelector('input[type=range]')).backgroundColor,buttonHeight:root.querySelector('.os-seg-btn').getBoundingClientRect().height,headingHeight:root.querySelector('header').getBoundingClientRect().height};});
  assert.equal(styles.heading,'Focus session');assert.equal(styles.headingWeight,'500');assert.equal(styles.statusCase,'none');assert.equal(styles.slider,'rgba(0, 0, 0, 0)');assert.ok(styles.buttonHeight>=44);assert.ok(styles.headingHeight<130);
  await page.locator('#focus-task-input').fill('Reachable touch task');await page.locator('#focus-task-input').press('Enter');await page.getByRole('button',{name:/Reachable touch task/}).first().click();
  assert.equal(await page.evaluate(()=>os.focusState.tasks[0].done),true);
 }
 await page.locator('#focus-toggle-btn').click();assert.equal(await page.locator('#focus-toggle-btn').textContent(),'Pause');await page.locator('#focus-toggle-btn').click();
 const slider=page.getByRole('slider',{name:'Soft Rain volume'});await slider.focus();const before=Number(await slider.inputValue());await page.keyboard.press('ArrowRight');assert.equal(Number(await slider.inputValue()),before+1);
 assert.equal(await page.getByRole('button',{name:'Toggle Soft Rain',exact:true}).getAttribute('aria-pressed'),'false');
 const switchPaint=await page.getByRole('button',{name:'Toggle Soft Rain',exact:true}).evaluate(el=>({track:getComputedStyle(el,'::before').backgroundColor,thumb:getComputedStyle(el,'::after').backgroundColor,trackHeight:getComputedStyle(el,'::before').height,hit:el.getBoundingClientRect().height}));assert.notEqual(switchPaint.track,switchPaint.thumb);assert.equal(switchPaint.trackHeight,'20px');assert.ok(switchPaint.hit>=44);
 if(process.env.DESIGN_SCREENSHOTS)await page.screenshot({path:process.env.DESIGN_SCREENSHOTS+'/focus-mobile-day.png'});
 await close('focus');
 await page.setViewportSize({width:1440,height:900});await open('settings');
 const iconColors=await page.locator('.settings-row-icon>.lucide').evaluateAll(icons=>icons.map(icon=>getComputedStyle(icon).color));assert.ok(iconColors.length>1);assert.equal(new Set(iconColors).size,1);assert.equal(await page.locator('.settings-row-icon>i[data-lucide]').count(),0,'All Settings icons exist in the bundled Lucide version');
 if(process.env.DESIGN_SCREENSHOTS)await page.screenshot({path:process.env.DESIGN_SCREENSHOTS+'/settings-desktop-day.png'});
 await close('settings');
 await page.emulateMedia({forcedColors:'active'});await open('focus');const forced=await page.locator('#focus-studio-root .os-seg-btn').first().evaluate(el=>({border:getComputedStyle(el).borderStyle,background:getComputedStyle(el).backgroundColor}));assert.notEqual(forced.border,'none');assert.ok(forced.background);await close('focus');
 assert.deepEqual(errors,[]);console.log('PASS touch-size controls, task reachability, timer start/pause, labeled slider keyboard adjustment, day/night hierarchy, neutral Settings icons and forced-colors control border. Network blocked; WebGL unavailable.');
}finally{await browser.close();}
