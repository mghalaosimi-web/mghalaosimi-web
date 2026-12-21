import { mkdir, readFile, readdir, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root=process.cwd(),nextDir=path.join(root,'.next');
const manifests=['app-build-manifest.json','build-manifest.json','server/app-paths-manifest.json'];
const loaded=[];
for(const name of manifests){
 try{loaded.push({name,data:JSON.parse(await readFile(path.join(nextDir,name),'utf8'))})}catch{}
}
if(!loaded.length)throw new Error('Next.js build manifests not found. Run npm run build before this audit.');
const chunksRoot=path.join(nextDir,'static','chunks');
const chunks=[];
async function walk(dir){
 let entries;try{entries=await readdir(dir,{withFileTypes:true})}catch{return}
 for(const entry of entries){const absolute=path.join(dir,entry.name);if(entry.isDirectory())await walk(absolute);else if(entry.isFile()&&/\.m?js$/.test(entry.name)){const info=await stat(absolute);chunks.push({file:path.relative(nextDir,absolute).split(path.sep).join('/'),bytes:info.size})}}
}
await walk(chunksRoot);
const byFile=new Map(chunks.map(item=>[item.file,item.bytes]));
const routeMap={};
for(const {name,data} of loaded){
 const pages=data.pages||data;
 for(const [route,files] of Object.entries(pages)){
  if(!Array.isArray(files))continue;
  const js=files.filter(file=>typeof file==='string'&&/\.m?js(?:\?|$)/.test(file)).map(file=>file.replace(/^\/+/, '').split('?')[0]);
  if(!js.length)continue;
  const resolved=js.map(file=>({file,bytes:byFile.get(file)??null}));
  const known=resolved.filter(item=>item.bytes!==null);
  routeMap[route]={manifest:name,listedFiles:js.length,knownFiles:known.length,bytes:known.reduce((sum,item)=>sum+item.bytes,0),files:resolved};
 }
}
const report={
 generatedAt:new Date().toISOString(),
 commit:process.env.GITHUB_SHA||process.env.VERCEL_GIT_COMMIT_SHA||null,
 measurement:'uncompressed emitted JavaScript byte size from Next.js build manifests; not transfer/compressed bytes',
 totals:{chunkFiles:chunks.length,totalChunkBytes:chunks.reduce((sum,item)=>sum+item.bytes,0),routes:Object.keys(routeMap).length},
 largestChunks:[...chunks].sort((a,b)=>b.bytes-a.bytes).slice(0,40),
 routes:routeMap,
};
const outputDir=path.join(root,'artifacts');
await mkdir(outputDir,{recursive:true});
await writeFile(path.join(outputDir,'client-bundle-report.json'),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({totals:report.totals,largestChunks:report.largestChunks.slice(0,15),routes:Object.fromEntries(Object.entries(routeMap).map(([route,value])=>[route,{bytes:value.bytes,knownFiles:value.knownFiles,listedFiles:value.listedFiles}]))},null,2));
