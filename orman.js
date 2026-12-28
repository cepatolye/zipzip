// Bölme Ormanı: sincaplar kestane paylaşıyor. Çocuk herkese kaç tane düşeceğini söyler, dağıtır, olanı görür.
(function(){
const st=document.createElement("style");st.textContent=`
.orS{display:grid;gap:7px;margin-top:8px}.orT{background:#eaf6e4;border-radius:16px;padding:6px 4px 7px;text-align:center;min-height:104px;box-shadow:inset 0 -5px 0 #cfe8c3;min-width:0}.orT.uz{background:#ffe6e2;box-shadow:inset 0 -5px 0 #f5bdb5}.orT.mu{background:#fff3cf;box-shadow:inset 0 -5px 0 #f1d68c}
.orF{font-size:32px;line-height:1.1;position:relative;display:inline-block}.orF i{position:absolute;right:-15px;top:-5px;font-style:normal;font-size:19px}.orB{display:flex;flex-wrap:wrap;justify-content:center;gap:1px 2px;min-height:44px;align-content:flex-start}
.orK{font-size:19px;line-height:1.12;width:21px;text-align:center;display:inline-block}.orS.dar .orB .orK,.orY.cok .orK{font-size:16px;width:17px}
.orC{display:inline-grid;place-items:center;width:30px;height:32px;border-radius:9px 9px 13px 13px;background:#b5763a;color:#fff;font-weight:900;font-size:14px;box-shadow:inset 0 6px 0 #8a5525}.orS.dar .orC{width:25px;height:28px;font-size:12px}
.orY{background:#f6ead9;border-radius:18px;padding:9px;margin-top:10px;min-height:62px;display:flex;flex-wrap:wrap;gap:3px;justify-content:center;align-content:center;position:relative}.orY.kl{background:#ffe0dc}.orY.kl:after{content:"kalan";font-weight:900;color:#b3261e;font-size:15px;align-self:center;margin-left:6px}
.orA{display:flex;align-items:center;justify-content:center;gap:12px;margin-top:10px}.orA button{width:58px;height:54px;border-radius:17px;background:#efe7ff;color:#5a3fb0;font-size:30px;font-weight:900}.orA b{font-size:40px;min-width:62px;text-align:center;font-weight:900}
.orN{display:flex;gap:4px;margin:8px 2px 0}.orN i{flex:1;height:8px;border-radius:8px;background:#eee8f7}.orN i.d{background:#5cc28a}.orN i.y{background:#ffc24b}
#al,#hb{scroll-margin-bottom:104px}.orL{display:grid;grid-template-columns:1fr 1fr 1fr;gap:7px;margin-top:12px}.orL button{background:#fff;border-radius:16px;padding:9px 4px;font-weight:900;font-size:14px;line-height:1.25;box-shadow:0 3px 10px #a07cd01a}.orL button.on{background:#2f7d4f;color:#fff}.orL span{display:block;font-size:22px}`;document.head.append(st);
const TUR=8,SV=[["🌰","Kolay","Her sincaba eşit sayıda kestane düşecek."],["🍂","Kalanlı","Bu sefer kestane artabilir. Artan, kalandır."],["🎒","Çuvallı","Her çuvalda 10 kestane var. Önce çuvalları, sonra kestaneleri dağıt."]];
const ek=(n,L)=>typeof m1ek==="function"?m1ek(n,L):n,de=n=>typeof m1e==="function"?m1e(n):n;
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),bekle=t=>new Promise(o=>setTimeout(o,t));
let D=null; // süren oyun
const kayit=()=>S.orman||(S.orman={sv:0,am:0,b:[0,0,0]});
function soru(sv,son){let a,k,d=0;do{if(sv===0){k=R(2,5);a=k*R(2,9)}else if(sv===1){k=R(2,6);a=k*R(1,7)+R(1,k-1)}else{k=R(2,5);a=k*R(11,k<4?28:19)+(Math.random()<.35?R(1,k-1):0)}}while(++d<30&&son.includes(a+"/"+k)||a>99||a<k);return {a,k}}
function yeni(sv){D={sv,i:0,ok:0,iz:[],son:[]};sira()}
function sira(){const q=soru(D.sv,D.son);D.son.push(q.a+"/"+q.k);Object.assign(D,q,{yan:0,es:0,cv:0,bit:0,f:D.sv===2?"c":"k",n:1,mesgul:0});go("orman")}
// eleman bulunduğu yerden yeni kutusuna uçar
function uc(el,hedef,g){const a=el.getBoundingClientRect();hedef.append(el);const b=el.getBoundingClientRect();el.animate([{transform:`translate(${a.x-b.x}px,${a.y-b.y}px)`},{transform:`translate(${(a.x-b.x)/2}px,${(a.y-b.y)/2-26}px) scale(1.25)`,offset:.55},{transform:"none"}],{duration:430,delay:g,fill:"backwards",easing:"ease-out"})}
const kes=()=>{const e=document.createElement("span");e.className="orK";e.textContent="🌰";return e},cuv=()=>{const e=document.createElement("span");e.className="orC";e.textContent="10";return e};
function orman(v){const K=kayit();if(!D||D.v!==1&&!D.son)D=null;
 const r=h(`<div>${hdr("🐿️ Bölme Ormanı","#2f7d4f")}<div class="orL">${SV.map(([e,t],i)=>`<button data-s="${i}" class="${(D?D.sv:K.sv)===i?"on":""}"><span>${e}</span>${t}${K.b[i]?" "+"⭐".repeat(K.b[i]):""}</button>`).join("")}</div><div class="card" id="or"></div></div>`);v.append(r);
 r.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{SFX.tap();K.sv=+b.dataset.s;save();yeni(K.sv)});const c=$("#or",r);
 if(!D){c.innerHTML=`<div class="center"><div style="font-size:58px">🐿️🌰🐿️</div><h2 style="margin:6px 0">Kış geliyor, sincaplar aç!</h2><div class="alt">Kestaneleri eşit paylaştır. Herkese kaç tane düşer?</div>${K.am?`<div style="font-weight:900;margin-top:8px">🏠 Kışlık ambarda ${K.am} kestane var</div>`:""}</div><button class="btn green wide" style="margin-top:14px">Başla</button>`;$(".btn",c).onclick=()=>{SFX.tap();yeni(K.sv)};return}
 if(D.i>=TUR)return bitis(c,K);
 oyna(c,K)}
