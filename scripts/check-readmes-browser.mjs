// Optional GitHub-style rendering smoke check, NOT exact GitHub sanitizer parity.
// Requires external marked and github-markdown-css installations in addition to
// Playwright. MARKED_MODULE and GITHUB_MARKDOWN_CSS accept absolute file paths.
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const {marked}=await import(process.env.MARKED_MODULE||'marked');
if(!process.env.GITHUB_MARKDOWN_CSS)throw Error('Set GITHUB_MARKDOWN_CSS to github-markdown-light.css from an optional github-markdown-css install.');
const css=readFileSync(process.env.GITHUB_MARKDOWN_CSS,'utf8');
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:JSON.parse(process.env.CHROMIUM_ARGS||'[]')});
mkdirSync('.cache/readme-preview',{recursive:true});
try{
 const page=await browser.newPage();
 await page.route('https://**/*',r=>r.abort());
 for(const [i,file] of ['README.md','docs/README.md','assets/vendor/README.md','docs/images/README.md'].entries()){
  const base=pathToFileURL(dirname(resolve(file))+'/').href;
  const html=`<!doctype html><meta charset="utf-8"><base href="${base}"><style>${css}body{margin:0;background:#fff}.markdown-body{box-sizing:border-box;max-width:980px;margin:0 auto;padding:40px}@media(max-width:767px){.markdown-body{padding:20px}}</style><article class="markdown-body">${marked.parse(readFileSync(file,'utf8'))}</article>`;
  const path=`.cache/readme-preview/${i}.html`;writeFileSync(path,html);
  for(const width of [1100,390]){
   await page.setViewportSize({width,height:1200});await page.goto(pathToFileURL(resolve(path)).href);
   await page.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())));
   const geometry=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,missing:[...document.images].filter(i=>!i.naturalWidth).map(i=>i.src)}));
   assert.ok(geometry.scroll<=width,`${file} at ${width}: page overflow ${geometry.scroll}`);
   assert.deepEqual(geometry.missing,[],`${file}: broken images`);
   if(process.env.README_SCREENSHOTS)await page.screenshot({path:`.cache/readme-preview/${i}-${width}.png`});
   console.log(`PASS ${file} at ${width}px: images loaded, no page overflow (GitHub-style local preview)`);
  }
 }
}finally{await browser.close();}
