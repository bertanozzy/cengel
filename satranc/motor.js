/* Satranç motoru — tam kurallar: rok, geçerken alma, terfi, şah/mat/pat, 50 hamle, üç tekrar, yetersiz taş.
   Tahta: 64 kare, 0=a8 ... 63=h1. Taşlar: 'P','N','B','R','Q','K' beyaz; küçük harf siyah; '' boş. */
(function(){
const N=-8,S=8,E=1,W=-1;
const fil=i=>i&7, sira=i=>i>>3;
function bas(){const b=Array(64).fill('');const ust='rnbqkbnr';for(let i=0;i<8;i++){b[i]=ust[i];b[8+i]='p';b[48+i]='P';b[56+i]=ust[i].toUpperCase()}
  return {b,renk:'w',rok:{K:true,Q:true,k:true,q:true},ep:-1,yarim:0,tam:1,gecmis:[],tekrar:{}}}
const beyaz=p=>p&&p===p.toUpperCase(), siyah=p=>p&&p===p.toLowerCase();
const benim=(p,r)=>p&&(r==='w'?beyaz(p):siyah(p));
const KN=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]],KR=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
const DIK=[[-1,0],[1,0],[0,-1],[0,1]],CAP=[[-1,-1],[-1,1],[1,-1],[1,1]];
function kare(r,f){return r>=0&&r<8&&f>=0&&f<8?r*8+f:-1}
/* i karesi, r rengi tarafından saldırı altında mı */
function saldiri(b,i,r){const R=sira(i),F=fil(i);
  const p=r==='w'?'P':'p',dr=r==='w'?1:-1;for(const df of[-1,1]){const k=kare(R+dr,F+df);if(k>=0&&b[k]===p)return true}
  const n=r==='w'?'N':'n';for(const[a,c]of KN){const k=kare(R+a,F+c);if(k>=0&&b[k]===n)return true}
  const kk=r==='w'?'K':'k';for(const[a,c]of KR){const k=kare(R+a,F+c);if(k>=0&&b[k]===kk)return true}
  const rq=r==='w'?['R','Q']:['r','q'],bq=r==='w'?['B','Q']:['b','q'];
  for(const[a,c]of DIK){let rr=R+a,ff=F+c;while(rr>=0&&rr<8&&ff>=0&&ff<8){const x=b[rr*8+ff];if(x){if(rq.includes(x))return true;break}rr+=a;ff+=c}}
  for(const[a,c]of CAP){let rr=R+a,ff=F+c;while(rr>=0&&rr<8&&ff>=0&&ff<8){const x=b[rr*8+ff];if(x){if(bq.includes(x))return true;break}rr+=a;ff+=c}}
  return false}
