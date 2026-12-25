// Builds dist/: CSS, JS and the two small fonts are inlined so the first paint needs one request; images stay cacheable files.
import {cpSync,mkdirSync,readFileSync,rmSync,writeFileSync} from 'node:fs';
process.chdir(import.meta.dirname);
/* the shop's name lives only in store.json */
const S=JSON.parse(readFileSync('store.json','utf8'));
const R=f=>readFileSync(f,'utf8').replaceAll('%STORELOWER%',S.name.toLowerCase()).replaceAll('%STORE%',S.name).replaceAll('%PREFIX%',S.storagePrefix);
const css=R('styles.css').replace(/url\((fonts\/[^)]+)\)/g,(_,f)=>`url(data:font/woff2;base64,${readFileSync(f,'base64')})`);
const h=R('index.html')
  .replace(/<link rel="preload"[^>]*as="font"[^>]*>/g,'')
  .replace('<link rel="stylesheet" href="styles.css">',()=>`<style>\n${css}</style>`)
  .replace(/<script src="(\w+\.js)"><\/script>/g,(_,f)=>`<script>\n${R(f)}</script>\n`);
rmSync('dist',{recursive:true,force:true});mkdirSync('dist');
cpSync('img','dist/img',{recursive:true});cpSync('_headers','dist/_headers');
writeFileSync('dist/index.html',h);console.log('dist/index.html',Math.round(h.length/1024),'KB');
