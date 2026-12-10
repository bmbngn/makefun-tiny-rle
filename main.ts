const fs=require('fs');
const dir='/input';
const names=fs.readdirSync(dir);
const name=names[0];
const inPath=dir+'/'+name;
const raw=fs.readFileSync(inPath,'utf8');
const lines=raw.split('\n');
const t=parseInt(lines[0],10)||0;
const rows=lines.slice(1,1+t);
// Revised: regex finds each maximal
// run in a row; newlines were split
// off above, so dot cannot cross rows
// and m.length gives multi-digit counts.
function encode(s){
 if(s==='')return '';
 const parts=[];
 s.replace(/(.)\1*/g,(m,c)=>{
  const n=m.length;
  parts.push(n+c);
  return m;
 });
 return parts.join('');
}
function encodeAll(list){
 const out=[];
 for(const row of list)out.push(encode(row));
 return out;
}
const done=encodeAll(rows);
const text=done.join('\n')+(done.length?'\n':'');
const outPath='/output/'+name.replace(/in$/,'out');
fs.writeFileSync(outPath,text);
