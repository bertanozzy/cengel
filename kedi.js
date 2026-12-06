/* Detaylı, hareketli kedi (Poncik modeli) — window.KediDetay.svg(o,poz) */
(function(){
const BEYAZ=['#ffffff','#f4f0ea','#ddd6cc'];
function renk(o){const R=(window.Ortak&&Ortak.RENK)||{};const r=R[o.tuy]||['#ffc27a','#e98a2e','#b8601a'];return r}
function gozR(o,k){const G=(window.Ortak&&Ortak.GOZ)||{};const m={yesil:['#a6ea6e','#2f8f2a'],mavi:['#9fd3ff','#2f7fd0'],sari:['#ffe27a','#d9a11a'],bal:['#f3b65a','#a8621a'],gri:['#c9d1d8','#6f7c88'],mor:['#d4b6ff','#7d4fd0']};return m[o[k]]||m.yesil}
let uid=0;
const GY=(o,d,a)=>window.Ortak&&Ortak.giysiYatay?Ortak.giysiYatay(o.tak,d,a):'',GK=(o,a)=>window.Ortak&&Ortak.giysiKafa?Ortak.giysiKafa(o.tak,a):'',GB=(o,a)=>window.Ortak&&Ortak.giysiBoyun?Ortak.giysiBoyun(o.tak,a):'',GG=(o,a)=>window.Ortak&&Ortak.giysiGovde?Ortak.giysiGovde(o.tak,a):{arka:'',on:'',kol:''};
function bas(o,id){const r=renk(o),gs=gozR(o,'gozS'),gd=gozR(o,'gozD'),burun=(window.Ortak&&Ortak.BURUN&&Ortak.BURUN[o.burun])||'#f2a0ad';
  return `<g class="kd-bas">
  <g class="kd-kulak kd-ks">
    <path d="M-46 -14 C-50 -40 -44 -62 -38 -76 C-26 -64 -14 -52 -8 -40 Z" fill="url(#${id}c)"/>
    <path d="M-40 -22 C-42 -42 -39 -56 -35 -64 C-28 -56 -20 -46 -16 -38 Z" fill="#f6b3bd"/>
    <path d="M-36 -30 l-2 -14 M-32 -32 l2 -13 M-28 -34 l4 -10" stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity=".9"/>
  </g>
  <g class="kd-kulak kd-kd">
    <path d="M46 -14 C50 -40 44 -62 38 -76 C26 -64 14 -52 8 -40 Z" fill="url(#${id}c)"/>
    <path d="M40 -22 C42 -42 39 -56 35 -64 C28 -56 20 -46 16 -38 Z" fill="#f6b3bd"/>
    <path d="M36 -30 l2 -14 M32 -32 l-2 -13 M28 -34 l-4 -10" stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity=".9"/>
  </g>
  <path d="M0 -50 C30 -50 52 -34 54 -6 C56 18 44 40 24 48 C14 52 -14 52 -24 48 C-44 40 -56 18 -54 -6 C-52 -34 -30 -50 0 -50 Z" fill="url(#${id}y)"/>
  <clipPath id="${id}h"><path d="M0 -50 C30 -50 52 -34 54 -6 C56 18 44 40 24 48 C14 52 -14 52 -24 48 C-44 40 -56 18 -54 -6 C-52 -34 -30 -50 0 -50 Z"/></clipPath>
  <g clip-path="url(#${id}h)">
    <path d="M-60 -60 H60 V2 C52 12 40 14 32 8 C26 3 22 -2 14 -4 C10 -16 8 -30 7 -52 L-7 -52 C-8 -30 -10 -16 -14 -4 C-22 -2 -26 3 -32 8 C-40 14 -52 12 -60 2 Z" fill="url(#${id}c)"/>
    <path d="M-50 -30 q6 -4 12 -2 M-48 -20 q8 -3 14 0 M50 -30 q-6 -4 -12 -2 M48 -20 q-8 -3 -14 0 M-24 -40 q3 6 2 12 M24 -40 q-3 6 -2 12 M-36 -42 q2 5 1 10 M36 -42 q-2 5 -1 10" stroke="${r[2]}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".55"/>
    <path d="M-30 6 q-6 4 -14 2 M30 6 q6 4 14 2" stroke="${r[2]}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".4"/>
  </g>
  <g class="kd-goz">
    <g transform="translate(-19 6)"><path d="M-12 0 C-8 -9 8 -9 12 0 C8 8 -8 8 -12 0 Z" fill="#3a2a18"/><path d="M-10.5 0 C-7 -7.5 7 -7.5 10.5 0 C7 6.5 -7 6.5 -10.5 0 Z" fill="url(#${id}gs)"/><ellipse class="kd-gb" rx="1.9" ry="6.6" fill="#141010"/><circle cx="-3.5" cy="-3" r="2" fill="#fff" opacity=".9"/><circle cx="3.5" cy="3" r=".9" fill="#fff" opacity=".6"/></g>
    <g transform="translate(19 6)"><path d="M-12 0 C-8 -9 8 -9 12 0 C8 8 -8 8 -12 0 Z" fill="#3a2a18"/><path d="M-10.5 0 C-7 -7.5 7 -7.5 10.5 0 C7 6.5 -7 6.5 -10.5 0 Z" fill="url(#${id}gd)"/><ellipse class="kd-gb" rx="1.9" ry="6.6" fill="#141010"/><circle cx="-3.5" cy="-3" r="2" fill="#fff" opacity=".9"/><circle cx="3.5" cy="3" r=".9" fill="#fff" opacity=".6"/></g>
  </g>
  <g class="kd-kapak"><path d="M-32 6 C-26 -6 -12 -6 -6 6 C-12 9 -26 9 -32 6 Z" fill="url(#${id}c)"/><path d="M6 6 C12 -6 26 -6 32 6 C26 9 12 9 6 6 Z" fill="${r[1]}"/><path d="M-31 7 q12 5 24 0 M7 7 q12 5 24 0" stroke="#3a2a18" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>
  <ellipse cx="-9" cy="31" rx="10" ry="8" fill="#fff"/><ellipse cx="9" cy="31" rx="10" ry="8" fill="#fff"/>
  <g class="kd-agiz"><ellipse cx="0" cy="36" rx="7" ry="8" fill="#7a2638"/><ellipse cx="0" cy="40" rx="4.5" ry="3.5" fill="#f07b8c"/><path d="M-3 30 l1.5 4 M3 30 l-1.5 4" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></g>
  <path d="M-5 21 C-5 17 5 17 5 21 C5 24 2 26 0 26 C-2 26 -5 24 -5 21 Z" fill="${burun}"/><path d="M-1.6 22.5 a1 1 0 0 0 0 .1 M1.6 22.5 a1 1 0 0 0 0 .1" stroke="#b05a6a" stroke-width="1.4" stroke-linecap="round"/>
  <path d="M0 26 v4 M0 30 q-4 4 -8 2 M0 30 q4 4 8 2" stroke="#b99a8a" stroke-width="1.3" fill="none" stroke-linecap="round"/>
  <g class="kd-biyik" stroke="#fff" stroke-width="1.1" stroke-linecap="round" fill="none">
    <path d="M-16 29 q-26 -6 -46 -2 M-16 32 q-26 0 -44 6 M-15 35 q-22 6 -38 14"/><path d="M16 29 q26 -6 46 -2 M16 32 q26 0 44 6 M15 35 q22 6 38 14"/>
  </g>
  <g class="kd-biyik" stroke="#9a8f86" stroke-width=".5" stroke-linecap="round" fill="none" opacity=".5" transform="translate(0 .8)">
    <path d="M-16 29 q-26 -6 -46 -2 M-16 32 q-26 0 -44 6 M-15 35 q-22 6 -38 14"/><path d="M16 29 q26 -6 46 -2 M16 32 q26 0 44 6 M15 35 q22 6 38 14"/>
  </g>
  ${GK(o,{e:19,y:6,top:-50,kx:50,ky:14})}
  </g>`}
function defs(o,id){const r=renk(o),gs=gozR(o,'gozS'),gd=gozR(o,'gozD');
  return `<defs>
  <radialGradient id="${id}y" cx=".45" cy=".35" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".75" stop-color="#f6f2ec"/><stop offset="1" stop-color="#e4ddd2"/></radialGradient>
  <radialGradient id="${id}c" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="${r[0]}"/><stop offset=".6" stop-color="${r[1]}"/><stop offset="1" stop-color="${r[2]}"/></radialGradient>
  <radialGradient id="${id}g" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#f3eee7"/><stop offset="1" stop-color="#d8d0c4"/></radialGradient>
  <radialGradient id="${id}gs" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="${gs[0]}"/><stop offset="1" stop-color="${gs[1]}"/></radialGradient>
  <radialGradient id="${id}gd" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="${gd[0]}"/><stop offset="1" stop-color="${gd[1]}"/></radialGradient>
  <linearGradient id="${id}k" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${r[1]}"/><stop offset="1" stop-color="${r[0]}"/></linearGradient>
  </defs>`}
function tasma(x,y,s){const AD=(tasma.ad||'PONCİK').toLocaleUpperCase('tr').slice(0,9);return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 -4 q30 12 60 0 l1 8 q-31 13 -62 0 z" fill="#2f5fbf"/><path d="M-30 -1 q30 12 60 0" stroke="#4f86e8" stroke-width="1.5" fill="none"/><g class="kd-kunye"><circle cx="0" cy="9" r="2.4" fill="#c7cdd4"/><path d="M-9 11 h18 v12 q0 4 -4 4 h-10 q-4 0 -4 -4 z" fill="#dfe4ea" stroke="#9aa3ad" stroke-width="1"/><text x="0" y="20" font-size="4.6" font-family="Arial" font-weight="700" text-anchor="middle" fill="#4a5560">${AD}</text></g></g>`}
function kuyruk(id,d,cls){return `<g class="${cls||'kd-kuyruk'}"><path d="${d}" stroke="url(#${id}k)" stroke-width="15" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#fff" stroke-opacity=".35" stroke-width="15" stroke-dasharray="4 9" fill="none"/><path d="${d}" stroke="#ffe9cf" stroke-width="15" stroke-dasharray="0 1000" fill="none"/></g>`}
function yuruyus(o,id){
  const bacak=(x,cls,arka)=>`<g class="kd-bacak ${cls}" style="transform-origin:${x}px 150px"><path d="M${x-8} 146 C${x-9} 168 ${x-8} 188 ${x-6} 200 L${x+7} 200 C${x+8} 188 ${x+9} 168 ${x+8} 146 Z" fill="${arka?'#e9e3da':'#fbf8f3'}"/><ellipse cx="${x+2}" cy="202" rx="10" ry="5.5" fill="${arka?'#ece6dd':'#fff'}"/></g>`;
  return `<g class="kd-poz kd-yuru">
  <ellipse cx="122" cy="208" rx="78" ry="6" fill="#000" opacity=".1"/>
  ${bacak(84,'b2',true)}${bacak(158,'b4',true)}
  <g class="kd-govdey">
  ${kuyruk(id,'M66 128 C40 118 30 92 38 66 C42 52 54 46 60 52','kd-kuyruk kd-kuyrukY')}
  <path d="M60 128 C58 108 80 96 120 96 C160 96 180 106 182 126 C184 146 164 156 120 156 C80 156 62 148 60 128 Z" fill="url(#${id}g)"/>
  <path d="M74 112 q46 -12 96 0" stroke="#e2dbd0" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/>
  <path d="M86 150 q34 8 70 0" stroke="#e2dbd0" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>
  </g>
  ${bacak(94,'b1')}${bacak(166,'b3')}
  <g class="kd-govdey">${tasma(178,104,.62)}${GB(o,{x:178,y:106,w:40})}<g transform="translate(186 84) scale(.66)">${bas(o,id)}</g></g>
  </g>`}
function oturus(o,id){const G=GG(o,{cx:120,top:96,bot:192,w:104,kol:[[100,116,118],[124,140,118]]});
  return `<g class="kd-poz kd-otur">
  ${kuyruk(id,'M148 196 C190 200 204 176 196 148 C192 132 182 124 176 126','kd-kuyruk')}${G.arka}
  <path d="M120 60 C150 60 168 92 172 130 C176 168 166 196 150 204 L90 204 C74 196 64 168 68 130 C72 92 90 60 120 60 Z" fill="url(#${id}g)"/>
  <ellipse cx="78" cy="186" rx="26" ry="20" fill="url(#${id}g)"/><ellipse cx="162" cy="186" rx="26" ry="20" fill="url(#${id}g)"/>
  <path d="M104 92 q-6 10 -2 22 M136 92 q6 10 2 22 M110 104 q10 6 20 0 M114 116 q6 4 12 0" stroke="#d8d0c4" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>
  ${G.on}<g class="kd-onbacak"><path d="M100 120 C98 150 98 178 100 198 L116 198 C117 176 117 148 116 122 Z" fill="#fbf8f3"/><path d="M140 120 C142 150 142 178 140 198 L124 198 C123 176 123 148 124 122 Z" fill="#fbf8f3"/>
  <ellipse cx="107" cy="201" rx="12" ry="7" fill="#fff"/><ellipse cx="133" cy="201" rx="12" ry="7" fill="#fff"/><path d="M103 199 v4 M107 198 v5 M111 199 v4 M129 199 v4 M133 198 v5 M137 199 v4" stroke="#d6cdc2" stroke-width="1.2" stroke-linecap="round"/></g>
  <ellipse cx="120" cy="210" rx="62" ry="6" fill="#000" opacity=".1"/>
  ${G.kol}${tasma(120,98,1)}${GB(o,{x:120,y:100,w:64})}
  <g transform="translate(120 52)">${bas(o,id)}</g>
  </g>`}
function uzanis(o,id){
  return `<g class="kd-poz kd-uzan">
  <ellipse cx="128" cy="206" rx="92" ry="7" fill="#000" opacity=".1"/>
  ${kuyruk(id,'M196 190 C226 194 232 172 222 160','kd-kuyruk')}
  <path d="M70 150 C80 128 120 122 160 128 C196 134 214 158 206 184 C200 202 170 206 130 204 C96 202 66 196 62 180 C60 170 63 160 70 150 Z" fill="url(#${id}g)"/>
  <ellipse cx="186" cy="182" rx="26" ry="20" fill="url(#${id}g)"/>${GY(o,'M70 150 C80 128 120 122 160 128 C196 134 214 158 206 184 C200 202 170 206 130 204 C96 202 66 196 62 180 C60 170 63 160 70 150 Z',{x1:62,x2:212,ust:126,alt:204})}
  <path d="M120 140 q20 -6 40 0 M110 152 q24 -4 48 2" stroke="#d8d0c4" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>
  <g class="kd-onbacak"><path d="M64 184 C50 186 32 188 20 190 L20 202 C34 202 52 200 70 198 Z" fill="#fbf8f3"/><path d="M84 190 C70 194 52 198 40 200 L42 210 C56 210 74 206 90 202 Z" fill="#f6f2ec"/>
  <ellipse cx="18" cy="196" rx="11" ry="7" fill="#fff"/><ellipse cx="38" cy="205" rx="11" ry="7" fill="#fff"/></g>
  ${tasma(80,168,.85)}${GB(o,{x:80,y:170,w:54})}
  <g transform="translate(78 126) rotate(-8) scale(.92)">${bas(o,id)}</g>
  </g>`}
function keyif(o,id){
  return `<g class="kd-poz kd-keyif">
  <ellipse cx="120" cy="210" rx="96" ry="7" fill="#000" opacity=".1"/>
  ${kuyruk(id,'M168 196 C200 200 218 196 228 186','kd-kuyruk')}${(()=>{const G=GG(o,{cx:120,top:96,bot:190,w:92});return G.arka})()}
  <path d="M120 66 C150 66 164 96 168 128 C174 168 170 192 150 200 L90 200 C70 192 66 168 72 128 C76 96 90 66 120 66 Z" fill="url(#${id}g)"/>
  <ellipse cx="120" cy="160" rx="40" ry="34" fill="#fbf8f3"/>${(()=>{const G=GG(o,{cx:120,top:96,bot:190,w:92});return G.on})()}<path d="M104 150 q16 8 32 0 M108 164 q12 6 24 0" stroke="#e3dbd0" stroke-width="2" fill="none" stroke-linecap="round"/>
  <path d="M86 186 C70 192 46 198 26 204 L30 214 C52 212 76 206 96 198 Z" fill="#fbf8f3"/><path d="M154 186 C170 192 194 198 214 204 L210 214 C188 212 164 206 144 198 Z" fill="#fbf8f3"/>
  <g><ellipse cx="24" cy="208" rx="12" ry="9" fill="#fff"/><ellipse cx="24" cy="208" rx="5" ry="4" fill="#d99aa2"/><circle cx="17" cy="203" r="2" fill="#d99aa2"/><circle cx="22" cy="200" r="2" fill="#d99aa2"/><circle cx="28" cy="201" r="2" fill="#d99aa2"/>
  <ellipse cx="216" cy="208" rx="12" ry="9" fill="#fff"/><ellipse cx="216" cy="208" rx="5" ry="4" fill="#d99aa2"/><circle cx="223" cy="203" r="2" fill="#d99aa2"/><circle cx="218" cy="200" r="2" fill="#d99aa2"/><circle cx="212" cy="201" r="2" fill="#d99aa2"/></g>
  <path d="M96 118 C92 140 100 156 110 162" stroke="#f4efe8" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M144 118 C148 140 140 156 130 162" stroke="#f4efe8" stroke-width="14" fill="none" stroke-linecap="round"/>
  <ellipse cx="111" cy="163" rx="8" ry="6" fill="#fff"/><ellipse cx="129" cy="163" rx="8" ry="6" fill="#fff"/>
  ${tasma(122,102,1)}${GB(o,{x:122,y:104,w:64})}
  <g transform="translate(120 56) rotate(6)" class="kd-keyifbas">${bas(o,id)}</g>
  </g>`}
function svg(o,poz,ek){o=o||{};tasma.ad=o._ad;const id='kd'+(++uid);poz=poz||'otur';
  const govde=poz==='yuru'?yuruyus(o,id):poz==='uzan'?uzanis(o,id):poz==='keyif'?keyif(o,id):oturus(o,id);
  return `<svg class="kd kd-${poz}" viewBox="-6 -34 252 262" ${ek||''} xmlns="http://www.w3.org/2000/svg">${defs(o,id)}<g class="kd-nefes">${govde}</g></svg>`}
const CSS=`.kd{overflow:visible}
.kd .kd-nefes{transform-origin:120px 205px;animation:kdNefes 3.2s ease-in-out infinite}
@keyframes kdNefes{50%{transform:scale(1.012,.985)}}
.kd .kd-kuyruk{transform-box:fill-box;transform-origin:0% 100%;animation:kdKuyruk 2.6s ease-in-out infinite}
@keyframes kdKuyruk{0%,100%{transform:rotate(0)}50%{transform:rotate(-7deg)}}
.kd .kd-kapak{transform-box:fill-box;transform-origin:50% 100%;transform:scaleY(0);animation:kdKirp 5.5s infinite}
@keyframes kdKirp{0%,94%,100%{transform:scaleY(0)}96%{transform:scaleY(1)}}
.kd .kd-kks,.kd .kd-ks{transform-box:fill-box;transform-origin:70% 90%}
.kd .kd-kd{transform-box:fill-box;transform-origin:30% 90%;animation:kdKulak 7s infinite}
@keyframes kdKulak{0%,90%,100%{transform:rotate(0)}92%{transform:rotate(10deg)}94%{transform:rotate(-4deg)}}
.kd .kd-agiz{transform-box:fill-box;transform-origin:50% 0;transform:scaleY(0)}
.kd .kd-bas{transition:transform .5s}
.kd.esne .kd-agiz{animation:kdAgiz 2.2s ease-in-out}
@keyframes kdAgiz{0%,100%{transform:scaleY(0)}30%,70%{transform:scaleY(1.6)}}
.kd.esne .kd-kapak{animation:kdKapa 2.2s ease-in-out}
@keyframes kdKapa{0%,100%{transform:scaleY(0)}20%,80%{transform:scaleY(1)}}
.kd.esne .kd-bas{animation:kdBasGeri 2.2s ease-in-out}
@keyframes kdBasGeri{30%,70%{transform:rotate(-8deg) translateY(-3px)}}
.kd.gerin .kd-nefes{animation:kdGerin 2.4s ease-in-out}
@keyframes kdGerin{30%,60%{transform:scale(1.12,.9) translateY(10px)}}
.kd.gerin .kd-onbacak{animation:kdPati 2.4s ease-in-out}
@keyframes kdPati{30%,60%{transform:translateX(-12px)}}
.kd.zipla .kd-nefes{animation:kdZip .7s ease}
@keyframes kdZip{40%{transform:translateY(-14px) scale(.97,1.04)}}
.kd.mirr .kd-bas{animation:kdMirr .5s ease-in-out 4}
@keyframes kdMirr{50%{transform:rotate(4deg)}}

.kd .kd-bacak{animation:kdAdim .56s ease-in-out infinite alternate}
.kd .kd-bacak.b2,.kd .kd-bacak.b3{animation-delay:-.56s}
@keyframes kdAdim{from{transform:rotate(-20deg)}to{transform:rotate(20deg)}}
.kd-yuru .kd-govdey{animation:kdBob .28s ease-in-out infinite alternate}
@keyframes kdBob{to{transform:translateY(-2.5px)}}
.kd-yuru .kd-kuyrukY{transform-box:fill-box;transform-origin:90% 100%;animation:kdKY 1.1s ease-in-out infinite}
@keyframes kdKY{50%{transform:rotate(9deg)}}
.kd-yuru .kd-nefes{animation:none}
@media (prefers-reduced-motion:reduce){.kd *{animation:none!important}}`;
function stil(){if(document.getElementById('kdStil'))return;const s=document.createElement('style');s.id='kdStil';s.textContent=CSS;document.head.appendChild(s)}
function oynat(el,hareket,ms){const s=el&&el.querySelector('svg.kd');if(!s)return;s.classList.remove('esne','gerin','zipla','mirr');void s.getBBox();s.classList.add(hareket);setTimeout(()=>s.classList.remove(hareket),ms||2400)}
window.KediDetay={svg,stil,oynat};
})();
