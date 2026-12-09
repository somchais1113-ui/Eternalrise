import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';

const base=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>fs.readFileSync(path.join(base,p),'utf8');
const html=read('index.html');
const app=read('src/app.js');
const home=read('src/pages/home.js');
const styles=read('src/home.css');

assert(html.includes('src/pages/home.js') && html.includes('src/home.css'),'Homepage entrypoints');
assert(html.indexOf('src/data.js') < html.indexOf('src/pages/home.js') &&
       html.indexOf('src/pages/home.js') < html.indexOf('src/app.js'),'Correct script load order');
assert(app.includes('window.ERA_HOME.render('),'Existing router uses Homepage');
assert(styles.includes('@media(max-width:760px)') && styles.includes('@media(max-width:460px)'),'Responsive breakpoints');
assert(styles.includes('prefers-reduced-motion'),'Motion accessibility');
assert(!styles.includes('.era-real-photo-card'),'Legacy V2 gallery removed');
assert(home.includes('product-studio-v3') && home.includes('Modicon M221') && home.includes('SIMATIC S7-1200'),'New product-led architecture and visual references');

const sandbox={window:{},URLSearchParams};
vm.createContext(sandbox);
vm.runInContext(read('src/data.js'),sandbox,{filename:'data.js',timeout:1000});
vm.runInContext(home,sandbox,{filename:'home.js',timeout:1000});
const data=sandbox.window.ERA_DATA;
const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const markup=sandbox.window.ERA_HOME.render({...data,esc,go:p=>'#/'+p});

assert.equal(sandbox.window.ERA_HOME.version,'3.0');
assert(markup.includes('data-design="product-studio-v3"'),'V3 page wrapper');
assert((markup.match(/id="global-search"/g)||[]).length===1,'One product finder search');
assert(markup.includes('name="q"'),'Existing query name');
assert(markup.includes('part-number search will follow verified product data'),'Search limits disclosed');
for(const route of ['#/products','#/brands','#/services','#/rfq','#/category/control','#/category/drives','#/category/sensors','#/brand/siemens']){
  assert(markup.includes('href="'+route+'"'),'Missing existing link '+route);
}
assert(markup.includes('does not send data'),'RFQ draft-only disclosure');
assert(markup.includes('Image rights pending') && markup.includes('inventory'),'Third-party image rights and inventory disclaimer');
assert((markup.match(/class="v3-category"/g)||[]).length===6,'6 proposed categories');
assert((markup.match(/class="v3-brand"/g)||[]).length===6,'6 real brand page links');
assert((markup.match(/class="v3-service"/g)||[]).length===3,'3 existing service detail links');
assert(!home.includes('images.pexels.com'),'Old generic stock sources removed');
assert(!markup.includes('COMPLETED PROJECTS'),'No invented delivery record');
console.log('PASS: Homepage V3 product-led layout, live data wiring, demo safeguards and routes');
