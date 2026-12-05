/* Yakın oyun bağlantısı — internetsiz, yan yana.
   iOS uygulamasında: Capacitor "Yakin" eklentisi (MultipeerConnectivity: Bluetooth + Wi-Fi, internetsiz).
   Tarayıcıda (test): aynı cihazdaki sekmeler arası BroadcastChannel.
   API:
     Yakin.masaAc(oyun, bilgi, {katildi(p), ayrildi(p), mesaj(p,veri)})   p={id,ad,svg}
     Yakin.ara(oyun, bulundu(liste))                                      liste=[{masa,ad,kisi}]
     Yakin.katil(masa, bilgi, {kabul(), mesaj(veri), koptu()})
     Yakin.gonder(hedefId|null, veri)  // ev sahibi: null = herkese; misafir: hedef yok sayılır (ev sahibine gider)
     Yakin.kapat()
     Yakin.tur  -> 'yerel' | 'test'
*/
(function(){
const rid=()=>Math.random().toString(36).slice(2,10);
const yerel=()=>!!(window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.Yakin);

/* ---------- Test taşıyıcı: BroadcastChannel ---------- */
function TestTasiyici(){
  const ben=rid();let kanal=null,durum=null,zam=null;
  const ac=()=>{if(!kanal){kanal=new BroadcastChannel('poti-yakin');kanal.onmessage=e=>gel(e.data)}};
  const yolla=m=>{ac();m.kimden=ben;kanal.postMessage(m)};
  function gel(m){if(!durum||m.kimden===ben)return;
    if(durum.rol==='host'){
      if(m.tip==='bul'&&m.oyun===durum.oyun)ilan();
      else if(m.tip==='katil'&&m.masa===ben){if(durum.uye.size>=durum.max){yolla({tip:'red',hedef:m.kimden});return}
        const p={id:m.kimden,ad:m.bilgi.ad,svg:m.bilgi.svg};durum.uye.set(m.kimden,p);yolla({tip:'kabul',hedef:m.kimden});durum.h.katildi&&durum.h.katildi(p);ilan()}
      else if(m.tip==='m'&&m.hedef===ben&&durum.uye.has(m.kimden))durum.h.mesaj&&durum.h.mesaj(durum.uye.get(m.kimden),m.veri);
      else if(m.tip==='ayril'&&durum.uye.has(m.kimden)){const p=durum.uye.get(m.kimden);durum.uye.delete(m.kimden);durum.h.ayrildi&&durum.h.ayrildi(p);ilan()}
    }else if(durum.rol==='ara'){
      if(m.tip==='ilan'&&m.oyun===durum.oyun){durum.liste.set(m.kimden,{masa:m.kimden,ad:m.ad,kisi:m.kisi,t:Date.now()});durum.cb([...durum.liste.values()])}
      else if(m.tip==='kapandi'){durum.liste.delete(m.kimden);durum.cb([...durum.liste.values()])}
    }else if(durum.rol==='misafir'&&m.kimden===durum.masa){
      if(m.tip==='kabul'&&m.hedef===ben)durum.h.kabul&&durum.h.kabul();
      else if(m.tip==='red'&&m.hedef===ben){durum.h.koptu&&durum.h.koptu('dolu');durum=null}
      else if(m.tip==='m'&&(m.hedef===ben||m.hedef==null))durum.h.mesaj&&durum.h.mesaj(m.veri);
      else if(m.tip==='kapandi'){const h=durum.h;durum=null;h.koptu&&h.koptu('kapandi')}
    }}
  function ilan(){if(durum&&durum.rol==='host')yolla({tip:'ilan',oyun:durum.oyun,ad:durum.bilgi.ad,kisi:durum.uye.size+1})}
  return {
    masaAc(oyun,bilgi,h,max){this.kapat();durum={rol:'host',oyun,bilgi,h,uye:new Map(),max:max||3};ilan();zam=setInterval(ilan,1500)},
    ara(oyun,cb){this.kapat();durum={rol:'ara',oyun,cb,liste:new Map()};yolla({tip:'bul',oyun});zam=setInterval(()=>{const s=Date.now();for(const [k,v] of durum.liste)if(s-v.t>5000)durum.liste.delete(k);durum.cb([...durum.liste.values()])},2000)},
    katil(masa,bilgi,h){clearInterval(zam);durum={rol:'misafir',masa,h};yolla({tip:'katil',masa,bilgi})},
    gonder(hedef,veri){if(!durum)return;if(durum.rol==='host'){if(hedef)yolla({tip:'m',hedef,veri});else durum.uye.forEach((_,id)=>yolla({tip:'m',hedef:id,veri}))}else if(durum.rol==='misafir')yolla({tip:'m',hedef:durum.masa,veri})},
    kapat(){clearInterval(zam);if(durum&&durum.rol==='host')yolla({tip:'kapandi'});if(durum&&durum.rol==='misafir')yolla({tip:'ayril'});durum=null},
    tur:'test'};
}

/* ---------- Yerel taşıyıcı: iOS MultipeerConnectivity (Capacitor eklentisi) ---------- */
function YerelTasiyici(){
  const P=window.Capacitor.Plugins.Yakin;let durum=null,dinle=[];
  const temizle=()=>{dinle.forEach(d=>{try{d.remove()}catch(e){}});dinle=[]};
  const on=(ad,fn)=>P.addListener(ad,fn).then(d=>dinle.push(d));
  return {
    masaAc(oyun,bilgi,h,max){this.kapat();durum={rol:'host',uye:new Map(),h,max:max||3};
      on('katilmaIstegi',e=>{let b={};try{b=JSON.parse(e.bilgi||'{}')}catch(x){}const ok=durum&&durum.uye.size<durum.max;P.istegiYanitla({peer:e.peer,kabul:ok});
        if(ok){const p={id:e.peer,ad:b.ad||e.ad,svg:b.svg||''};durum.uye.set(e.peer,p)}});
      on('baglandi',e=>{const p=durum&&durum.uye.get(e.peer);if(p)h.katildi&&h.katildi(p)});
      on('koptu',e=>{const p=durum&&durum.uye.get(e.peer);if(p){durum.uye.delete(e.peer);h.ayrildi&&h.ayrildi(p)}});
      on('mesaj',e=>{const p=durum&&durum.uye.get(e.peer);if(!p)return;let v;try{v=JSON.parse(e.veri)}catch(x){return}h.mesaj&&h.mesaj(p,v)});
      P.masaAc({oyun,ad:bilgi.ad})},
    ara(oyun,cb){this.kapat();durum={rol:'ara',liste:new Map()};
      on('bulundu',e=>{durum.liste.set(e.peer,{masa:e.peer,ad:e.ad,kisi:+e.kisi||1});cb([...durum.liste.values()])});
      on('kayboldu',e=>{durum.liste.delete(e.peer);cb([...durum.liste.values()])});
      P.ara({oyun})},
    katil(masa,bilgi,h){temizle();durum={rol:'misafir',masa,h};
      on('baglandi',e=>{if(e.peer===masa)h.kabul&&h.kabul()});
      on('koptu',e=>{if(e.peer===masa){const hh=durum&&durum.h;durum=null;hh&&hh.koptu&&hh.koptu('kapandi')}});
      on('mesaj',e=>{if(e.peer!==masa)return;let v;try{v=JSON.parse(e.veri)}catch(x){return}h.mesaj&&h.mesaj(v)});
      P.katil({peer:masa,bilgi:JSON.stringify(bilgi)})},
    gonder(hedef,veri){if(!durum)return;const s=JSON.stringify(veri);if(durum.rol==='misafir')P.gonder({peer:durum.masa,veri:s});else P.gonder({peer:hedef||'',veri:s})},
    kapat(){temizle();durum=null;try{P.kapat()}catch(e){}},
    tur:'yerel'};
}

window.Yakin=yerel()?YerelTasiyici():TestTasiyici();
})();
