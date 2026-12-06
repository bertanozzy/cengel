/* Oyun Salonu ortak: karakter, evcil bakım, altın, ipucu */
(function(){
const al=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}};
const yaz=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const J=(k,d)=>{try{const v=JSON.parse(al(k,'null'));return v==null?d:v}catch(e){return d}};
const JY=(k,v)=>yaz(k,JSON.stringify(v));

const RENK={turuncu:['#ffc27a','#e2741a','#b8560f'],beyaz:['#ffffff','#ebe7e1','#cfc8be'],gri:['#d5dae1','#9198a3','#646b75'],siyah:['#5d5d69','#2a2a31','#121214'],krem:['#fff3dc','#ebd2a6','#c8a574'],tekir:['#dcc7a4','#9c7d57','#5e4630']};
const RENK_AD={turuncu:['Turuncu','Orange'],beyaz:['Beyaz','White'],gri:['Gri','Grey'],siyah:['Siyah','Black'],krem:['Krem','Cream'],tekir:['Tekir','Tabby']};
const GOZ={yesil:'#2f9e63',mavi:'#3b8fe0',sari:'#e8b21a',bal:'#c27a1a',gri:'#7d8a96',mor:'#8a5ad6'};
const HAYVAN={kedi:['Kedi','Cat'],kuzu:['Kuzu','Lamb'],tilki:['Tilki','Fox'],baykus:['Baykuş','Owl'],kaplumbaga:['Kaplumbağa','Turtle'],kopek:['Köpek','Dog']};
const GOVDE={kedi:null,kuzu:['#ffffff','#e6e2da'],tilki:['#ff9a4d','#d9531a'],baykus:['#b98653','#7a4f2a'],kaplumbaga:['#9fdc7c','#4f9a3c']};

/* ---- gerçekçi kedi: desen + bölge renkleri ---- */
const DESEN={duz:['Tek renk','Solid'],tekir:['Tekir (çizgili)','Tabby'],iki:['İki renk (beyaz göğüs)','Bicolour'],van:['Van (baş ve kuyruk renkli)','Van'],smokin:['Smokin','Tuxedo'],calico:['Üç renk (calico)','Calico'],siyam:['Siyam (uçlar koyu)','Pointed'],kaplumbaga:['Kaplumbağa (karışık)','Tortoiseshell']};
const BURUN={pembe:'#f07b8c',kahve:'#8a4b2a',siyah:'#2a2226'};
const BEYAZ=['#ffffff','#f1ede6','#d9d2c7'];
function kRenk(o){const r=RENK[o.tuy]||RENK.turuncu,r2=RENK[o.tuy2||'siyah']||RENK.siyah,d=o.desen||'tekir';
  const govde=d==='van'||d==='calico'?BEYAZ:d==='siyam'?RENK.krem:r;
  const bas_=d==='van'||d==='calico'?BEYAZ:d==='siyam'?RENK.krem:r;
  return {r,r2,d,govde,bas:bas_,kulak:d==='siyam'?r:(d==='calico'?r:r),kuyruk:d==='van'||d==='siyam'?r:d==='calico'?r2:r,
    karin:d==='duz'||d==='tekir'||d==='kaplumbaga'?null:BEYAZ,pati:o.corap||d==='smokin'||d==='iki'||d==='van'||d==='calico'?BEYAZ:d==='siyam'?r:null}}
