// Hasat Ormanı: a ağaç, her ağaçta b elma. Çocuk toplamı söyler, o kadar yerlik kasa gelir; elmalar uçup dizilir, yanlışını gözüyle görür.
(function(){
const st=document.createElement("style");st.textContent=`
.hsT{display:grid;gap:6px 5px;margin-top:9px}.hsA{position:relative;max-width:92px;margin:0 auto;text-align:center;min-width:0;padding:0;background:none;display:block;width:100%}
.hsC{position:relative;height:58px;border-radius:50% 50% 46% 46%/58% 58% 42% 42%;background:radial-gradient(circle at 35% 28%,#8fd67c,#5bb35a 72%);display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:0 1px;padding:5px 6px}
.hsG{display:block;width:9px;height:12px;margin:-2px auto 0;background:#9a6a3c;border-radius:0 0 4px 4px}.hsE{font-size:12.5px;line-height:1.1;width:13px;text-align:center;display:inline-block}
.hsR{display:block;font-size:14px;font-weight:900;color:#237a46;min-height:19px;line-height:19px}
.hsA .sis{position:absolute;inset:-2px -1px 8px;border-radius:26px;background:radial-gradient(circle at 50% 45%,#fff 35%,#e6edf5 80%);box-shadow:0 2px 8px #7a93b033;display:grid;place-items:center;font-weight:900;font-size:25px;color:#4a3a63;transition:opacity .45s,transform .45s}.hsA.ac .sis{opacity:0;transform:translateY(-14px) scale(1.15);pointer-events:none}
.hsT.tek{gap:3px}.hsT.tek .hsC{height:46px;padding:2px}.hsT.tek .sis{font-size:19px;border-radius:18px}.hsT.tek .hsE{font-size:9px;width:9px}.hsT.tek .hsR{font-size:12px}
.hsA.sol .hsG{background:#6f7cf0}.hsA.sag .hsG{background:#ff8f3f}.hsA.sol .sis{background:#e4e8ff}.hsA.sag .sis{background:#ffe8d4}.hsA.cit:after{content:"";position:absolute;right:-4px;top:-3px;bottom:16px;width:5px;border-radius:4px;background:repeating-linear-gradient(#9a6a3c 0 8px,#c99b63 8px 11px);z-index:2}
.hsK{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;margin-top:9px;min-height:36px;align-items:start}.hsS{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:1px;background:#d9a869;border-radius:7px;padding:3px;box-shadow:0 3px 0 #b5813f}.hsS u{text-decoration:none;display:grid;place-items:center;height:14px;border-radius:3px;background:#b5813f;min-width:0}.hsS u .hsE{font-size:9.5px;width:auto;line-height:1}.hsS u.acik{background:#fff;box-shadow:inset 0 0 0 1.5px #e0506a;animation:pop .3s}
.hsY{display:flex;flex-wrap:wrap;justify-content:center;gap:2px;margin-top:8px}.hsY:not(:empty){background:#ffe0dc;border-radius:14px;padding:6px 8px}
.hsP.pad{grid-template-columns:repeat(6,1fr);gap:7px;margin-top:9px}.hsP.pad .choice{padding:9px 0;font-size:23px;border-radius:14px}.hsP.pad .disp{min-height:48px;font-size:29px;padding:4px 0}
.hsB{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;text-align:center;font-weight:900;font-size:20px}.hsB div{border-radius:14px;padding:7px 4px;background:#e4e8ff;color:#3f4cc0}.hsB div+div{background:#ffe8d4;color:#a34c0a}.hsB small{display:block;font-size:13px;opacity:.85}.hsB .sim{outline:3px solid currentColor;outline-offset:-1px}
.hsN{text-align:center;background:#eaf6e4;border-radius:14px;padding:4px 2px 3px;min-height:66px}.hsN>span{font-size:25px;line-height:1.15;display:block}.hsN div{display:flex;flex-wrap:wrap;justify-content:center;min-height:16px}
#hsa,#hb{scroll-margin-bottom:104px}`;document.head.append(st);
const TUR=8,SV=[["🍎","Açık","İstersen say, istersen çarp."],["🌫️","Sisli","Sis bastı, elmalar görünmüyor!"],["🪓","Çitli","Zor çarpımı çitle ikiye böl."]];
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),bekle=t=>new Promise(o=>setTimeout(o,t));let D=null;
const kayit=()=>S.hasat||(S.hasat={sv:0,am:0,b:[0,0,0]});
const elma=()=>{const e=document.createElement("span");e.className="hsE";e.textContent="🍎";return e};
function uc(el,hedef,g){const a=el.getBoundingClientRect();hedef.append(el);const b=el.getBoundingClientRect();el.animate([{transform:`translate(${a.x-b.x}px,${a.y-b.y}px)`},{transform:`translate(${(a.x-b.x)/2}px,${(a.y-b.y)/2-24}px) scale(1.5)`,offset:.55},{transform:"none"}],{duration:420,delay:g,fill:"backwards",easing:"ease-out"})}
// takıldığı ve henüz çıkartmasını almadığı çarpımlar daha sık gelir
function sec(sv){const H=[],P=[],st=Math.max(1,stage()),ks=p=>Math.min(...p)*100+Math.max(...p);
 if(sv===2){for(let a=6;a<=9;a++)for(let b=4;b<=9;b++)P.push([a,b])}else if(sv){for(let a=2;a<=10;a++)for(let b=2;b<=10;b++)if(RANK[a]<=st&&RANK[b]<=st)P.push([a,b])}else for(let a=2;a<=6;a++)for(let b=2;b<=9;b++)if(a*b>=6&&a*b<=36)P.push([a,b]);
 const w=p=>{const f=fact(...p);return ((f.lvl===0?3:f.lvl<3?1.6:1)+Math.min(4,f.miss*.7))*(p.includes(10)?.5:sv===2&&p[1]>5?1.8:1)};
 while(H.length<TUR){const A=P.filter(p=>!H.some(o=>ks(o)===ks(p)));let r=Math.random()*A.reduce((s,p)=>s+w(p),0),c=A[0];for(const p of A){r-=w(p);if(r<=0){c=p;break}}H.push(c)}
 return H}
function yeni(sv){D={sv,i:0,ok:0,iz:[],L:sec(sv),yan:0,son:0};go("hasat")}
function hasat(v){const K=kayit();const r=h(`<div>${hdr("Hasat Ormanı","#b3392b")}<div class="orL">${SV.map(([e,t],i)=>`<button data-s="${i}" class="${(D?D.sv:K.sv)===i?"on":""}"><span>${e}</span>${t}${K.b[i]?" "+"⭐".repeat(K.b[i]):""}</button>`).join("")}</div><div class="card" id="hs"></div></div>`);v.append(r);
 r.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{SFX.tap();K.sv=+b.dataset.s;save();yeni(K.sv)});const c=$("#hs",r);
 if(!D){c.innerHTML=`<div class="center"><div style="font-size:56px">🌳🍎🧺</div><h2 style="margin:6px 0">Elmalar oldu, hasat zamanı!</h2><div class="alt">Kaç elma toplanacağını söyle, o kadar yerlik kasa gelsin. Bakalım tam dolacak mı?</div>${K.am?`<div style="font-weight:900;margin-top:8px">🏠 Ambarda ${K.am} elma var</div>`:""}</div><button class="btn green wide" style="margin-top:14px">Başla</button>`;$(".btn",c).onclick=()=>{SFX.tap();yeni(K.sv)};return}
 if(D.i>=TUR)return bitis(c,K);oyna(c,K)}
