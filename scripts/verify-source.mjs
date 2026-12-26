import fs from 'node:fs/promises';import path from 'node:path';
const file=(p)=>fs.readFile(p);
const routes=JSON.parse(await fs.readFile('src/recovered/routes.json','utf8'));
if(routes.length!==174)throw Error('Expected recovery baseline of 174 public HTML outputs');
for(const r of routes){const source=Buffer.concat(await Promise.all(r.fragments.map(f=>file(path.join('src/pages',f)))));const output=await file('dist/'+r.page+'.html');if(!source.equals(output))throw Error('HTML source byte parity: '+r.page)}
const sitemap=await fs.readFile('public/sitemap.xml','utf8');const urls=[...sitemap.matchAll(/<url><loc>(.*?)<\/loc>/g)];if(urls.length!==124)throw Error('Expected 124 canonical sitemap URLs');
let assets=0;async function verifyDir(dir){for(const e of await fs.readdir(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())await verifyDir(p);else if(e.isFile()){const rel=path.relative('public',p);if(!(await file(p)).equals(await file(path.join('dist',rel))))throw Error('Public asset byte parity: '+rel);assets++}}}
await verifyDir('public');console.log(routes.length+' exact route outputs; '+urls.length+' canonical sitemap URLs; '+assets+' public files copied byte-for-byte.');
