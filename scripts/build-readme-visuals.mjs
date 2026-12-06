// Compose documentation artwork from actual UI captures and bundled app icons.
// No generated UI, provider fixtures or user data are added by this script.
// Uses the optional Playwright environment variables described in docs/testing.md.
import {mkdirSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:JSON.parse(process.env.CHROMIUM_ARGS||'[]')});
const url=p=>pathToFileURL(resolve(p)).href;
const icon=(id,size=60)=>`<img class="icon" src="${url('assets/app-icons/'+id+'.svg')}" width="${size}" height="${size}" alt="">`;
const shot=(id,style)=>`<img class="shot" src="${url('docs/images/'+id+'.jpg')}" style="${style}" alt="">`;
const css=`@font-face{font-family:Manrope;src:url('${url('assets/fonts/manrope-latin-wght-normal.woff2')}')}*{box-sizing:border-box}html,body{margin:0;width:1600px;font-family:Manrope,Arial,sans-serif}body{background:#efede9;color:#24242b}.stage{position:relative;width:1600px;overflow:hidden}.shot{position:absolute;display:block;border-radius:17px;box-shadow:0 32px 80px #17112445,0 0 0 1px #ffffff45}.label{font-size:16px;letter-spacing:2px;text-transform:uppercase;color:#66626b}.icon{object-fit:contain}h1{font-size:64px;line-height:1.12;letter-spacing:-3px;margin:20px 0;font-weight:650}p{font-size:21px;line-height:1.5;color:#66626b}.app-row{display:flex;gap:22px;align-items:center}`;
const compositions=[
 {name:'workspace-showcase',height:1000,html:`<div class="stage" style="height:1000px"><div style="position:absolute;inset:40px 40px 40px 430px;border-radius:28px;background:#261e43 url('${url('assets/wallpapers/iris.svg')}') center/cover"></div><div style="position:absolute;left:64px;top:78px;width:460px"><img src="${url('assets/aether-mark.svg')}" width="60" height="60" style="border-radius:14px"><h1>Space to<br>make it<br>yours.</h1><p>Write. Plan. Find your focus.</p><div class="app-row" style="margin-top:30px">${icon('devpad')}${icon('kanban')}${icon('focus')}</div></div>${shot('devpad','left:625px;top:100px;width:900px')}${shot('focus','left:75px;top:520px;width:660px')}<div style="position:absolute;right:78px;bottom:62px;color:#d7cfe5;font-size:16px">AETHEROS / REAL INTERFACE CAPTURES</div></div>`},
 {name:'docs-showcase',height:950,html:`<div class="stage" style="height:950px"><div style="position:absolute;left:60px;top:50px">${icon('gutendex',56)}<span class="label" style="margin-left:20px;vertical-align:20px">A guide to your workspace</span></div><div style="position:absolute;inset:145px 60px 55px;border-radius:28px;background:#d8d5df"></div>${shot('focus','left:100px;top:175px;width:1000px')}${shot('focus-mobile','left:1190px;top:95px;width:290px')}<div style="position:absolute;left:110px;bottom:22px;font-size:18px;color:#534d5e">One focus session. Two viewport layouts.</div></div>`},
 {name:'capture-atlas',height:1060,html:`<div class="stage" style="height:1060px;padding:52px 60px"><div class="app-row">${icon('photobooth',52)}<div><div class="label">Documentation image library</div><p style="margin:5px 0 0">Actual captures. Recorded conditions. Clear provenance.</p></div></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:32px;margin-top:40px">${[['desktop','Desktop'],['focus','Focus'],['devpad','Dev Studio'],['kanban','Kanban'],['settings','Settings'],['focus-mobile','Focus / narrow viewport']].map(([id,title])=>`<div><div style="height:338px;border-radius:14px;background:#dedbe3;display:flex;align-items:center;justify-content:center;overflow:hidden;padding:16px"><img src="${url('docs/images/'+id+'.jpg')}" style="max-width:100%;max-height:100%;border-radius:9px;box-shadow:0 10px 25px #211a3030"></div><p style="font-size:17px;margin:14px 0 2px;font-weight:650;color:#28242e">${title}</p><div style="font-size:14px;color:#6d6573">${id}.jpg</div></div>`).join('')}</div></div>`},
];
mkdirSync('.cache/readme-art',{recursive:true});
try{
 const page=await browser.newPage();
 for(const item of compositions){
  const path='.cache/readme-art/'+item.name+'.html';writeFileSync(path,`<!doctype html><meta charset="utf-8"><style>${css}</style>${item.html}`);
  await page.setViewportSize({width:1600,height:item.height});
  await page.goto(url(path));await page.evaluate(()=>Promise.all([document.fonts.ready,...[...document.images].map(i=>i.decode())]));
  await page.screenshot({path:'docs/images/'+item.name+'.jpg',type:'jpeg',quality:90});console.log('Built '+item.name+'.jpg');
 }
}finally{await browser.close();}