function bitis(c,K){const y=D.ok>=7?3:D.ok>=5?2:1;if(!D.sn){D.sn=1;K.b[D.sv]=Math.max(K.b[D.sv],y);save();SFX.win();confetti();addStars(y+1,c)}
 c.innerHTML=`<div class="center"><div style="font-size:60px">${y===3?"🏆":y===2?"🌟":"🌱"}</div><h2>${"⭐".repeat(y)}</h2><div style="font-weight:800">${TUR} paylaştırmadan ${D.ok} tanesini ilk denemede bildin.</div><div style="font-weight:900;margin-top:8px">🏠 Ambarda artık ${K.am} kestane var</div></div><button class="btn green wide" id="b1" style="margin-top:14px">🔁 Yeniden oyna</button>${D.sv<2?`<button class="btn wide" id="b2" style="margin-top:10px">${SV[D.sv+1][0]} ${SV[D.sv+1][1]} seviyeye geç</button>`:""}`;
 $("#b1",c).onclick=()=>{SFX.tap();yeni(D.sv)};if($("#b2",c))$("#b2",c).onclick=()=>{SFX.tap();K.sv=D.sv+1;save();yeni(K.sv)}}
function oyna(c,K){const {a,k}=D,q=D;D.v=1;
 c.innerHTML=`<div class="orN">${Array.from({length:TUR},(_,i)=>`<i class="${D.iz[i]||""}"></i>`).join("")}</div><div class="center srq" style="margin:8px 0 0"><b>${a}</b> kestane, <b>${k}</b> sincap</div><div class="alt center" id="ac">${SV[D.sv][2]}</div>
 <div class="orS ${k>4?"dar":""}" style="grid-template-columns:repeat(${k},1fr)">${Array.from({length:k},()=>`<div class="orT"><span class="orF">🐿️<i></i></span><div class="orB"></div></div>`).join("")}</div><div class="orY"></div><div id="hb" aria-live="polite"></div>
 <div id="al"><div class="center" style="font-weight:900;margin-top:10px" id="so"></div><div class="orA"><button data-cok="1" data-d="-1" aria-label="Azalt">−</button><b aria-live="polite">1</b><button data-cok="1" data-d="1" aria-label="Artır">+</button></div><button class="btn green wide" id="dg" style="margin-top:10px">Dağıt!</button></div>`;
 const Y=$(".orY",c),T=[...c.querySelectorAll(".orT")],B=T.map(t=>$(".orB",t)),hb=$("#hb",c),al=$("#al",c),so=$("#so",c),say=$(".orA b",c),canli=()=>c.isConnected&&D===q&&q.i===no,no=q.i;
 const yuz=(i,e,s)=>{$("i",T[i]).textContent=e;T[i].className="orT "+(s||"")},sormaca=()=>{so.textContent=q.f==="c"?"Herkese kaç çuval?":"Herkese kaç kestane?";q.n=1;say.textContent=1};
 if(q.f==="c"){for(let i=0;i<Math.floor(a/10);i++)Y.append(cuv());for(let i=0;i<a%10;i++)Y.append(kes())}else for(let i=0;i<a;i++)Y.append(kes());
 const cokMu=()=>Y.classList.toggle("cok",Y.children.length>28);cokMu();sormaca();
 c.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{if(q.mesgul)return;q.n=Math.max(q.f==="c"||D.sv===2?0:1,Math.min(30,q.n+ +b.dataset.d));say.textContent=q.n;SFX.tap()});
 const mesaj=(t,m)=>{hb.innerHTML=typeof balon==="function"?balon(t,m,"mat"):`<div class="hintbox">💡 ${m}</div>`;hb.scrollIntoView({block:"nearest",behavior:"smooth"})};
 $("#dg",c).onclick=async()=>{if(q.mesgul)return;q.mesgul=1;al.style.opacity=.45;hb.innerHTML="";const cu=q.f==="c",sec=cu?".orC":".orK",P=[...Y.querySelectorAll(sec)],top=P.length,v=q.n,ist=v*k,ad=cu?"çuval":"kestane",hiz=Math.min(90,2400/Math.max(1,Math.min(ist,top))),git=[];
  let j=0;for(let t=0;t<v;t++)for(let i=0;i<k;i++){if(j>=top)break;const e=P[j];uc(e,B[i],j*hiz);git.push(e);j++}
  const sesl=Math.min(10,j);for(let z=0;z<sesl;z++)setTimeout(()=>canli()&&SFX.pop(),z*(j*hiz)/sesl);
  await bekle(j*hiz+520);if(!canli())return;const kal=top-j;
  if(ist>top||kal>=k){q.yan++;SFX.no();
   if(ist>top){for(let i=0;i<k;i++)B[i].querySelectorAll(sec).length<v+(0)?yuz(i,"😢","uz"):yuz(i,"😋");mesaj("d",`Yetmedi! ${v} × ${k} = ${ist} ama ${top} ${ad} var. Biraz azalt.`)}
   else{for(let i=0;i<k;i++)yuz(i,"🤔");mesaj("i",`${kal} ${ad} kaldı, ${k} sincap var. Herkese ${Math.floor(kal/k)>1?"daha fazlası":"1 tane daha"} düşer. Artır!`)}
   await bekle(2600);if(!canli())return;git.reverse().forEach((e,z)=>{uc(e,Y,z*12)});const sir=[...Y.querySelectorAll(".orC"),...Y.querySelectorAll(".orK")];sir.forEach(e=>Y.append(e));await bekle(git.length*12+460);if(!canli())return;for(let i=0;i<k;i++)yuz(i,"");q.mesgul=0;al.style.opacity=1;return}
  SFX.ok();for(let i=0;i<k;i++)yuz(i,"😊","mu");
  if(cu){q.cv=v;const bir=a%10,L=kal;await bekle(500);if(!canli())return;
   if(L){[...Y.querySelectorAll(".orC")].forEach(e=>{const s=[];for(let i=0;i<10;i++){const z=kes();z.animate([{transform:"scale(0)"},{transform:"scale(1.3)",offset:.7},{transform:"none"}],{duration:380,delay:i*45,fill:"backwards"});s.push(z)}e.replaceWith(...s)});cokMu();SFX.hop();mesaj("i",`Kalan ${L} çuvalı açtık: ${L*10}${bir?` + ${bir} = ${L*10+bir}`:""} kestane oldu. Bölmede buna "indir" deriz.`)}
   else mesaj("g",bir?`Çuvallar bitti. Şimdi ${bir} kestaneyi paylaştır.`:"Çuvallar tam bölündü!");
   if(L*10+bir){q.f="k";sormaca();if(L*10+bir<k){q.n=0;say.textContent=0}for(let i=0;i<k;i++)T[i].className="orT";q.mesgul=0;al.style.opacity=1;return}q.es=0}
  else q.es=v;
  tamam()};
 function tamam(){const bol=q.cv*10+q.es,kl=a-bol*k,ilk=!q.yan;if(kl)Y.classList.add("kl");else Y.innerHTML='<b style="color:#237a46">Hiç artmadı!</b>';if(ilk)D.ok++;D.iz[D.i]=ilk?"d":"y";S.solvedToday++;K.am+=a-kl;save();confetti(30);addStars(ilk?1:0,T[0]);
  al.innerHTML=`<div class="oldu center" style="font-size:22px;margin-top:10px"><b>${a} ÷ ${k} = ${bol}</b>${kl?`<br>kalan ${kl}`:""}<div style="font-size:16px;margin-top:4px">Kontrol: ${bol} × ${k}${kl?` + ${kl}`:""} = ${a}</div></div>${D.sv===2&&typeof m1adim==="function"?`<details style="margin-top:8px"><summary style="font-weight:900">✏️ Kâğıtta böyle yazılır</summary><div class="gk">${m1adim(a,k,m1isler(a,k).length)}</div></details>`:""}<button class="btn wide" style="margin-top:10px">${D.i<TUR-1?"Sıradaki sincaplar ➜":"Bitir"}</button>`;al.style.opacity=1;hb.innerHTML="";
  $(".btn",al).onclick=()=>{SFX.hop();D.i++;if(D.i<TUR)sira();else go("orman")};al.scrollIntoView({block:"nearest",behavior:"smooth"})}}
window.orman=orman;window.ormanAc=()=>{D=null;go("orman")};
})();