function kediBas(o,gs,gd){const k=kRenk(o),id='kb'+Math.random().toString(36).slice(2,7);const d=k.d;
  let s='<defs><clipPath id="'+id+'c"><ellipse cx="32" cy="37" rx="25" ry="22"/></clipPath><radialGradient id="'+id+'" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="'+k.bas[0]+'"/><stop offset="1" stop-color="'+k.bas[1]+'"/></radialGradient><radialGradient id="'+id+'k" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="'+k.kulak[0]+'"/><stop offset="1" stop-color="'+k.kulak[1]+'"/></radialGradient></defs>';
  s+='<path d="M10 30L13 5l17 14z" fill="url(#'+id+'k)"/><path d="M54 30L51 5 34 19z" fill="url(#'+(d==='calico'?id+'k2':id+'k')+')"/>';
  if(d==='calico')s=s.replace('</defs>','<radialGradient id="'+id+'k2" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="'+k.r2[0]+'"/><stop offset="1" stop-color="'+k.r2[1]+'"/></radialGradient></defs>');
  s+='<path d="M14 22l1.5-11 8 7z" fill="#ffb3b8"/><path d="M50 22l-1.5-11-8 7z" fill="#ffb3b8"/>';
  s+='<ellipse cx="32" cy="37" rx="25" ry="22" fill="url(#'+id+')"/><g clip-path="url(#'+id+'c)">';
  if(d==='van'||d==='iki'||d==='smokin')s+='<path d="M4 15h56v18c-6 3-12 3-16 0-3-2-7-2-12 0-5-2-9-2-12 0-4 3-10 3-16 0z" fill="'+(d==='van'?k.r[1]:k.r[1])+'"/>'+(d!=='smokin'?'<path d="M29 14h6l-1 22h-4z" fill="#fff"/>':'');
  if(d==='iki'||d==='smokin')s+='<path d="M32 30q-14 6-16 22 6 8 16 8t16-8q-2-16-16-22z" fill="#fff"/>';
  if(d==='calico')s+='<path d="M4 12h26l-2 20q-10 4-24-2z" fill="'+k.r[1]+'"/><path d="M36 12h24v22q-12 2-22-4z" fill="'+k.r2[1]+'"/>';
  if(d==='kaplumbaga')s+='<path d="M8 22q10-6 16 4t-6 16q-10-4-10-20z" fill="'+k.r2[1]+'" opacity=".85"/><path d="M40 18q12 0 16 12-6 6-14 2-6-6-2-14z" fill="'+k.r2[1]+'" opacity=".85"/>';
  if(d==='siyam')s+='<ellipse cx="32" cy="44" rx="15" ry="12" fill="'+k.r[1]+'" opacity=".85"/>';
  if(d==='tekir'||d==='kaplumbaga')s+='<path d="M26 17l2 7M32 15v8M38 17l-2 7M8 36l7 1M8 41l7-1M56 36l-7 1M56 41l-7-1" stroke="'+k.r[2]+'" stroke-width="2.4" stroke-linecap="round"/>';
  s+='</g>';
  const agiz=d==='siyam'?'#f3e6d4':'#fff8ee';
  s+='<ellipse cx="32" cy="48" rx="11" ry="8" fill="'+agiz+'"/>'+goz(21,36,gs)+goz(43,36,gd);
  s+='<path d="M29.5 44h5l-2.5 3z" fill="'+(BURUN[o.burun]||BURUN.pembe)+'"/><path d="M28 49q2 2 4 0 2 2 4 0" stroke="#7a3b10" stroke-width="1.5" fill="none" stroke-linecap="round"/><ellipse cx="14" cy="45" rx="4" ry="2.5" fill="#ff8aa0" fill-opacity=".4"/><ellipse cx="50" cy="45" rx="4" ry="2.5" fill="#ff8aa0" fill-opacity=".4"/>';
  s+='<path d="M8 44l9 1M8 48l9-1M56 44l-9 1M56 48l-9-1" stroke="#fff" stroke-opacity=".8" stroke-width="1" stroke-linecap="round"/>';
  return s}
function kediGovde(o){const k=kRenk(o),d=k.d,kg=(o.kilo==null?50:o.kilo),en=30*(.78+kg/220),ka=18*(.8+kg/250);
  let s='<path d="M86 124q22-4 18-30" stroke="'+k.kuyruk[1]+'" stroke-width="8" fill="none" stroke-linecap="round"/>';
  if(d==='van'||d==='tekir')s+='<path d="M98 112l9 2M101 104l8 0" stroke="'+k.r[2]+'" stroke-width="3" stroke-linecap="round" opacity=".7"/>';
  s+='<ellipse cx="60" cy="114" rx="'+en.toFixed(1)+'" ry="27" fill="'+k.govde[1]+'"/>';
  if(d==='calico')s+='<path d="M32 104q6-14 20-12-4 12-18 18z" fill="'+k.r[1]+'"/><path d="M76 108q12 0 14 12-8 6-14 0z" fill="'+k.r2[1]+'"/>';
  if(d==='kaplumbaga')s+='<path d="M42 104q12-6 18 4-8 10-18 4z" fill="'+k.r2[1]+'" opacity=".85"/><path d="M66 120q10-4 16 4-8 8-16 2z" fill="'+k.r2[1]+'" opacity=".85"/>';
  if(d==='tekir')s+='<path d="M44 98q-4 8 0 16M56 94q-3 8 0 16M70 96q4 8 0 16" stroke="'+k.r[2]+'" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>';
  s+='<ellipse cx="60" cy="120" rx="'+ka.toFixed(1)+'" ry="17" fill="'+(k.karin?k.karin[0]:'rgb(255 255 255/.45)')+'"/>';
  const pc=k.pati?k.pati[0]:k.govde[1];
  s+='<ellipse cx="44" cy="138" rx="9" ry="6" fill="'+pc+'"/><ellipse cx="76" cy="138" rx="9" ry="6" fill="'+pc+'"/>';
  return s}
