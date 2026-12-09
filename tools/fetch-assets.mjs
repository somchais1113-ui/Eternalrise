// Optional legacy asset retrieval. Run with --download; otherwise outputs a dry run.
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
const manifest=JSON.parse(await fs.readFile(path.join(here,'asset-manifest.json'),'utf8'));
const download=process.argv.includes('--download');
const allow=new Set(['image.makewebcdn.com','image.makewebeasy.net']);
const dest=path.join(here,'..','assets','original');
if(download)await fs.mkdir(dest,{recursive:true});
for(const item of manifest.assets){
  try{
    const url=new URL(item.url);
    if(url.protocol!=='https:'||!allow.has(url.hostname))throw new Error('host not approved');
    if(!download){console.log('DRY RUN',item.id,url.href);continue;}
    const response=await fetch(url,{redirect:'follow',signal:AbortSignal.timeout(12000)});
    const host=new URL(response.url).hostname;
    if(!allow.has(host)||!response.ok||!response.headers.get('content-type')?.startsWith('image/'))throw new Error('invalid response');
    const bytes=Buffer.from(await response.arrayBuffer());
    if(bytes.length>15_000_000)throw new Error('oversized image');
    const ext=url.pathname.toLowerCase().endsWith('.jpg')?'.jpg':'.png';
    await fs.writeFile(path.join(dest,item.id+ext),bytes);
    console.log('DOWNLOADED',item.id,bytes.length);
  }catch(err){console.error('SKIPPED',item.id,String(err.message));}
}
