import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const html=read('index.html'), app=read('src/app.js'), home=read('src/pages/home.js'), css=read('src/home.css');
assert(html.includes('src/pages/home.js') && html.includes('src/home.css'),'Homepage assets loaded');
assert(html.indexOf('src/data.js')<html.indexOf('src/pages/home.js') &&
 html.indexOf('src/pages/home.js')<html.indexOf('src/app.js'),'Load order correct');
assert(app.includes('return window.ERA_HOME.render('),'Existing routing uses Homepage module');
for(const route of ['products','brands','category/','services/','solutions','rfq'])
 assert(home.includes(route),`Homepage navigation path missing: ${route}`);
assert(home.includes('id="global-search"'),'Search ID connected to existing event handler');
assert(home.includes('name="q"'),'Search name matches existing handler');
assert(home.includes('part-number search') && home.includes('does not send data'),'Prototype limitations visible');
assert(css.includes('@media(max-width:760px)'),'Mobile layout exists');
assert(css.includes('prefers-reduced-motion'),'Reduced motion support exists');
assert(home.includes('images.unsplash.com') && home.includes('data-actual-photo'), 'Real licensed images included');
assert((home.match(/https:\/\/unsplash\.com\/photos\//g) || []).length >= 5, 'Five source photo references');
assert(!home.includes('images.pexels.com'), 'Generic old photo URLs removed');
assert(home.includes('not an Eternal Rise project'), 'Illustrative photo disclaimer present');
assert(!home.includes('ETERNAL RISE PROJECTS COMPLETED'),'No invented performance metrics');
console.log('PASS: Homepage IA, module loading, demo disclaimers and responsive layout');
