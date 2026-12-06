/* Detaylı, hareketli köpekler — window.KopekDetay
   Kedi ile aynı sınıf adları (kd-*) kullanılır; KediDetay.stil() ve KediDetay.oynat() köpekte de çalışır. */
(function(){
/* Cins tanımları: renk seçenekleri [ana, ikinci(ağız/göğüs/bacak), koyu(eyer/maske/kulak)] */
const CINS={
 golden:{ad:['Golden Retriever','Golden Retriever'],renk:{altin:['#dca15a','#f2d29c','#b97c37'],krem:['#ecc792','#f8e6c6','#cfa36a'],koyu:['#b8732f','#e0a45f','#8a5220']},kulak:'sarkik',burun:'orta',tuy:'uzun',kuyruk:'tuylu',boy:1.05,desen:'duz'},
 labrador:{ad:['Labrador','Labrador'],renk:{sari:['#e8c88e','#f5e2bd','#c9a467'],siyah:['#2b2624','#3b3431','#161312'],cikolata:['#6e4127','#8c5636','#4c2a17']},kulak:'sarkik',burun:'orta',tuy:'kisa',kuyruk:'kalin',boy:1.05,desen:'duz'},
 frenchie:{ad:['Fransız Bulldog','French Bulldog'],renk:{acik:['#dcc3a3','#f1e3cf','#3a2c24'],krem:['#eee0cb','#fbf4ea','#4a3a30'],tigrili:['#5a4433','#efe2d0','#2a1f18'],mavi:['#7c8590','#c9ced4','#4b525b']},kulak:'yarasa',burun:'basik',tuy:'kisa',kuyruk:'kisa',boy:.82,desen:'maske'},
 alman:{ad:['Alman Çoban Köpeği','German Shepherd'],renk:{klasik:['#c98a40','#e3b273','#241c17'],koyu:['#a86a2c','#d29a59','#16110e'],siyah:['#2a2421','#3a322e','#141110']},kulak:'dik',burun:'uzun',tuy:'kisa',kuyruk:'tuylu',boy:1.1,desen:'eyer'},
 sosis:{ad:['Sosis (Dachshund)','Dachshund'],renk:{kizil:['#9a4a22','#b8673a','#6e2f12'],siyahTarcin:['#2a2220','#b07040','#15100e'],krem:['#d9a873','#ecc89a','#b07c48']},kulak:'uzun',burun:'uzun',tuy:'kisa',kuyruk:'ince',boy:.78,desen:'kas',kisaBacak:true},
 kanis:{ad:['Kaniş (Poodle)','Poodle'],renk:{kayisi:['#e3a874','#f2c79c','#c4864f'],beyaz:['#f7f4ee','#ffffff','#ddd6ca'],siyah:['#2a2828','#3a3838','#151414'],kahve:['#6e4b33','#8b6448','#4d3222']},kulak:'kivir',burun:'orta',tuy:'kivircik',kuyruk:'ponpon',boy:.9,desen:'duz'},
 beagle:{ad:['Beagle','Beagle'],renk:{ucrenk:['#c47a35','#ffffff','#262120'],limon:['#e0b56a','#ffffff','#c79a52']},kulak:'uzun',burun:'orta',tuy:'kisa',kuyruk:'beyazuc',boy:.92,desen:'beagle'},
 yorkie:{ad:['Yorkshire Terrier','Yorkshire Terrier'],renk:{klasik:['#5f6b78','#c99a5e','#3f4852'],acik:['#8a939c','#d8b07a','#5f6b78']},kulak:'dikkucuk',burun:'kisa',tuy:'uzun',kuyruk:'tuylu',boy:.72,desen:'yorkie'},
 maltese:{ad:['Maltese Terrier','Maltese'],renk:{beyaz:['#fbf9f5','#ffffff','#e6e0d6'],fildisi:['#f6eedd','#fffaf0','#e4d6bc']},kulak:'tuylu',burun:'kisa',tuy:'uzun',kuyruk:'tuylu',boy:.72,desen:'duz',topuz:true},
 melez:{ad:['Melez (uzun tüylü)','Mixed (long hair)'],renk:{gumus:['#a19b94','#d8ae7c','#6a645e'],tarcin:['#b98a5c','#e2c39a','#7a5636'],gri:['#8d9196','#e6dccb','#5c6066']},kulak:'tuylu',burun:'kisa',tuy:'uzun',kuyruk:'tuylu',boy:.8,desen:'melez'},
 kangal:{ad:['Kangal','Kangal'],renk:{klasik:['#d6c196','#e9dcbc','#2a2420'],acik:['#e2d2ab','#f1e7cf','#3a312b']},kulak:'katli',burun:'uzun',tuy:'kisa',kuyruk:'kivrik',boy:1.15,desen:'kangal'}
};
const SIRA=['golden','labrador','frenchie','alman','sosis','kanis','beagle','yorkie','maltese','kangal','melez'];
const RENK_AD={altin:['Altın','Gold'],krem:['Krem','Cream'],koyu:['Koyu','Dark'],sari:['Sarı','Yellow'],siyah:['Siyah','Black'],cikolata:['Çikolata','Chocolate'],acik:['Açık','Light'],tigrili:['Tigrili','Brindle'],mavi:['Mavi','Blue'],klasik:['Klasik','Classic'],kizil:['Kızıl','Red'],siyahTarcin:['Siyah-tarçın','Black & tan'],kayisi:['Kayısı','Apricot'],beyaz:['Beyaz','White'],kahve:['Kahve','Brown'],ucrenk:['Üç renk','Tricolour'],limon:['Limon','Lemon'],fildisi:['Fildişi','Ivory'],gumus:['Gümüş-tarçın','Silver & tan'],tarcin:['Tarçın','Cinnamon'],gri:['Gri-krem','Grey & cream']};
let uid=0;
const GY=(o,d,a)=>window.Ortak&&Ortak.giysiYatay?Ortak.giysiYatay(o.tak,d,a):'',GK=(o,a)=>window.Ortak&&Ortak.giysiKafa?Ortak.giysiKafa(o.tak,a):'',GB=(o,a)=>window.Ortak&&Ortak.giysiBoyun?Ortak.giysiBoyun(o.tak,a):'',GG=(o,a)=>window.Ortak&&Ortak.giysiGovde?Ortak.giysiGovde(o.tak,a):{arka:'',on:'',kol:''};
function bilgi(o){const c=CINS[o.cins]||CINS.golden;const rk=Object.keys(c.renk);const r=c.renk[o.krenk]||c.renk[rk[0]];return {c,r}}
function koyuGoz(o){return {kahve:['#7a4a26','#3a2010'],ela:['#a8772e','#5a3a12'],siyah:['#3a2a22','#120c08'],mavi:['#8fbfe6','#3c6f9c']}[o.kgoz]||['#6b3f1f','#2c170a']}
function defs(id,r,g){return `<defs>
 <radialGradient id="${id}a" cx=".45" cy=".3" r=".85"><stop offset="0" stop-color="${r[1]}"/><stop offset=".55" stop-color="${r[0]}"/><stop offset="1" stop-color="${r[2]}"/></radialGradient>
 <radialGradient id="${id}b" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".5" stop-color="${r[1]}"/><stop offset="1" stop-color="${r[0]}"/></radialGradient>
 <radialGradient id="${id}g" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="${g[0]}"/><stop offset="1" stop-color="${g[1]}"/></radialGradient>
 <linearGradient id="${id}k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${r[0]}"/><stop offset="1" stop-color="${r[2]}"/></linearGradient>
</defs>`}
/* tüy saçağı: kenar boyunca küçük tutamlar */
function sacak(cx,cy,rx,ry,a0,a1,n,renk,boy){let p='';for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*Math.PI/180,x=cx+Math.cos(a)*rx,y=cy+Math.sin(a)*ry,dx=Math.cos(a)*boy,dy=Math.sin(a)*boy;p+=`M${x.toFixed(1)} ${y.toFixed(1)} q${(dx*.6-dy*.3).toFixed(1)} ${(dy*.6+dx*.3).toFixed(1)} ${dx.toFixed(1)} ${dy.toFixed(1)} `}return `<path d="${p}" stroke="${renk}" stroke-width="5" stroke-linecap="round" fill="none"/>`}
function kivir(cx,cy,rx,ry,n,renk,r0){let s='';for(let i=0;i<n;i++){const a=i/n*Math.PI*2,x=cx+Math.cos(a)*rx*(.55+.45*((i*7)%5)/4),y=cy+Math.sin(a)*ry*(.55+.45*((i*3)%5)/4);s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r0}" fill="${renk}"/>`}return s}
function kulaklar(c,id,r,arka){const k=c.kulak,K=`url(#${id}a)`,koyu=c.desen==='kangal'||c.desen==='maske'&&false?r[2]:null;
 const sol=(d,ic,cls)=>`<g class="kd-kulak ${cls}">${d}${ic||''}</g>`;
 if(arka){ // başın arkasında kalan dik kulaklar
  if(k==='dik')return sol(`<path d="M-40 -18 L-34 -84 L-6 -40 Z" fill="${c.desen==='eyer'?r[2]:K}"/><path d="M-34 -28 L-31 -70 L-14 -40 Z" fill="#3a2a24" opacity=".55"/>`,'','kd-ks')+sol(`<path d="M40 -18 L34 -84 L6 -40 Z" fill="${c.desen==='eyer'?r[2]:K}"/><path d="M34 -28 L31 -70 L14 -40 Z" fill="#3a2a24" opacity=".55"/>`,'','kd-kd');
  if(k==='dikkucuk')return sol(`<path d="M-34 -24 L-30 -66 L-10 -38 Z" fill="${r[1]}"/><path d="M-29 -32 L-27 -56 L-16 -38 Z" fill="#e7a3ab" opacity=".7"/>`,'','kd-ks')+sol(`<path d="M34 -24 L30 -66 L10 -38 Z" fill="${r[1]}"/><path d="M29 -32 L27 -56 L16 -38 Z" fill="#e7a3ab" opacity=".7"/>`,'','kd-kd');
  if(k==='yarasa')return sol(`<path d="M-44 -14 C-62 -50 -52 -86 -32 -80 C-18 -70 -12 -50 -10 -36 Z" fill="${r[0]}"/><path d="M-38 -22 C-50 -50 -44 -72 -33 -70 C-24 -62 -20 -48 -18 -36 Z" fill="#e9a8b0"/>`,'','kd-ks')+sol(`<path d="M44 -14 C62 -50 52 -86 32 -80 C18 -70 12 -50 10 -36 Z" fill="${r[0]}"/><path d="M38 -22 C50 -50 44 -72 33 -70 C24 -62 20 -48 18 -36 Z" fill="#e9a8b0"/>`,'','kd-kd');
  return ''}
 if(k==='sarkik')return sol(`<path d="M-36 -30 C-62 -30 -70 -2 -64 26 C-60 40 -48 42 -42 30 C-38 10 -34 -10 -26 -26 Z" fill="${c.desen==='duz'&&c.tuy==='uzun'?r[0]:r[2]}"/>`+(c.tuy==='uzun'?sacak(-56,18,10,18,60,160,6,r[0],7):''),'','kd-ks')+sol(`<path d="M36 -30 C62 -30 70 -2 64 26 C60 40 48 42 42 30 C38 10 34 -10 26 -26 Z" fill="${c.desen==='duz'&&c.tuy==='uzun'?r[0]:r[2]}"/>`+(c.tuy==='uzun'?sacak(56,18,10,18,20,-80,6,r[0],7):''),'','kd-kd');
 if(k==='uzun'){const f=c.desen==='beagle'?r[0]:r[2];return sol(`<path d="M-34 -28 C-64 -24 -72 14 -66 50 C-62 66 -46 66 -42 52 C-38 26 -36 0 -24 -22 Z" fill="${f}"/><path d="M-50 -10 C-60 10 -60 34 -56 50" stroke="#000" stroke-opacity=".12" stroke-width="3" fill="none"/>`,'','kd-ks')+sol(`<path d="M34 -28 C64 -24 72 14 66 50 C62 66 46 66 42 52 C38 26 36 0 24 -22 Z" fill="${f}"/><path d="M50 -10 C60 10 60 34 56 50" stroke="#000" stroke-opacity=".12" stroke-width="3" fill="none"/>`,'','kd-kd')}
 if(k==='tuylu'){const f=r[0];return sol(`<path d="M-34 -32 C-66 -28 -72 20 -64 62 C-58 78 -40 74 -36 58 C-34 30 -34 0 -22 -24 Z" fill="${f}"/>`,'','kd-ks')+sol(`<path d="M34 -32 C66 -28 72 20 64 62 C58 78 40 74 36 58 C34 30 34 0 22 -24 Z" fill="${f}"/>`,'','kd-kd')}
 if(k==='kivir'){return sol(`<ellipse cx="-50" cy="14" rx="18" ry="32" fill="${r[0]}"/>`+kivir(-50,14,16,30,16,r[2],6)+kivir(-50,12,12,26,12,r[0],6),'','kd-ks')+sol(`<ellipse cx="50" cy="14" rx="18" ry="32" fill="${r[0]}"/>`+kivir(50,14,16,30,16,r[2],6)+kivir(50,12,12,26,12,r[0],6),'','kd-kd')}
 if(k==='katli'){const f=r[2];return sol(`<path d="M-38 -26 C-58 -26 -62 -4 -56 12 C-52 20 -44 18 -40 8 C-38 -4 -34 -14 -28 -22 Z" fill="${f}"/>`,'','kd-ks')+sol(`<path d="M38 -26 C58 -26 62 -4 56 12 C52 20 44 18 40 8 C38 -4 34 -14 28 -22 Z" fill="${f}"/>`,'','kd-kd')}
 return ''}
function bas(o,id){const {c,r}=bilgi(o),g=koyuGoz(o);const en=c.burun==='uzun'?.94:c.burun==='basik'?1.08:1;
 const SX=46*en,SY=44;
 let h=`<g class="kd-bas">`+kulaklar(c,id,r,true);
 /* kafatası */
 h+=`<ellipse cx="0" cy="-4" rx="${SX}" ry="${SY}" fill="url(#${id}a)"/>`;
 if(c.tuy==='kivircik')h+=kivir(0,-34,30,14,18,r[0],9)+kivir(0,-38,22,10,12,r[1],7);
 if(c.topuz)h+=`<path d="M-8 -46 C-14 -64 14 -64 8 -46 Z" fill="${r[0]}"/><circle cx="0" cy="-50" r="5" fill="#f06a8a"/><circle cx="-6" cy="-52" r="4" fill="#f06a8a"/><circle cx="6" cy="-52" r="4" fill="#f06a8a"/>`;
 /* desen: yüz */
 if(c.desen==='eyer')h+=`<path d="M-${SX} -6 C-40 -40 -14 -48 0 -48 C14 -48 40 -40 ${SX} -6 C30 -10 18 -14 10 -6 C6 6 -6 6 -10 -6 C-18 -14 -30 -10 -${SX} -6 Z" fill="${r[2]}" opacity=".85"/>`;
 if(c.desen==='beagle')h+=`<path d="M-6 -48 C-4 -20 -10 0 -14 18 L14 18 C10 0 4 -20 6 -48 Z" fill="#fff"/>`;
 if(c.desen==='kangal'||c.desen==='maske')h+=`<path d="M-30 4 C-30 -16 -18 -20 -10 -14 C-4 -10 4 -10 10 -14 C18 -20 30 -16 30 4 C30 30 16 40 0 40 C-16 40 -30 30 -30 4 Z" fill="${r[2]}" opacity="${c.desen==='maske'?.5:.92}"/>`;
 if(c.desen==='melez'){h+=`<ellipse cx="0" cy="16" rx="32" ry="28" fill="#efe6d8"/>`+sacak(0,34,26,12,20,160,10,r[1],9)+`<ellipse cx="-17" cy="-14" rx="6" ry="4" fill="${r[1]}" opacity=".8"/><ellipse cx="17" cy="-14" rx="6" ry="4" fill="${r[1]}" opacity=".8"/>`}
 if(c.desen==='yorkie'){h+=`<ellipse cx="0" cy="8" rx="${SX-4}" ry="34" fill="${r[1]}"/>`+sacak(0,30,30,16,20,160,12,r[1],10)}
 if(c.desen==='kas'||c.desen==='eyer'||c.desen==='yorkie'&&false){h+=`<ellipse cx="-16" cy="-12" rx="5" ry="3.5" fill="${r[1]}"/><ellipse cx="16" cy="-12" rx="5" ry="3.5" fill="${r[1]}"/>`}
 /* namlu */
 const NL=c.burun==='uzun'?30:c.burun==='basik'?14:22, NW=c.burun==='basik'?30:c.burun==='uzun'?22:26, NY=c.burun==='basik'?18:20;
 const nr=c.desen==='kangal'?r[2]:c.desen==='maske'?r[0]:c.desen==='melez'?'#f3ebdf':r[1];
 h+=`<ellipse cx="0" cy="${NY}" rx="${NW}" ry="${NL}" fill="${nr}"/>`;
 if(c.burun==='basik')h+=`<path d="M-26 8 q8 6 0 12 M26 8 q-8 6 0 12 M-14 2 q14 -6 28 0" stroke="#000" stroke-opacity=".18" stroke-width="2" fill="none"/>`;
 if(c.tuy==='uzun'&&c.desen!=='yorkie')h+=sacak(0,NY+NL*.6,NW*.8,8,25,155,9,r[1],8);
 if(c.desen==='yorkie')h+=sacak(0,NY+NL*.5,NW*.9,10,20,160,10,r[1],10);
 if(c.tuy==='kivircik')h+=kivir(0,NY+NL*.7,NW*.7,6,10,r[1],5);
 /* gözler */
 const GX=c.burun==='basik'?20:17, GY=-6;
 h+=`<g class="kd-goz">`;
 for(const s of [-1,1]){h+=`<g transform="translate(${s*GX} ${GY})"><circle r="8.2" fill="#2a1b12"/><circle r="7" fill="url(#${id}g)"/><circle r="4.2" fill="#120a06"/><circle cx="-2.4" cy="-2.6" r="2.2" fill="#fff"/><circle cx="2.2" cy="2" r=".9" fill="#fff" opacity=".7"/></g>`}
 h+=`</g>`;
 h+=`<g class="kd-kapak"><ellipse cx="-${GX}" cy="${GY}" rx="9" ry="8.5" fill="url(#${id}a)"/><ellipse cx="${GX}" cy="${GY}" rx="9" ry="8.5" fill="url(#${id}a)"/></g>`;
 if(c.desen==='beagle'||c.desen==='kas'||c.desen==='kangal')h+=`<ellipse cx="-${GX}" cy="${GY-12}" rx="4.5" ry="2.8" fill="${c.desen==='kangal'?r[0]:r[1]}" opacity=".95"/><ellipse cx="${GX}" cy="${GY-12}" rx="4.5" ry="2.8" fill="${c.desen==='kangal'?r[0]:r[1]}" opacity=".95"/>`;
 /* burun + ağız */
 const BY=NY+NL*.2-6;
 h+=`<path d="M-11 ${BY} C-11 ${BY-8} 11 ${BY-8} 11 ${BY} C11 ${BY+6} 4 ${BY+9} 0 ${BY+9} C-4 ${BY+9} -11 ${BY+6} -11 ${BY} Z" fill="#1d1614"/><ellipse cx="-4" cy="${BY-3}" rx="3.5" ry="2" fill="#fff" opacity=".35"/>`;
 h+=`<path d="M0 ${BY+9} v6 M0 ${BY+15} q-8 6 -15 1 M0 ${BY+15} q8 6 15 1" stroke="#2b1d17" stroke-width="2" fill="none" stroke-linecap="round"/>`;
 h+=`<g class="kd-agiz"><path d="M-9 ${BY+16} q9 22 18 0 z" fill="#7a2638"/><path d="M-6 ${BY+20} q6 18 12 0 z" fill="#f07b8c"/></g>`;
 h+=`<g class="kp-dil"><path d="M-6 ${BY+17} q6 20 12 0 z" fill="#f07b8c"/><path d="M0 ${BY+19} v8" stroke="#d95b70" stroke-width="1.4"/></g>`;
 h+=kulaklar(c,id,r,false);
 h+=GK(o,{e:GX,y:GY,top:-48,kx:SX-2,ky:14});
 h+=`</g>`;return h}
function tasma(x,y,s,ad){const AD=String(ad||'').toLocaleUpperCase('tr').slice(0,9);return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-32 -4 q32 12 64 0 l1 9 q-33 13 -66 0 z" fill="#d43b3b"/><path d="M-32 -1 q32 12 64 0" stroke="#ff6a6a" stroke-width="1.5" fill="none"/><g class="kd-kunye"><circle cx="0" cy="10" r="2.4" fill="#c7cdd4"/><circle cx="0" cy="20" r="9" fill="#f0c64a" stroke="#c99a1f" stroke-width="1.2"/>${AD?`<text x="0" y="22" font-size="4.4" font-family="Arial" font-weight="700" text-anchor="middle" fill="#6b4a00">${AD}</text>`:''}</g></g>`}
function govdeOtur(o,id){const {c,r}=bilgi(o);const b=c.boy,kb=c.kisaBacak;
 const kuy=c.kuyruk;let kp='M150 196 C186 196 204 178 204 150';if(kuy==='kivrik')kp='M150 170 C190 150 200 110 176 104 C160 100 158 120 172 124';if(kuy==='kisa')kp='M152 196 C162 194 166 188 166 182';
 const kw=kuy==='tuylu'?16:kuy==='kalin'?14:kuy==='ince'?8:kuy==='ponpon'?7:11;
 let k=`<g class="kd-kuyruk kp-kuy"><path d="${kp}" stroke="url(#${id}k)" stroke-width="${kw}" fill="none" stroke-linecap="round"/>`;
 if(kuy==='tuylu')k+=`<path d="${kp}" stroke="${r[1]}" stroke-width="5" stroke-dasharray="3 7" fill="none" opacity=".6"/>`;
 if(kuy==='beyazuc')k+=`<circle cx="204" cy="150" r="8" fill="#fff"/>`;
 if(kuy==='ponpon')k+=`<circle cx="204" cy="148" r="13" fill="${r[0]}"/>`+kivir(204,148,10,10,8,r[2],5);
 k+=`</g>`;
 const gw=kb?64:56, gy=kb?120:86;const hy0=kb?92:56,s0=b<.8?.9:1;const GV=GG(o,{cx:120,top:hy0+44*s0,bot:194,w:gw*1.62,kol:[[100,116,kb?168:gy+30],[124,140,kb?168:gy+30]]});
 let g=k+GV.arka+`<path d="M120 ${gy-20} C${120+gw*.62} ${gy-20} ${120+gw} ${gy+30} ${120+gw*.95} ${gy+70} C${120+gw*.9} 196 ${120+gw*.5} 204 120 204 C${120-gw*.5} 204 ${120-gw*.9} 196 ${120-gw*.95} ${gy+70} C${120-gw} ${gy+30} ${120-gw*.62} ${gy-20} 120 ${gy-20} Z" fill="url(#${id}a)"/>`;
 if(c.desen==='eyer')g+=`<path d="M${120-gw*.9} ${gy+40} C${120-gw*.6} ${gy+10} ${120+gw*.6} ${gy+10} ${120+gw*.9} ${gy+40} L${120+gw*.95} ${gy+70} C${120+gw*.5} ${gy+50} ${120-gw*.5} ${gy+50} ${120-gw*.95} ${gy+70} Z" fill="${r[2]}" opacity=".9"/>`;
 if(c.desen==='beagle')g+=`<path d="M${120-gw*.95} ${gy+20} C${120-gw*.7} ${gy-4} ${120+gw*.7} ${gy-4} ${120+gw*.95} ${gy+20} L${120+gw*.95} ${gy+70} C${120+gw*.5} ${gy+40} ${120-gw*.5} ${gy+40} ${120-gw*.95} ${gy+70} Z" fill="${r[2]}" opacity=".95"/>`;
 /* göğüs */
 const gogus=c.desen==='melez'?'#f1e9dc':c.desen==='yorkie'?r[0]:c.desen==='beagle'||c.desen==='maske'?'#fff':r[1];
 g+=`<ellipse cx="120" cy="${gy+46}" rx="${gw*.55}" ry="${kb?34:48}" fill="${gogus}" opacity="${c.desen==='duz'&&c.tuy==='kisa'?.55:.9}"/>`;
 if(c.tuy==='uzun'&&c.desen!=='melez')g+=sacak(120,gy+30,gw*.5,40,30,150,10,c.desen==='yorkie'?r[0]:r[1],10);
 if(c.tuy==='kivircik')g+=kivir(120,gy+40,gw*.7,46,26,r[0],9)+kivir(120,gy+44,gw*.5,36,16,r[1],7);
 /* arka bacaklar */
 g+=`<ellipse cx="${120-gw*.82}" cy="186" rx="${kb?22:26}" ry="${kb?16:20}" fill="url(#${id}a)"/><ellipse cx="${120+gw*.82}" cy="186" rx="${kb?22:26}" ry="${kb?16:20}" fill="url(#${id}a)"/>`;
 g+=GV.on;
 /* ön bacaklar */
 const bc=c.desen==='beagle'||c.desen==='kas'||c.desen==='eyer'||c.desen==='yorkie'||c.desen==='melez'?r[1]:c.desen==='kangal'?r[0]:r[0];
 const by=kb?168:gy+30;
 g+=`<g class="kd-onbacak"><path d="M100 ${by} C98 ${by+30} 98 186 100 198 L116 198 C117 184 117 ${by+28} 116 ${by} Z" fill="${bc}"/><path d="M140 ${by} C142 ${by+30} 142 186 140 198 L124 198 C123 184 123 ${by+28} 124 ${by} Z" fill="${bc}"/>`;
 if(c.tuy==='uzun'&&c.desen!=='melez')g+=sacak(108,190,8,8,40,140,4,bc,7)+sacak(132,190,8,8,40,140,4,bc,7);
 if(c.tuy==='kivircik')g+=kivir(108,192,8,6,6,r[0],6)+kivir(132,192,8,6,6,r[0],6);
 g+=`<ellipse cx="107" cy="201" rx="12" ry="7" fill="${bc}"/><ellipse cx="133" cy="201" rx="12" ry="7" fill="${bc}"/><path d="M103 199 v4 M107 198 v5 M111 199 v4 M129 199 v4 M133 198 v5 M137 199 v4" stroke="#000" stroke-opacity=".18" stroke-width="1.2" stroke-linecap="round"/></g>`;
 g+=GV.kol+`<ellipse cx="120" cy="210" rx="${gw+10}" ry="6" fill="#000" opacity=".1"/>`;
 const hy=kb?92:56, s=b<.8?.9:1;
 g+=tasma(120,hy+46*s,s,o._ad)+GB(o,{x:120,y:hy+48*s,w:66*s});
 g+=`<g transform="translate(120 ${hy}) scale(${s})" class="kd-keyifbas">${bas(o,id)}</g>`;
 return `<g class="kd-poz kd-otur">${g}</g>`}
function govdeUzan(o,id){const {c,r}=bilgi(o);
 let g=`<ellipse cx="128" cy="206" rx="96" ry="7" fill="#000" opacity=".1"/>`;
 g+=`<g class="kd-kuyruk kp-kuy"><path d="M200 190 C228 190 236 176 232 162" stroke="url(#${id}k)" stroke-width="${c.kuyruk==='tuylu'?15:11}" fill="none" stroke-linecap="round"/></g>`;
 g+=`<path d="M70 156 C80 132 124 126 164 132 C200 138 216 162 208 186 C202 204 170 206 130 204 C96 202 66 198 62 182 C60 172 63 164 70 156 Z" fill="url(#${id}a)"/>`;
 if(c.desen==='eyer'||c.desen==='beagle')g+=`<path d="M96 140 C130 126 180 130 206 160 C190 150 140 146 100 160 Z" fill="${r[2]}" opacity=".9"/>`;
 g+=`<ellipse cx="188" cy="184" rx="26" ry="20" fill="url(#${id}a)"/>`;
 g+=GY(o,'M70 156 C80 132 124 126 164 132 C200 138 216 162 208 186 C202 204 170 206 130 204 C96 202 66 198 62 182 C60 172 63 164 70 156 Z',{x1:62,x2:214,ust:130,alt:204});
 const bc=c.desen==='beagle'||c.desen==='kas'||c.desen==='eyer'||c.desen==='yorkie'||c.desen==='melez'?r[1]:r[0];
 g+=`<g class="kd-onbacak"><path d="M70 186 C52 188 30 190 16 192 L16 204 C34 204 54 202 76 200 Z" fill="${bc}"/><path d="M88 192 C70 196 50 200 36 202 L38 212 C54 212 76 208 94 204 Z" fill="${bc}"/><ellipse cx="14" cy="198" rx="11" ry="7" fill="${bc}"/><ellipse cx="34" cy="207" rx="11" ry="7" fill="${bc}"/></g>`;
 g+=tasma(84,166,.85,o._ad)+GB(o,{x:84,y:168,w:56});
 g+=`<g transform="translate(70 140) rotate(-6) scale(.86)">${bas(o,id)}</g>`;
 return `<g class="kd-poz kd-uzan">${g}</g>`}
function govdeYuru(o,id){const {c,r}=bilgi(o);const kb=c.kisaBacak,b=c.boy;const by=kb?168:150,uz=kb?32:52;
 const bc=c.desen==='beagle'||c.desen==='kas'||c.desen==='eyer'||c.desen==='yorkie'||c.desen==='melez'?r[1]:r[0];
 const bacak=(x,cls,arka)=>`<g class="kd-bacak ${cls}" style="transform-origin:${x}px ${by}px"><path d="M${x-8} ${by-4} C${x-9} ${by+uz*.4} ${x-8} ${by+uz*.8} ${x-6} ${by+uz} L${x+7} ${by+uz} C${x+8} ${by+uz*.8} ${x+9} ${by+uz*.4} ${x+8} ${by-4} Z" fill="${bc}" ${arka?'opacity=".85"':''}/><ellipse cx="${x+2}" cy="${by+uz+2}" rx="10" ry="5.5" fill="${bc}"/></g>`;
 const kp=c.kuyruk==='kivrik'?'M64 '+(by-34)+' C40 '+(by-60)+' 36 '+(by-92)+' 56 '+(by-96)+' C70 '+(by-98)+' 70 '+(by-80)+' 60 '+(by-78):c.kuyruk==='kisa'?'M64 '+(by-30)+' C56 '+(by-34)+' 52 '+(by-40)+' 52 '+(by-44):'M64 '+(by-30)+' C44 '+(by-40)+' 34 '+(by-60)+' 30 '+(by-80);
 const kw=c.kuyruk==='tuylu'?15:c.kuyruk==='kalin'?13:c.kuyruk==='ince'?8:10;
 let g=`<ellipse cx="122" cy="${by+uz+8}" rx="${kb?92:80}" ry="6" fill="#000" opacity=".1"/>`;
 g+=bacak(84,'b2',true)+bacak(kb?170:158,'b4',true);
 g+=`<g class="kd-govdey"><g class="kd-kuyruk kp-kuy"><path d="${kp}" stroke="url(#${id}k)" stroke-width="${kw}" fill="none" stroke-linecap="round"/></g>`;
 const x1=60,x2=kb?196:184,ust=by-44,alt=by+6;
 g+=`<path d="M${x1} ${(ust+alt)/2} C${x1-2} ${ust+6} ${x1+24} ${ust} ${(x1+x2)/2} ${ust} C${x2-20} ${ust} ${x2+4} ${ust+8} ${x2+2} ${(ust+alt)/2} C${x2} ${alt} ${x2-24} ${alt+4} ${(x1+x2)/2} ${alt+2} C${x1+24} ${alt+4} ${x1+2} ${alt} ${x1} ${(ust+alt)/2} Z" fill="url(#${id}a)"/>`;
 if(c.desen==='eyer'||c.desen==='beagle')g+=`<path d="M${x1+8} ${ust+14} C${x1+30} ${ust-2} ${x2-30} ${ust-2} ${x2-14} ${ust+14} C${x2-40} ${ust+24} ${x1+40} ${ust+24} ${x1+8} ${ust+14} Z" fill="${r[2]}" opacity=".92"/>`;
 if(c.tuy==='uzun')g+=sacak((x1+x2)/2,alt-2,(x2-x1)*.42,6,20,160,10,c.desen==='yorkie'||c.desen==='melez'?r[1]:r[0],8);
 if(c.tuy==='kivircik')g+=kivir((x1+x2)/2,(ust+alt)/2,(x2-x1)*.42,18,22,r[0],8);
 g+=`<ellipse cx="${x2-12}" cy="${alt-6}" rx="18" ry="12" fill="${c.desen==='beagle'||c.desen==='maske'?'#fff':r[1]}" opacity=".7"/></g>`;
 g+=bacak(96,'b1')+bacak(kb?182:168,'b3');
 const hx=kb?200:188,hy=kb?by-58:by-70;
 g+=`<g class="kd-govdey">${tasma(hx-6,hy+40,.62,o._ad)}${GB(o,{x:hx-6,y:hy+42,w:42})}<g transform="translate(${hx} ${hy}) scale(.66)">${bas(o,id)}</g></g>`;
 return `<g class="kd-poz kd-yuru">${g}</g>`}
function svg(o,poz,ek){o=o||{};const id='kp'+(++uid);const {r}=bilgi(o);const g=koyuGoz(o);
 const govde=poz==='yuru'?govdeYuru(o,id):poz==='uzan'?govdeUzan(o,id):govdeOtur(o,id);
 return `<svg class="kd kp kd-${poz||'otur'}" viewBox="-6 -34 252 262" ${ek||''} xmlns="http://www.w3.org/2000/svg">${defs(id,r,g)}<g class="kd-nefes">${govde}</g></svg>`}
function avatar(o){o=o||{};const id='kp'+(++uid);const {r}=bilgi(o);const g=koyuGoz(o);return `<svg class="kd kp" viewBox="-78 -92 156 156" xmlns="http://www.w3.org/2000/svg">${defs(id,r,g)}${bas(o,id)}</svg>`}
const CSS=`.kp .kp-kuy{animation:kpKuy .45s ease-in-out infinite;transform-box:fill-box;transform-origin:0% 100%}
@keyframes kpKuy{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(10deg)}}
.kp .kp-dil{transform-box:fill-box;transform-origin:50% 0;animation:kpDil 1.2s ease-in-out infinite}
@keyframes kpDil{0%,100%{transform:scaleY(.15)}50%{transform:scaleY(1)}}
.kp.mirr .kp-kuy{animation-duration:.18s}
.kp.mirr .kd-bas{animation:kpEg .6s ease-in-out 3}
@keyframes kpEg{50%{transform:rotate(-10deg)}}
.kp .kd-kulak{transform-box:fill-box}
.kp .kd-ks{transform-origin:80% 10%}.kp .kd-kd{transform-origin:20% 10%}
@media (prefers-reduced-motion:reduce){.kp *{animation:none!important}}`;
function stil(){if(window.KediDetay)KediDetay.stil();if(document.getElementById('kpStil'))return;const s=document.createElement('style');s.id='kpStil';s.textContent=CSS;document.head.appendChild(s)}
window.KopekDetay={CINS,SIRA,RENK_AD,svg,avatar,stil};
})();