function sahYeri(b,r){const k=r==='w'?'K':'k';return b.indexOf(k)}
function sahta(s,r){r=r||s.renk;return saldiri(s.b,sahYeri(s.b,r),r==='w'?'b':'w')}
/* sözde-yasal hamleler */
function sozde(s){const b=s.b,r=s.renk,o=r==='w'?'b':'w',L=[];
  for(let i=0;i<64;i++){const p=b[i];if(!benim(p,r))continue;const t=p.toLowerCase(),R=sira(i),F=fil(i);
    if(t==='p'){const dr=r==='w'?-1:1,bas=r==='w'?6:1,son=r==='w'?0:7;const ileri=kare(R+dr,F);
      const ekle=(a,y,ek)=>{if(sira(y)===son){for(const q of['q','r','b','n'])L.push(Object.assign({a,y,p,terfi:r==='w'?q.toUpperCase():q},ek||{}))}else L.push(Object.assign({a,y,p},ek||{}))};
      if(ileri>=0&&!b[ileri]){ekle(i,ileri);const iki=kare(R+2*dr,F);if(R===bas&&!b[iki])L.push({a:i,y:iki,p,cift:true})}
      for(const df of[-1,1]){const k=kare(R+dr,F+df);if(k<0)continue;if(b[k]&&benim(b[k],o))ekle(i,k,{al:b[k]});else if(k===s.ep)L.push({a:i,y:k,p,ep:true,al:r==='w'?'p':'P'})}}
    else if(t==='n'){for(const[a,c]of KN){const k=kare(R+a,F+c);if(k>=0&&!benim(b[k],r))L.push({a:i,y:k,p,al:b[k]||undefined})}}
    else if(t==='k'){for(const[a,c]of KR){const k=kare(R+a,F+c);if(k>=0&&!benim(b[k],r))L.push({a:i,y:k,p,al:b[k]||undefined})}
      const ana=r==='w'?60:4;if(i===ana&&!saldiri(b,i,o)){
        if(s.rok[r==='w'?'K':'k']&&!b[i+1]&&!b[i+2]&&b[i+3]===(r==='w'?'R':'r')&&!saldiri(b,i+1,o)&&!saldiri(b,i+2,o))L.push({a:i,y:i+2,p,rok:'k'});
        if(s.rok[r==='w'?'Q':'q']&&!b[i-1]&&!b[i-2]&&!b[i-3]&&b[i-4]===(r==='w'?'R':'r')&&!saldiri(b,i-1,o)&&!saldiri(b,i-2,o))L.push({a:i,y:i-2,p,rok:'q'})}}
    else{const yon=t==='r'?DIK:t==='b'?CAP:DIK.concat(CAP);for(const[a,c]of yon){let rr=R+a,ff=F+c;while(rr>=0&&rr<8&&ff>=0&&ff<8){const k=rr*8+ff;if(benim(b[k],r))break;L.push({a:i,y:k,p,al:b[k]||undefined});if(b[k])break;rr+=a;ff+=c}}}}
  return L}
function yap(s,m){const b=s.b,g={m,rok:Object.assign({},s.rok),ep:s.ep,yarim:s.yarim,tam:s.tam,al:b[m.y]};
  b[m.y]=m.terfi||m.p;b[m.a]='';if(m.ep){b[m.y+(s.renk==='w'?8:-8)]=''}
  if(m.rok==='k'){b[m.y-1]=b[m.y+1];b[m.y+1]=''}if(m.rok==='q'){b[m.y+1]=b[m.y-2];b[m.y-2]=''}
  if(m.p==='K'){s.rok.K=s.rok.Q=false}if(m.p==='k'){s.rok.k=s.rok.q=false}
  for(const[k,c]of[[63,'K'],[56,'Q'],[7,'k'],[0,'q']]){if(m.a===k||m.y===k)s.rok[c]=false}
  s.ep=m.cift?(m.a+m.y)/2:-1;s.yarim=(m.p.toLowerCase()==='p'||m.al)?0:s.yarim+1;if(s.renk==='b')s.tam++;s.renk=s.renk==='w'?'b':'w';s.gecmis.push(g);return g}
function geri(s){const g=s.gecmis.pop();if(!g)return;const m=g.m,b=s.b;s.renk=s.renk==='w'?'b':'w';
  b[m.a]=m.p;b[m.y]=m.ep?'':(g.al||'');if(m.ep){b[m.y+(s.renk==='w'?8:-8)]=m.al}
  if(m.rok==='k'){b[m.y+1]=b[m.y-1];b[m.y-1]=''}if(m.rok==='q'){b[m.y-2]=b[m.y+1];b[m.y+1]=''}
  s.rok=g.rok;s.ep=g.ep;s.yarim=g.yarim;s.tam=g.tam}