function bitis(c,K){const y=D.ok>=7?3:D.ok>=5?2:1;if(!D.sn){D.sn=1;K.b[D.sv]=Math.max(K.b[D.sv],y);save();SFX.win();confetti();addStars(y+1,c)}
 c.innerHTML=`<div class="center"><div style="font-size:60px">${y===3?"🏆":y===2?"🌟":"🌱"}</div><h2>${"⭐".repeat(y)}</h2><div style="font-weight:800">${TUR} hasattan ${D.ok} tanesini ilk denemede bildin.</div><div style="font-weight:900;margin-top:8px">🏠 Ambarda artık ${K.am} elma var</div></div><button class="btn green wide" id="b1" style="margin-top:14px">🔁 Yeniden oyna</button>${D.sv<2?`<button class="btn wide" id="b2" style="margin-top:10px">${SV[D.sv+1][0]} ${SV[D.sv+1][1]} seviyeye geç</button>`:""}<button class="btn ghost wide" id="b3" style="margin-top:10px">🐿️ Bölme Ormanı’na git</button>`;
 $("#b1",c).onclick=()=>{SFX.tap();yeni(D.sv)};if($("#b2",c))$("#b2",c).onclick=()=>{SFX.tap();K.sv=D.sv+1;save();yeni(K.sv)};$("#b3",c).onclick=()=>{SFX.tap();window.ormanAc()}}