function goz(cx,cy,renk,id){return '<ellipse cx="'+cx+'" cy="'+cy+'" rx="7" ry="8" fill="#fff"/><circle cx="'+(cx+1)+'" cy="'+(cy+1)+'" r="5.2" fill="'+renk+'"/><circle cx="'+(cx+1)+'" cy="'+(cy+1.5)+'" r="3" fill="#111"/><circle cx="'+(cx+2.8)+'" cy="'+(cy-1.5)+'" r="1.8" fill="#fff"/>'}
function bas(o){
  o=o||{};const h=o.hayvan||'kedi',gs=GOZ[o.gozS]||GOZ.yesil,gd=GOZ[o.gozD]||gs;
  if(h==='kedi')return kediBas(o,gs,gd);
  if(h==='kuzu')return '<g fill="#fff"><circle cx="18" cy="16" r="9"/><circle cx="32" cy="11" r="10"/><circle cx="46" cy="16" r="9"/><circle cx="11" cy="28" r="8"/><circle cx="53" cy="28" r="8"/></g><ellipse cx="8" cy="36" rx="8" ry="4.5" fill="#f1c9a2" transform="rotate(-20 8 36)"/><ellipse cx="56" cy="36" rx="8" ry="4.5" fill="#f1c9a2" transform="rotate(20 56 36)"/><ellipse cx="32" cy="38" rx="19" ry="21" fill="#f6dcc0"/><g fill="#fff"><circle cx="24" cy="20" r="7"/><circle cx="32" cy="18" r="7.5"/><circle cx="40" cy="20" r="7"/></g>'+goz(23,36,gs)+goz(39,36,gd)+'<ellipse cx="32" cy="48" rx="4" ry="2.6" fill="#d98b8b"/><path d="M29 52q3 2 6 0" stroke="#8a4b3a" stroke-width="1.5" fill="none" stroke-linecap="round"/>';
  if(h==='tilki')return '<path d="M6 30L12 2l16 18z" fill="#f07a32"/><path d="M58 30L52 2 36 20z" fill="#f07a32"/><path d="M12 2l3 9 4-5zM52 2l-3 9-4-5z" fill="#3a2415"/><path d="M6 34c0-14 12-20 26-20s26 6 26 20c0 8-8 20-26 26C14 54 6 42 6 34z" fill="#f07a32"/><path d="M6 36c8 0 16 4 26 14 10-10 18-14 26-14-2 10-10 20-26 24C16 56 8 46 6 36z" fill="#fff7ee"/>'+goz(20,34,gs)+goz(42,34,gd)+'<ellipse cx="32" cy="48" rx="3.6" ry="2.6" fill="#2a1a10"/>';
  if(h==='baykus')return '<path d="M10 14l8 10M54 14l-8 10" stroke="#5e3b1c" stroke-width="5" stroke-linecap="round"/><ellipse cx="32" cy="36" rx="25" ry="25" fill="#9a6b3f"/><path d="M14 46q18 16 36 0-4 14-18 14T14 46z" fill="#e8c9a0"/><circle cx="21" cy="32" r="11" fill="#f3e2c6"/><circle cx="43" cy="32" r="11" fill="#f3e2c6"/>'+goz(20,31,gs)+goz(42,31,gd)+'<path d="M28 40h8l-4 7z" fill="#f08a1c"/>';
  return '<ellipse cx="32" cy="38" rx="23" ry="22" fill="#7cc65e"/>'+goz(21,38,gs)+goz(41,38,gd)+'<path d="M24 50q8 6 16 0" stroke="#2f5e24" stroke-width="2" fill="none" stroke-linecap="round"/>';
}