function yasal(s){const r=s.renk,L=[];for(const m of sozde(s)){yap(s,m);if(!sahta(s,r))L.push(m);geri(s)}return L}
function anahtar(s){return s.b.map(x=>x||'.').join('')+s.renk+(s.rok.K?'K':'')+(s.rok.Q?'Q':'')+(s.rok.k?'k':'')+(s.rok.q?'q':'')+s.ep}
function yetersiz(b){const t=b.filter(Boolean).filter(x=>x.toLowerCase()!=='k');if(!t.length)return true;
  if(t.length===1&&'nbNB'.includes(t[0]))return true;
  if(t.every(x=>x.toLowerCase()==='b')){const renkler=new Set();b.forEach((x,i)=>{if(x&&x.toLowerCase()==='b')renkler.add((sira(i)+fil(i))%2)});return renkler.size===1}
  return false}
function durum(s){const L=yasal(s);if(!L.length)return sahta(s)?{bitti:true,sonuc:s.renk==='w'?'0-1':'1-0',neden:'mat'}:{bitti:true,sonuc:'½-½',neden:'pat'};
  if(s.yarim>=100)return {bitti:true,sonuc:'½-½',neden:'50'};if((s.tekrar[anahtar(s)]||0)>=3)return {bitti:true,sonuc:'½-½',neden:'tekrar'};
  if(yetersiz(s.b))return {bitti:true,sonuc:'½-½',neden:'yetersiz'};return {bitti:false,sah:sahta(s)}}
function oyna(s,m){yap(s,m);const k=anahtar(s);s.tekrar[k]=(s.tekrar[k]||0)+1}
function san(s,m){/* kısa cebirsel gösterim */const fl='abcdefgh',kr=i=>fl[fil(i)]+(8-sira(i));
  if(m.rok)return m.rok==='k'?'O-O':'O-O-O';const t=m.p.toUpperCase();let x='';
  if(t!=='P'){const ayni=yasal(s).filter(n=>n.y===m.y&&n.p===m.p&&n.a!==m.a);x=t;if(ayni.length){if(ayni.every(n=>fil(n.a)!==fil(m.a)))x+=fl[fil(m.a)];else if(ayni.every(n=>sira(n.a)!==sira(m.a)))x+=(8-sira(m.a));else x+=kr(m.a)}}
  else if(m.al)x=fl[fil(m.a)];if(m.al)x+='x';x+=kr(m.y);if(m.terfi)x+='='+m.terfi.toUpperCase();
  yap(s,m);const d=yasal(s).length,c=sahta(s);geri(s);if(c)x+=d?'+':'#';return x}
/* ---- değerlendirme + arama ---- */
const DEG={p:100,n:320,b:330,r:500,q:900,k:0};
const PST={p:[0,0,0,0,0,0,0,0,50,50,50,50,50,50,50,50,10,10,20,30,30,20,10,10,5,5,10,25,25,10,5,5,0,0,0,20,20,0,0,0,5,-5,-10,0,0,-10,-5,5,5,10,10,-20,-20,10,10,5,0,0,0,0,0,0,0,0],
 n:[-50,-40,-30,-30,-30,-30,-40,-50,-40,-20,0,0,0,0,-20,-40,-30,0,10,15,15,10,0,-30,-30,5,15,20,20,15,5,-30,-30,0,15,20,20,15,0,-30,-30,5,10,15,15,10,5,-30,-40,-20,0,5,5,0,-20,-40,-50,-40,-30,-30,-30,-30,-40,-50],
 b:[-20,-10,-10,-10,-10,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,10,10,5,0,-10,-10,5,5,10,10,5,5,-10,-10,0,10,10,10,10,0,-10,-10,10,10,10,10,10,10,-10,-10,5,0,0,0,0,5,-10,-20,-10,-10,-10,-10,-10,-10,-20],
 r:[0,0,0,0,0,0,0,0,5,10,10,10,10,10,10,5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,0,0,0,5,5,0,0,0],
 q:[-20,-10,-10,-5,-5,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,5,5,5,0,-10,-5,0,5,5,5,5,0,-5,0,0,5,5,5,5,0,-5,-10,5,5,5,5,5,0,-10,-10,0,5,0,0,0,0,-10,-20,-10,-10,-5,-5,-10,-10,-20],
 k:[-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-20,-30,-30,-40,-40,-30,-30,-20,-10,-20,-20,-20,-20,-20,-20,-10,20,20,0,0,0,0,20,20,20,30,10,0,0,10,30,20],
 ks:[-50,-40,-30,-20,-20,-30,-40,-50,-30,-20,-10,0,0,-10,-20,-30,-30,-10,20,30,30,20,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,20,30,30,20,-10,-30,-30,-30,0,0,0,0,-30,-30,-50,-30,-30,-30,-30,-30,-30,-50]};
