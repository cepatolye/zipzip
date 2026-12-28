// Telefonun geri tuşu: uygulamadan çıkmak yerine bir önceki ekrana döner.
(function(){
let donus=false;
const ders=()=>cur==="sosyal"&&typeof sosM!=="undefined"?sosM:null;
const kat=()=>{const m=ders();return cur==="home"?0:!m?1:({dersler:1,ana:2,rapor:2,unite:3,lab:3,not:4})[m.m]||(m.m==="tekrar"?3:5)};
const yer=()=>{const m=ders();return {zz:1,z:kat(),c:cur,s:m?{m:m.m,k:m.k,u:m.u,id:m.id}:null}};
const ayni=(a,b)=>a&&b&&a.c===b.c&&JSON.stringify(a.s)===JSON.stringify(b.s);
function isle(){if(donus)return;const d=yer(),o=history.state;if(!o||!o.zz)history.replaceState(d,"");else if(!ayni(o,d))history[d.z>o.z?"pushState":"replaceState"](d,"")}
const eski=window.go;window.go=go=function(){const r=eski.apply(this,arguments);isle();if(typeof yeniBak==="function")yeniBak();return r};
addEventListener("popstate",e=>{const s=e.state;if(!s||!s.zz)return;
 const p=document.querySelector(".kr.ac"),o=document.querySelector(".ov");
 if(p||o&&!S.firstRun){if(p)p.querySelector("[data-i=kapat]").click();else o.remove();history.pushState(yer(),"");return}
 if(ayni(s,yer())){if(s.z)history.back();return}
 donus=true;try{const m=s.s;if(!m)go(s.c);else if(m.m==="ders")dersAc(m.id);else if(["dersler","ana","unite","not","rapor"].includes(m.m))sosGit({...m});else sosGit(m.k?{m:"ana",k:m.k}:{m:"dersler"})}finally{donus=false}history.replaceState(yer(),"")});
history.replaceState(yer(),"");
})();