/* dükkan */
const ESYA=[
 {id:'papyon',slot:'boyun',f:30,ad:['Papyon','Bow tie'],svg:'<path d="M60 96l-10-6v12zM60 96l10-6v12z" fill="#e5304d"/><circle cx="60" cy="96" r="2.6" fill="#b81f38"/>'},
 {id:'kolye',slot:'boyun',f:60,ad:['İnci kolye','Pearl necklace'],svg:'<path d="M42 90q18 14 36 0" stroke="#f4efe6" stroke-width="3.4" stroke-dasharray="0.1 4.2" stroke-linecap="round" fill="none"/><circle cx="60" cy="100" r="3.4" fill="#e0b84a"/>'},
 {id:'atki',slot:'boyun',f:45,ad:['Atkı','Scarf'],svg:'<path d="M38 88q22 10 44 0l2 7q-24 10-48 0z" fill="#2f7d4f"/><path d="M72 94l6 18-8 2-4-17z" fill="#2f7d4f"/><path d="M71 104h7M70 108h8" stroke="#ffd84a" stroke-width="1.5"/>'},
 {id:'sapka',slot:'bas',f:50,ad:['Silindir şapka','Top hat'],svg:'<rect x="44" y="0" width="32" height="20" rx="3" fill="#25252c"/><rect x="36" y="18" width="48" height="6" rx="3" fill="#25252c"/><rect x="44" y="13" width="32" height="4" fill="#e5304d"/>'},
 {id:'tac',slot:'bas',f:120,ad:['Taç','Crown'],svg:'<path d="M42 22l-2-16 10 7 10-11 10 11 10-7-2 16z" fill="#f5c518" stroke="#d4a017" stroke-width="1.5" stroke-linejoin="round"/><circle cx="60" cy="16" r="2.6" fill="#e5304d"/>'},
 {id:'cicek',slot:'bas',f:20,ad:['Çiçek','Flower'],svg:'<g transform="translate(88 22)"><g fill="#f472b6"><circle cy="-6" r="5"/><circle cx="6" cy="-1" r="5"/><circle cx="4" cy="6" r="5"/><circle cx="-4" cy="6" r="5"/><circle cx="-6" cy="-1" r="5"/></g><circle r="3.6" fill="#ffc72c"/></g>'},
 {id:'gozluk',slot:'goz',f:40,ad:['Gözlük','Glasses'],svg:'<circle cx="47" cy="56" r="9" fill="rgb(180 220 255/.25)" stroke="#25252c" stroke-width="2.4"/><circle cx="73" cy="56" r="9" fill="rgb(180 220 255/.25)" stroke="#25252c" stroke-width="2.4"/><path d="M56 55q4-3 8 0" stroke="#25252c" stroke-width="2.4" fill="none"/>'},
 {id:'gunes',slot:'goz',f:55,ad:['Güneş gözlüğü','Sunglasses'],svg:'<path d="M37 50h20q0 14-10 14t-10-14zM63 50h20q0 14-10 14t-10-14z" fill="#1d2433"/><path d="M57 52h6" stroke="#1d2433" stroke-width="2.5"/>'},
 {id:'kupe',slot:'kulak',f:35,ad:['Altın küpe','Gold earrings'],svg:'<circle cx="25" cy="66" r="3" fill="none" stroke="#e0b84a" stroke-width="2"/><circle cx="95" cy="66" r="3" fill="none" stroke="#e0b84a" stroke-width="2"/><circle cx="25" cy="71" r="2" fill="#6fd3f5"/><circle cx="95" cy="71" r="2" fill="#6fd3f5"/>'},
 {id:'kazak',slot:'govde',f:70,ad:['Kazak','Sweater'],svg:'<path d="M34 100q26-12 52 0l3 26q-29 10-58 0z" fill="#3a6cf0"/><path d="M33 110q27 8 54 0M32 118q28 8 56 0" stroke="#ffd84a" stroke-width="2.5" fill="none"/>'},
 {id:'yelek',slot:'govde',f:55,ad:['Yelek','Vest'],svg:'<path d="M36 100q10-4 20 0l-2 30-20-4zM84 100q-10-4-20 0l2 30 20-4z" fill="#9b5de5"/><circle cx="58" cy="112" r="1.6" fill="#ffd84a"/><circle cx="62" cy="120" r="1.6" fill="#ffd84a"/>'},
 {id:'pelerin',slot:'govde',f:90,ad:['Pelerin','Cape'],svg:'<path d="M40 92q20 8 40 0l12 44q-32 8-64 0z" fill="#d9482f"/><circle cx="60" cy="95" r="3" fill="#ffd84a"/>'}
];
const SLOTLAR=['bas','goz','kulak','boyun','govde'];

