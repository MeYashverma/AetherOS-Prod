// Optional Chromium geometry check for documentation SVGs. No remote traffic.
// Uses PLAYWRIGHT_MODULE, CHROMIUM_EXECUTABLE and CHROMIUM_ARGS like the app runners.
import assert from 'node:assert/strict';
import {readdirSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:JSON.parse(process.env.CHROMIUM_ARGS||'[]')});
try{
 const page=await browser.newPage({viewport:{width:1200,height:700}});
 await page.route('https://**/*',r=>r.abort());
 let count=0;
 for(const dir of ['docs/images','docs/images/covers']){
  for(const name of readdirSync(dir).filter(s=>s.endsWith('.svg'))){
   await page.goto(pathToFileURL(resolve(dir,name)).href);
   const overflow=await page.evaluate(()=>{
    const root=document.documentElement.viewBox.baseVal;
    return [...document.querySelectorAll('text')].filter(t=>{
     const b=t.getBBox();return b.x<0||b.y<0||b.x+b.width>root.width||b.y+b.height>root.height;
    }).map(t=>t.textContent);
   });
   assert.deepEqual(overflow,[],`${name}: text outside SVG viewBox`);count++;
  }
 }
 console.log(`PASS browser-rendered text bounds in ${count} SVGs; not a full visual or GitHub-rendering audit.`);
}finally{await browser.close();}
