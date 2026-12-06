/* Web oyunlarını (repo kökü) www/ klasörüne kopyalar. Uygulama internetsiz çalışır. */
const fs=require('fs'),path=require('path');
const kok=path.resolve(__dirname,'..'),hedef=path.join(__dirname,'www');
const atla=new Set(['uygulama','.git','.github','node_modules']);
fs.rmSync(hedef,{recursive:true,force:true});
(function kopya(a,b){fs.mkdirSync(b,{recursive:true});for(const f of fs.readdirSync(a)){if(atla.has(f))continue;const s=path.join(a,f),d=path.join(b,f);fs.statSync(s).isDirectory()?kopya(s,d):fs.copyFileSync(s,d)}})(kok,hedef);
console.log('www hazır:',hedef);