function durum(){const d=J('salon_ben2',null);if(d)return d;
  const eski=al('salon_ben','tarcin'),m={tarcin:'kedi',pamuk:'kuzu',lokum:'tilki',bilge:'baykus',dede:'kaplumbaga'};
  return {hayvan:m[eski]||'kedi',tuy:'turuncu',gozS:'yesil',gozD:'yesil',desen:'cizgili',tak:{},sahip:[]}}
function durumYaz(d){JY('salon_ben2',d)}
function evcil(o,ek){o=o||durum();if(o.hayvan==='kopek'&&window.KopekDetay){KopekDetay.stil();return KopekDetay.svg(Object.assign({},o,{_ad:al('salon_evcil','')}),'otur',ek)}if(o.kilo==null){try{o=Object.assign({},o,{kilo:J('salon_bakim',{}).kilo})}catch(e){}}const g=GOVDE[o.hayvan]||[RENK[o.tuy||'turuncu'][1],RENK[o.tuy||'turuncu'][2]];const kedi=o.hayvan==='kedi';const r=RENK[o.tuy]||RENK.turuncu;
  const govde=kedi?[r[1],r[0]]:g;const tak=o.tak||{};const es=s=>{const e=ESYA.find(x=>x.id===tak[s]);return e?e.svg:''};
  return '<svg viewBox="0 0 120 150" '+(ek||'')+'><ellipse cx="60" cy="142" rx="34" ry="6" fill="rgb(0 0 0/.12)"/>'+
   (kedi?kediGovde(o):'<ellipse cx="60" cy="114" rx="'+(30*(.78+((o.kilo==null?50:o.kilo))/220)).toFixed(1)+'" ry="27" fill="'+govde[0]+'"/><ellipse cx="60" cy="120" rx="18" ry="17" fill="'+(o.hayvan==='baykus'?'#e8c9a0':'rgb(255 255 255/.5)')+'"/>'+
   '<ellipse cx="44" cy="138" rx="9" ry="6" fill="'+govde[0]+'"/><ellipse cx="76" cy="138" rx="9" ry="6" fill="'+govde[0]+'"/>')+
   es('govde')+'<svg x="20" y="10" width="80" height="80" viewBox="0 0 64 64">'+bas(o)+'</svg>'+es('boyun')+es('kulak')+es('goz')+es('bas')+'</svg>'}
function avatar(o){o=o||durum();if(o.hayvan==='kopek'&&window.KopekDetay){KopekDetay.stil();return KopekDetay.avatar(o)}return evcil(o).replace('viewBox="0 0 120 150"','viewBox="14 2 92 92"')}

/* altın, ipucu, bakım */
function altin(){return +al('salon_altin','120')}
function altinEkle(n){const v=Math.max(0,altin()+n);yaz('salon_altin',String(v));return v}
function ipucu(){return +al('salon_ipucu','3')}
function ipucuEkle(n){const v=Math.max(0,Math.min(9,ipucu()+n));yaz('salon_ipucu',String(v));return v}
function gunluk(){const b=new Date().toDateString();if(al('salon_gun','')!==b){yaz('salon_gun',b);ipucuEkle(1);altinEkle(10);return true}return false}
function bakimHesap(s){s=Object.assign({tok:80,tem:80,mut:80,t:Date.now()},s||{});const sa=(Date.now()-s.t)/3600000;
  if(s.kilo==null)s.kilo=50;const ac=Math.max(0,Math.min(sa,(s.tok-15)/(100/24)<0?sa:sa-(s.tok-15)/(100/24)));s.kilo=Math.max(10,s.kilo-ac*1.5);s.tok=Math.max(0,s.tok-sa*100/24);s.tem=Math.max(0,s.tem-sa*100/36);s.mut=Math.max(0,s.mut-sa*100/16);s.t=Date.now();return s}