function oyna(c,K){const q=D,no=q.i,[a,b]=q.L[no],p=a*b,sv=q.sv,cit=sv===2,canli=()=>c.isConnected&&D===q&&q.i===no;
 c.innerHTML=`<div class="orN">${Array.from({length:TUR},(_,i)=>`<i class="${q.iz[i]||""}"></i>`).join("")}</div><div class="center srq" style="margin:8px 0 0"><b>${a}</b> ağaç, her ağaçta <b>${b}</b> elma</div><div class="alt center">${SV[sv][2]}</div>
 <div class="hsT ${cit?"tek":""}" style="grid-template-columns:repeat(${cit?a:Math.min(5,a)},minmax(0,1fr))">${Array.from({length:a},(_,i)=>`<${cit?`button data-t="${i}" aria-label="${i+1}. ağaç"`:"div"} class="hsA ${sv?"":"ac"}"><div class="hsC"></div><i class="hsG"></i>${sv?`<div class="sis">${b}</div>`:""}<span class="hsR"></span></${cit?"button":"div"}>`).join("")}</div><div id="hso"></div><div class="hsK"></div><div class="hsY"></div><div id="hsa"></div><div id="hb" aria-live="polite"></div>`;
 const T=[...c.querySelectorAll(".hsA")],KS=$(".hsK",c),Y=$(".hsY",c),hb=$("#hb",c),al=$("#hsa",c),or=$("#hso",c);
 T.forEach(t=>{const g=$(".hsC",t);for(let i=0;i<b;i++)g.append(elma())});
 const mesaj=(t,m)=>{hb.innerHTML=typeof balon==="function"?balon(t,m,"mat"):`<div class="hintbox">💡 ${m}</div>`;hb.scrollIntoView({block:"nearest",behavior:"smooth"})};
 const pad=(baslik,cb)=>{al.innerHTML=`<div class="center" style="font-weight:900;margin-top:10px">${baslik}</div><div class="choices hsP"></div>`;numPad($(".hsP",al),cb);al.scrollIntoView({block:"nearest",behavior:"smooth"})};
 const kasa=n=>{const z=[];for(let i=0;i<n;i+=10){const k=h(`<div class="hsS"></div>`);for(let j=0;j<Math.min(10,n-i);j++){const u=document.createElement("u");k.append(u);z.push(u)}KS.append(k);k.animate([{transform:"scale(.3)",opacity:0},{transform:"none",opacity:1}],{duration:260,delay:i*5,fill:"backwards",easing:"cubic-bezier(.3,1.5,.5,1)"})}return z};
 let dolu=0;
 // ağaç ağaç toplar; her ağaçtan sonra toplam artar (ritmik sayma)
 const topla=async(i0,i1,yer)=>{let s=0;for(let i=i0;i<i1;i++){T[i].classList.add("ac");const E=[...T[i].querySelectorAll(".hsE")];E.forEach((e,z)=>{uc(e,yer[dolu]||Y,z*28);dolu++});SFX.pop();s+=b;await bekle(Math.max(300,b*28+150));if(!canli())return false;$(".hsR",T[i]).textContent=s}await bekle(380);return canli()};
 const tekrar=()=>{const t=h(`<button class="btn wide" style="margin-top:10px">Bir daha dene</button>`);t.onclick=()=>{SFX.tap();oyna(c,K)};hb.append(t);hb.scrollIntoView({block:"end",behavior:"smooth"})};
 if(!cit)pad("Kaç elma toplarız?",async(v,ds)=>{
  if(v<1||v>100){q.yan++;SFX.no();ds.classList.add("no");mesaj("i",v?"10 ağaçta onar elma olsa bile 100 eder. Daha küçük olmalı.":"Ağaçlar elma dolu, sıfır olamaz!");return}
  hb.innerHTML="";al.innerHTML="";const z=kasa(v);await bekle(sv?520:300);if(!canli()||!await topla(0,a,z))return;
  if(v===p)return tamam("");
  q.yan++;SFX.no();if(v<p)Y.append(h(`<b style="color:#b3261e;margin-left:6px">yerde kaldı</b>`));else z.slice(p).forEach(u=>u.classList.add("acik"));
  mesaj(v<p?"d":"i",`${v<p?`${p-v} elma yerde kaldı, kasa yetmedi.`:`${v-p} yer boş kaldı, o kadar elma yoktu.`} ${hint(a,b)}`);tekrar()});
 else citle(0);
 function citle(n){ // önce çit, sonra iki küçük çarpım, sonra toplam
  const goster=()=>{T.forEach((t,i)=>{t.classList.toggle("sol",n>0&&i<n);t.classList.toggle("sag",n>0&&i>=n);t.classList.toggle("cit",i===n-1)});or.innerHTML=n?`<div class="hsB"><div>${n} × ${b}</div><div>${a-n} × ${b}</div></div>`:""};goster();
  al.innerHTML=`<div class="center" style="font-weight:900;margin-top:10px">${n?"Çiti beğendin mi? Başka ağaca dokunup değiştirebilirsin.":"Çit hangi ağaçtan sonra gelsin? Ağaca dokun."}</div>${n?`<button class="btn green wide" style="margin-top:10px">Böyle toplayalım</button>`:`<div class="hintbox">💡 5'ten bölmek çoğu zaman işini kolaylaştırır.</div>`}`;
  T.forEach((t,i)=>t.onclick=()=>{SFX.hop();if(i===a-1){toast("Çit iki ağacın arasına gelir, sondan önce seç.");return}citle(i+1)});
  if(!n)return;$(".btn",al).onclick=async()=>{SFX.tap();T.forEach(t=>t.onclick=null);let x=0;const z=[],G=[[n,0,n],[a-n,n,a]],B=[...or.querySelectorAll(".hsB div")];
   for(let g=0;g<2;g++){const[m,i0,i1]=G[g];B[g].classList.add("sim");
    const ok=await new Promise(o=>pad(`${m} × ${b} = ?`,(v,ds)=>{if(v===m*b){SFX.ok();o(1)}else{q.yan++;SFX.no();ds.classList.add("no");mesaj("i",hint(m,b))}}));if(!ok||!canli())return;
    hb.innerHTML="";al.innerHTML="";B[g].innerHTML+=`<small>= ${m*b}</small>`;B[g].classList.remove("sim");
    while(KS.lastChild&&KS.lastChild.children.length<10&&z.length%10){const u=document.createElement("u");KS.lastChild.append(u);z.push(u);if(z.length>=x+m*b)break}
    const ek=x+m*b-z.length;if(ek>0)z.push(...kasa(ek));x+=m*b;if(!await topla(i0,i1,z))return}
   pad(`${n*b} + ${(a-n)*b} = ?`,(v,ds)=>{if(v===p){SFX.ok();hb.innerHTML="";tamam(`${n*b} + ${(a-n)*b} = ${p}`)}else{q.yan++;SFX.no();ds.classList.add("no");mesaj("i","Kasalara bak: Her dolu kasada 10 elma var.")}})}}
 function tamam(ek){const ilk=!q.yan;SFX.ok();if(ilk)q.ok++;q.iz[no]=ilk?"d":"y";K.am+=p;record(a,b,ilk);confetti(30);addStars(ilk?1:0,KS);[...c.querySelectorAll(".orN i")][no].className=q.iz[no];const pay=no%4===3;
  al.innerHTML=`<div class="oldu center" style="font-size:22px;margin-top:10px"><b>${a} × ${b} = ${p}</b><div style="font-size:16px;margin-top:4px">${ek||tane(a,b)}</div></div><button class="btn wide" style="margin-top:10px">${pay?"🐿️ Sincaplar geldi, paylaştır!":"Sıradaki ağaçlar ➜"}</button>`;hb.innerHTML="";
  $(".btn",al).onclick=()=>{SFX.hop();pay?paylas_():ileri()};al.scrollIntoView({block:"nearest",behavior:"smooth"})}
 function ileri(){q.i++;q.yan=0;go("hasat")}
 function paylas_(){ // tersi: aynı elmalar bölünür
  const w=$(".hsT",c);or.innerHTML="";w.className="hsT";w.style.gridTemplateColumns=`repeat(${Math.min(5,a)},minmax(0,1fr))`;w.innerHTML=Array.from({length:a},()=>`<div class="hsN"><span>🐿️</span><div></div></div>`).join("");$(".srq",c).innerHTML=`<b>${p}</b> elma, <b>${a}</b> sincap`;$(".srq",c).nextElementSibling.textContent="Aynı elmaları geri dağıtıyoruz.";
  pad("Her sincaba kaç elma düşer?",async(v,ds)=>{if(v!==b){SFX.no();ds.classList.add("no");mesaj("i",`${a} kere kaç, ${p} eder? Az önce topladığın ağaçları düşün.`);return}
   hb.innerHTML="";al.innerHTML="";const E=[...KS.querySelectorAll(".hsE")],N=[...w.querySelectorAll(".hsN div")],hz=Math.min(45,2200/p);E.forEach((e,z)=>uc(e,N[z%a],z*hz));for(let z=0;z<8;z++)setTimeout(()=>canli()&&SFX.pop(),z*p*hz/8);await bekle(p*hz+480);if(!canli())return;SFX.ok();confetti(30);
   KS.innerHTML="";al.innerHTML=`<div class="oldu center" style="font-size:21px;margin-top:10px"><b>${p} ÷ ${a} = ${b}</b><div style="font-size:16px;margin-top:4px">${a} × ${b} = ${p} ile aynı üç sayı!</div></div><button class="btn wide" style="margin-top:10px">${no<TUR-1?"Hasada devam ➜":"Bitir"}</button>`;$(".btn",al).onclick=()=>{SFX.hop();ileri()};al.scrollIntoView({block:"nearest",behavior:"smooth"})})}}
window.hasat=hasat;window.hasatAc=()=>{D=null;go("hasat")};
})();
