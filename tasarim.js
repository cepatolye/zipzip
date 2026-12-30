// Tasarımcı ekranı: bütün sayfaları gezme ve not alma. Açıkken hiçbir ilerleme kaydedilmez.
(function(){
const IZ="5b775e6f1a52b88b20db70208817fc1c52dc6a473f9b1ad6e5df2aa0e7fbe8ad",NK="zipzip-tasarim-not";
const st=document.createElement("style");st.textContent=`
body.tsr .nav{display:none}body.tsr #app{padding-bottom:96px!important}
.tsB{position:fixed;left:50%;transform:translateX(-50%);bottom:0;width:100%;max-width:520px;z-index:44;background:#2d2440;color:#fff;border-radius:20px 20px 0 0;padding:8px 10px calc(8px + env(safe-area-inset-bottom));display:none;gap:6px;align-items:center}body.tsr .tsB{display:flex}body.krAcik .tsB{display:none!important}
.tsB button{height:48px;min-width:48px;border-radius:14px;background:#46395f;color:#fff;font-size:20px;font-weight:900}.tsB button.v{background:#ffc24b;color:#4a3300}.tsB button:disabled{opacity:.35}.tsB span{flex:1;min-width:0;text-align:center;font-weight:900;font-size:14px;line-height:1.25;overflow:hidden;text-overflow:ellipsis}.tsB small{display:block;opacity:.75;font-weight:700;font-size:12px}
.tsD{background:#fff;border-radius:16px;margin-top:9px;box-shadow:0 3px 10px #a07cd01a;overflow:hidden}.tsD>summary{padding:13px 14px;font-weight:900;font-size:17px;cursor:pointer;list-style-position:inside}.tsD .tsD{margin:6px 8px;background:#f8f5ff;box-shadow:none}.tsD .tsD>summary{font-size:15.5px;padding:11px 12px}
.tsR{display:flex;flex-wrap:wrap;gap:6px;padding:2px 12px 12px}.tsR button{min-height:42px;min-width:42px;padding:4px 10px;border-radius:12px;background:#ece6fb;font-weight:900;font-size:14px;color:#4a3a63}.tsR button.e{background:#dff5e6}.tsR button.s{background:#fff0c9}.tsR button.p{background:#ffe3ea}.tsR button.n{box-shadow:inset 0 0 0 3px #ff9f2e}.tsH{padding:8px 12px 4px;font-weight:900;font-size:15px}.tsH small{color:#6a5f85}
.tsA{width:100%;box-sizing:border-box;font:inherit;font-size:17px;font-weight:700;border:3px solid #cdbcf0;border-radius:16px;padding:12px;background:#fff;color:#33264d;margin-top:12px}`;document.head.append(st);
let P=null,ara="",son=0;
const notlar=()=>{try{return JSON.parse(localStorage.getItem(NK))||{}}catch(e){return {}}},notYaz=n=>localStorage.setItem(NK,JSON.stringify(n));
const duz=t=>{const i=document.createElement("i");i.innerHTML=t;return i.textContent};
// bütün sayfalar, sırasıyla
function liste(){if(P)return P;P=[];const ek=(kod,ad,git,x)=>P.push({kod,ad,git,...x});
 [["ev","🏠 Ana sayfa","home"],["sayma","🐰 Sayma","say"],["dukkan","🧁 Dükkân","shop"],["album","📒 Albüm","album"],["bahce","🌷 Bahçe","garden"]].forEach(([k,a,g])=>ek(k,a,()=>go(g),{o:1}));
 ["Kolay","Kalanlı","Çuvallı"].forEach((a,i)=>ek("orman"+(i+1),"🐿️ Orman: "+a,()=>{S.orman={sv:i,am:0,b:[0,0,0]};ormanAc();document.querySelector("#or .btn").click()},{o:1}));
 ["Açık","Sisli","Çitli"].forEach((a,i)=>ek("hasat"+(i+1),"🍎 Hasat: "+a,()=>{S.hasat={sv:i,am:0,b:[0,0,0]};hasatAc();document.querySelector("#hs .btn").click()},{o:1}));
 ek("dersler","📚 Dersler",()=>sosGit({m:"dersler"}),{o:1});ek("rapor","📊 Nasıl gidiyor?",()=>sosGit({m:"rapor"}),{o:1});
 for(const k of dersSira()){const D=DRS[k];ek(k,D.ad+" ana sayfa",()=>sosGit({m:"ana",k}),{k,kt:"ana",y:"Ana"});
  (D.lab||[]).forEach((l,i)=>ek(`${k}-salon${i+1}`,`${D.ad}: ${l[3]}`,()=>sosGit({m:"lab",i,k}),{k,kt:"lab",y:l[2]+" "+l[3]}));
  D.U.forEach((U,u)=>{const x={k,u};ek(`${k}-u${u+1}`,`${U.ad}`,()=>sosGit({m:"unite",u,k}),{...x,kt:"ust",y:"Ünite"});ek(`${k}-u${u+1}-not`,`${U.ad}: ders notları`,()=>sosGit({m:"not",u,k}),{...x,kt:"ust",y:"📒 Notlar"});ek(`${k}-u${u+1}-test`,`${U.ad}: test`,()=>testAc(k,u),{...x,kt:"ust",y:"📝 Test"});
   D.D.filter(d=>ub(d.id)===u).forEach(d=>{const E=[d.et,d.et2,d.et3].filter(Boolean),K=d.kart.length,g=(a,s)=>()=>sosGit({m:"ders",id:d.id,k,a,st:s,ok:0}),z={...x,id:d.id};
    d.kart.forEach((c,a)=>{const n=c.s?c.s.length:1;for(let s=0;s<n;s++)ek(`${d.id}-K${a+1}${n>1?"."+(s+1):""}`,duz(c.b),g(a,s),{...z,a,s,kt:"k",y:s?"":`K${a+1}`,ar:duz(c.b+" "+(c.s?c.s[s][1]:c.t))})});
    E.forEach((e,j)=>ek(`${d.id}-E${j+1}`,duz(e.y),g(K+j,0),{...z,a:K+j,kt:"e",y:`E${j+1}`,ar:duz(e.y)}));d.q.forEach((q,j)=>ek(`${d.id}-S${j+1}`,duz(Array.isArray(q)?q[0]:q.s||q.y),g(K+E.length+j,0),{...z,a:K+E.length+j,kt:"s",y:`S${j+1}`,ar:duz(Array.isArray(q)?q[0]:q.s||q.y)}));
    pekSoru(d.id).forEach((q,j)=>{const t=duz(Array.isArray(q)?q[0]:q.s||q.y||"");ek(`${d.id}-P${j+1}`,t,()=>sosGit({m:"pek",id:d.id,i:j,at:0,ok:0,k}),{...z,pi:j,kt:"p",y:`P${j+1}`,ar:t})})})})}
 return P}
// şu an ekranda duran sayfanın sırası
function neredeyim(){const L=liste();if(cur!=="sosyal")return son;const m=sosM;let i=-1;if(m.m==="ders"&&!m.son)i=L.findIndex(x=>x.id===m.id&&x.a===m.a&&(x.s||0)===(m.st||0));else if(m.m==="pek")i=L.findIndex(x=>x.id===m.id&&x.pi===m.i);return i<0?son:i}
const bar=h(`<div class="tsB"><button data-t="l" class="v" aria-label="Sayfa listesi">☰</button><button data-t="g" aria-label="Önceki sayfa">◀</button><span></span><button data-t="n" aria-label="Not al">📝</button><button data-t="i" aria-label="Sonraki sayfa">▶</button></div>`);document.body.append(bar);
function yaz(){if(!window.tsr)return;const L=liste(),l=cur==="tasarim",i=neredeyim(),x=L[i];son=i;bar.querySelector("span").innerHTML=l?`🎨 Tasarımcı<small>${L.length} sayfa</small>`:`${x.kod}${notlar()[x.kod]?" 📝":""}<small>${i+1} / ${L.length}</small>`;bar.querySelector('[data-t=g]').disabled=l||!i;bar.querySelector('[data-t=i]').disabled=!l&&i>=L.length-1;bar.querySelector('[data-t=n]').disabled=l}
function ac(i){const L=liste();son=Math.max(0,Math.min(L.length-1,i));L[son].git();yaz();scrollTo(0,0)}
bar.onclick=e=>{const b=e.target.closest("button");if(!b)return;const t=b.dataset.t;if(t==="l")go("tasarim");else if(t==="n")notAl();else ac(cur==="tasarim"&&t==="i"?son:neredeyim()+(t==="g"?-1:1))};
function notAl(){const x=liste()[neredeyim()],N=notlar();const o=h(`<div class="ov"><div class="card" style="text-align:left"><h2 style="margin:0 0 4px">📝 ${x.kod}</h2><div class="alt">${esc(x.ad)}</div><textarea class="ytx" rows="5" placeholder="Bu sayfada ne değişsin?"></textarea><button class="btn green wide" id="k">Kaydet</button><button class="btn ghost wide" id="v" style="margin-top:8px">Vazgeç</button></div></div>`),t=o.querySelector("textarea");t.value=N[x.kod]?N[x.kod].t:"";document.body.append(o);t.focus();
 o.querySelector("#v").onclick=()=>o.remove();o.querySelector("#k").onclick=()=>{const v=t.value.trim();if(v)N[x.kod]={t:v,ad:x.ad};else delete N[x.kod];notYaz(N);o.remove();yaz();toast(v?"Not alındı 📝":"Not silindi",1500)}}
const metin=()=>{const N=Object.entries(notlar());return `Zıp Zıp sürüm ${SURUM}, ${N.length} not\n\n`+N.map(([k,n])=>`[${k}] ${n.ad}\n${n.t}`).join("\n\n")};
window.tasarim=function(v){const L=liste(),N=notlar(),nn=Object.keys(N).length;
 const dg=(x,cl)=>`<button data-i="${L.indexOf(x)}" class="${cl||""} ${N[x.kod]||x.kt==="k"&&Object.keys(N).some(k=>k.startsWith(x.kod.split(".")[0]+"."))?"n":""}">${x.y||x.ad}</button>`;
 const r=h(`<div><div class="top"><h1 style="color:#5a3fb0">🎨 Tasarımcı</h1><button class="btn ghost" id="ck" style="padding:9px 13px;font-size:15px">Çıkış</button></div><div class="alt" style="margin:8px 6px 0">Burada gezerken çocuğun yıldızları ve ilerlemesi değişmez.</div>
 ${nn?`<div class="card"><b>📝 ${nn} not</b><details style="margin-top:4px"><summary style="font-weight:800">Notları gör</summary>${Object.entries(N).map(([k,n])=>`<div style="margin-top:9px;font-weight:700"><button data-kod="${k}" class="zr">${k}</button> ${esc(n.t)}</div>`).join("")}</details><div class="row" style="margin-top:10px"><button class="btn green wide" id="gn" style="font-size:16px">📤 Notları gönder</button><button class="btn ghost" id="sl" style="font-size:16px">Sil</button></div></div>`:""}
 <input class="tsA" type="search" placeholder="🔎 Ara: kalan, mıknatıs, m3.6..." value="${esc(ara)}"><div id="so"></div><div id="ag"></div></div>`);v.append(r);
 $("#ck",r).onclick=()=>{sessionStorage.removeItem("zzT");location.reload()};
 if(nn){$("#gn",r).onclick=async()=>{const t=metin();try{if(navigator.share){await navigator.share({text:t});return}}catch(e){if(e.name==="AbortError")return}try{await navigator.clipboard.writeText(t);toast("Notlar kopyalandı 📋",2000)}catch(e){prompt("Kopyala:",t)}};
  let n=0;$("#sl",r).onclick=e=>{if(!n++){e.target.textContent="Emin misin?";return}notYaz({});go("tasarim")}}
 const ag=$("#ag",r),dt=(ic,b)=>h(`<details class="tsD"><summary>${b}</summary>${ic}</details>`);
 ag.append(dt(`<div class="tsR">${L.filter(x=>x.o).map(x=>dg(x)).join("")}</div>`,"🎮 Oyunlar ve genel sayfalar"));
 for(const k of dersSira()){const D=DRS[k],e=dt("",`${D.e} ${D.ad} <small style="color:#6a5f85">${D.D.length} durak</small>`);let dol=0;e.addEventListener("toggle",()=>{if(!e.open||dol)return;dol=1;const B=L.filter(x=>x.k===k);
   e.append(h(`<div class="tsR">${B.filter(x=>x.kt==="ana"||x.kt==="lab").map(x=>dg(x)).join("")}</div>`));
   D.U.forEach((U,u)=>e.append(dt(`<div class="tsR">${B.filter(x=>x.u===u&&x.kt==="ust").map(x=>dg(x)).join("")}</div>${D.D.filter(d=>ub(d.id)===u).map(d=>`<div class="tsH">${d.e} ${d.t} <small>${d.id}</small></div><div class="tsR">${B.filter(x=>x.id===d.id&&x.y).map(x=>dg(x,x.kt)).join("")}</div>`).join("")}`,`${U.e} ${u+1}. ${U.ad}`)))});ag.append(e)}
 r.addEventListener("click",e=>{const b=e.target.closest("[data-i]"),k=e.target.closest("[data-kod]");if(b)ac(+b.dataset.i);if(k)ac(L.findIndex(x=>x.kod===k.dataset.kod))});
 const kck=t=>t.toLocaleLowerCase("tr"),bul=()=>{const q=kck(ara.trim());ag.style.display=q.length>1?"none":"";const so=$("#so",r);if(q.length<2){so.innerHTML="";return}const D0=x=>x.id?kck(DRS[x.k].D.find(d=>d.id===x.id).t):"",R=L.filter(x=>kck(x.kod).startsWith(q)||kck(x.ad+" "+(x.ar||"")).includes(q)||x.kt==="k"&&x.a===0&&!x.s&&D0(x).includes(q));so.innerHTML=`<div class="alt" style="margin:10px 6px">${R.length} sayfa bulundu${R.length>60?", ilk 60 tanesi":""}</div>`+R.slice(0,60).map(x=>`<button class="durak" data-i="${L.indexOf(x)}" style="min-height:52px"><span class="ut"><b style="font-size:15.5px">${esc(x.ad)}</b><small>${x.kod}${x.id?" · "+DRS[x.k].ad:""}</small></span><span class="uk">›</span></button>`).join("")};
 const inp=$(".tsA",r);inp.oninput=()=>{ara=inp.value;bul()};bul()};
// giriş: ad kutusuna yazılan kullanıcı adının izi tutuyorsa açılır
const basla=()=>{save();window.tsr=1;sessionStorage.setItem("zzT","1");document.body.classList.add("tsr");S.sound=false;P=null;go("tasarim")};
window.tasarimci=async ad=>{const t=ad.trim().toLocaleLowerCase("tr").replace(/ı/g,"i").replace(/\s+/g,"");if(t.length<12||!window.crypto||!crypto.subtle)return false;const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode("zipzip|"+t));if([...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")!==IZ)return false;basla();return true};
const eski=window.go;window.go=go=function(){const r=eski.apply(this,arguments);yaz();return r};
if(sessionStorage.getItem("zzT")&&!S.firstRun)basla();
})();