function bakim(){const s=bakimHesap(J('salon_bakim',null));JY('salon_bakim',s);return s}
function bakimEkle(k,n){const s=bakim();if(k==='tok'&&n>0&&s.tok>=75)s.kilo=Math.min(100,(s.kilo==null?50:s.kilo)+6);if(k==='mut'&&n>=12)s.kilo=Math.max(10,(s.kilo==null?50:s.kilo)-1);s[k]=Math.max(0,Math.min(100,s[k]+n));JY('salon_bakim',s);return s}
function oyunBitti(kazanc,mutluluk){altinEkle(kazanc||0);bakimEkle('mut',mutluluk==null?8:mutluluk)}
function ad(){return al('salon_ad','')}


/* ---- birden çok hayvan ---- */
function hListe(){let l=J('salon_hayvanlar',null);if(!Array.isArray(l)||!l.length){l=[{id:'h'+Date.now().toString(36)}];JY('salon_hayvanlar',l);yaz('salon_aktif',l[0].id)}return l}
function aktifId(){const l=hListe(),a=al('salon_aktif','');return l.some(x=>x.id===a)?a:l[0].id}
function anlik(){return {id:aktifId(),d:durum(),ad:al('salon_evcil',''),b:bakim()}}
function hayvanlar(){const a=aktifId();return hListe().map(x=>x.id===a?Object.assign(anlik(),{aktif:true}):{id:x.id,d:x.d||{hayvan:'kedi'},ad:x.ad||'',b:bakimHesap(x.b)})}
function kaydetAnlik(){const a=anlik(),l=hListe().map(x=>x.id===a.id?{id:a.id,d:a.d,ad:a.ad,b:a.b}:x);JY('salon_hayvanlar',l);return l}
function hayvanSec(id){const l=kaydetAnlik(),t=l.find(x=>x.id===id);if(!t||id===aktifId())return;const sahip=(durum().sahip||[]);const d=Object.assign({},t.d||{hayvan:'kedi'});d.sahip=sahip;durumYaz(d);yaz('salon_evcil',t.ad||'');JY('salon_bakim',bakimHesap(t.b));yaz('salon_aktif',id)}
function hayvanEkle(d,ad){const l=kaydetAnlik();const id='h'+Date.now().toString(36);l.push({id,d:Object.assign({},d,{tak:{}}),ad:ad||'',b:{tok:80,tem:80,mut:80,t:Date.now(),kilo:50}});JY('salon_hayvanlar',l.slice(0,6));hayvanSec(id);return id}
function hayvanSil(id){if(id===aktifId())return false;const l=hListe().filter(x=>x.id!==id);JY('salon_hayvanlar',l);return true}
function hayvanBakimEkle(id,k,n){if(id===aktifId())return bakimEkle(k,n);const l=hListe(),x=l.find(y=>y.id===id);if(!x)return;const s=bakimHesap(x.b);if(k==='tok'&&n>0&&s.tok>=75)s.kilo=Math.min(100,(s.kilo==null?50:s.kilo)+6);if(k==='mut'&&n>=12)s.kilo=Math.max(10,(s.kilo==null?50:s.kilo)-1);s[k]=Math.max(0,Math.min(100,s[k]+n));x.b=s;JY('salon_hayvanlar',l);return s}

window.Ortak={DESEN,BURUN,RENK,RENK_AD,GOZ,HAYVAN,ESYA,SLOTLAR,bas,evcil,avatar,durum,durumYaz,altin,altinEkle,ipucu,ipucuEkle,gunluk,bakim,bakimEkle,bakimHesap,hayvanlar,aktifId,hayvanSec,hayvanEkle,hayvanSil,hayvanBakimEkle,oyunBitti,ad,al,yaz,J,JY};
})();
