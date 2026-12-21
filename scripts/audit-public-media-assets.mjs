import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const ignored = new Set(['.git', '.next', 'node_modules', 'dist', 'build', 'coverage', '.vercel']);
const mediaExtensions = new Set(['.png','.jpg','.jpeg','.webp','.avif','.gif','.svg','.ico','.pdf']);
const assets = [];

async function walk(dir) {
  let entries;
  try { entries = await readdir(dir, { withFileTypes: true }); } catch { return; }
  for (const entry of entries) {
    if (ignored.has(entry.name)) continue;
    const absolute = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(absolute);
    else if (entry.isFile() && absolute.startsWith(path.join(root,'public') + path.sep) && mediaExtensions.has(path.extname(entry.name).toLowerCase())) {
      const bytes = await readFile(absolute);
      const relative = path.relative(root, absolute).split(path.sep).join('/');
      const dimensions = getDimensions(bytes, path.extname(entry.name).toLowerCase());
      assets.push({ path: relative, extension: path.extname(entry.name).toLowerCase(), bytes: bytes.length, width: dimensions?.width ?? null, height: dimensions?.height ?? null, dimensionSource: dimensions?.source ?? null });
    }
  }
}

function getDimensions(buffer, extension) {
  if (extension === '.png' && buffer.length >= 24 && buffer.toString('hex',0,8) === '89504e470d0a1a0a') return {width:buffer.readUInt32BE(16),height:buffer.readUInt32BE(20),source:'png-header'};
  if (extension === '.gif' && buffer.length >= 10 && buffer.toString('ascii',0,3) === 'GIF') return {width:buffer.readUInt16LE(6),height:buffer.readUInt16LE(8),source:'gif-header'};
  if (extension === '.svg') {
    const text=buffer.toString('utf8',0,Math.min(buffer.length,20000));
    const tag=text.match(/<svg\b[^>]*>/i)?.[0]||'';
    const viewBox=tag.match(/viewBox\s*=\s*["']\s*[-\d.]+[ ,]+[-\d.]+[ ,]+([\d.]+)[ ,]+([\d.]+)/i);
    const width=tag.match(/\bwidth\s*=\s*["']([\d.]+)/i);
    const height=tag.match(/\bheight\s*=\s*["']([\d.]+)/i);
    if(viewBox)return {width:Number(viewBox[1]),height:Number(viewBox[2]),source:'svg-viewBox'};
    if(width&&height)return {width:Number(width[1]),height:Number(height[1]),source:'svg-attributes'};
  }
  if(extension==='.jpg'||extension==='.jpeg'){
    let offset=2;
    while(offset+9<buffer.length){
      if(buffer[offset]!==0xff){offset++;continue;}
      const marker=buffer[offset+1];offset+=2;
      if(marker===0xd8||marker===0xd9||marker===0x01||(marker>=0xd0&&marker<=0xd7))continue;
      if(offset+2>buffer.length)break;
      const length=buffer.readUInt16BE(offset);
      if(length<2||offset+length>buffer.length)break;
      if([0xc0,0xc1,0xc2,0xc3,0xc5,0xc6,0xc7,0xc9,0xca,0xcb,0xcd,0xce,0xcf].includes(marker)){
        return {height:buffer.readUInt16BE(offset+3),width:buffer.readUInt16BE(offset+5),source:'jpeg-frame'};
      }
      offset+=length;
    }
  }
  if(extension==='.webp' && buffer.length>=30 && buffer.toString('ascii',0,4)==='RIFF' && buffer.toString('ascii',8,12)==='WEBP'){
    const kind=buffer.toString('ascii',12,16);
    if(kind==='VP8X')return {width:1+buffer.readUIntLE(24,3),height:1+buffer.readUIntLE(27,3),source:'webp-vp8x'};
    if(kind==='VP8 ' && buffer[23]===0x9d && buffer[24]===0x01 && buffer[25]===0x2a)return {width:buffer.readUInt16LE(26)&0x3fff,height:buffer.readUInt16LE(28)&0x3fff,source:'webp-vp8'};
    if(kind==='VP8L' && buffer[20]===0x2f){const b1=buffer[21],b2=buffer[22],b3=buffer[23],b4=buffer[24];return {width:1+(((b2&0x3f)<<8)|b1),height:1+(((b4&0x0f)<<10)|(b3<<2)|((b2&0xc0)>>6)),source:'webp-vp8l'};}
  }
  return null;
}

await walk(path.join(root,'public'));
assets.sort((a,b)=>b.bytes-a.bytes||a.path.localeCompare(b.path));
const totalBytes=assets.reduce((sum,item)=>sum+item.bytes,0);
const report={
 generatedAt:new Date().toISOString(),
 scope:'public/**',
 totals:{assets:assets.length,totalBytes,images:assets.filter(x=>x.extension!=='.pdf').length,pdfs:assets.filter(x=>x.extension==='.pdf').length,assetsWithoutDimensions:assets.filter(x=>x.extension!=='.pdf'&&(!x.width||!x.height)).length},
 largestAssets:assets.slice(0,30),
 assets,
};
console.log(JSON.stringify(report,null,2));