function degerle(s){const b=s.b;let v=0,mat=0;for(const p of b)if(p&&p.toLowerCase()!=='k'&&p.toLowerCase()!=='p')mat+=DEG[p.toLowerCase()];const son=mat<=1300;
  for(let i=0;i<64;i++){const p=b[i];if(!p)continue;const t=p.toLowerCase(),w=beyaz(p),j=w?i:(7-sira(i))*8+fil(i);const tb=t==='k'&&son?PST.ks:PST[t];const d=DEG[t]+tb[j];v+=w?d:-d}
  return s.renk==='w'?v:-v}
function sirala(L){return L.sort((x,y)=>((y.al?10*DEG[y.al.toLowerCase()]-DEG[y.p.toLowerCase()]:0)+(y.terfi?800:0))-((x.al?10*DEG[x.al.toLowerCase()]-DEG[x.p.toLowerCase()]:0)+(x.terfi?800:0)))}
function sakin(s,a,b,d){const st=degerle(s);if(st>=b)return b;if(a<st)a=st;if(d<=0)return a;const L=sirala(yasal(s).filter(m=>m.al||m.terfi));for(const m of L){yap(s,m);const v=-sakin(s,-b,-a,d-1);geri(s);if(v>=b)return b;if(v>a)a=v}return a}
let dugum=0,bitis=0;
function ara(s,d,a,b,ply){if(++dugum%2048===0&&Date.now()>bitis)throw 'zaman';const L=yasal(s);if(!L.length)return sahta(s)?-100000+ply:0;if(s.yarim>=100)return 0;
  if(d<=0)return sakin(s,a,b,4);sirala(L);for(const m of L){yap(s,m);const v=-ara(s,d-1,-b,-a,ply+1);geri(s);if(v>=b)return b;if(v>a)a=v}return a}
/* seviye: 1 Basit (sığ, sık küçük hatalar), 2 Normal (3 kat, nadiren eşdeğer hamle), 3 Zor (6 kata kadar, hatasız, zaman sınırlı) */
function enIyi(s,seviye,sure){const L=yasal(s);if(!L.length)return null;if(L.length===1)return L[0];
  const derin=seviye===1?2:seviye===2?3:6,hata=seviye===1?.45:seviye===2?.15:0;bitis=Date.now()+(sure||(seviye===3?2500:seviye===2?1500:600));dugum=0;
  let en=L[0],puanlar=[];const n0=s.gecmis.length;
  for(let d=1;d<=derin;d++){try{const sc=[];sirala(L);if(d>1)L.sort((x,y)=>x===en?-1:y===en?1:0);let a=-1e9;const tam=hata>0;for(const m of L){yap(s,m);const v=-ara(s,d-1,-1e9,tam?1e9:-a,1);geri(s);sc.push([m,v]);if(v>a){a=v}}sc.sort((x,y)=>y[1]-x[1]);en=sc[0][0];puanlar=sc}catch(e){if(e!=='zaman')throw e;while(s.gecmis.length>n0)geri(s);break}}
  if(hata&&puanlar.length>1&&Math.random()<hata){const iyi=puanlar.filter(x=>x[1]>=puanlar[0][1]-(seviye===1?220:35)&&x[1]>-50000);if(iyi.length)return iyi[Math.floor(Math.random()*iyi.length)][0]}
  return en}
window.Satranc={bas,yasal,oyna,geri,durum,san,enIyi,sahta,sahYeri,fil,sira,anahtar};
})();
