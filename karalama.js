// Karalama kâğıdı: soru ekrandayken altta açılan kareli kâğıt. Kendi başına çalışır, hiçbir şey kaydetmez.
(function(){
const st=document.createElement("style");
st.textContent=`
.krBtn{position:fixed;right:max(12px,calc(50% - 248px));bottom:calc(96px + env(safe-area-inset-bottom));z-index:40;width:58px;height:58px;border-radius:50%;background:#ffc24b;font-size:27px;box-shadow:0 5px 0 #e0a02f,0 8px 18px #a07cd044;display:none;place-items:center;grid-auto-flow:column;gap:5px}
.krBtn.sat{position:static;width:auto;height:40px;border-radius:14px;padding:0 13px;font-size:16px;font-weight:900;box-shadow:0 3px 0 #e0a02f}.krBtn.sat:after{content:" Karala"}#g:has(.krBtn){display:flex;justify-content:space-between;align-items:center}
.krBtn:active{transform:translateY(3px);box-shadow:0 2px 0 #e0a02f}
.kr{position:fixed;left:50%;transform:translateX(-50%);bottom:0;width:100%;max-width:520px;height:52%;z-index:45;background:#fff;border-radius:24px 24px 0 0;box-shadow:0 -6px 26px #3b2a5a33;display:none;flex-direction:column;overflow:hidden}
.kr.ac{display:flex}.kr.buyuk{height:88%}
.krU{display:flex;gap:6px;padding:8px 10px;align-items:center;justify-content:space-between;border-bottom:2px solid var(--line);touch-action:none}
.krU button{height:42px;min-width:38px;padding:0 4px;border-radius:13px;background:#f3effb;font-size:19px;font-weight:900;display:grid;place-items:center;flex:1}
.krU button.sec{outline:3px solid #a77bf0;outline-offset:-1px;background:#fff}
.krU i{display:block;width:20px;height:20px;border-radius:50%}
.krU button:disabled{opacity:.35}
.krK{flex:1;position:relative;min-height:0;background-color:#fff;background-image:linear-gradient(#d3e2f8 1px,transparent 1px),linear-gradient(90deg,#d3e2f8 1px,transparent 1px);background-size:28px 28px}
.krK canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair}
body.krVar #app{padding-bottom:166px}body.soruda #app{padding-bottom:92px}
body.krAcik #app,body.krAcik.soruda #app{padding-bottom:calc(52vh + 20px)}body.krAcik .nav{visibility:hidden}`;
document.head.append(st);
const btn=document.createElement("button");btn.className="krBtn";btn.type="button";btn.textContent="✏️";btn.setAttribute("aria-label","Karalama kâğıdını aç");
const p=document.createElement("div");p.className="kr";p.setAttribute("role","region");p.setAttribute("aria-label","Karalama kâğıdı");
p.innerHTML=`<div class="krU">${[["#4a3a63","Koyu kalem"],["#e0457b","Pembe kalem"],["#2f7be0","Mavi kalem"]].map(([c,a])=>`<button type="button" data-r="${c}" aria-label="${a}"><i style="background:${c}"></i></button>`).join("")}<button type="button" data-r="sil" aria-label="Silgi">🧽</button><button type="button" data-i="geri" aria-label="Geri al">↩️</button><button type="button" data-i="temiz" aria-label="Kâğıdı temizle">🗑️</button><button type="button" data-i="boy" aria-label="Kâğıdı büyüt">↕️</button><button type="button" data-i="kapat" aria-label="Kapat">✖️</button></div><div class="krK"><canvas></canvas></div>`;
document.body.append(btn,p);
const cv=p.querySelector("canvas"),x=cv.getContext("2d"),$=s=>p.querySelector(s);
let ciz=[],renk="#4a3a63",su=null,id=null,ekran="home";
function parca(s,i){const n=s.n,a=n[i-1],b=n[i];x.globalCompositeOperation=s.r==="sil"?"destination-out":"source-over";x.strokeStyle=x.fillStyle=s.r==="sil"?"#000":s.r;x.lineWidth=s.r==="sil"?30:4;x.lineCap=x.lineJoin="round";x.beginPath();
 if(!a){x.arc(b[0],b[1],x.lineWidth/2,0,7);x.fill();return}x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()}
function hepsi(){x.clearRect(0,0,cv.width,cv.height);ciz.forEach(s=>s.n.forEach((_,i)=>parca(s,i)));dugme()}
function boyut(){const r=cv.getBoundingClientRect();if(!r.width)return;const d=Math.min(3,window.devicePixelRatio||1);cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);x.setTransform(d,0,0,d,0,0);hepsi()}
function dugme(){$('[data-i=geri]').disabled=$('[data-i=temiz]').disabled=!ciz.length;p.querySelectorAll("[data-r]").forEach(b=>{const s=b.dataset.r===renk;b.classList.toggle("sec",s);b.setAttribute("aria-pressed",s)})}
function goster(){const g=document.body.classList.contains("soruda")&&document.querySelector("#view #g");btn.classList.toggle("sat",!!g);if(btn.parentElement!==(g||document.body))(g||document.body).append(btn);const a=p.classList.contains("ac");btn.style.display=!a&&ekran!=="home"&&(g||!["sosyal","orman","hasat","tasarim","say"].includes(ekran))?"grid":"none";document.body.classList.toggle("krAcik",a);document.body.classList.toggle("krVar",ekran!=="home")}
function ac(){p.classList.add("ac");goster();boyut()}
function kapat(){if(renk==="sil"){renk="#4a3a63";dugme()}p.classList.remove("ac","buyuk");su=id=null;goster()}
const yer=e=>{const r=cv.getBoundingClientRect();return[+(e.clientX-r.left).toFixed(1),+(e.clientY-r.top).toFixed(1)]};
cv.addEventListener("pointerdown",e=>{if(id!==null)return;e.preventDefault();id=e.pointerId;try{cv.setPointerCapture(id)}catch(_){}su={r:renk,n:[yer(e)]};ciz.push(su);parca(su,0);dugme()});
cv.addEventListener("pointermove",e=>{if(e.pointerId!==id||!su)return;const l=e.getCoalescedEvents?e.getCoalescedEvents():[];(l.length?l:[e]).forEach(q=>{su.n.push(yer(q));parca(su,su.n.length-1)})});
["pointerup","pointercancel","lostpointercapture"].forEach(t=>cv.addEventListener(t,e=>{if(e.pointerId===id)su=id=null}));
btn.onclick=ac;
p.querySelector(".krU").onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.r){renk=b.dataset.r;dugme();return}
 const i=b.dataset.i;if(i==="geri"){ciz.pop();hepsi()}else if(i==="temiz"){ciz=[];hepsi()}else if(i==="boy"){p.classList.toggle("buyuk");boyut()}else kapat()};
document.addEventListener("focusin",e=>{if(p.classList.contains("ac")&&e.target.matches("textarea,input:not([type=range]):not([type=checkbox])"))kapat()});   // klavye açılınca yer kalsın
window.addEventListener("resize",()=>{if(p.classList.contains("ac"))boyut()});
const eski=window.go;window.go=go=function(s){ekran=s;if(s==="home")kapat();const r=eski.apply(this,arguments);goster();return r};
goster();dugme();
})();
