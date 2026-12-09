// Lightweight static smoke checks; no visual browser QA implied.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const base=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const html=fs.readFileSync(path.join(base,'index.html'),'utf8');
const app=fs.readFileSync(path.join(base,'src/app.js'),'utf8');
const data=fs.readFileSync(path.join(base,'src/data.js'),'utf8');
const css=fs.readFileSync(path.join(base,'src/styles.css'),'utf8');
const manifest=JSON.parse(fs.readFileSync(path.join(base,'tools/asset-manifest.json'),'utf8'));
const assert=(ok,msg)=>{if(!ok)throw new Error('FAIL: '+msg);console.log('PASS:',msg);};
assert(html.includes('src/app.js')&&html.includes('src/data.js'),'script paths');
assert(html.includes('src/styles.css'),'style path');
for(const route of ['products','brands','brand','category','solutions','services','about','contact','rfq']){
  assert(app.includes("case '"+route+"'"),route+' routing');
}
assert(data.includes('window.ERA_DATA'),'data initialization');
assert(css.includes('@media'),'responsive CSS rules');
assert(manifest.assets.length===31,'31 source image URL references');
assert((data.match(/name:'/g)||[]).length>=25,'source brand listing');
console.log('Static smoke checks complete. Run browser QA separately.');
