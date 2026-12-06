/* Ortak ses — window.Ses.cal('ad'), Ses.acik(), Ses.ayarla(bool), Ses.dugme() -> 🔊/🔇
   Dosya yok: sesler tarayıcıda sentezlenir (hafif, internetsiz). Ayar: localStorage 'salon_ses' ('1' açık / '0' kapalı). */
(function(){
let AC=null;
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return null}}if(AC.state==='suspended')AC.resume();return AC}
function acik(){try{return localStorage.getItem('salon_ses')!=='0'}catch(e){return true}}
function ayarla(v){try{localStorage.setItem('salon_ses',v?'1':'0')}catch(e){}document.querySelectorAll('[data-ses-dugme]').forEach(b=>b.textContent=v?'🔊':'🔇');if(v)cal('tik')}
function ton(f,d,tip,v,gec,f2){const a=ac();if(!a)return;const t=a.currentTime+(gec||0),o=a.createOscillator(),g=a.createGain();o.type=tip||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v||.15,t+.012);g.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.03)}
function gurultu(d,v,gec,fr){const a=ac();if(!a)return;const t=a.currentTime+(gec||0),n=Math.floor(a.sampleRate*d),b=a.createBuffer(1,n,a.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*(1-i/n);
  const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=fr||2400;g.gain.value=v||.2;s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}
const S={
  tik:()=>ton(880,.05,'triangle',.08),
  koy:()=>{ton(196,.09,'triangle',.18);gurultu(.05,.12,0,1200)},
  tas:()=>{gurultu(.06,.35,0,3200);ton(1200,.03,'square',.03)},
  cek:()=>{gurultu(.09,.18,0,1800);ton(520,.06,'triangle',.06,.02)},
  temiz:()=>[523,659,784,1047].forEach((f,i)=>ton(f,.16,'triangle',.13,i*.055)),
  kombo:()=>[659,784,988,1319].forEach((f,i)=>ton(f,.18,'square',.06,i*.05)),
  para:()=>{ton(988,.08,'square',.06);ton(1319,.16,'square',.06,.07)},
  kazan:()=>[523,659,784,1047,1319].forEach((f,i)=>ton(f,.22,'triangle',.14,i*.09)),
  kaybet:()=>[392,330,262].forEach((f,i)=>ton(f,.25,'sine',.12,i*.14)),
  hata:()=>ton(180,.18,'sawtooth',.06,0,120),
  harf:()=>ton(740,.045,'sine',.1),
  kelime:()=>[784,988,1175].forEach((f,i)=>ton(f,.12,'triangle',.11,i*.06)),
  miyav:()=>{ton(620,.32,'sawtooth',.05,0,900);ton(900,.22,'sine',.06,.12,520)},
  hav:()=>{ton(320,.09,'sawtooth',.09,0,180);ton(300,.1,'sawtooth',.08,.16,170)},
  mama:()=>{for(let i=0;i<6;i++)gurultu(.03,.18,i*.05,2600+Math.random()*1200)},
  tara:()=>gurultu(.35,.08,0,5200),
  mirr:()=>{for(let i=0;i<10;i++)ton(55+Math.random()*8,.07,'sawtooth',.05,i*.07)}
};
function cal(n){if(!acik())return;try{S[n]&&S[n]()}catch(e){}}
function dugme(st){return '<button data-ses-dugme aria-label="Ses" style="'+(st||'')+'">'+(acik()?'🔊':'🔇')+'</button>'}
document.addEventListener('click',e=>{const b=e.target.closest('[data-ses-dugme]');if(!b)return;e.preventDefault();e.stopPropagation();ayarla(!acik())},true);
/* iOS: ilk dokunuşta ses motorunu uyandır */
const uyan=()=>{if(acik())ac();removeEventListener('pointerdown',uyan,true)};addEventListener('pointerdown',uyan,true);
window.Ses={cal,acik,ayarla,dugme};
})();
