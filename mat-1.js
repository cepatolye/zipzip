"use strict";
// 4. sınıf Matematik, 1-3. üniteler. Kaynak: MEB Matematik Dersi Öğretim Programı (2018), 4. sınıf: M.4.1.1 - M.4.1.5.
// M1G: çizimler · URET: bitmeyen alıştırmalar · MAT_D1: duraklar · MAT_P1: pekiştirme soruları. 4-6. üniteler mat-2.js'te (MAT_D2, MAT_P2).
// svg, zemin, yaz, emo sosyal.js'ten, URET ve MT pekis.js'ten gelir.
const m1n=n=>{const s=String(n);return s.length>4?s.replace(/(\d)(?=(\d{3})+$)/g,"$1\u00a0"):s};// 45320 → 45 320
const M1R=["#1f6fae","#237a46","#b35a00","#7a3fc0","#b3402e","#0b7780"];// birler, onlar, yüzler, binler, on binler, yüz binler
const m1c=(x1,y1,x2,y2,c="#4a3a63",w=2.5,x="")=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${x}/>`;
const m1k=(x,y,w,H,c="#fff",r=10,x2="")=>`<rect x="${x}" y="${y}" width="${w}" height="${H}" rx="${r}" fill="${c}" ${x2}/>`;
const m1o=(x1,y1,x2,y2,c="#c0392b",w=3)=>{const a=Math.atan2(y2-y1,x2-x1),p=t=>`${(x2-10*Math.cos(a+t)).toFixed(1)} ${(y2-10*Math.sin(a+t)).toFixed(1)}`;return m1c(x1,y1,(x2-6*Math.cos(a)).toFixed(1),(y2-6*Math.sin(a)).toFixed(1),c,w)+`<path d="M${x2} ${y2}L${p(.5)} ${p(-.5)}Z" fill="${c}"/>`};
// sayıyı sütunlara yaz: xr en sağdaki rakamın ortası
const m1s=(n,xr,y,{w=20,s=22,c="#33264d",k=0}={})=>[...String(n)].reverse().map((d,i)=>yaz(d,xr-(i+k)*w,y,s,typeof c==="function"?c(i+k):c,"middle",900)).join("");
const M1G={
// basamak tablosu: bölük başlıklarıyla
tablo:(n,{v=[],alt}={})=>{const s=String(n).padStart(6," "),ad=[["yüz","binler"],["on","binler"],["binler"],["yüzler"],["onlar"],["birler"]];return svg(zemin("#eef3ff")+m1k(8,8,150,28,"#7a3fc0")+m1k(162,8,150,28,"#1f6fae")+yaz("Binler bölüğü",83,27,15,"#fff")+yaz("Birler bölüğü",237,27,15,"#fff")+ad.map((a,i)=>{const x=8+i*50+(i>2?4:0),r=M1R[5-i],dolu=s[i]!==" ";return m1k(x+1,40,48,36,"#fff",6)+a.map((t,j)=>yaz(t,x+25,a.length>1?55+j*14:62,12.5,r)).join("")+m1k(x+1,79,48,52,v.includes(5-i)?"#fff0b8":"#fff",6,`stroke="${r}" stroke-width="2"`)+(dolu?yaz(s[i],x+25,117,34,r,"middle",900):"")}).join("")+yaz(alt||m1n(n),160,156,17))},
// çözümleme: her rakamdan basamak değerine
cozum:n=>{const d=[...String(n)].map((c,i,a)=>[+c,a.length-1-i]).filter(x=>x[0]),w=300/d.length;if(d.length>4)return svg(zemin("#eef3ff")+yaz(m1n(n),160,38,32,"#33264d","middle",900)+d.map(([c,k],i)=>{const x=10+(i%3)*102,y=52+Math.floor(i/3)*52;return m1k(x+8,y,84,28,"#fff",8,`stroke="${M1R[k]}" stroke-width="2"`)+yaz(m1n(c*10**k),x+50,y+21,17,M1R[k],"middle",900)+(i?yaz("+",x-1,y+21,16,"#c0392b"):"")+yaz(`${c} ${["birlik","onluk","yüzlük","binlik","on binlik","yüz binlik"][k]}`,x+50,y+43,12.5,M1R[k])}).join("")+yaz("Hepsini toplarsan sayı geri gelir.",160,164,13));return svg(zemin("#eef3ff")+yaz(m1n(n),160,40,34,"#33264d","middle",900)+d.map(([c,k],i)=>{const x=10+i*w,v=c*10**k,m=x+w/2;return m1o(160+(m-160)*.45,52,m,76,M1R[k],2.5)+m1k(x+7,80,w-14,34,"#fff",8,`stroke="${M1R[k]}" stroke-width="2"`)+yaz(m1n(v),m,102,d.length>5?12.5:d.length>4?14:17,M1R[k],"middle",900)+(i?yaz("+",x,102,16,"#c0392b"):"")+yaz(`${c} ${["birlik","onluk","yüzlük","binlik","on binlik","yüz binlik"][k].split(" ")[0]}`,m,131,12.5,M1R[k])+(k>3?yaz("binlik",m,145,12.5,M1R[k]):"")}).join("")+yaz("Hepsini toplarsan sayı geri gelir.",160,163,13))},
// sayı doğrusu: et etiketli değerler, nok [[değer,yazı,renk]], zip [[bir,iki,yazı]]
dogru:(a,b,s,{et,nok=[],zip=[],bas,alt,y=112}={})=>{const X=v=>24+(v-a)/(b-a)*272;let o=zemin("#e9f6ee")+(bas?yaz(bas,160,24,15):"")+m1c(12,y,308,y,"#4a3a63",3)+`<path d="M314 ${y}L304 ${y-5}V${y+5}Z" fill="#4a3a63"/>`;for(let v=a;v<=b;v+=s){const e=!et||et.includes(v);o+=m1c(X(v),y-(e?9:5),X(v),y+(e?9:5),"#4a3a63",e?3:2)+(e?yaz(m1n(v),X(v),y+26,b>9999||(b-a)/s>8&&!et?12:14):"")}
 zip.forEach(([p,q,t])=>{const m=(X(p)+X(q))/2,g=Math.min(44,Math.abs(X(q)-X(p))*.6+12);o+=`<path d="M${X(p)} ${y-10}Q${m} ${y-10-g*1.5} ${X(q)} ${y-10}" stroke="#d9722e" stroke-width="3" fill="none"/><path d="M${X(q)} ${y-8}l${q>p?-10:10} -4l${q>p?7:-7} -7Z" fill="#d9722e"/>`+yaz(t,m,y-16-g*.75,14,"#b35a00")});
 nok.forEach(([v,t,c="#c0392b",u])=>{o+=(u?`<path d="M${X(v)} ${y-46}V${y+12}" stroke="${c}" stroke-width="2.5" stroke-dasharray="5 4"/>`:`<circle cx="${X(v)}" cy="${y}" r="7" fill="${c}" stroke="#fff" stroke-width="2"/>`)+(t?yaz(t,X(v),!u&&et&&!et.includes(v)?y+26:u?y-52:y-18,15,c,"middle",900):"")});return svg(o+(alt?yaz(alt,160,160,14):""))},
// numaralı kutularla örüntü
oruntu:(L,{f,b,alt,ad="adım"}={})=>{const n=L.length,w=300/n;return svg(zemin("#fff3e2")+(b?yaz(b,160,24,15):"")+L.map((v,i)=>{const x=10+i*w,m=x+w/2;return m1k(x+4,72,w-8,46,v==="?"?"#fff0b8":"#fff",10,`stroke="#d9722e" stroke-width="2.5"`)+yaz(typeof v==="number"?m1n(v):v,m,102,n>4&&String(v).length>3?16:20,"#33264d","middle",900)+yaz(`${i+1}. ${ad}`,m,136,12.5,"#7a55d8")+(i&&f?`<path d="M${m-w+6} 68Q${m-w/2} 38 ${m-6} 66" stroke="#237a46" stroke-width="2.5" fill="none"/><path d="M${m-4} 69l-9 -3l6 -7Z" fill="#237a46"/>`+yaz(f,m-w/2,46,14,"#237a46"):"")}).join("")+(alt?yaz(alt,160,160,14):""))},
panel:(L,H=170,c="#eef3ff")=>{const w=312/L.length;return svg(zemin(c,H)+L.map(([t,f],i)=>m1k(4+i*w+2,6,w-4,H-12,"#fff",12)+(t?yaz(t,4+i*w+w/2,25,14,"#5a3fb0"):"")+f(4+i*w,w)).join(""),320,H)},
// alt alta toplama. adim: kaç sütun çözüldü; sonuc: bilerek yanlış sonuç yazmak için
topla:(a,b,xr,y,{adim=9,w=20,s=22,sonuc,elde=1}={})=>{const A=String(a),B=String(b),n=Math.max(A.length,B.length);let e=0,o="",r=[];for(let i=0;i<n;i++){const t=(+A[A.length-1-i]||0)+(+B[B.length-1-i]||0)+e;e=t>9?1:0;r.push(i===n-1?t:t%10);if(i<adim&&e&&i<n-1&&elde)o+=yaz("1",xr-(i+1)*w,y-s*.95,s*.68,"#d02c2c","middle",900)}
 if(adim<9&&adim>0)o=m1k(xr-(adim-1)*w-w/2,y-s*.95,w,s*3.75,"#fff0b8",6)+o;
 o+=m1s(a,xr,y,{w,s})+m1s(b,xr,y+s*1.2,{w,s})+yaz("+",xr-n*w-2,y+s*1.2,s,"#33264d")+m1c(xr-n*w-w*.4,y+s*1.5,xr+w*.55,y+s*1.5);
 const S=sonuc!==undefined?String(sonuc):null;return o+(S?m1s(S,xr,y+s*2.55,{w,s,c:"#237a46"}):r.slice(0,adim).map((t,i)=>m1s(t,xr,y+s*2.55,{w,s,c:"#237a46",k:i})).join(""))},
// alt alta çıkarma, onluk bozma kırmızıyla
cikar:(a,b,xr,y,{adim=9,w=20,s=22,sonuc,boz=1}={})=>{const D=[...String(a)].reverse().map(Number),B=[...String(b)].reverse().map(Number),n=D.length,deg={};let r="",o="";for(let i=0;i<Math.min(n,adim);i++){const x=B[i]||0;if(D[i]<x){let j=i+1;while(D[j]===0)j++;D[j]--;deg[j]=D[j];for(let k=j-1;k>i;k--){D[k]=9;deg[k]=9}D[i]+=10;deg[i]=D[i]}const f=D[i]-x;if(i<n-1||f||n===1)r+=m1s(f,xr,y+s*2.55,{w,s,c:"#237a46",k:i})}
 if(adim<9&&adim>0)o+=m1k(xr-(adim-1)*w-w/2,y-s*.95,w,s*3.75,"#fff0b8",6);
 o+=m1s(a,xr,y,{w,s});if(boz)for(const k in deg)o+=m1c(xr-k*w-w*.32,y-1,xr-k*w+w*.32,y-s*.65,"#d02c2c",1.5,'opacity=".75"')+yaz(deg[k],xr-k*w,y-s*.95,s*.66,"#d02c2c","middle",900);
 return o+m1s(b,xr,y+s*1.2,{w,s})+yaz("−",xr-n*w-2,y+s*1.2,s,"#33264d")+m1c(xr-n*w-w*.4,y+s*1.5,xr+w*.55,y+s*1.5)+(sonuc!==undefined?m1s(sonuc,xr,y+s*2.55,{w,s,c:"#237a46"}):r)},
// alt alta çarpma (çarpan 1 ya da 2 basamaklı). adim 1: birlerle, 2: onlarla, 3: toplam. p2: ikinci satırı bilerek yanlış yazmak için
carp:(a,b,xr,y,{adim=3,w=20,s=22,p2,sonuc}={})=>{const u=b%10,t=Math.floor(b/10),h=s*1.12;const P0=p2??a*t*10;let o=m1s(a,xr,y,{w,s})+m1s(b,xr,y+h,{w,s,c:i=>i?"#b35a00":"#1f6fae"})+yaz("×",xr-3*w-2,y+h,s)+m1c(xr-4.4*w,y+h+7,xr+w*.55,y+h+7);if(!t)return o+m1s(sonuc??a*b,xr,y+h*2+5,{w,s,c:"#237a46"});
 if(adim>0)o+=m1s(a*u,xr,y+h*2+5,{w,s,c:"#1f6fae"});if(adim>1){const P=p2??a*t*10;o+=m1s(P,xr,y+h*3+5,{w,s,c:"#b35a00"})}if(adim>2)o+=yaz("+",xr-Math.max(3,String(P0).length)*w-3,y+h*3+5,s*.9)+m1c(xr-4.4*w,y+h*3+12,xr+w*.55,y+h*3+12)+m1s(sonuc??a*b,xr,y+h*4+10,{w,s,c:"#237a46"});return o},
// bölme: x bölünenin ilk rakamının ortası. adim: kaç bölüm rakamı yazıldı
bol:(a,b,x,y,{adim=9,w=17,s=20,bolum,indir}={})=>{const A=String(a),h=s*1.02;let i=0,p=0;while(i<A.length&&(p=p*10+ +A[i++])<b);let q="",yy=y,o=m1s(a,x+(A.length-1)*w,y,{w,s});const ql=String(Math.floor(a/b)).length;const bx=x+(A.length-1)*w+w*.95,X=k=>x+(k-1)*w;let st=1;const bw=Math.max(String(b).length,ql)*w+10;
 o+=m1c(bx,y-s*.85,bx,y+h*1.6)+m1c(bx,y+s*.38,bx+bw,y+s*.38)+m1s(b,bx+6+w/2+(String(b).length-1)*w,y,{w,s,c:"#7a3fc0"});
 while(st<=adim){const r=Math.floor(p/b);q+=r;if(r){o+=m1s(p-(p-r*b)-0,X(i),yy+h,{w,s,c:"#b35a00"})+yaz("−",X(i)-String(p).length*w,yy+h,s*.9,"#b35a00")+m1c(X(i)-(String(p).length-.4)*w,yy+h+5,X(i)+w*.5,yy+h+5,"#4a3a63",2);yy+=h*2+3;p-=r*b;o+=m1s(p,X(i),yy,{w,s,c:i>=A.length?"#d02c2c":"#33264d"})}else if(i>=A.length)o+=m1s(p,X(i),yy,{w,s,c:"#d02c2c"});
  if(i>=A.length)break;const d=+A[i++];if(st<adim||adim<9){const sil=p===0&&r;p=p*10+d;if(st<adim||indir){o+=m1s(d,X(i),yy,{w,s,c:i>=A.length&&p<b?"#d02c2c":"#1f6fae"})}}st++}
 const Q=bolum!==undefined?String(bolum):q;return o+[...Q].map((d,k)=>yaz(d,bx+6+w/2+k*w,y+s*1.35,s,"#237a46","middle",900)).join("")},
// birlik, onluk, yüzlük, binlik blokları
blok:(n,{b}={})=>{const D=[Math.floor(n/1000),Math.floor(n/100)%10,Math.floor(n/10)%10,n%10],T=["binlik","yüzlük","onluk","birlik"],E=[3,2,1,0];let o=zemin("#eef3ff")+yaz(b||m1n(n),160,26,20,"#33264d","middle",900);const L=D.map((d,i)=>[d,i]).filter(x=>x[0]),w=304/L.length;L.forEach(([d,i],z)=>{const x=8+z*w,c=M1R[E[i]];o+=m1k(x+2,36,w-4,126,"#fff",10)+yaz(`${d} ${T[i]}`,x+w/2,154,13.5,c);const nc=i===2?d:i===3?3:d>4?3:2,g=i===2?9:i===3?14:24,R=Math.ceil(d/nc);for(let k=0;k<d;k++){const X=x+w/2-nc*g/2+(k%nc)*g+1,Y=i===2?56:88-R*(i===3?14:26)/2+Math.floor(k/nc)*(i===3?14:26);o+=i===2?`<rect x="${X}" y="${Y}" width="7" height="64" rx="1.5" fill="${c}"/>${[1,2,3,4,5,6,7,8,9].map(q=>m1c(X,Y+q*6.4,X+7,Y+q*6.4,"#fff",.8)).join("")}`:i===3?`<rect x="${X}" y="${Y}" width="11" height="11" rx="2" fill="${c}"/>`:i===1?`<rect x="${X}" y="${Y}" width="21" height="21" rx="2" fill="${c}"/>${[1,2,3,4,5,6].map(q=>m1c(X+q*3,Y,X+q*3,Y+21,"#fff",.5)+m1c(X,Y+q*3,X+21,Y+q*3,"#fff",.5)).join("")}`:`<path d="M${X} ${Y+6}h16v16h-16Z" fill="${c}"/><path d="M${X} ${Y+6}l5 -5h16l-5 5Z" fill="#a67ae0"/><path d="M${X+16} ${Y+6}l5 -5v16l-5 5Z" fill="#5b2c96"/>`}});return svg(o)},
// bir onluğu bozma: önce ve sonra
onlukBoz:(o1,b1,yz)=>{const g=(x,o,b,t,y)=>m1k(x,34,140,104,"#fff",12)+Array.from({length:o},(_,i)=>`<rect x="${x+10+i*12}" y="44" width="8" height="70" rx="2" fill="#237a46"/>`+[1,2,3,4,5,6,7,8,9].map(q=>m1c(x+10+i*12,44+q*7,x+18+i*12,44+q*7,"#fff",.8)).join("")).join("")+Array.from({length:b},(_,i)=>`<rect x="${x+84+(i%4)*13}" y="${46+Math.floor(i/4)*14}" width="11" height="11" rx="2" fill="${y&&i>=b1?"#d02c2c":"#1f6fae"}"/>`).join("")+yaz(t,x+70,130,13.5);return svg(zemin("#eef3ff")+yaz(yz,160,24,15)+g(6,o1,b1,`${o1} onluk ${b1} birlik`)+g(174,o1-1,b1+10,`${o1-1} onluk ${b1+10} birlik`,1)+m1o(149,86,171,86)+yaz("Bir onluk bozuldu, sayı değişmedi.",160,158,14))},
// alan modeli: a parçaları soldan sağa, b parçaları yukarıdan aşağı
alan:(a,b,{alt}={})=>{const W=a.length>2?[118,88,56]:a.length>1?[160,102]:[262],H=b.length>1?[62,40]:[90],C=[["#ffd9b0","#ffe9d0","#fff3e3"],["#bfe0f7","#d8ecfa","#ecf6fd"]];let o=zemin("#f6f3ff"),x=48;a.forEach((p,i)=>{o+=yaz(m1n(p),x+W[i]/2,24,16,"#33264d","middle",900);let y=32;b.forEach((q,j)=>{o+=`<rect x="${x}" y="${y}" width="${W[i]}" height="${H[j]}" fill="${C[b.length>1?j:1][i]}" stroke="#4a3a63" stroke-width="2"/>`+yaz(m1n(p*q),x+W[i]/2,y+H[j]/2+6,W[i]<60?15:18,j||b.length===1?"#1f6fae":"#b35a00","middle",900);if(!i)o+=yaz(q,26,y+H[j]/2+6,16,"#33264d","middle",900);y+=H[j]});x+=W[i]});return svg(o+yaz(alt,160,158,alt.length>42?12.5:14.5))},
// eşitlik terazisi: e -1 sol ağır, 0 denge, 1 sağ ağır
terazi:(l,r,e=0,{alt,b,cl="#6f8df0",cr="#e08a2e"}={})=>{const a=e*7*Math.PI/180,Y=52,L=[160-98*Math.cos(a),Y-98*Math.sin(a)],R=[160+98*Math.cos(a),Y+98*Math.sin(a)];const k=([x,y],t,c)=>m1c(x,y,x-34,y+44,"#8b8798",2)+m1c(x,y,x+34,y+44,"#8b8798",2)+`<path d="M${x-46} ${y+44}H${x+46}Q${x+30} ${y+58} ${x} ${y+58}T${x-46} ${y+44}Z" fill="#9aa0ad"/>`+m1k(x-50,y+14,100,30,c,8)+yaz(t,x,y+35,t.length>9?14:18,"#fff","middle",900);return svg(zemin("#eaf4f4")+`<path d="M160 ${Y-6}L152 138H168Z" fill="#6b6780"/><rect x="124" y="136" width="72" height="10" rx="4" fill="#6b6780"/>`+m1c(...L,...R,"#4a3a63",6)+`<circle cx="160" cy="${Y}" r="8" fill="#ffc24b" stroke="#4a3a63" stroke-width="2"/>`+k(L,l,cl)+k(R,r,cr)+(b?yaz(b,160,24,15):"")+(alt?yaz(alt,160,164,14):""))},
// çizgili defter: [sol yazı, sağ yazı, renk]
defter:(L,{b}={})=>{const H=Math.max(170,(b?42:18)+L.length*28+8);return svg(zemin("#fdf6e6",H)+m1k(8,6,304,H-12,"#fff",10)+m1c(34,8,34,H-8,"#f2a7a7",1.5)+(b?yaz(b,170,28,15,"#5a3fb0"):"")+L.map(([l,r,c="#33264d"],i)=>{const y=(b?56:36)+i*28;return m1c(12,y+8,308,y+8,"#cfe0f5",1.2)+yaz(l,42,y,l.length*8+(r||"").length*9>262?13:14.5,c,"start")+(r?yaz(r,302,y,l.length*8+r.length*9>262?14:16,c,"end",900):"")}).join(""),320,H)},
// fiyat etiketleri: [emoji, ad, fiyat]
fiyat:(L,{b}={})=>{const w=312/L.length;return svg(zemin("#e9f6ee")+(b?yaz(b,160,24,15):"")+L.map(([e,a,f],i)=>{const x=4+i*w,m=x+w/2;return m1k(x+3,34,w-6,128,"#fff",12)+emo(e,m,68,40)+yaz(a,m,112,13.5)+m1k(m-w/2+9,122,w-18,30,"#ffc24b",8)+yaz(f,m,143,L.length>3?14:16,"#33264d","middle",900)}).join(""))},
// şerit model: satırlar [[yazı, genişlik payı, renk]...], t: her satırın üstündeki toplam yazısı
serit:(R,{b,alt}={})=>{const n=R.length,Y0=b?34:14,sh=(150-Y0-(alt?8:0))/n;return svg(zemin("#f6f3ff")+(b?yaz(b,160,24,15):"")+R.map(({p,t,ad,u=1},j)=>{const y=Y0+j*sh+(n===1?18:0),W=(ad?230:296)*u,x0=ad?82:12,T=p.reduce((a,z)=>a+z[1],0);let x=x0;const by=y+(t?22:6);return (ad?yaz(ad,76,by+22,13.5,"#33264d","end"):"")+(t?yaz(t,x0+W/2,y+12,14.5,"#c0392b","middle",900)+`<path d="M${x0+1} ${y+21}V${y+17}H${x0+W-1}V${y+21}" stroke="#c0392b" stroke-width="2" fill="none"/>`:"")+p.map(([a,g,c="#bfe0f7"])=>{const w=g/T*W,o=`<rect x="${x}" y="${by+3}" width="${w}" height="32" fill="${c}" stroke="#4a3a63" stroke-width="2"/>`+yaz(a,x+w/2,by+25,w<44?13:15,"#33264d","middle",900);x+=w;return o}).join("")}).join("")+(alt?yaz(alt,160,161,14):""))},
// kısa yoldan işlem: sol kutu → ok → sağ kutu satırları
kisa:(L,{b,alt}={})=>{const h=(alt?118:136)/L.length;return svg(zemin("#fff3e2")+(b?yaz(b,160,23,15):"")+L.map(([l,o,r],i)=>{const y=30+i*h+h/2;return m1k(8,y-15,118,30,"#fff",8)+yaz(l,67,y+6,15.5,"#33264d","middle",900)+m1o(130,y,216,y,"#237a46")+yaz(o,171,y-7,12.5,"#237a46")+m1k(220,y-15,92,30,"#fff0b8",8)+yaz(r,266,y+6,17,"#33264d","middle",900)}).join("")+(alt?yaz(alt,160,161,14):""))},
// nokta dizileri: k kutu, her birinde r satır c sütun
dizi:(k,r,c,{alt,b}={})=>{const w=Math.min(96,304/k),g=Math.min(16,(w-12)/c);return svg(zemin("#e9f6ee")+(b?yaz(b,160,24,15):"")+Array.from({length:k},(_,i)=>{const x=160-k*w/2+i*w;return m1k(x+3,34,w-6,102,"#fff",10)+Array.from({length:r*c},(_,j)=>`<circle cx="${x+w/2-(c-1)*g/2+(j%c)*g}" cy="${85-(r-1)*g/2+Math.floor(j/c)*g}" r="${g*.38}" fill="${["#d9722e","#1f6fae","#237a46","#7a3fc0","#b3402e"][i%5]}"/>`).join("")}).join("")+yaz(alt,160,158,15))}
,
// tek işlem, geniş ve ortada
tek:(ic,H=110)=>svg(m1k(0,0,320,H,"#eef3ff",0)+m1k(40,6,240,H-12,"#fff",12)+ic,320,H),
// okunuş: iki bölük iki kutu
okuma:(n,a,b)=>{const s=String(n),L=s.slice(0,-3),R=s.slice(-3),k=(x,w,t,y,c,ek)=>m1k(x,16,w,54,"#fff",10,`stroke="${c}" stroke-width="2.5"`)+yaz(t,x+w/2,55,32,c,"middle",900)+m1o(x+w/2,72,x+w/2,94,c)+m1k(x,97,w,ek?46:32,c,10)+yaz(y,x+w/2,118,y.length>17?12.5:15,"#fff")+(ek?yaz(ek,x+w/2,136,15,"#ffe58a","middle",900):"");return svg(zemin("#eef3ff")+k(10,146,L,a,"#7a3fc0","bin")+k(164,146,R,b,"#1f6fae",""))},
// sayıları alt alta hizala, ilk farklı basamağı işaretle
karsi:(L,{b,alt}={})=>{const S=L.map(String),n=Math.max(...S.map(x=>x.length)),P=S.map(x=>x.padStart(n," "));let f=0;while(f<n-1&&P.every(x=>x[f]===P[0][f]))f++;const w=34,x0=160-(n-1)*w/2,h=L.length>2?30:38,y0=b?66:52;return svg(zemin("#f6f3ff")+(b?yaz(b,160,24,15):"")+m1k(x0+f*w-w/2+1,y0-h*.8,w-2,h*L.length+2,"#fff0b8",8,'stroke="#e0a02a" stroke-width="2"')+P.map((x,j)=>[...x].map((c,i)=>c===" "?"":yaz(c,x0+i*w,y0+j*h,L.length>2?24:30,M1R[n-1-i],"middle",900)).join("")).join("")+(alt?yaz(alt,160,156,14.5):""))},
// kibrit çöpü üçgenleri: 3, 5, 7, 9
kibrit:(N,alt)=>{let x=22,o="";for(const n of N){const u=22;for(let i=0;i<n;i++){const X=x+i*u/2,up=i%2===0;const a=[X,up?96:74],b=[X+u,up?96:74],c=[X+u/2,up?74:96];const C=(p,q)=>m1c(p[0],p[1],q[0],q[1],"#b35a00",3);o+=(i?"":C(a,c))+C(c,b)+C(a,b)}const w=u/2*(n+1);o+=yaz(`${N.indexOf(n)+1}. adım`,x+w/2,122,12.5,"#7a55d8")+yaz(2*n+1,x+w/2,62,18,"#237a46","middle",900);x+=w+30}return svg(zemin("#fff3e2")+yaz("Kaç kibrit çöpü var?",160,26,15)+o+yaz(alt,160,156,14))},
// günlük hayattan problem adımları
adimlar:(L)=>svg(zemin("#e9f6ee")+L.map(([e,a,t],i)=>{const y=8+i*39.5;return m1k(8,y,304,35,"#fff",10)+emo(e,28,y+18,22)+yaz(a,50,y+23,15,"#237a46","start",900)+yaz(t,138,y+23,13,"#33264d","start")}).join("")),
// eşit gruplar: toplam noktayı kutulara paylaştır
grup:(k,n,kalan,alt,c="#1f6fae")=>{const w=Math.min(62,(kalan?250:304)/k),x0=8;return svg(zemin("#eef3ff")+Array.from({length:k},(_,i)=>m1k(x0+i*w+2,22,w-4,106,"#fff",10)+Array.from({length:n},(_,j)=>`<circle cx="${x0+i*w+w/2+(j%2?8:-8)*(n>1?1:0)}" cy="${75-(Math.ceil(n/2)-1)*8.5+Math.floor(j/2)*17}" r="6.5" fill="${c}"/>`).join("")).join("")+(kalan?Array.from({length:kalan},(_,j)=>`<circle cx="${x0+k*w+30}" cy="${66-(kalan-1)*8.5+j*17}" r="6.5" fill="#d02c2c"/>`).join("")+yaz("kalan",x0+k*w+30,122,13,"#d02c2c"):"")+yaz(alt,160,156,15))},
// aile: üç sayı, dört işlem
aile:(a,b,c)=>svg(zemin("#f6f3ff")+`<path d="M88 22L150 128H26Z" fill="#e0d3ff" stroke="#7a3fc0" stroke-width="3"/>`+[[c,88,34],[a,34,126],[b,142,126]].map(([t,x,y])=>`<circle cx="${x}" cy="${y}" r="23" fill="#fff" stroke="#7a3fc0" stroke-width="3"/>`+yaz(m1n(t),x,y+6,String(t).length>3?14:17,"#33264d","middle",900)).join("")+yaz("× ÷",88,98,20,"#7a3fc0")+[[a,"×",b,c],[b,"×",a,c],[c,"÷",a,b],[c,"÷",b,a]].map(([p,o,q,r],i)=>m1k(176,10+i*38,138,32,"#fff",8)+yaz(`${m1n(p)} ${o} ${m1n(q)} = ${m1n(r)}`,245,32+i*38,15,i<2?"#237a46":"#b35a00","middle",900)).join(""))
,
// tek basamaklı çarpma, eldeleriyle. adim: kaç rakam çarpıldı
carpT:(a,b,xr,y,adim,{w=18,s=20}={})=>{const A=[...String(a)].reverse();let e=0,o=m1k(xr-(adim-1)*w-w/2,y-s*.9,w,s*1.15,"#fff0b8",5)+m1s(a,xr,y,{w,s})+m1s(b,xr,y+s*1.2,{w,s,c:"#1f6fae"})+yaz("×",xr-A.length*w-2,y+s*1.2,s)+m1c(xr-A.length*w-w*.4,y+s*1.5,xr+w*.55,y+s*1.5);A.slice(0,adim).forEach((d,i)=>{const t=d*b+e,son=i===A.length-1;e=Math.floor(t/10);o+=m1s(son?t:t%10,xr,y+s*2.55,{w,s,c:"#237a46",k:i});if(e&&!son)o+=yaz(e,xr-(i+1)*w,y-s*.98,s*.68,"#d02c2c","middle",900)});return o}
,
// yuvarlama: karar basamağını göster (i soldan sıra)
yuvK:(x,w,n,i,r)=>{const m=x+w/2,L=n.length,X=j=>m-(L-1)*12+j*24;return m1k(X(i)-12,36,24,34,"#ffd36a",6)+[...n].map((c,j)=>yaz(c,X(j),63,28,j===i?"#d02c2c":"#33264d","middle",900)).join("")+yaz(+n[i]>4?`${n[i]}: yukarı`:`${n[i]}: aşağı`,m,86,13.5,"#d02c2c")+m1o(m,91,m,106,"#237a46")+yaz(r,m,133,26,"#237a46","middle",900)}
,
// adımları elle verilen bölme (yanlış işlem göstermek için): R [[sayı, son sütun]...], tek sıradakiler çıkan
bolHam:(x,y,a,b,q,R,w=17,s=20)=>{const h=s*1.02,bx=x+(a.length-1)*w+w*.95;let o=m1s(a,x+(a.length-1)*w,y,{w,s})+m1c(bx,y-s*.85,bx,y+h*1.6)+m1c(bx,y+s*.38,bx+w*2+10,y+s*.38)+m1s(b,bx+6+w*1.5,y,{w,s,c:"#7a3fc0"})+m1s(q,bx+6+w*1.5,y+s*1.35,{w,s,c:"#237a46"}),Y=y;R.forEach(([n,c],i)=>{const X=x+c*w;if(i%2){Y+=h*2+3;o+=m1s(n,X,Y,{w,s,c:i===R.length-1?"#d02c2c":"#33264d"})}else o+=m1s(n,X,Y+h,{w,s,c:"#b35a00"})+yaz("−",X-n.length*w,Y+h,s*.9,"#b35a00")+m1c(X-(n.length-.4)*w,Y+h+5,X+w*.5,Y+h+5,"#4a3a63",2)});return o}
};
// ---------- adım adım bölme ----------
const m1ek=(n,L)=>{n=+n;const k=n%10?L[0][n%10]:n===0?L[2]:n%100?L[1][n/10%10]:L[3];return `${n}'${k}`};
const m1de=n=>m1ek(n,[["","de","de","te","te","te","da","de","de","da"],["","da","de","da","ta","de","ta","te","de","da"],"da","de"]);
const m1i=n=>m1ek(n,[["","i","yi","ü","ü","i","yı","yi","i","u"],["","u","yi","u","ı","yi","ı","i","i","ı"],"ı","ü"]);
// yapılacak işler: basla, bol, carp, cikar, indir, son
const m1isler=(a,b)=>{const A=String(a),L=[];let i=0,p=0,Q="";while(i<A.length&&(p=p*10+ +A[i++])<b);
 L.push({t:"basla",p,i,m:i>1?`${m1de(A.slice(0,i-1))} ${b} yok. ${m1i(p)} birlikte alırız.`:`En soldan başlarız. İlk sayımız ${p}.`});
 for(;;){const q=Math.floor(p/b),c=q*b;Q+=q;L.push({t:"bol",p,q,i,m:q?`${m1de(p)} ${b} kaç kez var? ${q>1&&q<9?`${b} × ${q} = ${c} sığar. ${b} × ${q+1} = ${c+b} fazla gelir. `:""}${q} kez var. Bölüme ${q} yaz.`:p?`${m1de(p)} ${b} yok. Yerini boş bırakma! Bölüme 0 yaz.`:`0'da ${b} yok. Bu sıfır bölüme geçer! Bölüme 0 yaz.`});
  if(q){L.push({t:"carp",p,q,c,i,m:`${q} × ${b} = ${c}. Bunu ${m1ek(p,[["","in","nin","ün","ün","in","nın","nin","in","un"],["","un","nin","un","ın","nin","ın","in","in","ın"],"ın","ün"])} altına yaz.`});L.push({t:"cikar",p,q,c,r:p-c,i,m:`${p} − ${c} = ${p-c}.`});p-=c}
  if(i>=A.length)break;const d=+A[i++],o=p;p=p*10+d;L.push({t:"indir",d,p,i,m:`${m1i(d)} aşağı indir. ${o?`${p} oldu.`:`Şimdi elimizde ${p} var.`}`})}
 L.push({t:"son",p,i,Q:+Q,m:`Rakamlar bitti. Bölüm ${+Q}, kalan ${p}.`});return L};
// çizilerek beliren ok: d yol, (x,y) ucu, aci ucun yönü (0 sağ, 90 aşağı)
const m1ok=(d,x,y,aci,c)=>`<path class="okc" pathLength="100" d="${d}" stroke="${c}" stroke-width="4" stroke-linecap="round" fill="none"/><path class="oku" d="M-10 -8L2 0L-10 8Z" fill="${c}" transform="translate(${x} ${y}) rotate(${aci})"/>`;
const m1an=(c,ic,st="")=>`<g class="${c}" style="${st}">${ic}</g>`;
// ilk n iş yapılmış hâli. soru: sıradaki yere "?" koyar
const m1adim=(a,b,n,soru)=>{const L=m1isler(a,b),A=String(a),w=25,s=30,h=32,x=44,X=i=>x+(i-1)*w,tur=L.filter(o=>o.t==="carp").length,H=78+tur*(h*2+4),ql=String(Math.floor(a/b)).length,bx=X(A.length)+w*.95,qx=bx+10+w/2;let o=zemin("#eef3ff",H)+m1k(8,6,304,H-12,"#fff",12),y=44,kt=0;const yan=(i,k,Y,c="#ffe89a")=>m1k(X(i)-(k-1)*w-w/2,Y-s*.86,k*w,s*1.1,c,6),S=(v,i,Y,c="#33264d")=>m1s(v,X(i),Y,{w,s,c}),U=n-1,l=L[U]||{};let z="",g="",ok="";const qy=44+h*1.12,ya=(u,c,ic,st)=>u?m1an(soru&&c==="don"?"don hz":c,ic,st):ic;
 g+=S(a,A.length,y)+m1c(bx,14,bx,y+h*1.35)+m1c(bx,y+11,bx+Math.max(ql,String(b).length)*w+22,y+11)+m1s(b,qx+(String(b).length-1)*w,y,{w,s,c:"#7a3fc0"});
 L.slice(0,n).forEach((e,j)=>{const u=j===U,k=String(e.p).length;
  if(e.t==="basla"&&u)z+=yan(e.i,e.i,y);
  if(e.t==="bol"){const Y=y;if(u)z+=(Y===44?yan(e.i,e.i,Y):yan(e.i,k,Y))+m1k(qx+kt*w-w/2,44+h*1.12-s*.86,w,s*1.1,"#c9f0d6",6);const sx=X(e.i),ex=qx+kt*w;if(u&&!soru)ok+=y===44?m1ok(`M${sx} ${y+10}Q${(sx+ex)/2} ${qy+58} ${ex-2} ${qy+15}`,ex,qy+10,-62,"#237a46"):m1ok(`M${sx+w*.8} ${y-10}Q${ex} ${y-6} ${ex} ${qy+16}`,ex,qy+11,-90,"#237a46");g+=u&&!soru&&!e.p?m1an("gec",yaz(0,ex,qy,s,"#237a46","middle",900),`--dx:${sx-ex}px;--dy:${y-qy}px`):ya(u,"don",yaz(e.q,ex,qy,s,"#237a46","middle",900));kt++}
  if(e.t==="carp"){if(u)z+=yan(e.i,String(e.c).length,y+h,"#ffe0bd");const sx=qx+(kt-1)*w,ex=X(e.i)+w*.85;if(u&&!soru)ok+=m1ok(`M${sx} ${qy+12}Q${sx} ${Math.max(y+h,qy+34)} ${ex+7} ${y+h-9}`,ex,y+h-9,180,"#b35a00");g+=ya(u,"don",S(e.c,e.i,y+h,"#b35a00")+yaz("−",X(e.i)-k*w,y+h,s*.9,"#b35a00"))}
  if(e.t==="cikar"){g+=m1c(X(e.i)-(k-.4)*w,y+h+8,X(e.i)+w*.5,y+h+8,"#4a3a63",2.5);const ey=y;y+=h*2+4;if(u)z+=yan(e.i,String(e.r).length,y);if(u&&!soru){const ex=X(e.i)+w*.8;const by=ey===44?ey+h-9:ey-6;ok+=m1ok(`M${ex} ${by}Q${ex+34} ${(by+y)/2} ${ex+7} ${y-9}`,ex,y-9,150,"#5a3fb0")}g+=ya(u,"don",S(e.r,e.i,y))}
  if(e.t==="indir"){if(u)z+=yan(e.i,1,y,"#cfe6fb");if(u&&!soru)z+=yan(e.i,1,44,"#cfe6fb");if(u)ok+=m1ok(`M${X(e.i)} 53V${y-s-3}`,X(e.i),y-s+1,90,"#1f6fae");g+=ya(u,"ine",S(e.d,e.i,y,"#1f6fae"),`--dy:${44-y}px`)}
  if(e.t==="son"){z+=m1k(X(e.i)-(k-1)*w-w/2,y-s*.86,k*w,s*1.1,"#ffd5d5",6)+m1k(qx-w/2,44+h*1.12-s*.86,ql*w,s*1.1,"#c9f0d6",6);const sb=L[j-1],lx=qx+ql*w-w/2+7;if(sb.t==="bol"&&!sb.q&&!sb.p){const ex=qx+(kt-1)*w;ok+=m1ok(`M${X(e.i)+w*.8} ${y-6}Q${ex} ${y-2} ${ex} ${qy+18}`,ex,qy+14,-90,"#237a46")}g+=(lx<262?yaz("bölüm",lx,qy-4,16,"#237a46","start",900):yaz("bölüm",308,qy+24,16,"#237a46","end",900))+yaz("kalan",X(e.i)-(k-1)*w/2,y+23,16,"#d02c2c","middle",900)}});
 if(soru){const e=L[n]||{},c="#8f6de8",kut=(cx,cy,g)=>m1k(cx-g/2,cy-s*.86,g,s*1.1,"#efe7ff",6)+yaz("?",cx,cy,s*.9,c,"middle",900);if(e.t==="bol")g+=kut(qx+kt*w,44+h*1.12,w);if(e.t==="carp"){const k=String(e.c).length;g+=kut(X(e.i)-(k-1)*w/2,y+h,k*w)}if(e.t==="cikar"){const k=String(e.p).length;g+=yaz("−",X(e.i)-k*w,y+h,s*.9,"#b35a00")+m1c(X(e.i)-(k-.4)*w,y+h+8,X(e.i)+w*.5,y+h+8,"#4a3a63",2.5)+kut(X(e.i),y+h*2+4,w)}}
 return svg(o+z+g+ok,320,H)};
const M1D=["bol","carp","cikar","indir"],M1DA=["Böl","Çarp","Çıkar","İndir"],m1dort=t=>`<div class="isd">${M1D.map((k,i)=>`<i class="${k===t?"on":""}">${M1DA[i]}</i>`).join("")}</div>`;
const m1bs=(a,b)=>m1isler(a,b).map((e,i)=>[()=>m1adim(a,b,i+1)+m1dort(e.t),e.m]);
// ceviz paylaştırma: n ceviz, k çocuk, her birine v
const m1cv=(n,k,v,{kal,alt="",vur}={})=>{const w=304/k,kl=n-k*v,nk=(x,y,c,st)=>`<circle ${st?`class="uc" style="${st}"`:""} cx="${x}" cy="${y}" r="7.5" fill="${c}"/>`;let o=zemin("#eef3ff",230);for(let i=0;i<k;i++){const X=8+i*w;o+=m1k(X+3,8,w-6,112,"#fff",12)+yaz("🧒",X+w/2,38,24)+(v?Array.from({length:v},(_,j)=>nk(X+w/2+(j%2?10:-10)*(j===v-1&&v%2?0:1),60+Math.floor(j/2)*20,"#8a5a2b",kal?"":`--dx:${(160-X-w/2).toFixed(0)}px;--dy:${95-Math.floor(j/2)*20}px;--g:${((j*k+i)*.13).toFixed(2)}s`)).join(""):yaz("?",X+w/2,88,28,"#b9acd8","middle",900))}
 if(kl){const s=Math.min(12,kl),R=Math.ceil(kl/s);if(kal)o+=m1k(160-s*11-14,130,s*22+28,R*20+16,"#ffd5d5",12);o+=Array.from({length:kl},(_,j)=>nk(160-(Math.min(s,kl-Math.floor(j/s)*s)-1)*11+(j%s)*22,148+Math.floor(j/s)*20,kal?"#d02c2c":"#8a5a2b")).join("")}
 const s=Math.min(12,kl);if(kal&&kl)o+=m1ok(`M${160-s*11-52} 148H${160-s*11-23}`,160-s*11-19,148,0,"#d02c2c")+yaz("kalan",160-s*11-58,154,17,"#d02c2c","end",900);return svg(o+yaz(alt,160,214,19,vur||"#33264d","middle",900),320,230)};
// çocuğun kendi yaptığı bölme: d:[[bölünen,bölen],...]
ETK.bolme=(k,e,son,ip)=>{let i=0,n,yan=0,ok=0,top=0,L;const bos=()=>{if(e.bos)return e.bos();const p=k.parentElement.querySelector("#ip");if(p)p.innerHTML=""};
 const ciz=()=>{const [a,b]=e.d[i];while(["basla","indir"].includes((L[n]||{}).t))n++;const s=L[n],o=L[n-1];
  if(s.t==="son"){k.innerHTML=`<div class="alt center">${i+1} / ${e.d.length}</div><div class="gk">${m1adim(a,b,n+1)}</div><div class="srq">Bölüm ${s.Q}, kalan ${s.p}</div><div class="alt center">Kontrol: ${s.Q} × ${b}${s.p?` + ${s.p}`:""} = ${a}</div>`;const z=h(`<button class="btn wide" style="margin-top:12px">${i<e.d.length-1?"Sıradaki işlem ➜":"Bitir"}</button>`);z.onclick=()=>{if(++i<e.d.length)ac();else{z.remove();son(`${top} adımdan ${ok} tanesini ilk denemede bildin.`)}};k.append(z);return}
  const soru=s.t==="bol"?`${m1de(s.p)} ${b} kaç kez var?`:s.t==="carp"?`${s.q} × ${b} = ?`:`${s.p} − ${s.c} = ?`,c=s.t==="bol"?s.q:s.t==="carp"?s.c:s.r;k._c=c;let y="";
  k.innerHTML=`<div class="alt center">${i+1} / ${e.d.length}</div><div class="gk">${m1adim(a,b,n,1)}</div>${m1dort(s.t)}${s.t==="bol"&&o.t==="indir"?`<div class="alt center">${o.d} aşağı indi.</div>`:s.t==="bol"&&n===1&&o.i>1?`<div class="alt center">${o.m}</div>`:""}<div class="srq center">${soru} <b class="ynt" aria-live="polite">&nbsp;</b></div><div class="tus">${[1,2,3,4,5,6,7,8,9,0].map(d=>`<button data-cok="1" data-d="${d}">${d}</button>`).join("")}<button data-cok="1" data-d="s" aria-label="Sil">⌫</button><button class="tm" data-d="t">Tamam</button></div>`;
  $(".tus",k).onclick=ev=>{const t=ev.target.closest("button");if(!t)return;const d=t.dataset.d;if(d==="s")y=y.slice(0,-1);else if(d!=="t"){if(y.length<4)y+=d}else{if(!y)return ip("Önce bir sayıya dokun.");const v=+y;if(v===c){SFX.pop();bos();top++;if(!yan)ok++;yan=0;n++;if(s.t==="bol"&&!c){k.innerHTML=`<div class="alt center">${i+1} / ${e.d.length}</div><div class="gk">${m1adim(a,b,n)}</div>${m1dort("bol")}<div class="srq center">${satirla(s.m)}</div>`;const z=h(`<button class="btn wide" data-gec style="margin-top:12px">Devam ➜</button>`);z.onclick=()=>{SFX.tap();ciz()};k.append(z);return}return ciz()}yan=1;y="";
    ip(s.t==="bol"?(v*b>s.p?`${v} × ${b} = ${v*b}. ${s.p} sayısını geçti, daha küçük dene.`:c?`${v} × ${b} = ${v*b}. ${b} bir kez daha sığar, daha büyük dene.`:"Hiç yoksa 0 yazılır."):s.t==="carp"?`${m1i(b)} ${s.q} kez topla.`:`${s.c} sayısından ${s.p} sayısına kadar say.`)}
   $(".ynt",k).innerHTML=y||"&nbsp;"}};
 const ac=()=>{L=m1isler(...e.d[i]);n=0;yan=0;ciz()};ac()};
// bölmeyi baştan sona kendi oynatan küçük ekran
const m1oynat=(k,a,b)=>{const S=m1bs(a,b);let i=0,oy=1,z;const ciz=()=>{clearTimeout(z);k.innerHTML=`<div class="gk">${S[i][0]()}</div><div class="srq center coz">${satirla(S[i][1])}</div><div class="ozl"><button data-cok="1" data-o="-1" ${i?"":"disabled"} aria-label="Önceki adım">‹</button><button data-o="0" class="on" style="flex:3">${i===S.length-1?"↺ Baştan izle":oy?"⏸ Durdur":"▶ Devam et"}</button><button data-cok="1" data-o="1" ${i<S.length-1?"":"disabled"} aria-label="Sonraki adım">›</button></div>`;
  k.querySelectorAll("[data-o]").forEach(t=>t.onclick=()=>{SFX.tap();const d=+t.dataset.o;if(d){oy=0;i+=d}else if(i===S.length-1){i=0;oy=1}else oy=!oy;ciz()});
  if(oy&&i<S.length-1)z=setTimeout(()=>{if(!k.isConnected)return;if(document.hidden)oy=0;else i++;ciz()},Math.max(2600,1500+S[i][1].length*45))};ciz();return ()=>clearTimeout(z)};
// ---------- pratik yollar ----------
// her biri {g: çizim, t: anlatım, k: tek satırlık özet} döndürür
const m1e=n=>m1ek(n,[["","e","ye","e","e","e","ya","ye","e","a"],["","a","ye","a","a","ye","a","e","e","a"],"a","e"]);
const m1ku=(x,y,w,t,c="#33264d",z="#fff",s=19)=>m1k(x,y,w,38,z,11)+yaz(t,x+w/2,y+26,String(t).length>5?16:s,c,"middle",900),m1bl=(d,ic)=>`<g class="bel" style="--g:${d}s">${ic}</g>`;
const m1pra=(a,b)=>{const c=Math.floor(a/b),kal=a%b;
 if(!kal&&[2,4,8].includes(b)){const L=[a];for(let q=b;q>1;q/=2)L.push(L[L.length-1]/2);const w=b===2?90:b===4?76:62,ar=(304-L.length*w)/(L.length-1),n=["","","Bir","","İki","","","","Üç"][b];
  return {g:svg(zemin("#fff8e6",120)+L.map((v,i)=>{const x=8+i*(w+ar);return m1bl(i*.9,(i?yaz("yarısı",x-ar/2,34,ar<30?0:13,"#a86a00","middle",900)+m1ok(`M${x-ar+3} 60H${x-9}`,x-5,60,0,"#e0a02f"):"")+m1ku(x,41,w,v,i===L.length-1?"#237a46":"#33264d",i===L.length-1?"#c9f0d6":"#fff"))}).join("")+(b>4?yaz("Her okta yarısını al.",160,108,15,"#a86a00","middle",900):""),320,120),
   t:`${m1e(b)} bölmek ${b===2?"yarısını almaktır":`${n==="İki"?"iki":"üç"} kez yarısını almaktır`}. ${L.join(" → ")}`,k:`${n==="Bir"?"Yarısını al":n+" kez yarısını al"}: ${L.join(" → ")}`}}
 if(!kal&&b===5)return {g:svg(zemin("#fff8e6",120)+[[a,"#33264d","#fff"],[a*2,"#33264d","#fff"],[c,"#237a46","#c9f0d6"]].map(([v,r,z],i)=>{const x=8+i*114;return m1bl(i*1,(i?yaz(i===1?"× 2":"÷ 10",x-19,34,15,"#a86a00","middle",900)+m1ok(`M${x-34} 60H${x-9}`,x-5,60,0,"#e0a02f"):"")+m1ku(x,41,76,v,r,z))}).join(""),320,120),t:`5'e bölmek için önce 2 ile çarp, sonra 10'a böl. ${a} × 2 = ${a*2}. ${a*2} ÷ 10 = ${c}.`,k:`${a} × 2 = ${a*2}. ${a*2} ÷ 10 = ${c}. 5'e bölmüş olduk!`};
 const P=[...String(c)].map((d,i,A)=>+d*10**(A.length-1-i)).filter(Boolean).map(q=>[q*b,q]);if(kal)P[P.length-1][2]=kal;
 const n=P.length+(kal?1:0),w=304/n,X=i=>8+i*w;
 return {g:svg(zemin("#fff8e6",238)+m1ku(110,8,100,a)+P.map(([p,q],i)=>m1bl(.5+i*.8,m1c(160,48,X(i)+w/2,68,"#e0a02f",2.5)+m1ku(X(i)+3,70,w-6,p)+m1ok(`M${X(i)+w/2} 110V130`,X(i)+w/2,134,90,"#e0a02f")+yaz(`÷ ${b}`,X(i)+w/2+7,127,13,"#a86a00","start",900)+m1ku(X(i)+3,140,w-6,q,"#237a46","#c9f0d6"))).join("")+(kal?m1bl(.5+P.length*.8,m1c(160,48,X(n-1)+w/2,68,"#e0a02f",2.5)+m1ku(X(n-1)+3,70,w-6,kal,"#d02c2c","#ffd5d5")+yaz("kalan",X(n-1)+w/2,126,15,"#d02c2c","middle",900)):"")+m1bl(.7+n*.8,yaz((P.length>1?P.map(x=>x[1]).join(" + ")+" = ":"")+c+(kal?`, kalan ${kal}`:""),160,216,P.length>3&&kal?14.5:P.length>2&&kal?16.5:20,"#237a46","middle",900)),320,238),
  t:`${m1i(a)} ${m1e(b)} kolay bölünen parçalara ayır. Her parçayı böl${P.length>1?", sonuçları topla":""}.${kal?` Bölünemeyen ${kal} kalandır.`:""}`,k:`${P.map(x=>`${x[0]} ÷ ${b} = ${x[1]}.`).join(" ")}${P.length>1?` Topla: ${P.map(x=>x[1]).join(" + ")} = ${c}.`:""}${kal?` Kalan ${kal}.`:""}`}};
const m1df=(L,b,t,k)=>({g:M1G.defter(L,{b}),t,k});
// yalnız kalan sorulunca: kalansız bölünen yuvarlak parçayı at, artana bak
const m1kl=(a,b)=>{let r=a;const L=[],T=[];const at=v=>{L.push([`${v} tam bölünür`,`− ${v}`,"#b35a00"],["Geriye kalır",r-v]);T.push(`${v}, ${m1e(b)} kalansız bölünür. ${r} − ${v} = ${r-v}.`);r-=v};
 const H=r-r%100;if(H&&H%b===0)at(H);else if(r>=100*b)at(100*b*Math.floor(r/(100*b)));
 if(r>=10*b){const O=r-r%10;at(O%b===0?O:10*b*Math.floor(r/(10*b)))}
 const q=Math.floor(r/b),k=r%b;if(q){L.push([`${r} ÷ ${b} = ${q}`,`kalan ${k}`,"#d02c2c"]);T.push(`${r} ÷ ${b} = ${q}, kalan ${k}.`)}else{L.push([`${m1de(r)} ${b} yok`,`kalan ${k}`,"#d02c2c"]);T.push(`${m1de(r)} ${b} yok. Kalan ${k}.`)}
 return m1df([["Sayımız",a],...L],"Kolay bölüneni at",`Yalnız kalanı arıyoruz. ${m1e(b)} kalansız bölünen büyük parçayı at, artana bak.`,T.join(" "))};
const m1prc=(a,b)=>{const u=b%10,s=a*b;
 if(u===9)return m1df([[`${a} × ${b+1}`,m1n(a*(b+1))],[`Bir tane ${a} çıkar`,`− ${a}`,"#b35a00"],["Sonuç",m1n(s),"#237a46"]],`${b} yerine ${b+1} al`,`${b} yerine yuvarlak ${b+1} ile çarp. Fazladan bir ${a} oldu, onu çıkar.`,`${a} × ${b+1} = ${m1n(a*(b+1))}. ${m1n(a*(b+1))} − ${a} = ${m1n(s)}. ${b} ile çarpmış olduk!`);
 if(b===25)return m1df([[`${a} × 100`,m1n(a*100)],["4'e böl",m1n(s),"#237a46"]],"25, yüzün çeyreği",`25 ile çarpmak için 100 ile çarp, 4'e böl.`,`${a} × 100 = ${m1n(a*100)}. ${m1n(a*100)} ÷ 4 = ${m1n(s)}. 25 ile çarpmış olduk!`);
 if(u===1)return m1df([[`${a} × ${b-1}`,m1n(a*(b-1))],[`Bir tane ${a} ekle`,`+ ${a}`,"#b35a00"],["Sonuç",m1n(s),"#237a46"]],`${b} yerine ${b-1} al`,`${b} yerine yuvarlak ${b-1} ile çarp. Eksik kalan bir ${a} sayısını ekle.`,`${a} × ${b-1} = ${m1n(a*(b-1))}. ${m1n(a*(b-1))} + ${a} = ${m1n(s)}. ${b} ile çarpmış olduk!`);
 if(!u)return m1df([[`${a} × ${b/10}`,m1n(s/10)],["Sağına 0 yaz",m1n(s),"#237a46"]],"Sıfırı sonra yaz",`Önce ${b/10} ile çarp, sonra sağına bir 0 yaz.`,`${a} × ${b/10} = ${m1n(s/10)}. Sağına 0 yaz: ${m1n(s)}`);
 return m1df([[`${a} × ${b-u}`,m1n(a*(b-u))],[`${a} × ${u}`,m1n(a*u)],["Topla",m1n(s),"#237a46"]],`${b} = ${b-u} + ${u}`,`${m1i(b)} ikiye ayır: ${b-u} ve ${u}. İkisiyle ayrı ayrı çarp, topla.`,`${a} × ${b-u} = ${m1n(a*(b-u))}. ${a} × ${u} = ${m1n(a*u)}. ${m1n(a*(b-u))} + ${m1n(a*u)} = ${m1n(s)}`)};
const m1prt=(a,b)=>{const k=(100-b%100)%100,y=b-b%100,z=b%100;if(k&&k<=30)return m1df([[`${a} + ${b+k}`,m1n(a+b+k)],[`Fazladan ${m1i(k)} çıkar`,`− ${k}`,"#b35a00"],["Sonuç",m1n(a+b),"#237a46"]],`${b} yerine ${b+k} al`,`${b} yerine yuvarlak ${b+k} ekle. Fazladan eklediğin ${m1i(k)} çıkar.`,`${a} + ${b+k} = ${m1n(a+b+k)}. ${m1n(a+b+k)} − ${k} = ${m1n(a+b)}`);
 return m1df([[`${a} + ${y}`,m1n(a+y)],...(z?[[`${m1n(a+y)} + ${z}`,m1n(a+b),"#237a46"]]:[])],z?`${b} = ${y} + ${z}`:"Yüzlük ekle",z?`Önce yüzlükleri ekle, sonra kalan ${m1i(z)}.`:"Yalnız yüzlükleri ekle, onlar ve birler değişmez.",z?`${a} + ${y} = ${a+y}. ${a+y} + ${z} = ${a+b}`:`${a} + ${y} = ${a+b}`)};
const m1prk=(a,b)=>{const z=b%100,k=(100-z)%100;
 if(a%1000===0&&z)return m1df([[`${a} − 1`,a-1],[`${b} − 1`,b-1],[`${a-1} − ${b-1}`,a-b,"#237a46"]],"İkisinden de 1 çıkar","İki sayıdan da 1 çıkarırsan fark değişmez. Üstteki sayı 9'larla dolar, onluk bozmazsın.",`İkisinden de 1 çıkar. ${a-1} − ${b-1} = ${a-b}`);
 if(k&&k<=50)return m1df([[`${a} + ${k}`,m1n(a+k)],[`${b} + ${k}`,b+k],[`${m1n(a+k)} − ${b+k}`,a-b,"#237a46"]],`İkisine de ${k} ekle`,`İki sayıya da ${k} eklersen fark değişmez. Çıkan sayı yuvarlak olur.`,`İkisine de ${k} ekle. ${m1n(a+k)} − ${b+k} = ${a-b}`);
 return m1df([[`${a} − ${b-z}`,m1n(a-b+z)],...(z?[[`${m1n(a-b+z)} − ${z}`,a-b,"#237a46"]]:[])],z?`${b} = ${b-z} + ${z}`:"Yüzlük çıkar",z?`Önce yüzlükleri çıkar, sonra kalan ${m1i(z)}.`:"Yalnız yüzlükleri çıkar, onlar ve birler değişmez.",z?`${a} − ${b-z} = ${a-b+z}. ${a-b+z} − ${z} = ${a-b}`:`${a} − ${b} = ${a-b}`)};
// ---------- problemler ----------
const M1AD=["Defne","Yusuf","Nehir","Azra","Baran","Elif","Ömer","Zeynep"],m1lik=n=>m1ek(n,[["","lik","lik","lük","lük","lik","lık","lik","lik","luk"],["","luk","lik","luk","lık","lik","lık","lik","lik","lık"],"lık","lük"]);
// verilenler ve soru kartı: L [[emoji, yazı]...], s soru
M1G.olay=(L,s)=>{const H=30+(L.length+1)*42;return svg(zemin("#e9f6ee",H)+L.map(([e,t],i)=>m1k(10,10+i*42,300,36,"#fff",11)+emo(e,32,28+i*42,22)+yaz(t,56,34+i*42,t.length>27?15:17,"#33264d","start",900)).join("")+m1k(10,14+L.length*42,300,38,"#fff0b8",11)+emo("❓",32,33+L.length*42,20)+yaz(s,56,39+L.length*42,s.length>27?15:17,"#7a3fc0","start",900),320,H)};
const m1P=(s,L,soru,c,b,n,i)=>({pr:(m=>m&&(()=>m1prc(+m[1],+m[2])))(/÷/.test(n)?0:n.match(/^(\d+) × (\d+)/)),bl:(m=>m&&m[1]%m[2]<m[2]&&+m[1]>+m[2]?[+m[1],+m[2]]:0)(n.match(/(\d+) ÷ (\d+)(?!.*÷)/)),s,g:()=>M1G.olay(L,soru),c,b,n,i});
Object.assign(URET,{
 m1pb:()=>m1p([
  ()=>{const b=m1r(3,9),c=m1r(12,40),a=b*c;return m1P(`Fırıncı ${a} simidi ${b} tepsiye eşit dizdi. Bir tepside kaç simit var?`,[["🥯",`${a} simit`],["🍽️",`${b} tepsi, hepsi eşit`]],"Bir tepside kaç simit?",c,"simit",`${a} ÷ ${b} = ${c}. Kontrol: ${c} × ${b} = ${a}.`,`${a} simit ${b} tepsiye paylaştırılıyor. Paylaştırınca hangi işlem yapılır?`)},
  ()=>{const b=m1r(4,9),c=m1r(14,45),a=b*c,k=m1p(M1AD);return m1P(`${k}, ${a} sayfalık kitabı ${b} günde bitirecek. Her gün eşit sayıda sayfa okuyacak. Günde kaç sayfa okumalı?`,[["📖",`${a} sayfa`],["📅",`${b} gün, her gün eşit`]],"Günde kaç sayfa?",c,"sayfa",`${a} ÷ ${b} = ${c}. Kontrol: ${c} × ${b} = ${a}.`,`${a} sayfayı ${b} güne eşit paylaştır.`)},
  ()=>{const b=m1r(2,8),c=m1r(60,90),a=b*c;return m1P(`Otobüs ${a} kilometre yolu ${b} saatte gitti. Her saat eşit yol aldı. Bir saatte kaç kilometre gitti?`,[["🚌",`${a} kilometre yol`],["⏰",`${b} saat, her saat eşit`]],"Bir saatte kaç km?",c,"km",`${a} ÷ ${b} = ${c}. Kontrol: ${c} × ${b} = ${a}.`,`Yolu saat sayısına böl.`)},
  ()=>{const b=m1r(3,8),c=m1r(105,240),a=b*c;return m1P(`${a} kilogram elma ${b} kamyonete eşit yüklendi. Bir kamyonette kaç kilogram elma var?`,[["🍎",`${a} kilogram elma`],["🚚",`${b} kamyonet, hepsi eşit`]],"Bir kamyonette kaç kg?",c,"kg",`${a} ÷ ${b} = ${c}. Kontrol: ${c} × ${b} = ${a}.`,`En soldan başla: böl, çarp, çıkar, indir.`)}])(),
 m1pb2:()=>m1p([
  ()=>{const b=m1p([12,15,20,24,30]),c=m1r(11,38),a=b*c;return m1P(`Çiftçi ${a} yumurtayı ${m1lik(b)} kolilere yerleştiriyor. Kaç koli dolar?`,[["🥚",`${a} yumurta`],["📦",`Bir kolide ${b} yumurta`]],"Kaç koli dolar?",c,"koli",`${a} ÷ ${b} = ${c}. Kontrol: ${c} × ${b} = ${a}.`,`${a} içinde kaç tane ${b} var? Önce ${b} sayısının katlarını yaz.`)},
  ()=>{const b=m1r(12,25),c=m1r(11,30),a=b*c;return m1P(`Okul bahçesine ${a} fidan dikildi. Her sırada ${b} fidan var. Kaç sıra oldu?`,[["🌳",`${a} fidan`],["📏",`Her sırada ${b} fidan`]],"Kaç sıra?",c,"sıra",`${a} ÷ ${b} = ${c}. Kontrol: ${c} × ${b} = ${a}.`,`${a} içinde kaç tane ${b} var?`)},
  ()=>{const b=m1r(14,32),c=m1r(12,28),a=b*c;return m1P(`Kütüphanedeki ${a} kitap ${b} rafa eşit dizildi. Bir rafta kaç kitap var?`,[["📚",`${a} kitap`],["🗄️",`${b} raf, hepsi eşit`]],"Bir rafta kaç kitap?",c,"kitap",`${a} ÷ ${b} = ${c}. Kontrol: ${c} × ${b} = ${a}.`,`Kitapları raflara paylaştır.`)}])(),
 m1pk:()=>{const b=m1r(4,9),c=m1r(11,30),k=m1r(1,b-1),a=b*c+k,z=`${a} ÷ ${b} işleminde bölüm ${c}, kalan ${k}.`;return m1p([
  ()=>m1P(`${a} öğrenci ${b} kişilik minibüslerle geziye gidecek. Hepsi gitsin diye en az kaç minibüs gerekir?`,[["🧒",`${a} öğrenci`],["🚐",`Bir minibüs ${b} kişilik`]],"En az kaç minibüs?",c+1,"minibüs",`${z} Kalan ${k} öğrenci için bir minibüs daha gerekir: ${c} + 1 = ${c+1}.`,"Kalan öğrenciler yolda kalmasın. Onlara da minibüs lazım."),
  ()=>m1P(`${a} boncukla kolye yapılıyor. Her kolyeye ${b} boncuk takılıyor. Kaç tam kolye olur?`,[["📿",`${a} boncuk`],["🧵",`Bir kolyede ${b} boncuk`]],"Kaç tam kolye?",c,"kolye",`${z} Kalan ${k} boncuk yeni bir kolyeye yetmez. Cevap ${c}.`,"Artan boncukla tam kolye olmaz."),
  ()=>m1P(`${a} ceviz ${b} çocuğa eşit paylaştırıldı. Kaç ceviz arttı?`,[["🌰",`${a} ceviz`],["🧒",`${b} çocuk`]],"Kaç ceviz arttı?",k,"ceviz",`${z} Artan ceviz ${k} tane.`,"Bölümü değil, artanı soruyor.")])()},
 m1pi:()=>m1p([
  ()=>{const f=m1r(12,45),m=m1r(3,8);let n=m1r(4,12);if(n===m)n++;return m1P(`${m} defter ${m*f} TL. Aynı defterden ${n} tane kaç TL eder?`,[["📒",`${m} defter ${m*f} TL`],["🛒",`${n} defter alacağız`]],`${n} defter kaç TL?`,f*n,"TL",`Önce 1 defter: ${m*f} ÷ ${m} = ${f}. Sonra ${n} defter: ${f} × ${n} = ${f*n}.`,"İki adım var. Önce bir defterin fiyatını bul.")},
  ()=>{const s=m1p([4,5,6,8]),d=m1r(12,30),k=m1p([10,12,20,24]);let t=s*d;while(t%k)t+=s;const n=t/k;return m1P(`Okula ${n} kutu kalem geldi. Her kutuda ${k} kalem var. Kalemler ${s} sınıfa eşit dağıtıldı. Bir sınıf kaç kalem aldı?`,[["✏️",`${n} kutu, her kutuda ${k} kalem`],["🏫",`${s} sınıf, hepsi eşit`]],"Bir sınıf kaç kalem aldı?",t/s,"kalem",`Önce hepsi: ${n} × ${k} = ${t}. Sonra paylaştır: ${t} ÷ ${s} = ${t/s}.`,"İki adım var. Önce toplam kaç kalem olduğunu bul.")},
  ()=>{const b=m1r(3,6),c=m1r(25,90),h=m1r(4,18)*10,a=b*c+h,k=m1p(M1AD);return m1P(`${k} kumbarasında ${a} TL biriktirdi. ${h} TL ile kitap aldı. Kalan parayı ${b} haftaya eşit bölecek. Haftada kaç TL harcayabilir?`,[["🐷",`${a} TL birikti`],["📕",`${h} TL kitaba gitti`],["📅",`${b} hafta, hepsi eşit`]],"Haftada kaç TL?",c,"TL",`Önce kalan para: ${a} − ${h} = ${a-h}. Sonra böl: ${a-h} ÷ ${b} = ${c}.`,"Önce kitabın parasını çıkar, sonra haftalara böl.")}])(),
 m1pc:()=>m1p([
  ()=>{const a=m1r(12,28),b=m1r(14,32);return m1P(`Sinemada ${a} sıra var. Her sırada ${b} koltuk var. Toplam kaç koltuk var?`,[["🎬",`${a} sıra`],["💺",`Her sırada ${b} koltuk`]],"Toplam kaç koltuk?",a*b,"koltuk",`${a} × ${b} = ${a*b}.`,`${b} sayısından ${a} tane var. Kısa yolu hangi işlem?`)},
  ()=>{const a=m1r(15,45),b=m1r(12,30),k=m1p(M1AD);return m1P(`${k} her gün ${a} sayfa okuyor. ${b} günde kaç sayfa okur?`,[["📖",`Günde ${a} sayfa`],["📅",`${b} gün`]],"Toplam kaç sayfa?",a*b,"sayfa",`${a} × ${b} = ${a*b}.`,"Her gün aynı sayı tekrarlanıyor.")},
  ()=>{const a=m1r(105,240),b=m1r(11,24);return m1P(`Bir kamyon bir seferde ${a} koli taşıyor. ${b} seferde kaç koli taşır?`,[["🚚",`Bir seferde ${a} koli`],["🔁",`${b} sefer`]],"Toplam kaç koli?",a*b,"koli",`${a} × ${b} = ${a*b}.`,`Önce ${b%10||b} ile, sonra ${b-b%10} ile çarp, topla.`)}])()
});
// ---------- sayının okunuşu ----------
const m1bir=["","bir","iki","üç","dört","beş","altı","yedi","sekiz","dokuz"],m1on=["","on","yirmi","otuz","kırk","elli","altmış","yetmiş","seksen","doksan"];
const m1uc=n=>[n>99?(n>199?m1bir[Math.floor(n/100)]+" ":"")+"yüz":"",m1on[Math.floor(n/10)%10],m1bir[n%10]].filter(Boolean).join(" ");
const m1oku=n=>{const b=Math.floor(n/1000),k=n%1000;return [b?(b>1?m1uc(b)+" ":"")+"bin":"",k?m1uc(k):""].filter(Boolean).join(" ")};
// ---------- bitmeyen alıştırmalar ----------
const m1r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));// a ile b arasında, ikisi dahil
const m1p=a=>a[m1r(0,a.length-1)];
Object.assign(URET,{
 m1yaz:()=>{const n=m1p([()=>m1r(1001,9999),()=>m1r(10001,99999),()=>m1r(100,999)*1000+m1r(1,99),()=>m1r(100001,999999)])();return {s:`"${m1oku(n)}" sayısını rakamla yaz.`,c:n,n:`Binler bölüğü ${Math.floor(n/1000)}, birler bölüğü ${String(n%1000).padStart(3,"0")}. Sayı ${m1n(n)}.`,i:"\"Bin\" sözcüğünden öncesi binler bölüğüdür. Sonrası üç rakam olmalı."}},
 m1say:()=>{const y=m1r(0,1),a=y?m1r(0,9)*1000+m1p([700,800,900]):m1p([()=>m1r(1,6)*1000+m1r(0,9)*100,()=>m1r(7,8)*1000])(),d=y?100:1000,k=m1r(2,3),c=Math.min(a+d*k,10000),kk=(c-a)/d;return {s:`${a} sayısından başla, ileri doğru ${kk} kez ${y?"yüzer":"biner"} say. Hangi sayıya gelirsin?`,c,n:`${Array.from({length:kk+1},(_,i)=>m1n(a+d*i)).join(", ")}.`,i:`Her adımda ${d} artır.`}},
 m1deger:()=>{const n=m1r(1023,999999),s=String(n),D=[...s].map((c,i)=>[+c,s.length-1-i]).filter(x=>x[0]&&s.split(String(x[0])).length===2);if(!D.length)return URET.m1deger();const [c,k]=m1p(D);return {s:`${m1n(n)} sayısında ${c} rakamının basamak değeri kaçtır?`,c:c*10**k,n:`${c}, ${["birler","onlar","yüzler","binler","on binler","yüz binler"][k]} basamağında. Basamak değeri ${m1n(c*10**k)}.`,i:"Rakam hangi basamakta? Sağdan sola say: birler, onlar, yüzler..."}},
 m1yuv:()=>{const y=m1r(0,1),d=y?100:10;let n;do{n=m1r(y?120:21,9899)}while(n%d===0);const c=Math.floor(n/d+.5)*d,b=y?Math.floor(n/10)%10:n%10;return {s:`${n} sayısını en yakın ${y?"yüzlüğe":"onluğa"} yuvarla.`,c,n:`${y?"Onlar":"Birler"} basamağı ${b}. ${b>=5?"5 ya da daha büyük olduğu için yukarı yuvarlarız.":"5'ten küçük olduğu için aşağı yuvarlarız."} Sonuç ${m1n(c)}.`,i:`Yalnız ${y?"onlar":"birler"} basamağına bak.`}},
 m1oru:()=>{const f=m1p([3,4,6,7,8,9,11,12,15,20,25,50]),art=m1r(0,2),a=art?m1r(1,60):m1r(4*f+5,4*f+120),L=[0,1,2,3,4].map(i=>a+(art?f:-f)*i),b=m1r(2,4);return {s:"Soru işaretinin yerine hangi sayı gelir?",g:()=>M1G.oruntu(L.map((v,i)=>i===b?"?":v),{b:"Kuralı bul"}),c:L[b],n:`Kural: Her adımda ${f} ${art?"artıyor":"azalıyor"}. ${L[b-1]} ${art?"+":"−"} ${f} = ${L[b]}.`,i:`İlk iki sayının farkına bak: ${Math.abs(L[1]-L[0])}.`}},
 m1top:()=>{const a=m1r(1100,6900),b=m1r(400,9999-a);return {s:`${a} + ${b} = ?`,pr:()=>m1prt(a,b),g:()=>M1G.tek(M1G.topla(a,b,200,42,{adim:0})),c:a+b,n:`${a} + ${b} = ${a+b}. Sağlaması: ${b} + ${a} = ${a+b}.`,i:"Birlerden başla. Eldeyi üstteki basamağa eklemeyi unutma."}},
 m1cik:()=>{const a=m1p([()=>m1r(2100,9999),()=>m1r(2,9)*1000+m1r(1,9),()=>m1r(2,9)*1000])(),b=m1r(350,a-500);return {s:`${a} − ${b} = ?`,pr:()=>m1prk(a,b),g:()=>M1G.tek(M1G.cikar(a,b,200,42,{adim:0})),c:a-b,n:`${a} − ${b} = ${a-b}. Sağlaması: ${a-b} + ${b} = ${a}.`,i:"Üstteki rakam yetmiyorsa soldaki basamaktan bir onluk boz."}},
 m1zih:()=>m1p([()=>{const b=m1r(1,9)*100,a=m1r(1010,9999-b);return {s:`Zihninden topla: ${a} + ${b} = ?`,c:a+b,n:`${a} sayısına ${b/100} yüzlük ekle: ${a} + ${b} = ${a+b}.`,i:"Onlar ve birler basamağı değişmez."}},()=>{const b=m1r(1,9)*10,a=m1r(Math.max(101,b+5),999);return {s:`Zihninden çıkar: ${a} − ${b} = ?`,c:a-b,n:`${a} sayısından ${b/10} onluk çıkar: ${a} − ${b} = ${a-b}.`,i:"Birler basamağı değişmez."}},()=>{const b=m1r(1,8)*100,a=m1r(b+101,999);return {s:`Zihninden çıkar: ${a} − ${b} = ?`,c:a-b,n:`${a} sayısından ${b/100} yüzlük çıkar: ${a} − ${b} = ${a-b}.`,i:"Yalnız yüzler basamağı değişir."}}])(),
 m1tablo:()=>{const a=m1r(3,9),b=m1r(3,9);return {s:`${a} × ${b} = ?`,c:a*b,n:`${a} × ${b} = ${a*b}.${b>1?` ${a} × ${b-1} = ${a*(b-1)}, bir tane daha ${a} ekle.`:""}`,i:`${a} × ${b-1} = ${a*(b-1)}. Üstüne bir ${a} daha ekle.`}},
 m1carp:()=>{const a=m1r(102,489),b=m1r(12,Math.min(89,Math.floor(19999/a)));if(b%10===0)return URET.m1carp();const u=b%10,t=b-u;return {s:`${a} × ${b} = ?`,pr:()=>m1prc(a,b),g:()=>M1G.tek(M1G.carp(a,b,200,46,{adim:0})),c:a*b,n:`${a} × ${u} = ${m1n(a*u)}, ${a} × ${t} = ${m1n(a*t)}. Toplamları ${m1n(a*u)} + ${m1n(a*t)} = ${m1n(a*b)}.`,i:`Önce ${u} ile, sonra ${t} ile çarp. İki sonucu topla.`}},
 m1kisa:()=>m1p([()=>{const a=m1r(12,480),b=m1r(1,9)*m1p([10,100]);const d=b>=100?100:10;return [a,b,`${a} × ${b/d} = ${m1n(a*b/d)}. Sağına ${d===100?"iki":"bir"} sıfır yaz: ${m1n(a*b)}.`]},()=>{const a=m1r(6,99),b=m1r(1,9)*1000;return [a,b,`${a} × ${b/1000} = ${m1n(a*b/1000)}. Sağına üç sıfır yaz: ${m1n(a*b)}.`]},()=>{const a=m1r(6,49)*2;return [a,5,`Önce 10 ile çarp: ${a} × 10 = ${a*10}. Sonra yarısını al: ${a*5}.`]},()=>{const a=m1r(3,24)*4;return [a,25,`Önce 100 ile çarp: ${a} × 100 = ${a*100}. Sonra 4'e böl: ${a*25}.`]},()=>{const a=m1r(6,49)*2;return [a,50,`Önce 100 ile çarp: ${a} × 100 = ${a*100}. Sonra yarısını al: ${a*50}.`]}].map(f=>()=>{const [a,b,n]=f();return {s:`Kısa yoldan çarp: ${a} × ${b} = ?`,c:a*b,n,i:"Sıfırsız çarp, sıfırları sonra yaz. 5, 25 ve 50 için 10 ya da 100'den yararlan."}}))(),
 m1bol:()=>{const b=m1r(2,9),c=m1r(Math.ceil(102/b),Math.floor((m1r(0,1)?999:9999)/b)),a=b*c;return {s:`${a} ÷ ${b} = ?`,bl:[a,b],g:()=>M1G.tek(M1G.bol(a,b,110,45,{adim:0})),c,n:`${a} ÷ ${b} = ${c}. Sağlaması: ${c} × ${b} = ${a}.`,i:"En büyük basamaktan başla. Böl, çarp, çıkar, indir."}},
 m1bol2:()=>{const b=m1r(11,48),c=m1r(Math.ceil(102/b),Math.floor(999/b)),a=b*c;return {s:`${a} ÷ ${b} = ?`,bl:[a,b],g:()=>M1G.tek(M1G.bol(a,b,110,45,{adim:0})),c,n:`${a} ÷ ${b} = ${c}. Sağlaması: ${c} × ${b} = ${a}.`,i:`Kaç tane ${b} var diye düşün. ${b} × 2 = ${b*2}, ${b} × 5 = ${b*5}.`}},
 m1kalan:()=>{const b=m1r(3,9),k=m1r(1,b-1),c=m1r(12,Math.floor(990/b)),a=b*c+k;return {s:`${a} ÷ ${b} işleminde kalan kaçtır?`,bl:[a,b],pr:()=>m1kl(a,b),g:()=>M1G.tek(M1G.bol(a,b,110,45,{adim:0})),c:k,n:`Bölüm ${c}, kalan ${k}. Kontrol: ${b} × ${c} = ${b*c}, ${b*c} + ${k} = ${a}.`,i:`Böl, çarp, çıkar, indir. Rakamlar bitince artan sayı kalandır. ${b} sayısından küçük olmalı.`}},
 m1esit:()=>m1p([()=>{const a=m1r(6,40),x=m1r(3,30),t=a+x,d=m1r(3,20);return [`${a} + ? = ${t+d} − ${d}`,x,`Sağ taraf: ${t+d} − ${d} = ${t}. Sol taraf da ${t} olmalı: ${a} + ${x} = ${t}.`]},()=>{const b=m1r(2,9),q=m1r(4,9),d=m1r(1,q-1);return [`${b*q} ÷ ${b} = ? + ${d}`,q-d,`Sol taraf: ${b*q} ÷ ${b} = ${q}. Sağ taraf da ${q} olmalı: ${q-d} + ${d} = ${q}.`]},()=>{const a=m1r(3,9),b=m1r(4,9),d=m1r(5,30);return [`${a} × ${b} = ? − ${d}`,a*b+d,`Sol taraf: ${a} × ${b} = ${a*b}. Sağ taraf da ${a*b} olmalı: ${a*b+d} − ${d} = ${a*b}.`]}].map(f=>()=>{const [s,c,n]=f();return {s:`Eşitlik sağlansın: ${s}`,c,n,i:"Önce iki sayısı da belli olan tarafı hesapla."}}))()
});
const m1fmt=x=>typeof x==="string"?x.replace(/(?<!\d)(\d{1,3}) (?=\d{3}(?!\d))/g,"$1\u00a0"):Array.isArray(x)?x.map(m1fmt):x&&typeof x==="object"?Object.fromEntries(Object.entries(x).map(([a,b])=>[a,m1fmt(b)])):x;// 45 320 satır sonunda bölünmesin
const m1p3=(a,b,f)=>M1G.panel([["1. Birler",(x,w)=>f(a,b,x+w-15,62,{adim:1,w:18,s:20})],["2. Onlar",(x,w)=>f(a,b,x+w-15,62,{adim:2,w:18,s:20})],["Sonuç",(x,w)=>f(a,b,x+w-15,62,{w:18,s:20})]],140);

const MAT_D1=m1fmt([
// ==================== 1. DOĞAL SAYILAR, TOPLAMA VE ÇIKARMA ====================
{id:"m1.1",k:"M.4.1.1.1",e:"🔢",t:"Altı basamaklı sayı nasıl okunur?",
 kart:[
 {v:()=>M1G.tablo(45320),b:"Önce ikiye ayır",t:"Büyük sayıyı okumak için sağdan üç rakam say ve ayır. 45 320 sayısında sağdaki üçlü birler bölüğü, soldaki 45 ise binler bölüğüdür. Sayıları bölük bölük okuruz."},
 {v:()=>M1G.okuma(45320,"kırk beş","üç yüz yirmi"),b:"Oku, \"bin\" de, devam et",t:"Önce soldaki bölüğü oku ve sonuna \"bin\" ekle. Sonra sağdaki bölüğü oku. 45 320 böylece kırk beş bin üç yüz yirmi olur."},
 {v:()=>M1G.okuma(1325,"\"bir\" denmez","üç yüz yirmi beş"),b:"\"Bir bin\" demeyiz",t:"Binler bölüğünde yalnız 1 varsa \"bir\" sözcüğünü söylemeyiz. 1325 sayısı bin üç yüz yirmi beş diye okunur. Ama 21 325 sayısını yirmi bir bin üç yüz yirmi beş diye okuruz."},
 {v:()=>M1G.tablo(607040,{v:[4,2,0]}),b:"Boş yeri sıfır tutar",t:"Altı yüz yedi bin kırk sayısını yazalım. Binler bölüğü 607, birler bölüğü 040 olur. Bunu 60 740 yazmak sık yapılan bir hatadır. Birler bölüğü hep üç rakamla yazılır."}],
 et:{tip:"esle",y:"Sayıyı okunuşuyla eşleştir.",d:[["5073","beş bin yetmiş üç"],["50 730","elli bin yedi yüz otuz"],["57 003","elli yedi bin üç"],["507 030","beş yüz yedi bin otuz"],["570 300","beş yüz yetmiş bin üç yüz"]]},
 et2:{tip:"alistir",y:"Okunuşu verilen sayıyı rakamla yaz.",u:["m1yaz"],n:4},
 q:[["80 405 sayısı nasıl okunur?",["Seksen bin dört yüz beş","Sekiz bin dört yüz beş","Seksen bin kırk beş"],"Binler bölüğü 80, birler bölüğü 405. Seksen bin dört yüz beş."],
 {s:"\"Yüz on iki bin altı yüz dokuz\" sayısını rakamla yaz.",c:112609,n:"Binler bölüğü 112, birler bölüğü 609. Sayı 112 609.",i:"\"Bin\" sözcüğünden önce hangi sayı söyleniyor? Önce onu yaz."},
 ["\"Otuz bin otuz\" sayısı rakamla nasıl yazılır?",["30 030","3030","30 300"],"Binler bölüğü 30. Birler bölüğünde yalnız otuz var, 030 diye yazılır."]],
 oz:["Büyük sayıyı sağdan üçer üçer ayırır, bölük bölük okuruz.","Binler bölüğünü okuyunca \"bin\" deriz, sonra birler bölüğünü okuruz.","Birler bölüğü üç rakamla yazılır. Boş kalan basamağa 0 konur."],
 kel:[["bölük","Sağdan başlayarak üçer basamaktan oluşan grup"],["binler bölüğü","Binler, on binler ve yüz binler basamaklarının oluşturduğu grup"]],
 ev:"Evde ya da sokakta 4, 5 ve 6 basamaklı birer sayı bulun. Sen oku, büyüğün yazsın. Sonra rolleri değiştirin."},

{id:"m1.2",k:"M.4.1.1.2",e:"🚶",t:"10 000'e kadar dev adımlar",
 kart:[
 {v:()=>M1G.dogru(0,1000,100,{et:[0,200,400,600,800,1000],zip:[[0,100,"+100"],[100,200,""],[200,300,""],[900,1000,"10. adım"]],bas:"Yüzer sayma",alt:"10 tane 100, bir tane 1000 eder."}),b:"Yüzer adımlar",t:"Tek tek saymak uzun sürer. Yüzer sayarken her adımda 100 artırırız: 100, 200, 300... Onuncu adımda 1000'e ulaşırız."},
 {v:()=>M1G.dogru(3600,4200,100,{zip:[[3800,3900,"+100"],[3900,4000,"+100"]],bas:"3900'den sonra ne gelir?",alt:"3900 + 100 = 4000"}),b:"Tehlikeli köşe: 900",t:"Yüzer sayarken 3900'den sonra 4000 gelir. 9 yüzlüğe 1 yüzlük eklenince 10 yüzlük olur. 10 yüzlük, 1 binliktir. Bu yüzden binler basamağı bir artar."},
 {v:()=>M1G.dogru(0,10000,1000,{et:[0,2000,4000,6000,8000,10000],zip:[[8000,9000,""],[9000,10000,"+1000"]],bas:"Biner sayma",alt:"10 tane 1000, bir tane 10 000 eder."}),b:"Biner adımlar",t:"Biner sayarken her adımda 1000 artırırız: 1000, 2000, 3000... 9000'den sonra 10 000 gelir. 10 000 en küçük beş basamaklı sayıdır."},
 {v:()=>M1G.oruntu([7450,7350,7250,7150,7050],{f:"−100",b:"Geriye doğru yüzer",alt:"Yalnız yüzler basamağı değişiyor."}),b:"Her sayıdan başlanır",t:"Saymaya istediğin sayıdan başlayabilirsin. 7450'den geriye yüzer sayalım: 7350, 7250, 7150... Onlar ve birler basamağı hiç değişmez. 7050'den sonra 6950 gelir."}],
 et:{tip:"sirala",y:"9500'den başla, yüzer ileri say.",d:["9500","9600","9700","9800","9900","10 000"]},
 et2:{tip:"alistir",y:"Yüzer ve biner say.",u:["m1say"],n:5},
 q:[["Yüzer sayıyoruz: 5700, 5800, 5900. Sıradaki sayı kaçtır?",["6000","5910","6900"],"5900 + 100 = 6000. 10 yüzlük 1 binlik eder."],
 ["2360'tan başlayıp biner sayan Baran'ın söylediği üçüncü sayı hangisidir? (İlk söylediği sayı 2360'tır.)",["4360","5360","2560"],"2360, 3360, 4360. Üçüncü sayı 4360."],
 {s:"8200'den geriye doğru yüzer sayıyorsun. 3 adım sonra hangi sayıya gelirsin?",c:7900,n:"8100, 8000, 7900. Üç adımda 300 azaldı.",i:"8000'den sonraki adıma dikkat et."}],
 oz:["Yüzer sayarken her adımda 100, biner sayarken 1000 artırır ya da azaltırız.","10 yüzlük 1 binlik eder. 3900'den sonra 4000 gelir.","10 000, en küçük beş basamaklı sayıdır."],
 kel:[["yüzer","Her adımda 100 değişerek"],["biner","Her adımda 1000 değişerek"]],
 ev:"Büyüğün 1000 ile 9000 arasında bir sayı söylesin. Sen o sayıdan başlayıp önce ileri, sonra geri yüzer say. Binlik geçişlerinde yavaşla."},

{id:"m1.3",k:"M.4.1.1.3",e:"🏠",t:"Rakamın evi değerini belirler",
 kart:[
 {v:()=>M1G.tablo(738246),b:"Altı basamak, iki bölük",t:"Sağdan sola basamaklar birler, onlar, yüzler, binler, on binler ve yüz binlerdir. İlk üçü birler bölüğünü, sonraki üçü binler bölüğünü oluşturur."},
 {v:()=>M1G.cozum(4444),b:"Aynı rakam, başka değer",t:"4444 sayısında dört tane 4 var ama hiçbiri ötekine eşit değildir. Soldaki 4, 4000 demektir. Sağdaki 4 yalnız 4'tür. Rakamın bulunduğu yere göre aldığı değere basamak değeri denir."},
 {v:()=>M1G.cozum(738246),b:"Sayıyı çözümleyelim",t:"Bir sayıyı basamak değerlerinin toplamı olarak yazmaya çözümleme denir. 738 246 sayısını altı parçaya ayırdık. Parçaları toplayınca sayı geri gelir."},
 {v:()=>M1G.tablo(306425,{v:[4]}),b:"Sıfır ne işe yarar?",t:"306 425 sayısında on binler basamağında 0 var. Bu 0'ın basamak değeri 0'dır. Ama onu silersen sayı 36 425 olur. Sıfır, öteki rakamların yerini korur."},
 {v:()=>M1G.tablo(60082,{alt:"60 000 + 80 + 2 = 60 082"}),b:"Parçadan sayıya",t:"60 000 + 80 + 2 toplamını yazalım. Binlik ve yüzlük yok, oralara 0 koyarız: 60 082. 682 ya da 6082 yazan, boş basamakları unutmuştur."}],
 et:{tip:"grupla",y:"7 rakamının basamak değeri kaç?",g:["70","700","7000","70 000"],d:[["271",0,"Sağdan sola say: 1 birler, 7 onlar."],["45 706",1],["17 205",2],["376 001",3],["8709",1],["907 120",2],["30 874",0]]},
 et2:{tip:"alistir",y:"Basamak değerini yaz.",u:["m1deger"],n:5},
 q:[["52 846 sayısında on binler basamağında hangi rakam var?",["5","2","8"],"Sağdan say: 6 birler, 4 onlar, 8 yüzler, 2 binler, 5 on binler."],
 ["300 000 + 4000 + 50 + 6 hangi sayıdır?",["304 056","34 056","340 056"],"On binlik ve yüzlük yok, o basamaklara 0 yazılır."],
 {s:"914 372 sayısında 4 rakamının basamak değeri kaçtır?",c:4000,n:"4, binler basamağındadır. Basamak değeri 4000.",i:"Sağdan sola say: 2 birler, 7 onlar, 3 yüzler..."}],
 oz:["Birler bölüğünde birler, onlar, yüzler vardır. Binler bölüğünde binler, on binler, yüz binler vardır.","Rakamın bulunduğu yere göre aldığı değer basamak değeridir.","Çözümleme, sayıyı basamak değerlerinin toplamı olarak yazmaktır.","Sıfır boş basamağın yerini korur."],
 kel:[["basamak değeri","Rakamın bulunduğu basamağa göre aldığı değer"],["çözümleme","Sayıyı basamak değerlerinin toplamı olarak yazma"]],
 ev:"Altı küçük kâğıda 0, 2, 3, 5, 7 ve 9 yaz. Kâğıtlarla altı basamaklı sayılar kurun. 5'in basamak değerini her seferinde söyle."},

{id:"m1.4",k:"M.4.1.1.4",e:"🎯",t:"En yakın onluk, en yakın yüzlük",
 kart:[
 {v:()=>M1G.dogru(340,350,1,{et:[340,350],nok:[[347,"347"]],zip:[[347,350,"3 adım"]],bas:"347 hangi onluğa yakın?",alt:"347, 350'ye daha yakın."}),b:"Neden yuvarlarız?",t:"\"Yaklaşık 350 kişi geldi\" demek kolaydır. 347 sayısı 340 ile 350 arasındadır. 350'ye 3 adım, 340'a 7 adım uzaktır. Öyleyse en yakın onluk 350'dir. Buna yuvarlama denir."},
 {v:()=>M1G.panel([["6282",(x,w)=>M1G.yuvK(x,w,"6282",3,"6280")],["6285",(x,w)=>M1G.yuvK(x,w,"6285",3,"6290")]],150),b:"Onluğa: birlere bak",t:"En yakın onluğa yuvarlarken birler basamağına bakarız. 0, 1, 2, 3, 4 ise onluk aynı kalır. 5, 6, 7, 8, 9 ise bir sonraki onluğa geçeriz. 5 tam ortadadır. Herkes aynı sonucu bulsun diye yukarı yuvarlanır."},
 {v:()=>M1G.panel([["2738",(x,w)=>M1G.yuvK(x,w,"2738",2,"2700")],["2763",(x,w)=>M1G.yuvK(x,w,"2763",2,"2800")]],150),b:"Yüzlüğe: onlara bak",t:"En yakın yüzlüğe yuvarlarken onlar basamağına bakarız. 2738 sayısında onlar basamağı 3, sonuç 2700. 2763 sayısında onlar basamağı 6, sonuç 2800."},
 {v:()=>M1G.dogru(380,410,1,{et:[380,390,400,410],nok:[[398,""]],zip:[[398,400,"398 → 400"]],bas:"398 hangi onluğa yakın?",alt:"39 onluktan sonra 40 onluk gelir."}),b:"9'dan sonra ne olur?",t:"398 sayısında birler basamağı 8, yukarı yuvarlarız. 39 onluktan sonra 40 onluk gelir, yani 400. 390 yazan aşağı yuvarlamış olur. 3960'ı yüzlüğe yuvarlarken de 39 yüzlük 40 yüzlük olur: 4000."},
 {v:()=>M1G.dogru(1400,1500,10,{et:[1400,1500],nok:[[1450,"orta: 1450","#5a3fb0",1],[1447,"1447","#c0392b"]],bas:"1447'nin en yakın yüzlüğü",alt:"1447, ortadaki 1450'nin solunda: 1400"}),b:"İki kez yuvarlama!",t:"Can 1447'yi önce 1450 yaptı, sonra 1500 buldu. Bu yanlış. Yüzlüğe yuvarlarken yalnız onlar basamağına bakılır. Orada 4 var, sonuç 1400."}],
 et:{tip:"grupla",y:"En yakın yüzlük hangisi?",g:["3400","3500"],d:[["3449",0,"Onlar basamağında 4 var."],["3450",1,"Onlar basamağı 5 ise yukarı."],["3498",1],["3371",0,"3371, 3300 ile 3400 arasında. Onlar basamağı 7."],["3512",1],["3408",0]]},
 et2:{tip:"alistir",y:"Sayıyı yuvarla.",u:["m1yuv"],n:5},
 q:[["685 sayısının en yakın onluğu hangisidir?",["690","680","700"],"Birler basamağı 5. Bir sonraki onluğa geçeriz: 690."],
 {s:"4972 sayısını en yakın yüzlüğe yuvarla.",c:5000,n:"Onlar basamağı 7, yukarı yuvarlarız. 49 yüzlükten sonra 50 yüzlük gelir: 5000.",i:"49 yüzlükten bir sonraki yüzlük kaçtır?"},
 ["Hangi sayı en yakın yüzlüğe yuvarlanınca 800 olur?",["768","850","745"],"768'in onlar basamağı 6, 800'e yuvarlanır. 850'de bu rakam 5, sayı 900 olur. 745'te 4, sayı 700 olur."]],
 oz:["Onluğa yuvarlarken birler basamağına, yüzlüğe yuvarlarken onlar basamağına bakılır.","0, 1, 2, 3, 4 ise aşağı, 5, 6, 7, 8, 9 ise yukarı yuvarlanır.","Yüzlüğe yuvarlarken önce onluğa yuvarlamak yanlış sonuç verebilir."],
 kel:[["yuvarlama","Sayıyı en yakın onluk ya da yüzlükle söyleme"],["onluk","10 tane birlik. 10, 20, 340 gibi sayılar tam onluktur"]],
 ev:"Bir market fişindeki üç fiyatı en yakın onluğa yuvarla. Yuvarladığın sayılarla toplamı söyle, sonra gerçek toplamla karşılaştır."},

{id:"m1.5",k:"M.4.1.1.5",e:"⚖️",t:"Hangisi büyük?",
 kart:[
 {v:()=>M1G.karsi([102450,98765],{b:"Önce basamakları say",alt:"6 basamak > 5 basamak"}),b:"Uzun olan büyüktür",t:"İki doğal sayıyı karşılaştırırken önce basamak sayısına bak. 102 450 altı basamaklı, 98 765 beş basamaklıdır. 98 765 büyük rakamlarla başlasa da küçük kalır."},
 {v:()=>M1G.karsi([45320,45230],{b:"Soldan sağa karşılaştır",alt:"3 > 2, öyleyse 45 320 > 45 230"}),b:"Basamak sayısı eşitse",t:"Basamak sayıları aynıysa en soldan başla. İlk farklı rakamı bulunca dur. Burada yüzler basamağı farklı. 3 yüzlük 2 yüzlükten büyüktür. Gerisine bakmaya gerek yoktur."},
 {v:()=>svg(zemin("#f6f3ff")+yaz("Açık ağız büyük sayıya bakar.",160,26,15)+[["7600","&gt;","7060",44],["7060","&lt;","7600",92]].map(([a,o,b,y])=>m1k(18,y,110,40,"#fff",10)+yaz(a,73,y+28,24,"#1f6fae","middle",900)+m1k(140,y,40,40,"#ffc24b",10)+yaz(o,160,y+29,26,"#33264d","middle",900)+m1k(192,y,110,40,"#fff",10)+yaz(b,247,y+28,24,"#b35a00","middle",900)).join("")+yaz("&gt; büyüktür",73,156,15)+yaz("&lt; küçüktür",247,156,15)),b:"Sembolle yaz",t:"Sembolün geniş ağzı hep büyük sayıya açılır, sivri ucu küçük sayıyı gösterir. Aynı karşılaştırmayı iki türlü yazabilirsin. İkisi de doğrudur."},
 {v:()=>M1G.karsi([381047,381470,318999],{b:"Üç sayıyı sırala",alt:"318 999 < 381 047 < 381 470".replace(/</g,"&lt;")}),b:"Üç sayıyı sıralamak",t:"On binler basamağında 1 olan sayı en küçüktür: 318 999. Kalan ikisinde ilk fark yüzler basamağındadır. 0 yüzlük 4 yüzlükten küçüktür."}],
 et:{tip:"sirala",y:"Küçükten büyüğe sırala.",d:["9870","10 098","89 100","98 010","100 200"]},
 et2:{tip:"doldur",y:"Araya hangi sembol gelir?",d:[["64 508 ___ 64 580",["&lt;","&gt;","="],"İlk fark onlar basamağında: 0 ve 8. Geniş ağız büyük sayıya bakar."],["200 010 ___ 99 999",["&gt;","&lt;","="],"Basamak sayılarını karşılaştır. Geniş ağız büyük sayıya bakar."],["7000 + 60 ___ 7006",["&gt;","&lt;","="],"Önce toplamı bul: 7060."]]},
 q:[["Hangi karşılaştırma doğrudur?",["58 310 > 58 130","9999 > 10 001","40 506 < 40 056"],"Yüzler basamağında 3 yüzlük, 1 yüzlükten büyük. 9999 dört basamaklı olduğu için 10 001'den küçüktür."],
 ["En büyük sayı hangisidir?",["710 003","701 999","98 999"],"Altı basamaklılardan 710 003'ün on binler basamağı 1, ötekinin 0."],
 ["35 _47 > 35 647 olması için boş yere hangi rakam gelebilir?",["7","6","2"],"Boş yerdeki rakam 6'dan büyük olmalı. 6 gelirse iki sayı eşit olur."]],
 oz:["Basamak sayısı çok olan doğal sayı daha büyüktür.","Basamak sayıları eşitse soldan başlanır, ilk farklı rakam karar verir.","> büyüktür, < küçüktür diye okunur. Geniş ağız büyük sayıya bakar."],
 kel:[["basamak sayısı","Sayının kaç rakamla yazıldığı"],["sembol","Bir anlamı kısaca gösteren işaret"]],
 ev:"İnternetten ya da bir kitaptan üç ilçenin nüfusunu bulun. Küçükten büyüğe sıralayıp aralarına < sembolü koy."},

{id:"m1.6",k:"M.4.1.1.6",e:"🧩",t:"Sayıların gizli kuralı",
 kart:[
 {v:()=>M1G.oruntu([2,5,8,11,14],{f:"+3",b:"Kural: Her adımda 3 artıyor."}),b:"Örüntü nedir?",t:"Belli bir kurala göre dizilen sayılara örüntü denir. Kuralı bulmak için yan yana iki sayının farkına bak. Sonra bu farkın hep aynı olduğunu kontrol et."},
 {v:()=>M1G.oruntu([95,88,81,74,"?"],{f:"−7",b:"Kural: Her adımda 7 azalıyor.",alt:"74 − 7 = 67"}),b:"Azalan örüntü",t:"Örüntü azalabilir de. 95'ten 88'e 7 azaldı. Öteki adımlarda da 7 azalıyor. Soru işareti yerine 74 − 7, yani 67 gelir."},
 {v:()=>M1G.kibrit([1,2,3,4],"Kaçıncı adım, kaç çöp?"),b:"Adım ile sayı ilişkisi",t:"1. adımda 3 çöp var, sonraki her adımda 2 çöp ekleniyor. 5. adımda kaç çöp olur? İlk adımdan sonra 4 kez 2 eklenir. 3 + 8 = 11 çöp gerekir."},
 {v:()=>M1G.defter([["1. adım: başlangıç","10"],["2. adım: bir kez +6","16"],["3. adım: iki kez +6","22"],["10. adım: 9 kez +6","10 + 54 = 64"]],{b:"Kural: 10'dan başla, 6 artır"}),b:"Uzak adıma sıçra",t:"10. adım için hepsini yazman gerekmez. 1. adımda henüz ekleme yoktur. Bu yüzden 10. adıma kadar 9 kez 6 eklenir. \"10 kez\" diyen bir fazla eklemiş olur."}],
 et:{tip:"esle",y:"Örüntüyü kuralıyla eşleştir.",d:[["6, 14, 22, 30","Her adımda 8 artıyor"],["70, 62, 54, 46","Her adımda 8 azalıyor"],["15, 21, 27, 33","Her adımda 6 artıyor"],["90, 75, 60, 45","Her adımda 15 azalıyor"]]},
 et2:{tip:"alistir",y:"Eksik sayıyı bul.",u:["m1oru"],n:5},
 q:[["4, 11, 18, 25, ... örüntüsünün kuralı nedir?",["Her adımda 7 artar","Her adımda 11 artar","Her adımda 4 artar"],"11 − 4 = 7, 18 − 11 = 7, 25 − 18 = 7."],
 {s:"200, 185, 170, 155, ... örüntüsünde 5. adımdaki sayı kaçtır?",c:140,n:"Kural: Her adımda 15 azalıyor. 155 − 15 = 140.",i:"200 − 185 farkını bul."},
 ["5, 9, 13, 17, ... örüntüsünde 21 kaçıncı adımdadır?",["5. adımda","4. adımda","21. adımda"],"17 sayısı 4. adımda. 17 + 4 = 21, yani bir sonraki adımda."]],
 oz:["Örüntü, belli bir kurala göre dizilmiş sayılardır.","Kuralı bulmak için yan yana sayıların farkına bakılır.","1. adım başlangıçtır. 10. adıma kadar kural 9 kez uygulanır."],
 kel:[["örüntü","Belli bir kurala göre ilerleyen dizi"],["kural","Örüntünün her adımda nasıl değiştiğini söyleyen cümle"]],
 ev:"Düğme, makarna ya da taşlarla her adımda aynı sayıda artan bir örüntü kur. Büyüğün kuralını ve 6. adımını bulsun."},

{id:"m1.7",k:"M.4.1.2.1",e:"➕",t:"Eldeyi unutma!",
 kart:[
 {v:()=>M1G.panel([["Doğru dizilim",(x,w)=>M1G.topla(3425,512,x+w-38,62)],["Yanlış dizilim",(x,w)=>m1s(3425,x+w-38,62)+m1s(512,x+w-58,88)+yaz("+",x+w-122,88,22)+m1c(x+w-126,95,x+w-27,95)+yaz("❌",x+w-78,126,22)]],140),b:"Alt alta, basamak basamağa",t:"Toplarken birleri birlerin, onları onların altına yazarız. 512'yi sola kaydırırsan 5 yüzlük, 5 binlik gibi toplanır. İlk iş sayıları sağdan hizalamaktır."},
 {v:()=>m1p3(2748,1586,M1G.topla),b:"Adım adım 2748 + 1586",t:"8 birlik ile 6 birlik 14 eder. 4 yazarız, 10 birlik 1 onluk olup sola geçer. Buna elde denir. Onlarda 4 + 8 ve elde 1, 13 eder: 3 yaz, elde 1. Yüzler ve binler de aynı yolla toplanır."},
 {v:()=>M1G.panel([["Elde unutulmuş",(x,w)=>M1G.topla(1657,2268,x+w-38,62,{elde:0,sonuc:3815})],["Doğrusu",(x,w)=>M1G.topla(1657,2268,x+w-38,62)]],140),b:"Hatayı yakala",t:"Soldaki işlemde eldeler eklenmemiş, sonuç 110 eksik çıkmış. Eldeyi hemen sütunun üstüne küçük yaz. O sütunu toplarken ilk önce eldeyi kat."},
 {v:()=>M1G.defter([["Üç sayı","1450 + 875 + 230"],["Önce ilk ikisi","1450 + 875 = 2325"],["Sonra 230","2325 + 230 = 2555"],["Kontrol","230 + 875 + 1450 = 2555"]],{b:"Kontrol et"}),b:"Sonucu kontrol et",t:"Toplananların yeri değişince toplam değişmez. Bu yüzden sayıları başka sırayla toplayıp sonucunu kontrol edebilirsin. İki sonuç farklıysa bir yerde hata vardır."}],
 et:{tip:"alistir",y:"Kâğıda alt alta yaz ve topla.",u:["m1top"],n:4},
 q:[{s:"3678 + 1845 işleminin sonucu kaçtır?",c:5523,n:"3678 + 1845 = 5523. Birler, onlar ve yüzler basamağında elde var.",i:"8 + 5 = 13. 3 yaz, elde 1."},
 ["\"4736 + 2489\" işleminde birler toplanınca onlar basamağına ne geçer?",["1 onluk","5 onluk","15 onluk"],"6 + 9 = 15. Birler basamağına 5 yazılır, 1 onluk elde olur."],
 ["Ada 2650 + 47 işleminin sonucunu 7350 buldu. Nerede yanıldı?",["47'yi yüzler ve binlerin altına yazdı","Eldeyi iki kez ekledi","Toplamak yerine çıkardı"],"2650 + 4700 = 7350 olur. Oysa 47'nin 7'si birler basamağının altına gelmeli. 2650 + 47 = 2697."]],
 oz:["Sayılar birler basamağından hizalanarak alt alta yazılır.","Bir basamakta toplam 10 ya da daha çoksa sola elde geçer.","Toplananların yeri değişince toplam değişmez. Böyle kontrol edilir."],
 kel:[["elde","Bir basamaktaki toplam 10 ya da daha çok olunca sola geçen sayı"],["toplanan","Toplama işleminde toplanan sayıların her biri"]],
 ev:"Bir kitabın sayfa sayısı ile başka bir kitabınkini topla. Büyüğün de hesaplasın, sonuçlarınızı karşılaştırın."},

{id:"m1.8",k:"M.4.1.3.1",e:"➖",t:"Yetmezse onluk boz",
 kart:[
 {v:()=>M1G.onlukBoz(5,2,"52 = 50 + 2 = 40 + 12"),b:"Bozmak ne demek?",t:"52 − 27 işleminde 2 birlikten 7 birlik çıkaramayız. Bir onluğu 10 birliğe çeviririz. Artık 4 onluk 12 birlik var. Buna onluk bozma denir. 12 − 7 = 5, 4 − 2 = 2 ve sonuç 25."},
 {v:()=>m1p3(6352,2478,M1G.cikar),b:"Adım adım 6352 − 2478",t:"2'den 8 çıkmaz, onluk bozarız: 12 − 8 = 4. Onlarda 4 kaldı, yüzlük bozarız: 14 − 7 = 7. Yüzlerde 2 kaldı, binlik bozarız: 12 − 4 = 8. Binlerde 5 − 2 = 3. Sonuç 3874."},
 {v:()=>M1G.panel([["Boz",(x,w)=>M1G.cikar(5003,1268,x+w-38,62,{adim:1})],["Çıkar",(x,w)=>M1G.cikar(5003,1268,x+w-38,62)]],140),b:"Komşuda sıfır varsa",t:"Onlarda ve yüzlerde bozacak bir şey yok, binlikten bir tane bozarız. 1 binlik, 9 yüzlük + 9 onluk + 10 birlik eder. Bu yüzden 5 binlik 4 olur, sıfırlar 9 olur, birler 13 olur."},
 {v:()=>M1G.panel([["Yanlış",(x,w)=>M1G.cikar(8251,3768,x+w-38,62,{boz:0,sonuc:5517})],["Doğru",(x,w)=>M1G.cikar(8251,3768,x+w-38,62)]],140),b:"En sık yapılan hata",t:"Soldaki işlemde her basamakta büyük rakamdan küçüğü çıkarılmış. Oysa hep üsttekinden alttaki çıkar. Üstteki rakam küçükse yer değiştirme, onluk boz."},
 {v:()=>M1G.defter([["Eksilen","8251"],["Çıkan","3768"],["Fark (sonuç)","4483","#237a46"],["Kontrol","4483 + 3768 = 8251","#1f6fae"]],{b:"8251 − 3768"}),b:"Adları ve kontrolü",t:"Üstteki sayıya eksilen, alttakine çıkan, sonuca fark denir. Kontrol için fark ile çıkanı topla. Eksileni bulduysan işlemin doğrudur. Çünkü aldığını geri koyunca başa dönersin."}],
 et:{tip:"alistir",y:"Kâğıda alt alta yaz ve çıkar.",u:["m1cik"],n:4},
 q:[{s:"7240 − 3565 işleminin sonucu kaçtır?",c:3675,n:"7240 − 3565 = 3675. Sağlaması: 3675 + 3565 = 7240.",i:"0'dan 5 çıkmaz. Önce bir onluk boz."},
 ["4000 − 1 işleminin sonucu hangisidir?",["3999","3009","4999"],"Binlik bozulur. 3 binlik, 9 yüzlük, 9 onluk ve 9 birlik kalır."],
 ["Çıkarma işleminin sonucunu nasıl kontrol ederiz?",["Fark ile çıkanı toplarız","Fark ile eksileni toplarız","Çıkanı farktan çıkarırız"],"Fark + çıkan = eksilen olmalı. 9 − 4 = 5 ve 5 + 4 = 9 gibi."]],
 oz:["Üstteki rakam yetmezse soldaki basamaktan bir onluk bozulur.","Soldaki basamakta 0 varsa daha soldan bozulur, aradaki sıfırlar 9 olur.","Fark ile çıkanı toplayınca eksileni buluyorsan sonuç doğrudur."],
 kel:[["onluk bozma","Bir onluğu 10 birliğe çevirme"],["eksilen","İçinden sayı çıkarılan, üstteki sayı"],["çıkan","Eksilenden alınan sayı"],["fark","Çıkarma işleminin sonucu"]],
 ev:"Doğum yılınla bir büyüğünün doğum yılını yaz. Farkı bul, sonra toplayarak kontrol et."},

{id:"m1.9",k:"M.4.1.3.2",e:"🧠",t:"Kâğıtsız çıkarma",
 kart:[
 {v:()=>M1G.panel([["786 − 30",(x,w)=>m1s(786,x+w/2+22,62,{w:22,s:28,c:i=>i===1?"#d02c2c":"#33264d"})+m1o(x+w/2,72,x+w/2,92)+m1s(756,x+w/2+22,122,{w:22,s:28,c:i=>i===1?"#237a46":"#33264d"})],["786 − 300",(x,w)=>m1s(786,x+w/2+22,62,{w:22,s:28,c:i=>i===2?"#d02c2c":"#33264d"})+m1o(x+w/2,72,x+w/2,92)+m1s(486,x+w/2+22,122,{w:22,s:28,c:i=>i===2?"#237a46":"#33264d"})]],140),b:"Hangi basamak değişir?",t:"786'dan 30 çıkarmak, 3 onluk almaktır. Yalnız onlar basamağı değişir: 756. 300 çıkarmak ise 3 yüzlük almaktır. O zaman yalnız yüzler basamağı değişir: 486."},
 {v:()=>M1G.dogru(560,660,10,{et:[600,640],zip:[[640,600,"−40"],[600,570,"−30"]],nok:[[570,"570"]],bas:"640 − 70",alt:"640 − 40 = 600, 600 − 30 = 570"}),b:"Yüzlükte mola ver",t:"640 − 70 işleminde 4 onluktan 7 onluk çıkmaz. Zihinden yaparken 70'i 40 ve 30 diye ayır. Önce 600'e in, orada mola ver. Sonra 30 daha geri git."},
 {v:()=>M1G.kisa([["523 − 100","önce 100 çıkar","423"],["423 + 10","10 geri ver","433"]],{b:"523 − 90",alt:"523 − 90 = 433"}),b:"90 çıkarmanın hilesi",t:"90 çıkarmak yerine 100 çıkarıp 10 geri ekleyebilirsin. 523 − 100 = 423, 423 + 10 = 433. 10 fazla çıkardığımız için geri veriyoruz."},
 {v:()=>M1G.kisa([["458 − 200","4 − 2 yüzlük","258"],["458 − 50","5 − 5 onluk","408"],["458 − 60","−50, −10","398"]],{b:"Göz at, karar ver"}),b:"Sıfıra dikkat",t:"458 − 50 işleminde 5 onluk biter, yerine 0 gelir: 408. Sonucu 48 diye söyleyen, boşalan basamağı unutmuştur. 60 çıkarırken ise yüzlükten de bir tane gider."}],
 et:{tip:"esle",y:"İşlemi zihninden yap, sonucuyla eşleştir.",d:[["875 − 40","835"],["875 − 400","475"],["875 − 80","795"],["875 − 700","175"],["875 − 90","785"]]},
 q:[{s:"Zihninden yap: 692 − 500 = ?",c:192,n:"6 yüzlükten 5 yüzlük çıktı. 692 − 500 = 192.",i:"Yalnız yüzler basamağı değişir."},
 ["530 − 60 işlemini zihninden yapan Ece hangi yolu kullanabilir?",["Önce 30, sonra 30 çıkarır","Önce 60, sonra 60 çıkarır","Önce 100, sonra 40 çıkarır"],"60 = 30 + 30. 530 − 30 = 500, 500 − 30 = 470."],
 ["407 − 20 kaçtır?",["387","405","487"],"407 sayısında 40 onluk, 7 birlik var. 40 onluktan 2 onluk çıkar, 38 onluk 7 birlik kalır: 387."]],
 oz:["10'un katı çıkarırken birler basamağı değişmez.","100'ün katı çıkarırken yalnız yüzler basamağı değişir.","Onluk yetmezse önce yüzlüğe inip sonra kalanı çıkarabilirsin."],
 kel:[["zihinden","Kâğıt kalem kullanmadan, akıldan"],["mola","Kısa duruş. Burada işlemi iki adıma bölmek demek"]],
 ev:"Büyüğün 100 ile 999 arasında bir sayı söylesin. Sen 10, 20, 50 ve 90 çıkarıp sonucu akıldan söyle."},

// ==================== 2. TAHMİN VE PROBLEMLER ====================
{id:"m2.1",k:"M.4.1.2.2, M.4.1.3.3",e:"🔮",t:"Önce tahmin et, sonra hesapla",
 kart:[
 {v:()=>M1G.defter([["2874 → en yakın yüzlük","2900"],["1316 → en yakın yüzlük","1300"],["Tahmin","2900 + 1300 = 4200","#237a46"],["İşlem sonucu","2874 + 1316 = 4190","#1f6fae"]]),b:"Toplamı tahmin et",t:"Sayıları yuvarla, kolay sayılarla zihinden topla. Bulduğun sonuca tahmin denir. Tahminimiz 4200, işlem sonucu 4190. Aradaki fark yalnız 10. Demek ki tahmin çok yakın."},
 {v:()=>M1G.defter([["6812 → en yakın yüzlük","6800"],["2987 → en yakın yüzlük","3000"],["Tahmin","6800 − 3000 = 3800","#237a46"],["İşlem sonucu","6812 − 2987 = 3825","#1f6fae"]]),b:"Farkı tahmin et",t:"Çıkarmada da aynı yol işe yarar. İki sayıyı yuvarla, sonra çıkar. Tahmin 3800, işlem sonucu 3825. İkisini karşılaştırmak için aralarındaki farka bakarız: 25."},
 {v:()=>M1G.panel([["Tahmin",(x,w)=>yaz("5100 − 2000",x+w/2,62,17)+yaz("3100",x+w/2,104,34,"#237a46","middle",900)],["Mert'in sonucu",(x,w)=>M1G.cikar(5104,1987,x+w-40,62,{boz:0,sonuc:4883})]],150),b:"Tahmin hata yakalar",t:"Mert 5104 − 1987 işlemini 4883 buldu. Tahmin 3100. Arada çok büyük fark var, demek ki işlemde hata yapmış. Yeniden çözünce 3117 buldu. Bu sonuç tahmine uyuyor."},
 {v:()=>M1G.defter([["Onluğa","390 + 240 = 630"],["Yüzlüğe","400 + 200 = 600"],["İşlem sonucu","386 + 243 = 629","#1f6fae"]],{b:"386 + 243"}),b:"Onluğa mı, yüzlüğe mi?",t:"Onluğa yuvarlayınca tahmin gerçeğe genellikle daha yakın olur. Yüzlüğe yuvarlayınca işlem kolaylaşır. Çabuk bir fikir istiyorsan yüzlük, daha yakın bir sonuç istiyorsan onluk seç."}],
 et:{tip:"esle",y:"İşlemi en uygun tahminle eşleştir.",d:[["2103 + 4892","7000"],["7985 − 3012","5000"],["1496 + 1507","3000"],["9020 − 7988","1000"],["4110 + 3885","8000"]]},
 et2:{tip:"grupla",y:"Tahmine göre bu sonuç olabilir mi?",g:["👍 Olabilir","🚨 Hata var"],d:[["3120 + 2890 = 6010",0,"3100 + 2900 = 6000"],["4075 + 1980 = 5055",1,"4100 + 2000 = 6100"],["8210 − 3905 = 4305",0,"8200 − 3900 = 4300"],["6003 − 2990 = 4013",1,"6000 − 3000 = 3000"],["7048 − 1960 = 5088",0,"7000 − 2000 = 5000"]]},
 q:[["4925 + 3088 işlemini yüzlüğe yuvarlayarak tahmin eden kaç bulur?",["8000","7900","9000"],"4925 → 4900, 3088 → 3100. 4900 + 3100 = 8000."],
 {s:"718 − 293 farkını en yakın yüzlüğe yuvarlayarak tahmin et.",c:400,n:"718 → 700, 293 → 300. 700 − 300 = 400. Gerçek sonuç 718 − 293 = 425.",i:"Önce iki sayıyı da yüzlüğe yuvarla."},
 ["Umut'un tahmini 6200, işlem sonucu 4190. Umut ne yapmalı?",["Tahminini de işlemini de yeniden kontrol etmeli","Tahminini silip 4190 yazmalı","İkisini toplayıp yarısını almalı"],"Fark çok büyük. Hata tahminde de olabilir, işlemde de."]],
 oz:["Tahmin için sayılar yuvarlanır ve kolay sayılarla işlem yapılır.","Tahmin ile işlem sonucu arasındaki farka bakarak karşılaştırırız.","Fark çok büyükse işlemi yeniden yaparız."],
 kel:[["tahmin","Sayıları yuvarlayarak bulunan yaklaşık sonuç"],["fark","Çıkarma işleminin sonucu, iki sayının arası"]],
 ev:"Alışverişte sepetteki üç ürünün toplamını kasaya varmadan tahmin et. Tahminin ile fişteki toplam arasındaki farkı söyle."},

{id:"m2.2",k:"M.4.1.2.3",e:"⚡",t:"Yüzlükleri akıldan ekle",
 kart:[
 {v:()=>M1G.panel([["3456 + 300",(x,w)=>m1s(3456,x+w/2+33,62,{w:22,s:28,c:i=>i===2?"#d02c2c":"#33264d"})+m1o(x+w/2,72,x+w/2,92)+m1s(3756,x+w/2+33,122,{w:22,s:28,c:i=>i===2?"#237a46":"#33264d"})],["3456 + 2000",(x,w)=>m1s(3456,x+w/2+33,62,{w:22,s:28,c:i=>i===3?"#d02c2c":"#33264d"})+m1o(x+w/2,72,x+w/2,92)+m1s(5456,x+w/2+33,122,{w:22,s:28,c:i=>i===3?"#237a46":"#33264d"})]],140),b:"Yalnız bir basamak",t:"3456'ya 300 eklemek, 3 yüzlük eklemektir. 4 yüzlük 7 yüzlük olur: 3756. 2000 eklersen yalnız binler basamağı değişir: 5456. Onlar ve birler yerinde kalır."},
 {v:()=>M1G.dogru(2800,3400,100,{et:[3400],zip:[[2850,3050,"+200"],[3050,3250,"+200"]],nok:[[2850,"2850"],[3050,"3050","#7a3fc0"],[3250,"3250","#237a46"]],bas:"2850 + 400"}),b:"Binliği geçerken",t:"2850'de 28 yüzlük vardır. 4 yüzlük ekleyince 32 yüzlük olur: 3250. İstersen iki adımda git. Önce 200 ekle, 3050. Sonra 200 daha, 3250."},
 {v:()=>M1G.defter([["Sayıyı yüzlük say","19 yüzlük + 80"],["7 yüzlük ekle","19 + 7 = 26 yüzlük"],["80'i geri koy","2600 + 80 = 2680","#237a46"]],{b:"1980 + 700"}),b:"Yüzlük sayma yolu",t:"1980 sayısında 19 yüzlük, yanında 80 var. 19'a 7 ekle, 26 yüzlük eder. 80'i yanına koy: 2680. Sıfırları yanlış yere yazıp 8980 bulmak sık yapılan bir hatadır."}],
 et:{tip:"alistir",y:"Kâğıt kullanmadan, akıldan yap.",u:["m1zih"],n:6},
 q:[{s:"Zihninden topla: 5230 + 600 = ?",c:5830,n:"2 yüzlük + 6 yüzlük = 8 yüzlük. 5230 + 600 = 5830.",i:"Yüzler basamağındaki 2'ye 6 ekle."},
 ["4900 + 300 kaçtır?",["5200","4200","5900"],"49 yüzlük + 3 yüzlük = 52 yüzlük, yani 5200."],
 ["1675 + 800 işleminde hangi basamaklar değişmez?",["Onlar ve birler","Yüzler ve binler","Yalnız binler"],"1675 + 800 = 2475. 75 olduğu gibi kaldı."]],
 oz:["100'ün katı eklenirken onlar ve birler basamağı değişmez.","Yüzlükler 10'u geçerse binler basamağı da artar.","Sayıyı yüzlük olarak düşünmek işi kolaylaştırır: 28 yüzlük + 4 yüzlük = 32 yüzlük."],
 kel:[["yüzlük","10 tane onluk, yani 100"],["binler basamağı","Sağdan dördüncü basamak"]],
 ev:"Sırayla oynayın: Biri dört basamaklı bir sayı söylesin, öteki 100'ün bir katını. Toplamı akıldan söyle, büyüğün hesap makinesiyle kontrol etsin."},

{id:"m2.3",k:"M.4.1.2.4",e:"🧺",t:"Problemi parçalara ayır",
 kart:[
 {v:()=>M1G.adimlar([["🔍","Anla","Ne verildi, ne soruldu?"],["🗺️","Planla","Hangi işlem, hangi sıra?"],["✏️","Çöz","İşlemleri tek tek yap."],["✅","Kontrol et","Cevap soruya uyuyor mu?"]]),b:"Dört durak",t:"Problem çözerken hemen işleme atlama. Önce problemi kendi sözlerinle anlat. Sonra planını kur, çöz ve kontrol et. En çok hata, soruyu yarım okuyunca olur."},
 {v:()=>M1G.serit([{ad:"Cumartesi",p:[["1240",1240]],u:.775},{ad:"Pazar",p:[["1240",1240],["+360",360,"#ffd9b0"]]}],{b:"Bilim şenliğine gelenler",alt:"Pazar: 1240 + 360 = 1600"}),b:"Şerit çiz, gör",t:"Şenliğe cumartesi 1240 kişi geldi. Pazar günü 360 kişi daha fazla geldi. İki günde kaç kişi geldi? Şerit gösteriyor: Önce pazarı bul, 1600. Sonra topla: 1240 + 1600 = 2840."},
 {v:()=>M1G.defter([["Nehir","1240 + 360 = 1600","#b3402e"],["Bu yalnız pazar günü!","❌"],["Eksik adım","1240 + 1600 = 2840","#237a46"],["Soru: İki günde kaç kişi?","2840 kişi","#237a46"]]),b:"Yarıda durma",t:"Nehir 1600 bulup bıraktı. İşlemi doğru, ama soru iki günün toplamıydı. İşlemin bitince soruya dön ve kendine sor: Bulduğum sayı istenen şey mi?"},
 {v:()=>M1G.fiyat([["🌳","Çam","1350"],["🌰","Meşe","1575"],["🍃","Akasya","880"]],{b:"Dikilen fidan sayısı"}),b:"Problem kurma",t:"Bir problemde bir olay, sayılar ve soru olur. Bu tablodan kuralım: Köyde 1350 çam, 1575 meşe, 880 akasya dikildi. Toplam kaç fidan dikildi? İki toplama yeter: 3805."}],
 et:{tip:"kur",y:"Kendi toplama problemini kur.",s:[["Olay nerede geçsin?",["🏛️ Müzede","📚 Kütüphanede","🏊 Havuzda"]],["Birinci gün kaç kişi gelsin?",["1250","980","2140"]],["İkinci gün ne olsun?",["150 kişi fazla gelsin","400 kişi fazla gelsin"]],["Ne soralım?",["İkinci gün kaç kişi geldi?","İki günde toplam kaç kişi geldi?"]]],son:(i,t)=>{const a=+t[1],f=[150,400][i[2]],b=a+f;return `<b>Problemin:</b> ${["Bir müzeye","Bir kütüphaneye","Bir havuza"][i[0]]} birinci gün ${a} kişi, ikinci gün bundan ${f} fazla kişi geldi. ${t[3]}<br><b>Çözümü:</b> ${a} + ${f} = ${b}${i[3]?`, ${a} + ${b} = ${a+b}`:""}. ${i[3]?"İki işlemli":"Bir işlemli"} bir problem kurdun.`}},
 et2:{tip:"sirala",y:"Problemi çözerken izlediğin yolu sırala.",d:["🔍 Soruyu okur, ne istendiğini bulurum","🗺️ Hangi işlemleri yapacağıma karar veririm","✏️ İşlemleri sırayla yaparım","✅ Bulduğum sayı soruya uyuyor mu bakarım"]},
 q:[{s:"Bir fırında sabah 1450, öğleden sonra 1275, akşam 960 simit pişti. Bir günde toplam kaç simit pişti?",c:3685,b:"simit",n:"1450 + 1275 = 2725, 2725 + 960 = 3685.",i:"Üç sayıyı da toplaman gerekiyor. Önce ilk ikisini topla."},
 ["Azra 85 sayfa kitap okudu. Emir ondan 40 sayfa fazla okudu. İkisinin okuduğu toplam sayfayı bulmak için hangi yol doğrudur?",["85 + 40 = 125, 85 + 125 = 210","85 + 40 = 125","40 + 40 + 85 = 165"],"Önce Emir'in okuduğu bulunur, sonra ikisi toplanır."],
 ["\"Bir çiftlikte 1200 tavuk, 350 kaz var.\" Bu bilgiyle hangi soru toplama işlemiyle çözülür?",["Tavuk ve kazların toplamı kaçtır?","Tavuklar kazlardan kaç fazladır?","Her tavuk günde kaç yumurta verir?"],"\"Kaç fazla\" çıkarma ister. Yumurta için verilen bilgi yoktur."]],
 oz:["Problem çözerken anla, planla, çöz, kontrol et.","\"Fazla\" olan miktar önce bulunur, sonra toplam alınır.","Problem kurarken olay, sayılar ve soru birbirine uymalıdır."],
 kel:[["plan","Hangi işlemleri hangi sırayla yapacağımız"],["problem","Çözülmesi istenen soru"]],
 ev:"Evdeki kitapları, düğmeleri ya da baklagilleri kullanarak iki toplama gerektiren bir problem kur. Büyüğün çözsün, sen kontrol et."},

{id:"m2.4",k:"M.4.1.3.4",e:"🕵️",t:"Topla mı, çıkar mı?",
 kart:[
 {v:()=>M1G.serit([{t:"3200 kilogram",p:[["1450",1450],["980",980,"#cdeec0"],["?",770,"#ffd9b0"]]}],{b:"Depodaki buğday",alt:"3200 − 2430 = 770"}),b:"Parça bilinmiyorsa çıkar",t:"3200 kilogram buğdayın 1450 kilogramı pazartesi, 980 kilogramı salı satıldı. Kaç kilogram kaldı? Önce satılanları topla: 1450 + 980 = 2430. Sonra bütünden çıkar: 770."},
 {v:()=>M1G.serit([{ad:"Elif",p:[["?",185,"#fff0b8"],["60",60,"#ffd9b0"]],t:"245"},{ad:"Mert",p:[["?",185,"#fff0b8"]],u:.755}],{alt:"245 − 60 = 185"}),b:"Tuzak sözcük: fazla",t:"Elif'in 245 pulu var. Bu, Mert'in pullarından 60 fazla. Mert'in kaç pulu var? \"Fazla\" gördün diye toplama. Mert'inki daha az, öyleyse çıkarırız: 185."},
 {v:()=>M1G.defter([["Toplanan para","1850 + 1275 = 3125"],["Harcanan para","940 + 685 = 1625"],["Kalan para","3125 − 1625 = 1500","#237a46"]],{b:"Kermes hesabı"}),b:"Üç işlemli problem",t:"Kermeste kekten 1850 TL, limonatadan 1275 TL kazanıldı. Malzemeye 940 TL, masa kirasına 685 TL gitti. Ne kadar para kaldı? Gelenleri ayrı, gidenleri ayrı topla. Sonra çıkar."},
 {v:()=>M1G.defter([["Başta","?"],["340 kişi indi","? − 340"],["125 bindi: 610 oldu","610 − 125 = 485"],["İnenleri geri koy","485 + 340 = 825","#237a46"]],{b:"Vapurda başta kaç kişi vardı?"}),b:"Sondan başa git",t:"Vapurdan 340 kişi indi, 125 kişi bindi, içeride 610 kişi oldu. Başta kaç kişi vardı? Son olaydan geriye git, her işlemin tersini yap. Önce binenleri çıkar, sonra inenleri ekle: 825."}],
 et:{tip:"grupla",y:"Soruyu hangi işlem çözer?",g:["➕ Toplama","➖ Çıkarma"],d:[["450 sayfalık kitabın 180 sayfası okundu. Kaç sayfa kaldı?",1],["Ali 320 adım attı, Ece ondan 90 fazla. Ece kaç adım attı?",0],["Can'ın 75 taşı, Duru'nunkinden 20 fazla. Duru'nun kaç taşı var?",1,"Duru'nun taşı daha az."],["Sınıftan 12 kişi çıktı, 18 kişi kaldı. Başta kaç kişi vardı?",0,"Çıkanları geri koy."],["Okulda 640 kız, 585 erkek var. Aradaki fark kaç?",1]]},
 et2:{tip:"kur",y:"Toplama ve çıkarma isteyen bir problem kur.",s:[["Kim biriktiriyor?",["Defne","Yusuf","Nehir"]],["Kumbarada kaç TL var?",["850","1200"]],["Ne kadar ekleniyor?",["150 TL","275 TL"]],["Ne alıyor?",["📚 420 TL'lik kitap seti","🎨 365 TL'lik boya takımı"]]],son:(i,t)=>{const a=+t[1],b=[150,275][i[2]],c=[420,365][i[3]];return `<b>Problemin:</b> ${t[0]} kumbarasındaki ${a} TL'ye ${b} TL ekledi. Sonra ${c} TL'ye ${["kitap seti","boya takımı"][i[3]]} aldı. Kaç TL'si kaldı?<br><b>Çözümü:</b> ${a} + ${b} = ${a+b}, ${a+b} − ${c} = ${a+b-c} TL.`}},
 q:[{s:"Bir tiyatroda 1200 koltuk var. Cuma 745, cumartesi 980 koltuk doldu. İki günde toplam kaç koltuk boş kaldı?",c:675,b:"koltuk",n:"Cuma 1200 − 745 = 455, cumartesi 1200 − 980 = 220. 455 + 220 = 675.",i:"Her gün için boş koltukları ayrı ayrı bul."},
 ["Kerem'in 530 TL'si var. Bu, Zeynep'in parasından 80 TL fazla. Zeynep'in kaç TL'si var?",["450 TL","610 TL","460 TL"],"Kerem'inki fazla, Zeynep'inki az. 530 − 80 = 450."],
 ["Otobüste yolcular vardı. 14 kişi indi, 9 kişi bindi, 31 kişi oldu. Başta kaç kişi vardı?",["36","26","54"],"Geriye git: 31 − 9 = 22, 22 + 14 = 36."]],
 oz:["Bütünden bir parça eksikse çıkarma yapılır.","\"Fazla\" ve \"az\" sözcüklerine kanma, kimin çok olduğunu düşün.","Başlangıç soruluyorsa sondan başa, ters işlemlerle gidilir."],
 kel:[["bütün","Parçaların hepsi bir arada"],["ters","Bir işlemin yaptığını geri alan. Toplamanın tersi çıkarmadır"]],
 ev:"Bir haftalık harçlık ya da alışveriş için gelen ve giden paraları yaz. Hafta sonunda kalan parayı işlemle bul, elindekiyle karşılaştır."},

// ==================== 3. ÇARPMA VE BÖLME ====================
{id:"m3.1",k:"M.4.1.4.1",e:"✖️",t:"Büyük çarpmayı parçala",
 kart:[
 {v:()=>M1G.alan([200,40,6],[20,3],{alt:"4000 + 800 + 120 + 600 + 120 + 18 = 5658"}),b:"246 × 23 bir dikdörtgen",t:"23 satır, her satırda 246 kare olsun. Kenarları parçalayınca büyük çarpma altı kolay çarpmaya bölünür. Üst sıra 20 ile, alt sıra 3 ile çarpımdır. Hepsini topla: 5658."},
 {v:()=>M1G.panel([["Birler",(x,w)=>M1G.carpT(246,3,x+w-18,62,1)],["Onlar",(x,w)=>M1G.carpT(246,3,x+w-18,62,2)],["Yüzler",(x,w)=>M1G.carpT(246,3,x+w-18,62,3)]],140),b:"Önce 3 ile, eldeyi izle",t:"6 × 3 = 18. 8 yaz, elde 1. 4 × 3 = 12, elde 1 ile 13. 3 yaz, elde 1. 2 × 3 = 6, elde 1 ile 7. Sonuç 738. Önce çarp, eldeyi sonra ekle."},
 {v:()=>M1G.panel([["3 ile çarp",(x,w)=>M1G.carp(246,23,x+w-17,56,{adim:1,w:17,s:20})],["20 ile çarp",(x,w)=>M1G.carp(246,23,x+w-17,56,{adim:2,w:17,s:20})],["Topla",(x,w)=>M1G.carp(246,23,x+w-17,56,{w:17,s:20})]]),b:"Alt alta yapalım",t:"246 × 3 = 738 ilk satır. Sonra 2 onlukla, yani 20 ile çarp: 246 × 2 = 492, sağına 0 yaz, 4920 olur. İki satırı topla: 5658. Alan modelinde de aynı sonucu bulmuştuk."},
 {v:()=>M1G.panel([["Kaydırmayı unutan",(x,w)=>M1G.carp(246,23,x+w-34,56,{p2:492,sonuc:1230,w:18,s:20})],["Doğrusu",(x,w)=>M1G.carp(246,23,x+w-34,56,{w:18,s:20})]]),b:"Hatayı bul",t:"Soldaki işlemde 23'ün 2'si, 2 birlik sanılmış. Oysa o 2 onluktur. Bu yüzden ikinci satır bir basamak soldan başlar. Birler basamağına 0 yazabilir ya da orayı boş bırakabilirsin."},
 {v:()=>M1G.panel([["308 × 45",(x,w)=>M1G.carp(308,45,x+w-34,56,{w:18,s:20})],["Kontrol",(x,w)=>yaz("308 → 300",x+w/2,58,16)+yaz("45 → 50",x+w/2,82,16)+yaz("300 × 50",x+w/2,112,16)+yaz(m1n(15000),x+w/2,140,24,"#237a46","middle",900)]]),b:"Ortadaki sıfır",t:"308 × 5 işleminde 8 × 5 = 40, elde 4. Sonra 0 × 5 = 0, ama elde 4 eklenir. Sonuç 1540 olur. 13 860, tahminimiz 15 000'e yakın. Demek ki sonuç mantıklı."}],
 et:{tip:"esle",y:"231 × 34 işlemini adım adım yapalım. Her adımın sonucunu bul.",d:[["1. adım: 231\u00a0×\u00a04","924"],["2. adım: 231\u00a0×\u00a030","6930"],["3. adım: İkisini topla","7854"]],bit:"Oldu! 34'ü 4 ve 30 diye ikiye ayırdık. 231 × 34 = 7854"},
 et2:{tip:"alistir",y:"Kâğıda alt alta yaz ve çarp.",u:["m1carp"],n:3},
 q:[["152 × 24 işleminde ikinci satıra hangi çarpımın sonucu yazılır?",["152 × 20 = 3040","152 × 2 = 304","152 × 4 = 608"],"2 onlukla çarpıyoruz: 152 × 20 = 3040. 608 ise birinci satırdır."],
 {s:"125 × 32 işleminin sonucu kaçtır?",c:4000,n:"125 × 2 = 250, 125 × 30 = 3750. 250 + 3750 = 4000.",i:"Önce 2 ile, sonra 30 ile çarp."},
 ["Hangisi 406 × 53 işlemine eşittir?",["406 × 50 + 406 × 3","406 × 5 + 406 × 3","400 × 50 + 6 × 3"],"53 = 50 + 3. 406'nın tamamı iki parçayla da çarpılır."]],
 oz:["Büyük çarpma, parçalara ayrılıp kolay çarpmalarla yapılır.","Önce birler, sonra onlar basamağıyla çarpılır, sonuçlar toplanır.","Onlar basamağıyla çarparken ikinci satır bir basamak soldan başlar."],
 kel:[["çarpma","Eşit grupları kısa yoldan toplama"],["alan modeli","Çarpmayı dikdörtgenin parçalarıyla gösterme"]],
 ev:"Evdeki bir kitabın bir sayfasında kaç satır var, say. Sayfa sayısıyla çarpıp kitaptaki satır sayısını yaklaşık bul."},

{id:"m3.2",k:"M.4.1.4.2",e:"🔄",t:"Sırayı değiştir, sonuç aynı",
 kart:[
 {v:()=>M1G.dizi(3,2,4,{b:"(2 × 4) × 3",alt:"8 × 3 = 24"}),b:"Üç kutu yumurta",t:"Her kutuda 2 sıra, her sırada 4 yumurta var. Kutu sayısı 3. Önce bir kutudakini bul: 2 × 4 = 8. Sonra üç kutuyu hesapla: 8 × 3 = 24."},
 {v:()=>M1G.panel([["(2 × 4) × 3",(x,w)=>yaz("önce 2 × 4 = 8",x+w/2,62,16,"#b35a00")+yaz("8 × 3",x+w/2,92,18)+yaz("24",x+w/2,128,30,"#237a46","middle",900)],["2 × (4 × 3)",(x,w)=>yaz("önce 4 × 3 = 12",x+w/2,62,16,"#b35a00")+yaz("2 × 12",x+w/2,92,18)+yaz("24",x+w/2,128,30,"#237a46","middle",900)]],150),b:"Parantez \"önce ben\" der",t:"İşlemde parantez varsa önce onun içi yapılır. Parantezin yeri değişti, çarpma sırası değişti, ama sonuç hep 24. Yalnız çarpma varken bu hep böyledir."},
 {v:()=>M1G.defter([["Zor yol","225 × 4 = 900","#b3402e"],["Akıllı sıra","(25 × 4) × 9"],["","100 × 9 = 900","#237a46"]],{b:"25 × 9 × 4"}),b:"Kolay çifti seç",t:"Sıra serbestse kolay olanı önce çarp. 25 ile 4 yan yana gelince 100 eder. 5 ile 2 de 10 eder. Böyle çiftleri ararsan işlemi akıldan bitirirsin."},
 {v:()=>M1G.defter([["Üç sayı da çarpılır","5 × 6 × 2"],["Yanlış: 5 × 6 = 30, 30 + 2","32","#b3402e"],["Doğru: (5 × 2) × 6 = 10 × 6","60","#237a46"]]),b:"Üçüncüyü unutma",t:"Sıra değişir ama işlem değişmez. İlk iki sayının çarpımını bulunca üçüncü sayıyla yine çarpılır. Toplamak ya da üçüncü sayıyı atlamak yanlış sonuç verir."}],
 et:{tip:"esle",y:"Önce kolay çifti çarp, sonucu bul.",d:[["5 × 7 × 2","70"],["4 × 8 × 25","800"],["2 × 9 × 50","900"],["5 × 3 × 20","300"]]},
 et2:{tip:"doldur",y:"Boşluğu doldur.",d:[["(3 × 5) × 6 = 3 × (___ × 6)",["5","3","15"],"Üç sayı aynı kalmalı: 3, 5 ve 6."],["7 × (2 × 10) işleminde önce ___ yapılır.",["2 × 10","7 × 2","7 × 10"],"Parantezin içine bak."],["(8 × 5) × 2 = 8 × ___",["10","7","40"],"5 × 2 kaç eder?"]]},
 q:[["4 × (5 × 3) işleminin sonucu hangisine eşittir?",["(4 × 5) × 3","(4 + 5) × 3","4 × 5 + 3"],"İki işlemde de 4, 5 ve 3 çarpılıyor. Sonuç 60."],
 {s:"50 × 13 × 2 işlemini kolay sırayla yap. Sonuç kaçtır?",c:1300,n:"50 × 2 = 100, 100 × 13 = 1300.",i:"Hangi iki sayının çarpımı 100 eder?"},
 ["Bir okulda 4 kat, her katta 6 sınıf, her sınıfta 25 sıra var. Sıra sayısını en kolay hangi yolla buluruz?",["(4 × 25) × 6","(6 × 25) + 4","4 + 6 + 25"],"4 × 25 = 100, 100 × 6 = 600 sıra."]],
 oz:["Üç sayı çarpılırken çarpma sırası sonucu değiştirmez.","Parantez varsa önce parantezin içi yapılır.","Çarpımı 10 ya da 100 eden çiftleri önce çarpmak işi kolaylaştırır."],
 kel:[["parantez","Önce yapılacak işlemi içine alan ( ) işareti"],["çift","Burada birlikte çarpılan iki sayı"]],
 ev:"Bir dolapta kaç raf, rafta kaç sıra, sırada kaç eşya var, say. Üç sayıyı iki farklı sırayla çarp, sonuçları karşılaştır."},

{id:"m3.3",k:"M.4.1.4.3, M.4.1.4.4",e:"🚀",t:"Çarpmanın kısa yolları",
 kart:[
 {v:()=>M1G.kisa([["36 × 10","1 sıfır yaz","360"],["36 × 100","2 sıfır yaz","3600"],["36 × 1000","3 sıfır yaz","36 000"]],{alt:"Her basamak sola kayar, boş yere 0 gelir."}),b:"10, 100, 1000 ile",t:"36 × 10 demek, 36 tane onluk demektir: 360. Bu yüzden sayının sağına bir sıfır yazarız. 100 ile çarparken iki, 1000 ile çarparken üç sıfır yazılır."},
 {v:()=>M1G.defter([["24 × 30","24 × 3 = 72 → 720"],["24 × 300","24 × 3 = 72 → 7200"],["124 × 3000","124 × 3 = 372 → 372 000"]],{b:"Önce sıfırsız çarp"}),b:"30, 300, 3000 ile",t:"30, 3 onluktur. Önce 24 × 3 = 72 yap, sonra sağına bir sıfır koy: 720. 300 için iki, 3000 için üç sıfır koyarsın. Yani sıfırları en sona bırak."},
 {v:()=>M1G.defter([["48 × 5","480'in yarısı 240"],["48 × 50","4800'ün yarısı 2400"],["17 × 5","170'in yarısı 85"]],{b:"5 ve 50"}),b:"5 ile: 10'un yarısı",t:"5, 10'un yarısıdır. Sayıyı 10 ile çarp, sonra yarısını al. 50 de 100'ün yarısıdır. Sayıyı 100 ile çarp, yarısını al. Akıldan bile yapabilirsin."},
 {v:()=>M1G.defter([["Dört tane 25","4 × 25 = 100"],["32 × 25","32 × 100 = 3200"],["4'e böl","3200 ÷ 4 = 800","#237a46"]],{b:"25 ile çarpma"}),b:"25 ile: 100'ün çeyreği",t:"Dört tane 25, 100 eder. Yani 25, 100'ün içinde bir çeyrektir. Bu yüzden sayıyı 100 ile çarpıp 4'e böleriz. İstersen önce 4'e böl: 32 ÷ 4 = 8, sonra 8 × 100 = 800."},
 {v:()=>M1G.defter([["Yanlış: 4 × 5 = 20 → 200","❌","#b3402e"],["4 × 5","20"],["40 ve 50'nin sıfırları","iki tane"],["Doğru: 20'nin yanına 00","2000","#237a46"]],{b:"40 × 50"}),b:"Sıfırları say",t:"40 × 50 işleminde 4 × 5 = 20 eder. 20'nin kendi sıfırı var, çarpanlardan da iki sıfır gelir. Sonuç 2000'dir. 200 diyen, 20'nin sıfırını çarpanlardan gelen sanmıştır."}],
 et:{tip:"esle",y:"Kısa yoldan çarp, eşleştir.",d:[["14 × 5","70"],["14 × 50","700"],["14 × 500","7000"],["24 × 25","600"]]},
 et2:{tip:"alistir",y:"Kısa yolu kullan.",u:["m1kisa"],n:6},
 q:[["475 × 100 kaçtır?",["47 500","4750","475 000"],"Sağına iki sıfır yazılır: 47 500."],
 {s:"62 × 50 işlemini kısa yoldan yap. Sonuç kaçtır?",c:3100,n:"62 × 100 = 6200, yarısı 3100.",i:"100 ile çarp, sonra yarısını al."},
 ["16 × 25 için hangi yol doğrudur?",["16'yı 100 ile çarp, 4'e böl","16'yı 100 ile çarp, 2'ye böl","16'yı 10 ile çarp, 4'e böl"],"25, 100'ün dörtte biridir. 1600 ÷ 4 = 400."]],
 oz:["10, 100 ve 1000 ile çarparken sayının sağına 1, 2 ya da 3 sıfır yazılır.","20, 300, 4000 gibi sayılarda önce sıfırsız çarpılır, sonra sıfırlar yazılır.","5 ile çarpmak: 10 ile çarp, yarısını al. 50 ile çarpmak: 100 ile çarp, yarısını al.","25 ile çarpmak: 100 ile çarp, 4'e böl."],
 kel:[["yarısı","İki eş parçadan biri"],["çeyrek","Dört eş parçadan biri"]],
 ev:"5, 25 ve 50 kuruşlukları ya da kâğıttan yaptığın paraları kullan. 12 tane 25 kuruş, 14 tane 50 kuruş kaç kuruş eder, akıldan söyle."},

{id:"m3.4",k:"M.4.1.4.5",e:"🎈",t:"Çarpımı gözünde canlandır",
 kart:[
 {v:()=>M1G.defter([["48 → en yakın onluk","50"],["Tahmin","50 × 7 = 350","#237a46"],["İşlem sonucu","48 × 7 = 336","#1f6fae"],["Aradaki fark","350 − 336 = 14"]],{b:"48 × 7"}),b:"Onluğa yuvarla, çarp",t:"İki basamaklı sayıyı en yakın onluğa yuvarla. Bir basamaklı sayıyı olduğu gibi bırak. 48 yerine 50 alırsak 50 × 7 = 350 olur. İşlem sonucu 336, tahmine yakın."},
 {v:()=>M1G.defter([["48 → 50, büyüdü","tahmin büyük"],["Tahmin 350, sonuç 336","350 &gt; 336","#b35a00"],["63 → 60, küçüldü","tahmin küçük"],["Tahmin 240, sonuç 252","240 &lt; 252","#1f6fae"]]),b:"Tahmin fazla mı, eksik mi?",t:"Sayıyı yukarı yuvarladıysan tahminin işlem sonucundan büyük çıkar. Aşağı yuvarladıysan küçük çıkar. İşlemi yapmadan önce bunu söyleyebilirsin."},
 {v:()=>M1G.panel([["Emir'in işlemi",(x,w)=>M1G.carp(76,8,x+w-50,62,{sonuc:5648})],["Tahmin",(x,w)=>yaz("80 × 8",x+w/2,66,20)+yaz("640",x+w/2,108,34,"#237a46","middle",900)]],140),b:"Tahmin alarm verir",t:"Emir 76 × 8 işlemini 5648 buldu. 6 × 8 = 48 deyip hepsini yazmış, eldeyi ayırmamış. Tahmin 640 olduğuna göre 5648 olamaz. Doğrusu 608."}],
 et:{tip:"grupla",y:"Tahmin, işlem sonucundan büyük mü çıkar, küçük mü?",g:["⬆️ Büyük çıkar","⬇️ Küçük çıkar"],d:[["39 × 6",0,"39 → 40, yukarı yuvarlandı."],["72 × 5",1,"72 → 70, aşağı yuvarlandı."],["87 × 3",0],["54 × 9",1,"54 → 50"],["18 × 7",0],["91 × 8",1]]},
 q:[["67 × 4 işleminin en uygun tahmini hangisidir?",["280","240","320"],"67 → 70. 70 × 4 = 280. İşlem sonucu 268."],
 {s:"82 × 6 işleminde 82'yi onluğa yuvarlayarak çarpımı tahmin et.",c:480,n:"82 → 80, 80 × 6 = 480. İşlem sonucu 82 × 6 = 492.",i:"82'nin en yakın onluğu kaç?"},
 ["Bir çarpma işleminin tahmini 300. Hangi işlem sonucu şüphelidir?",["2952","294","312"],"2952, 300'ün yaklaşık on katı. Büyük olasılıkla elde yanlış yazılmış."]],
 oz:["Çarpımı tahmin etmek için iki basamaklı sayı en yakın onluğa yuvarlanır.","Yukarı yuvarlarsan tahmin büyük, aşağı yuvarlarsan küçük çıkar.","Tahmin ile sonuç çok farklıysa işlem yeniden yapılır."],
 kel:[["işlem sonucu","Hesaplayarak bulunan kesin sonuç"],["elde","Bir basamakta 10 ya da daha çok çıkınca sola geçen sayı"]],
 ev:"Bir paketteki bisküviyi ya da cevizi say. 6 pakette kaç tane olur, önce tahmin et, sonra hesapla."},

{id:"m3.5",k:"M.4.1.4.6",e:"🛒",t:"Çarpma nerede saklanıyor?",
 kart:[
 {v:()=>M1G.serit([{t:"?",p:[["185",1],["185",1],["185",1],["185",1],["185",1],["185",1]]}],{b:"6 kamyonet, her birinde 185 kitap",alt:"6 × 185 = 1110"}),b:"\"Her birinde\" ipucu",t:"Her biri eşit grup olduğunda çarpma işe yarar. 6 kamyonetin her birinde 185 kitap var. Toplam 6 × 185 = 1110 kitap eder. Gruplar eşit değilse çarpamazsın, toplaman gerekir."},
 {v:()=>M1G.fiyat([["📓","Defter","45 TL"],["✏️","Kalem","18 TL"],["📏","Cetvel","25 TL"]],{b:"Kırtasiye"}),b:"İki farklı ürün",t:"Sınıf için 24 defter ve 36 kalem alınacak. Önce her ürünü ayrı hesapla: 24 × 45 = 1080, 36 × 18 = 648. Sonra topla: 1080 + 648 = 1728 TL."},
 {v:()=>M1G.defter([["Dolu sıralar","28 × 15 = 420"],["Bütün koltuklar","32 × 15 = 480"],["Boş koltuk","480 − 420 = 60"],["Kısa yol: 4 boş sıra","4 × 15 = 60","#237a46"]],{b:"Salonda 32 sıra, her sırada 15 koltuk"}),b:"İki yol, bir cevap",t:"32 sıralı salonun 28 sırası dolu. Kaç koltuk boş? Üç işlemle çözebilirsin. Ya da önce boş sırayı bul: 32 − 28 = 4, sonra 4 × 15 = 60. Bu da bir çözüm yolu, cevap aynı."},
 {v:()=>M1G.defter([["Olay","Bahçeye fidan dikiliyor."],["Sayılar","12 sıra, sırada 25 fidan"],["Soru","Toplam kaç fidan dikildi?"],["Çözüm","12 × 25 = 300","#237a46"]],{b:"Problem kuruyorum"}),b:"Sen kur",t:"Çarpma problemi kurmak için eşit gruplar düşün: sıralar, paketler, günler. Sayıları seç, soruyu yaz. Kendi problemini mutlaka çöz. Çözemiyorsan bilgi eksik demektir."}],
 et:{tip:"kur",y:"Bir çarpma problemi kur.",s:[["Eşit gruplar ne olsun?",["🥚 Yumurta kolisi","📦 Kalem kutusu","🌻 Çiçek sırası"]],["Kaç grup olsun?",["14","26","35"]],["Her grupta kaç tane olsun?",["12","30"]],["Sonra ne olsun?",["Hiçbir şey, toplamı soralım","25 tanesi dağıtılsın, kalanı soralım"]]],son:(i,t)=>{const a=+t[1],b=+t[2],g=[["yumurta kolisi","kolide","yumurta"],["kalem kutusu","kutuda","kalem"],["çiçek sırası","sırada","çiçek"]][i[0]];return `<b>Problemin:</b> ${a} ${g[0]} var. Her ${g[1]} ${b} ${g[2]} bulunuyor. ${i[3]?`Bunların 25 tanesi dağıtıldı. Geriye kaç ${g[2]} kaldı?`:`Toplam kaç ${g[2]} var?`}<br><b>Çözümü:</b> ${a} × ${b} = ${a*b}${i[3]?`, ${a*b} − 25 = ${a*b-25}`:""}.`}},
 et2:{tip:"sec",y:"Hangileri çarpma ile çözülür? Hepsini seç.",d:[["15 kutunun her birinde 24 boya var. Toplam boya?",1],["Bir günde 35 sayfa okunuyor. 12 günde kaç sayfa?",1],["240 ve 185 kişilik iki köyün toplam nüfusu?",0,"Gruplar eşit değil, toplama gerekir."],["Tanesi 65 TL'den 8 bilet kaç TL?",1],["500 cevizin 120'si yendi. Kalan?",0,"Burada çıkarma var."]]},
 q:[{s:"Bir manav günde 125 kilogram elma satıyor. 14 günde kaç kilogram elma satar?",c:1750,b:"kg",n:"125 × 14 = 1750. Parçalayarak: 125 × 10 = 1250, 125 × 4 = 500, 1250 + 500 = 1750.",i:"125 × 10 ile 125 × 4'ü ayrı ayrı bul."},
 ["Ece tanesi 35 TL olan 6 defter aldı, 500 TL verdi. Para üstünü bulan işlemler hangisidir?",["6 × 35 = 210, 500 − 210 = 290","6 + 35 = 41, 500 − 41 = 459","500 − 35 = 465"],"Önce 6 defterin tutarı, sonra para üstü bulunur."],
 ["15 sıranın her birine 20 lale, 10 sıranın her birine 30 gül dikildi. Toplam kaç çiçek var?",["600","1250","500"],"15 × 20 = 300, 10 × 30 = 300, 300 + 300 = 600."]],
 oz:["Eşit gruplar varsa çarpma işlemi yapılır.","Farklı ürünlerin tutarı ayrı ayrı bulunur, sonra toplanır.","Bir problemin birden çok doğru çözüm yolu olabilir."],
 kel:[["eşit grup","İçindeki sayı aynı olan küme"],["çözüm yolu","Cevaba ulaşırken izlenen işlemler"]],
 ev:"Marketteki çoklu paketlere bak. Pakette kaç tane var, kaç paket alınırsa kaç tane olur? Bundan bir problem kur."},

{id:"m3.6",k:"M.4.1.5.2",e:"➗",t:"Böl, çarp, çıkar, indir",
 kart:[
 {v:()=>svg(zemin("#eef3ff",150)+[["1","Böl","#237a46"],["2","Çarp","#b35a00"],["3","Çıkar","#5a3fb0"],["4","İndir","#1f6fae"]].map(([n,t,c],i)=>m1k(8+i*77,30,73,90,"#fff",14)+`<circle cx="${44+i*77}" cy="58" r="16" fill="${c}"/>`+yaz(n,44+i*77,65,20,"#fff","middle",900)+yaz(t,44+i*77,104,18,c,"middle",900)).join(""),320,150),b:"Hep aynı dört iş",t:"Uzun bölmede sırayla dört iş yaparız: böl, çarp, çıkar, indir. Rakamlar bitene kadar baştan başlarız."},
 {s:m1bs(952,7),b:"952 ÷ 7"},
 {v:()=>svg(zemin("#eef3ff",160)+m1k(8,6,304,148,"#fff",12)+[["952","bölünen","#33264d"],["7","bölen","#7a3fc0"],["136","bölüm","#237a46"],["0","kalan","#d02c2c"]].map(([a,b,c],i)=>yaz(a,120,38+i*34,26,c,"end",900)+yaz(b,140,37+i*34,20,c,"start",900)).join(""),320,160),b:"Sayıların adları",t:"Paylaştırdığımız sayı bölünendir. Kaça böldüğümüz bölendir. Sonuç bölüm, artan sayı kalandır."},
 {s:[[()=>m1cv(23,4,0,{alt:"23 ceviz, 4 çocuk"}),"23 cevizi 4 çocuğa eşit paylaştıralım."],[()=>m1cv(23,4,5,{alt:"4 × 5 = 20 ceviz dağıttık"}),"Her çocuğa 5 ceviz verdik. Bölüm 5."],[()=>m1cv(23,4,5,{kal:1,alt:"23 − 20 = 3 ceviz arttı",vur:"#d02c2c"}),"3 ceviz arttı. Kalan 3."],[()=>m1cv(23,4,5,{kal:1,alt:"3 ceviz, 4 çocuğa yetmez",vur:"#d02c2c"}),"4 ceviz artsaydı herkese 1 tane daha verirdik. Bu yüzden kalan, hep bölenden küçüktür."]],b:"Kalan ne demek?"},
 {v:()=>M1G.defter([["Bölüm × bölen","5 × 4 = 20"],["Kalanı ekle","20 + 3 = 23","#237a46"],["Bölünen","23 ✓","#237a46"]],{b:"23 ÷ 4 işlemini kontrol et"}),b:"Doğru mu yaptım?",t:"Önce bölüm ile böleni çarp. Sonra kalanı ekle. Bölüneni bulduysan işlem doğrudur."},
 {s:[...m1bs(824,4),[()=>M1G.panel([["Yanlış",(x,w)=>M1G.bol(824,4,x+34,52,{bolum:26})],["Doğru",(x,w)=>M1G.bol(824,4,x+34,52)]],160),"0'ı unutan 26 bulur. Kontrol edelim: 26 × 4 = 104. 824 çıkmadı, demek ki yanlış."]],b:"Bölümde sıfır: 824 ÷ 4"},
 {s:[[()=>svg(zemin("#eef3ff",130)+m1k(8,6,304,118,"#fff",12)+m1k(80,34,34,46,"#c9f0d6",8)+m1s(6354,200,70,{w:34,s:38})+yaz("÷ 3",246,70,34,"#7a3fc0","middle",900)+yaz("Bölüm 4 basamaklı",160,108,19,"#237a46","middle",900),320,130),"İşlemden önce ilk rakama bak. 6'da 3 var. Bölüm 4 basamaklı olur."],[()=>svg(zemin("#eef3ff",130)+m1k(8,6,304,118,"#fff",12)+m1k(80,34,68,46,"#ffe89a",8)+m1s(2354,200,70,{w:34,s:38})+yaz("÷ 3",246,70,34,"#7a3fc0","middle",900)+yaz("Bölüm 3 basamaklı",160,108,19,"#237a46","middle",900),320,130),"2'de 3 yok. 23'ü birlikte alırız. Bölüm bir basamak eksilir, 3 basamaklı olur."]],b:"Bölüm kaç basamaklı?"},
 {s:[[952,7],[824,4],[340,5]].map(([a,b])=>{const p=m1pra(a,b);return [()=>p.g,p.t]}),b:"⚡ Pratik yollar"}],
 et3:{tip:"alistir",y:"Karalama kâğıdını aç, böl.",u:["m1bol","m1pb","m1kalan","m1pb"],n:4},
 et:{tip:"bolme",y:"Adım adım birlikte bölelim.",d:[[84,6],[745,3]]},
 et2:{tip:"grupla",y:"İşlem yapmadan söyle: Bölüm kaç basamaklı?",g:["2 basamak","3 basamak","4 basamak"],d:[["456 ÷ 8",0,"4, 8'den küçük. İlk iki rakamı al."],["936 ÷ 4",1],["5215 ÷ 7",1,"5, 7'den küçük."],["7236 ÷ 6",2],["325 ÷ 5",0],["9018 ÷ 9",2,"9, 9'dan küçük değil."]]},
 q:[{s:"738 ÷ 6 işleminin bölümü kaçtır?",c:123,n:"738 ÷ 6 = 123. Kontrol: 123 × 6 = 738.",i:"7'de 6 bir kez var, 1 kalır. 3'ü indir."},
 ["Bir bölmede bölen 8 ise kalan hangisi olamaz?",["8","7","0"],"Kalan, bölenden küçük olmalı. 8 kalırsa bir kez daha bölünür."],
 ["3612 ÷ 6 işleminin bölümü kaçtır?",["602","62","620"],"36'da 6 altı kez var. 1'de 6 yok, bölüme 0 yazılır. 12'de 6 iki kez var. 602 × 6 = 3612."]],
 oz:["Bölmeye en büyük basamaktan başlanır: böl, çarp, çıkar, indir.","Kalan her zaman bölenden küçüktür.","İndirilen sayı yetmezse bölüme 0 yazılır.","Kontrol: bölüm × bölen + kalan = bölünen."],
 kel:[["bölüm","Bölme işleminin sonucu"],["kalan","Bölme bitince artan sayı"]],
 ev:"Bir avuç nohut ya da düğme say. Evdeki kişi sayısına eşit paylaştır. Kaç tane düştü, kaç tane kaldı? Bölme işlemiyle kontrol et."},

{id:"m3.7",k:"M.4.1.5.1",e:"🧮",t:"İki basamaklı sayıya bölme",
 kart:[
 {v:()=>M1G.defter([["24 × 1","24"],["24 × 2","48"],["24 × 3","72"],["24 × 4","96"],["24 × 5","120"]],{b:"24'ün katları"}),b:"Önce katları yaz",t:"24'e böleceksen önce 24'ün katlarını kenara yaz. Her satırda 24 ekle. Bu tablo bütün adımlarda işine yarar."},
 {s:m1bs(816,24),b:"816 ÷ 24"},
 {s:m1bs(490,24),b:"Son rakam yetmezse: 490 ÷ 24"},
 {v:()=>M1G.panel([["156 ÷ 24",(x,w)=>yaz("15, 24'ten küçük",x+w/2,58,14)+m1s(156,x+w/2+24,94,{w:24,s:28,c:"#237a46"})+yaz("1 basamaklı bölüm",x+w/2,126,14,"#237a46")],["456 ÷ 24",(x,w)=>yaz("45, 24'ten büyük",x+w/2,58,14)+m1s(456,x+w/2+24,94,{w:24,s:28,c:i=>i>0?"#237a46":"#33264d"})+yaz("2 basamaklı bölüm",x+w/2,126,14,"#237a46")]],140),b:"Bölümün basamak sayısı",t:"Bölünenin ilk iki rakamına bak. 15'te 24 yok, üç rakamı birden al: bölüm 1 basamaklı. 45'te 24 var: bölüm 2 basamaklı."},
 {v:()=>M1G.panel([["Kalan çok büyük",(x,w)=>M1G.bolHam(x+34,52,"450","18","24",[["36",1],["90",2],["72",2],["18",2]])],["Doğrusu",(x,w)=>M1G.bol(450,18,x+34,52)]],160),b:"Kalan 18 olabilir mi?",t:"Soldaki işlemde bölen 18, kalan da 18. Demek ki 18 bir kez daha sığar. 90'da 18 dört değil, beş kez var. Doğrusu: bölüm 25, kalan 0."}],
 et:{tip:"bolme",y:"Adım adım birlikte bölelim.",d:[[672,21],[465,15]]},
 et2:{tip:"grupla",y:"İşlem yapmadan bölümün basamak sayısını bul.",g:["1 basamaklı","2 basamaklı"],d:[["288 ÷ 32",0,"28, 32'den küçük."],["384 ÷ 16",1,"38, 16'dan büyük."],["175 ÷ 25",0,"17, 25'ten küçük."],["924 ÷ 42",1],["510 ÷ 51",1,"51'de 51 bir kez var."],["602 ÷ 86",0]]},
 et3:{tip:"alistir",y:"Karalama kâğıdını aç, böl.",u:["m1bol2","m1pb2"],n:4},
 q:[{s:"672 ÷ 21 işleminin bölümü kaçtır?",c:32,n:"67'de 21 üç kez var: 63, 4 kalır. 42'de 21 iki kez var. 32 × 21 = 672.",i:"67'nin içinde 21 kaç kez var? 21 × 3 = 63."},
 ["195 ÷ 15 işleminde bölüm kaç basamaklıdır?",["2","1","3"],"19, 15'ten büyük. Bölüm iki basamaklı: 13."],
 ["500 ÷ 32 işleminde bölüm ve kalan hangisidir?",["Bölüm 15, kalan 20","Bölüm 14, kalan 52","Bölüm 16, kalan 12"],"32 × 15 = 480, 500 − 480 = 20. Kalan 52 olamaz, çünkü 32'den büyük."]],
 oz:["Bölen iki basamaklıysa önce bölünenin ilk iki rakamına bakılır.","Bölenin katlarını kenara yazmak bölmeyi kolaylaştırır.","Bölümün basamak sayısı işlemden önce bulunabilir.","Kalan bölenden büyük ya da eşitse bölüm küçük yazılmıştır."],
 kel:[["bölen","Bölme işleminde kaça bölündüğünü gösteren sayı"],["katlarını","Bir sayının 1, 2, 3... ile çarpımları","kat"]],
 ev:"Bir kitabın sayfa sayısını 12, 15 ya da 20'ye böl. Her gün o kadar sayfa okursan kitap kaç günde biter?"},

{id:"m3.8",k:"M.4.1.5.3, M.4.1.5.4",e:"💨",t:"Sıfırları sil, sonucu tahmin et",
 kart:[
 {v:()=>M1G.kisa([["45 000 ÷ 10","1 sıfır sil","4500"],["45 000 ÷ 100","2 sıfır sil","450"],["45 000 ÷ 1000","3 sıfır sil","45"]],{b:"10, 100, 1000'e bölme"}),b:"Sağdan sıfır sil",t:"45 000'de 45 tane 1000 vardır. Öyleyse 45 000 ÷ 1000 = 45. 10'a bölerken sağdan bir, 100'e bölerken iki, 1000'e bölerken üç sıfır sileriz."},
 {v:()=>M1G.defter([["Yanlış","70 000 ÷ 100 = 7","#b3402e"],["100'de iki sıfır var","iki sıfır sil"],["Doğru","70 000 ÷ 100 = 700","#237a46"],["Kontrol","700 × 100 = 70 000"]],{b:"70 000 ÷ 100"}),b:"Kaç sıfır silinir?",t:"Bölünende kaç sıfır olduğuna değil, bölende kaç sıfır olduğuna bak. 100'de iki sıfır var, iki sıfır silinir. Ters yöne gidip çarparak kontrol edebilirsin."},
 {v:()=>M1G.defter([["392 → 400","kolay bölünen sayı"],["Tahmin","400 ÷ 8 = 50","#237a46"],["İşlem sonucu","392 ÷ 8 = 49","#1f6fae"],["Aradaki fark","50 − 49 = 1"]],{b:"392 ÷ 8"}),b:"Bölümü tahmin et",t:"Bölüneni, yakınındaki kolay bölünen bir sayıya çevir. 400'ü 8'e bölmek kolaydır, 50 eder. Bölen iki basamaklıysa onu da yuvarla: 412 ÷ 21 yerine 400 ÷ 20 = 20 düşün."},
 {v:()=>M1G.defter([["Zeynep'in sonucu","618 ÷ 6 = 13","#b3402e"],["Tahmin","600 ÷ 6 = 100"],["13, 100'e çok uzak","yeniden böl"],["Doğru sonuç","618 ÷ 6 = 103","#237a46"]]),b:"Tahminle hata yakala",t:"Zeynep 13 buldu. Ama 600 ÷ 6 = 100 olduğuna göre sonuç 100'e yakın olmalı. İşlemine bakınca bölümdeki 0'ı unuttuğunu gördü. Doğrusu 103."}],
 et:{tip:"esle",y:"Zihninden böl, eşleştir.",d:[["38 000 ÷ 10","3800"],["38 000 ÷ 100","380"],["38 000 ÷ 1000","38"],["3000 ÷ 1000","3"],["30 000 ÷ 100","300"]]},
 et2:{tip:"doldur",y:"En uygun tahmini seç.",d:[["713 ÷ 7 yaklaşık ___ eder.",["100","10","70"],"713 yaklaşık 700. 700 ÷ 7 kaç?"],["298 ÷ 5 yaklaşık ___ eder.",["60","6","150"],"298 yaklaşık 300. 300 ÷ 5 kaç?"],["588 ÷ 19 yaklaşık ___ eder.",["30","3","39"],"588 yaklaşık 600, 19 yaklaşık 20. 600 ÷ 20 kaç?"]]},
 q:[{s:"Zihninden böl: 64 000 ÷ 100 = ?",c:640,n:"100'de iki sıfır var, iki sıfır silinir: 640. Kontrol: 640 × 100 = 64 000.",i:"100'ün kaç sıfırı var?"},
 ["8000 tane fidan 1000'erli gruplara ayrılıyor. Kaç grup olur?",["8 grup","80 grup","800 grup"],"8000 ÷ 1000 = 8."],
 ["485 ÷ 5 için en uygun tahmin hangisidir?",["500 ÷ 5 = 100","400 ÷ 5 = 80","500 ÷ 10 = 50"],"485, 500'e yakın. İşlem sonucu 97, tahmine çok yakın."]],
 oz:["10, 100 ve 1000'e bölerken bölendeki sıfır kadar sıfır silinir.","Bölümü tahmin etmek için bölünen, kolay bölünen yakın bir sayıya çevrilir.","Sonuç tahmine çok uzaksa işlem yeniden yapılır."],
 kel:[["bölünen","Bölme işleminde paylaştırılan sayı"],["kolay bölünen","Bölene bölünce kalanı olmayan, yuvarlak sayı"]],
 ev:"Bir paketin üstündeki toplam gramı ya da sayfa sayısını seç. 7'ye bölersen yaklaşık kaç eder? Önce tahmin et, sonra hesapla."},

{id:"m3.9",k:"M.4.1.5.5",e:"🔁",t:"Çarpma ile bölme akraba",
 kart:[
 {v:()=>M1G.aile(7,8,56),b:"Üç sayı, dört işlem",t:"7, 8 ve 56 bir işlem ailesi kurar. 7 × 8 = 56 biliyorsan 56 ÷ 7 = 8 ve 56 ÷ 8 = 7 de cebindedir. Bölme, çarpmanın yaptığını geri alır."},
 {v:()=>M1G.dizi(1,4,6,{b:"4 satır, her satırda 6 nokta",alt:"4 × 6 = 24 ve 24 ÷ 4 = 6"}),b:"Aynı resim, iki soru",t:"\"4 satırda 6'şar nokta toplam kaç?\" sorusu çarpmadır. \"24 nokta 4 satıra dizilirse her satırda kaç olur?\" sorusu bölmedir. Resim hiç değişmedi, yalnız soru değişti."},
 {v:()=>M1G.defter([["Bilinmeyen çarpan","12 × ? = 300"],["Bölerek bul","300 ÷ 12 = 25","#237a46"],["Bilinmeyen bölünen","? ÷ 15 = 24"],["Çarparak bul","24 × 15 = 360","#237a46"]]),b:"Gizli sayıyı bul",t:"Çarpanlardan biri gizliyse çarpımı bilinen çarpana böl. Bölünen gizliyse bölüm ile böleni çarp. Bulduğun sayıyı yerine koyup kontrol et: 12 × 25 = 300."},
 {v:()=>M1G.defter([["? ÷ 6","bölüm 14, kalan 5"],["Önce çarp","14 × 6 = 84"],["Sonra kalanı ekle","84 + 5 = 89","#237a46"],["Kontrol: 89 ÷ 6","bölüm 14, kalan 5"]]),b:"Kalan varsa",t:"Kalanlı bölmede bölüneni bulmak için önce bölüm ile böleni çarparız, sonra kalanı ekleriz. Kalanı unutursan bölünen eksik çıkar. Burada 84 değil, 89 bulmalısın."}],
 et:{tip:"esle",y:"Çarpmayı, aynı ailedeki bölmeyle eşleştir.",d:[["15 × 6 = 90","90 ÷ 6 = 15"],["18 × 5 = 90","90 ÷ 18 = 5"],["12 × 9 = 108","108 ÷ 9 = 12"],["27 × 4 = 108","108 ÷ 4 = 27"]]},
 q:[["23 × 14 = 322 olduğuna göre 322 ÷ 14 kaçtır?",["23","14","308"],"Aynı aile: 23, 14 ve 322."],
 {s:"? × 9 = 153. Soru işareti yerine hangi sayı gelir?",c:17,n:"153 ÷ 9 = 17. Kontrol: 17 × 9 = 153.",i:"Bilinmeyen çarpanı bölerek bul."},
 ["Bir sayı 8'e bölününce bölüm 25, kalan 3 oluyor. Bu sayı kaçtır?",["203","200","224"],"25 × 8 = 200, 200 + 3 = 203."]],
 oz:["Çarpma ile bölme birbirinin tersidir.","Bilinmeyen çarpan, çarpım bilinen çarpana bölünerek bulunur.","Bölünen = bölüm × bölen + kalan."],
 kel:[["işlem ailesi","Aynı üç sayıyla yazılan çarpma ve bölmeler"],["çarpan","Çarpma işleminde çarpılan sayıların her biri"]],
 ev:"Kartlara 6, 9, 54 ve 7, 12, 84 yaz. Her üçlü için iki çarpma, iki bölme söyleyin. Sonra kendi üçlünü uydur."},

{id:"m3.10",k:"M.4.1.5.6",e:"🚌",t:"Kalanı ne yapmalı?",
 kart:[
 {v:()=>M1G.serit([{t:"432 kitap",p:[["?",1],["?",1],["?",1],["?",1],["?",1],["?",1],["?",1],["?",1]]}],{b:"8 rafa eşit yerleştir",alt:"432 ÷ 8 = 54"}),b:"Eşit paylaştırma",t:"432 kitap 8 rafa eşit dizilirse her rafa 54 kitap düşer. Bir rafa 54 kitap sığıyorsa kaç raf gerekir? 432 ÷ 54 = 8. Gruptaki sayı da grup sayısı da bölmeyle bulunur."},
 {v:()=>svg(zemin("#e9f6ee")+yaz("130 kişi, her serviste 28 koltuk",160,24,15)+[0,1,2,3,4].map(i=>m1k(8+i*61.5,40,56,64,i>3?"#ffe1dc":"#fff",10)+emo("🚌",36+i*61.5,64,30)+yaz(i>3?"18":"28",36+i*61.5,97,16,i>3?"#d02c2c":"#1f6fae","middle",900)).join("")+yaz("130 ÷ 28: bölüm 4, kalan 18",160,130,15)+yaz("4 + 1 = 5 servis gerekir.",160,154,15,"#237a46")),b:"Kalanlar yolda kalmasın",t:"130 kişi 28 koltuklu servislerle taşınacak. 28 × 4 = 112, 18 kişi kalır. Onlar için bir servis daha gerekir, cevap 5 servistir. Kalan 0 olsaydı bölüm yeterdi, 1 eklemezdik."},
 {v:()=>M1G.defter([["250 ÷ 12: bölüm 20, kalan 10"],["Kaç dolu koli olur?","20 koli"],["Kaç yumurta artar?","10 yumurta"],["Hepsi için kaç koli gerekir?","21 koli"]],{b:"250 yumurta, 12'lik koliler"}),b:"Soruyu iyi dinle",t:"Aynı bölme, üç farklı soruya üç farklı cevap verir. Bazen bölüm, bazen kalan, bazen de bölümün bir fazlası istenir. Bu yüzden işlemden sonra soruyu yeniden oku."},
 {v:()=>M1G.defter([["5 defterin tutarı","90 TL"],["1 defterin fiyatı","90 ÷ 5 = 18"],["8 defterin tutarı","18 × 8 = 144","#237a46"]],{b:"Aynı defterden 8 tane kaç TL?"}),b:"Önce birini bul",t:"5 defter 90 TL ise 8 defter kaç TL eder? 5'ten 8'e doğrudan geçmek zor. Önce bölerek bir defterin fiyatını bul: 18 TL. Sonra 8 ile çarp: 144 TL."},
 {v:()=>M1G.defter([["Alınan kalemler","15 × 24 = 360"],["Ayrılan yedek","360 − 40 = 320"],["Sınıf başına","320 ÷ 16 = 20","#237a46"]],{b:"Üç işlemli problem"}),b:"Önce çarp, sonra böl",t:"Okula 24'lük 15 kutu kalem geldi. 40 kalem yedek ayrıldı. Kalanlar 16 sınıfa eşit dağıtıldı. Her sınıf kaç kalem aldı? Her adım bir sonrakine sayı hazırlar. Cevap 20."}],
 et:{tip:"grupla",y:"Cevap hangisi olur?",g:["Bölüm","Kalan","Bölüm + 1"],d:[["50 kişi, 4 kişilik masalar. Herkes oturacak. Kaç masa gerekir?",2,"Açıkta kalan 2 kişiye de masa gerekir."],["50 kurdele, bir pakete 4 tane. Kaç dolu paket olur?",0],["50 elma 4 kişiye eşit bölündü. Kaç elma arttı?",1],["75 litre su, 10 litrelik kaplar. Hepsini taşımak için kaç kap gerekir?",2],["75 cm ip, 10 cm'lik parçalar. Kaç tam parça çıkar?",0],["75 boncuk 10'arlı dizildi. Dizilemeyen kaç boncuk var?",1]]},
 et2:{tip:"kur",y:"Bölme gerektiren bir problem kur.",s:[["Ne paylaştırılsın?",["🌰 Ceviz","📘 Kitap","🎨 Boya kalemi"]],["Kaç paket var? (Her pakette 48 tane)",["3","5","10"]],["Kaç kişiye ya da yere?",["6","12","16"]]],son:(i,t)=>{const a=+t[1],b=+t[2],n=["ceviz","kitap","boya kalemi"][i[0]];return `<b>Problemin:</b> Her birinde 48 ${n} olan ${a} paket var. Bunlar ${b} gruba eşit dağıtılıyor. Her gruba kaç ${n} düşer?<br><b>Çözümü:</b> ${a} × 48 = ${a*48}, ${a*48} ÷ ${b} = ${a*48/b}.`}},
 et3:{tip:"alistir",y:"Problemi çöz. Soruyu iki kez oku.",u:["m1pk","m1pi"],n:4},
 q:[{s:"Bir çiftçi 864 yumurtayı 24'lük kolilere yerleştiriyor. Kaç koli dolar?",c:36,b:"koli",n:"864 ÷ 24 = 36. Kontrol: 36 × 24 = 864.",i:"86'da 24 kaç kez var? 24 × 3 = 72."},
 ["95 öğrenci 9 kişilik minibüslerle geziye gidecek. En az kaç minibüs gerekir?",["11","10","5"],"95 ÷ 9 işleminde bölüm 10, kalan 5. Kalan 5 öğrenci için bir minibüs daha gerekir."],
 ["4 kitabın toplam fiyatı 340 TL. Aynı kitaptan 7 tane kaç TL eder?",["595 TL","2380 TL","347 TL"],"340 ÷ 4 = 85, 85 × 7 = 595."]],
 oz:["Eşit paylaştırma ve eşit gruplara ayırma bölme ile çözülür.","Cevap bazen bölüm, bazen kalan, bazen bölümün bir fazlasıdır.","Çok adımlı problemde her adımın ne bulduğunu yazmak hatayı azaltır."],
 kel:[["eşit","Herkese aynı sayıda"],["yedek","Gerekirse kullanmak için ayrılan"]],
 ev:"Aile gezisi ya da sofra için bir problem kur: Kaç kişi var, bir masaya ya da araca kaç kişi sığar? Kalanı ne yapacağını anlat."},

{id:"m3.11",k:"M.4.1.5.7, M.4.1.5.8",e:"⚖️",t:"Terazinin iki kefesi",
 kart:[
 {v:()=>M1G.terazi("8 + 4","15 − 3",0,{b:"İki taraf da 12",alt:"8 + 4 = 15 − 3"}),b:"= işareti denge demektir",t:"Eşittir işareti \"sonuç geliyor\" demek değildir. Sol taraf ile sağ tarafın aynı değerde olduğunu söyler. 8 + 4 de 12, 15 − 3 de 12 eder. Terazi dengededir."},
 {v:()=>M1G.defter([["Eşitlik","8 + ? = 15 − 3"],["Belli olan taraf","15 − 3 = 12"],["Öteki taraf da 12 olmalı","8 + ? = 12"],["Gizli sayı","12 − 8 = 4","#237a46"]]),b:"Verilmeyen değeri bul",t:"Önce sayıları tam olan tarafı hesapla. Sağ taraf 12. Sol taraf da 12 olmalı, öyleyse 8'e 4 eklenir. Kontrol et: 8 + 4 = 12 ve 15 − 3 = 12."},
 {v:()=>M1G.defter([["6 × ? = 48 − 12"],["Can: 6 × 8 = 48, cevap 8","❌","#b3402e"],["Sağ tarafın tamamı","48 − 12 = 36"],["Doğru: 6 × 6 = 36, cevap 6","✅","#237a46"]]),b:"Yarım okuma tuzağı",t:"Can eşittirden sonra yalnız ilk sayıya baktı ve 8 dedi. Oysa sağ taraf 48 değil, 48 − 12, yani 36'dır. Bir tarafın tamamını hesaplamadan karar verme."},
 {v:()=>M1G.terazi("8 + 5","12 − 3",-1,{b:"Sol 13, sağ 9",alt:"8 + 5 ≠ 12 − 3"}),b:"≠ eşit değildir",t:"8 + 5 = 13, ama 12 − 3 = 9. İki taraf eşit değil. Aralarına ≠ işareti koyarız ve \"eşit değildir\" diye okuruz. Terazinin sol kefesi 4 daha ağır."},
 {v:()=>M1G.defter([["Sağa 4 ekle","12 − 3 + 4 = 13"],["Soldan 4 çıkar","8 + 5 − 4 = 9"],["Eksileni büyüt","8 + 5 = 16 − 3"],["Toplananı küçült","8 + 1 = 12 − 3"]],{b:"Dengeyi kurmanın yolları"}),b:"Terazi nasıl dengelenir?",t:"Fark 13 − 9 = 4. Hafif tarafa 4 ekleyebilir ya da ağır taraftan 4 çıkarabilirsin. Sayılardan birini değiştirmek de olur. Doğru yol bir tane değildir, denge kurulsun yeter."}],
 et:{tip:"grupla",y:"Araya hangi işaret gelir?",g:["= eşittir","≠ eşit değildir"],d:[["7 + 9 ile 20 − 4",0,"İkisi de 16."],["5 × 6 ile 40 − 15",1,"30 ve 25."],["36 ÷ 4 ile 3 + 6",0],["18 + 7 ile 5 × 5",0],["50 ÷ 5 ile 20 − 9",1,"10 ve 11."],["100 − 40 ile 6 × 9",1,"60 ve 54."]]},
 et2:{tip:"alistir",y:"Gizli sayıyı bul, dengeyi kur.",u:["m1esit"],n:5},
 q:[{s:"25 + ? = 60 − 15 eşitliğinde soru işareti yerine hangi sayı gelir?",c:20,n:"60 − 15 = 45. 25 + 20 = 45.",i:"Önce sağ tarafı hesapla."},
 ["9 + 6 ≠ 20 − 8. Bu iki ifadeyi eşitlemek için ne yapılabilir?",["Sağ tarafa 3 eklenir","Sağ taraftan 3 çıkarılır","Sol tarafa 3 eklenir"],"Sol 15, sağ 12. Hafif olan sağ tarafa 3 eklenirse ikisi de 15 olur."],
 ["Hangi eşitlik doğrudur?",["4 × 9 = 30 + 6","5 + 8 = 13 + 2","48 ÷ 6 = 10 − 3"],"4 × 9 = 36, 30 + 6 = 36. Ötekilerde sol 13, sağ 15 ve sol 8, sağ 7."]],
 oz:["= işareti iki tarafın aynı değerde olduğunu gösterir.","Verilmeyen değer için önce tam olan taraf hesaplanır.","İki taraf farklıysa ≠ yazılır. Fark kadar ekleyerek ya da çıkararak denge kurulur."],
 kel:[["denge","İki tarafın aynı ağırlıkta ya da değerde olması"],["eşit değildir","≠ işaretinin okunuşu"]],
 ev:"Bir askının iki ucuna eşit poşet as, terazi yap. Bir tarafa mandal ekleyince ne oluyor? Dengeyi iki farklı yolla yeniden kur."}
]);

// ---------- pekiştirme: 2 kolay, 2 düşündüren, 1 yazmalı ----------
const MAT_P1=m1fmt({
"m1.1":[
 {s:"\"Yirmi üç bin yedi yüz on beş\" sayısını rakamla yaz.",c:23715,n:"Binler bölüğü 23, birler bölüğü 715. Sayı 23 715.",z:1,i:"Önce \"bin\" sözcüğünden öncesini yaz."},
 ["6018 nasıl okunur?",["Altı bin on sekiz","Altı bin yüz seksen","Altı yüz on sekiz"],"Binler bölüğü 6, birler bölüğü 018. Yüzler basamağı 0, okunmaz.",1],
 {s:"\"Dört yüz beş bin altmış\" sayısını rakamla yaz.",c:405060,n:"Binler bölüğü 405, birler bölüğü 060. Sayı 405 060.",z:2,i:"Birler bölüğünü üç rakamla yazdın mı?"},
 ["Tabloya bak. Hangi satırda okunuş yanlış yazılmış?",["3. satır","1. satır","2. satır","4. satır"],"91 007 doksan bir bin yedi diye okunur. Doksan bir bin yetmiş ise 91 070'tir.",2,[["Satır","Sayı","Okunuş"],["1","14 200","on dört bin iki yüz"],["2","1080","bin seksen"],["3","91 007","doksan bir bin yetmiş"],["4","300 003","üç yüz bin üç"]]],
 {y:"Baran, \"elli iki bin dokuz\" sayısını 529 diye yazdı. Baran'a hatasını nasıl anlatırsın?",c:"529 beş yüz yirmi dokuzdur. Binler bölüğüne 52 yazılır. Birler bölüğünde yalnız 9 var ama bu bölük üç rakamlı olmalı, 009 yazılır. Doğrusu 52 009.",ol:["Sayıyı iki bölüğe ayırmayı anlattım","Boş basamaklara 0 gerektiğini yazdım","Doğru sayıyı, 52 009'u yazdım"]}],
"m1.2":[
 {s:"4600, 4700, 4800, ? Yüzer sayıyoruz. Soru işaretinin yerine hangi sayı gelir?",c:4900,n:"4800 + 100 = 4900.",z:1,i:"Yüzler basamağı bir artar."},
 {s:"Biner sayıyoruz: 6000, 7000, 8000, 9000, ? Sıradaki sayı kaçtır?",c:10000,n:"9000 + 1000 = 10 000.",z:1,i:"9 binliğe 1 binlik daha ekle."},
 {s:"3750'den başlayıp ileri doğru yüzer sayıyorsun. 4 adım sonra hangi sayıya gelirsin?",c:4150,n:"3850, 3950, 4050, 4150.",z:2,i:"3950'den sonra binler basamağı değişir."},
 ["Duru yüzer sayarken şöyle dedi: 8700, 8800, 8900, 8910. Hatası nedir?",["Son adımda 100 yerine 10 ekledi","Yüzer değil biner saydı","8800'ü söylememesi gerekirdi","Geriye doğru saydı"],"8900 + 100 = 9000 olmalıydı.",2],
 {y:"10 000 lirayı yalnız 100 liralıklarla ödesen kaç tane gerekir? Nasıl bulduğunu yaz.",c:"100 tane gerekir. 10 tane 100 lira 1000 lira eder. 10 000'de 10 tane 1000 var. 10 kere 10, 100 eder.",ol:["100 tane gerektiğini buldum","10 yüzlüğün 1 binlik ettiğini kullandım","Nasıl bulduğumu anlattım"]}],
"m1.3":[
 {s:"27 614 sayısında 7 rakamının basamak değeri kaçtır?",c:7000,n:"4 birler, 1 onlar, 6 yüzler, 7 binler basamağında. Basamak değeri 7000.",z:1,i:"Sağdan sola say: 4 birler, 1 onlar..."},
 {s:"80 000 + 5000 + 300 + 9 hangi sayıdır?",c:85309,n:"Onluk yok, onlar basamağına 0 yazılır: 85 309.",z:1,i:"Hangi basamak hiç söylenmemiş?"},
 {s:"26 365 sayısındaki iki 6'nın basamak değerleri arasındaki fark kaçtır?",c:5940,n:"Soldaki 6'nın basamak değeri 6000, sağdakinin 60. 6000 − 60 = 5940.",z:2,i:"Önce iki 6'nın basamak değerini ayrı ayrı yaz."},
 ["Beş basamaklı bir sayının birler bölüğü 407, binler bölüğünde 1 on binlik ve 6 binlik var. Bu sayı hangisidir?",["16 407","61 407","16 047","407 016"],"Binler bölüğü 16, birler bölüğü 407.",2],
 {y:"\"5055 sayısındaki bütün 5'ler aynı değerdedir.\" Bu düşünce doğru mu? Açıkla.",c:"Doğru değil. Soldaki 5 binler basamağında ve 5000 eder. Onlar basamağındaki 5, 50 eder. Birler basamağındaki 5 ise 5 eder. Rakam aynı ama yeri farklıdır.",ol:["Doğru olmadığını söyledim","5000, 50 ve 5 değerlerini yazdım","Değerin yere göre değiştiğini açıkladım"]}],
"m1.4":[
 {s:"634 sayısını en yakın onluğa yuvarla.",c:630,n:"Birler basamağı 4, 5'ten küçük. Sonuç 630.",z:1,i:"Birler basamağına bak."},
 {s:"8251 sayısını en yakın yüzlüğe yuvarla.",c:8300,n:"Onlar basamağı 5, yukarı yuvarlanır. Sonuç 8300.",z:1,i:"Onlar basamağına bak."},
 {s:"En yakın onluğa yuvarlanınca 470 olan en küçük doğal sayı kaçtır?",c:465,n:"465, 466, 467, 468, 469, 470, 471, 472, 473 ve 474 sayıları 470'e yuvarlanır. En küçüğü 465.",z:2,i:"464 hangi onluğa yuvarlanır? 465?"},
 ["Tabloya bak. Yüzlüğe yuvarlanınca hangi iki köyün nüfusu aynı olur?",["Çamlı ile Dereköy","Çamlı ile Yayla","Dereköy ile Taşlı","Yayla ile Taşlı"],"1362 → 1400, 1438 → 1400, 1451 → 1500, 1349 → 1300.",2,[["Köy","Nüfus"],["Çamlı","1362"],["Dereköy","1438"],["Yayla","1451"],["Taşlı","1349"]]],
 {y:"Ece 2349 sayısını en yakın yüzlüğe yuvarlarken 2400 buldu. Nerede yanılmış olabilir? Doğrusunu yaz.",c:"Ece önce 2349'u 2350 yapmış, sonra 2400'e yuvarlamış olabilir. Yalnız onlar basamağına bakmalıydı. Onlar basamağı 4 olduğu için sonuç 2300 olur.",ol:["İki kez yuvarlamış olabileceğini yazdım","Onlar basamağına bakılacağını yazdım","Doğru sonucu, 2300'ü yazdım"]}],
"m1.5":[
 ["Hangi sayı 70 000'den büyüktür?",["70 010","69 999","7999"],"70 010'da 70 000'den 10 fazla var.",1],
 {s:"5, 0, 8 ve 3 rakamlarını birer kez kullanarak yazılabilecek en büyük dört basamaklı sayı kaçtır?",c:8530,n:"En büyük rakam en sola yazılır: 8, 5, 3, 0. Sayı 8530.",z:1,i:"Binler basamağına en büyük rakamı koy."},
 {s:"5, 0, 8 ve 3 rakamlarını birer kez kullanarak yazılabilecek en küçük dört basamaklı sayı kaçtır?",c:3058,n:"Sayı 0 ile başlayamaz. En sola 3, sonra 0, 5, 8 yazılır: 3058.",z:2,i:"0 en sola gelirse sayı dört basamaklı olmaz."},
 ["Tabloya bak. Nüfusu en az olan ilçeden en çok olana doğru sıralama hangisidir?",["Gül, Çınar, Pınar, Bağ","Çınar, Gül, Pınar, Bağ","Bağ, Pınar, Çınar, Gül","Gül, Pınar, Çınar, Bağ"],"99 870 < 104 520 < 105 420 < 150 024. Beş basamaklı sayı en küçüğüdür.",2,[["İlçe","Nüfus"],["Çınar","104 520"],["Bağ","150 024"],["Gül","99 870"],["Pınar","105 420"]]],
 {y:"\"99 998, 100 001'den büyüktür. Çünkü 9, 1'den büyüktür.\" diyen arkadaşına ne dersin?",c:"Önce basamak sayısına bakmalısın. 99 998 beş basamaklı, 100 001 altı basamaklı. Basamağı çok olan daha büyüktür. Rakamlara, basamak sayıları eşitse bakarız.",ol:["Basamak sayılarını karşılaştırdım","Hangisinin büyük olduğunu yazdım","Rakamlara ne zaman bakıldığını açıkladım"]}],
"m1.6":[
 {s:"7, 16, 25, 34, ? Örüntüde soru işaretinin yerine hangi sayı gelir?",c:43,n:"Her adımda 9 artıyor. 34 + 9 = 43.",z:1,i:"16 − 7 farkını bul."},
 {s:"120, 108, 96, ?, 72 Örüntüdeki eksik sayı kaçtır?",c:84,n:"Her adımda 12 azalıyor. 96 − 12 = 84, 84 − 12 = 72.",z:1,i:"120 − 108 farkını bul."},
 {s:"Bir örüntü 6'dan başlıyor ve her adımda 5 artıyor. 1. adımdaki sayı 6 ise 9. adımdaki sayı kaçtır?",c:46,n:"9. adıma kadar 8 kez 5 eklenir: 8 × 5 = 40, 6 + 40 = 46.",z:2,i:"1. adımdan 9. adıma kaç kez ekleme yapılır?"},
 ["Tabloya bak. Kural hep aynı. 7. adımda kaç boncuk olur?",["31","27","28","35"],"Her adımda 4 artıyor. 5. adım 23, 6. adım 27, 7. adım 31.",2,[["Adım","1","2","3","4"],["Boncuk","7","11","15","19"]]],
 {y:"Kendi örüntünü kur. İlk beş sayısını yaz ve kuralını açıkla.",c:"50, 44, 38, 32, 26. Kuralım: 50'den başla, her adımda 6 azalt.",ol:["Beş sayı yazdım","Her adımda aynı miktarda değişti","Kuralı ve başlangıç sayısını yazdım"]}],
"m1.7":[
 {s:"4365 + 2718 = ?",c:7083,n:"4365 + 2718 = 7083.",z:1,i:"5 + 8 = 13. Elde 1'i onlara ekle."},
 {s:"5907 + 86 = ?",c:5993,n:"5907 + 86 = 5993. 86'nın 6'sı 7'nin altına yazılır.",z:1,i:"86'yı sağa yaslayarak alt alta yaz."},
 {s:"Hangi sayıdan 1450 çıkarılınca 2875 kalır?",c:4325,n:"Çıkarılanı geri koyarız: 2875 + 1450 = 4325.",z:2,i:"Çıkanı geri eklersen başa dönersin."},
 ["Kerem'in işlemine bak. Hangi hatayı yapmış?",["Yüzlere geçen eldeyi eklememiş","Sayıları alt alta yanlış yazmış","Onlara geçen eldeyi eklememiş","Toplamak yerine çıkarmış"],"5 + 7 = 12, elde 1. 7 + 5 + 1 = 13, elde 1. Yüzlerde 2 + 3 + 1 = 6 olmalıydı. Doğrusu 4275 + 1357 = 5632.",2,null,()=>M1G.tek(M1G.topla(4275,1357,200,42,{elde:0,sonuc:5532}),116)],
 {y:"4586 + 1739 işlemini yaparken eldeleri nasıl kullandığını sırayla anlat.",c:"6 + 9 = 15, 5 yazdım, elde 1. 8 + 3 + 1 = 12, 2 yazdım, elde 1. 5 + 7 + 1 = 13, 3 yazdım, elde 1. 4 + 1 + 1 = 6. Sonuç 6325.",ol:["Birlerden başladım","Eldeleri tek tek yazdım","Sonucu 6325 buldum"]}],
"m1.8":[
 {s:"8465 − 3127 = ?",c:5338,n:"8465 − 3127 = 5338. 5'ten 7 çıkmaz, bir onluk bozulur.",z:1,i:"5'ten 7 çıkmaz. Bir onluk boz."},
 {s:"6000 − 2450 = ?",c:3550,n:"6000 − 2450 = 3550. Kontrol: 3550 + 2450 = 6000.",z:1,i:"Yüzlerde ve onlarda sıfır var. Binlikten bir tane boz."},
 {s:"Bir çıkarma işleminde fark 1685, çıkan 2340. Eksilen kaçtır?",c:4025,n:"Eksilen = fark + çıkan. 1685 + 2340 = 4025.",z:2,i:"Fark ile çıkanı toplarsan başa dönersin."},
 ["Zeynep'in işlemine bak. Sonuç neden yanlış?",["Onluk bozmuş ama onlar basamağını azaltmamış","Sayıları yanlış hizalamış","Üstteki yerine alttaki sayıdan çıkarmış","Birler basamağında bozma yapmamış"],"Birlerde 12 − 5 = 7 doğru. Ama onlarda 8 yerine 7 kalmıştı: 7 − 3 = 4. Doğrusu 7382 − 2135 = 5247.",2,null,()=>M1G.tek(M1G.cikar(7382,2135,200,42,{boz:0,sonuc:5257}),116)],
 {y:"7004 − 1258 işleminde sıfırlar varken nasıl onluk bozarsın? Adımlarını yaz.",c:"4'ten 8 çıkmaz. Onlarda ve yüzlerde bozacak bir şey yok. Binlikten bir tane bozarım, 6 kalır. Yüzler ve onlar 9, birler 14 olur. Sonuç 5746.",ol:["Binlikten bozduğumu yazdım","Sıfırların 9 olduğunu yazdım","Sonucu 5746 buldum"]}],
"m1.9":[
 {s:"Zihninden çıkar: 978 − 60 = ?",c:918,n:"7 onluktan 6 onluk çıktı, 1 onluk kaldı: 918.",z:1,i:"Yalnız onlar basamağına bak."},
 {s:"Zihninden çıkar: 845 − 600 = ?",c:245,n:"8 yüzlükten 6 yüzlük çıktı: 245.",z:1,i:"Yalnız yüzler basamağı değişir."},
 {s:"715 − 80 işlemini zihninden yap. Sonuç kaçtır?",c:635,n:"100 çıkar: 715 − 100 = 615. 20 fazla çıkardın, geri ekle: 615 + 20 = 635.",z:2,i:"80 yerine 100 çıkarırsan kaç fazla çıkarmış olursun?"},
 ["Umut 460 − 90 işlemini yapmak için 100 çıkardı ve 360 buldu. Şimdi ne yapmalı?",["10 eklemeli","10 çıkarmalı","90 eklemeli","Başka bir şey yapmamalı"],"10 fazla çıkardı, geri vermeli: 360 + 10 = 370.",2],
 {y:"520 − 70 işlemini zihninden nasıl yaparsın? Yolunu yaz.",c:"70'i 20 ve 50 diye ayırırım. 520 − 20 = 500, 500 − 50 = 450.",ol:["Sayıyı parçaladım ya da yuvarladım","Adımlarımı yazdım","Sonucu 450 buldum"]}],
"m2.1":[
 {s:"3890 + 2115 toplamını sayıları en yakın yüzlüğe yuvarlayarak tahmin et.",c:6000,n:"3890 → 3900, 2115 → 2100. 3900 + 2100 = 6000. İşlem sonucu 6005.",z:1,i:"Yüzlüğe yuvarlarken onlar basamağına bak."},
 {s:"874 − 319 farkını sayıları en yakın onluğa yuvarlayarak tahmin et.",c:550,n:"874 → 870, 319 → 320. 870 − 320 = 550. İşlem sonucu 555.",z:1,i:"Birler basamaklarına bakarak yuvarla."},
 {s:"4180 + 2730 toplamını en yakın yüzlüğe yuvarlayarak tahmin et. Tahminin ile işlem sonucu arasındaki fark kaçtır?",c:10,n:"Tahmin 4200 + 2700 = 6900. İşlem sonucu 4180 + 2730 = 6910. Fark 6910 − 6900 = 10.",z:2,i:"Üç iş var: tahmin et, hesapla, farkı bul."},
 ["Tabloya bak. Kimin sonucu tahminine göre kesinlikle kontrol edilmeli?",["Ali'nin","Nehir'in","Yusuf'un","Defne'nin"],"Ali'nin tahmini 5000, sonucu 6980. Arada yaklaşık 2000 fark var. Ötekilerde fark en çok 30.",2,[["Kim","Tahmin","Sonuç"],["Nehir","6000","6012"],["Ali","5000","6980"],["Yusuf","2300","2287"],["Defne","4100","4070"]]],
 {y:"Günlük hayatta kesin sonuç yerine tahminin yettiği bir durum yaz. Nedenini açıkla.",c:"Markette param yeter mi diye bakarken tahmin yeter. Fiyatları yuvarlayıp çabucak toplarım. Kuruşu kuruşuna bilmem gerekmez.",ol:["Bir durum yazdım","Neden tahminin yettiğini açıkladım","Nasıl tahmin edeceğimi yazdım"]}],
"m2.2":[
 {s:"Zihninden topla: 4125 + 700 = ?",c:4825,n:"1 yüzlük + 7 yüzlük = 8 yüzlük: 4825.",z:1,i:"Yüzler basamağındaki 1'e 7 ekle."},
 {s:"Zihninden topla: 2068 + 5000 = ?",c:7068,n:"2 binlik + 5 binlik = 7 binlik: 7068.",z:1,i:"Yalnız binler basamağı değişir."},
 {s:"3940 + 800 işlemini zihninden yap. Sonuç kaçtır?",c:4740,n:"39 yüzlük + 8 yüzlük = 47 yüzlük, yanına 40: 4740.",z:2,i:"39 yüzlük var. 8 yüzlük daha ekle."},
 ["Azra 6750 + 900 işlemini akıldan yapmak için 1000 ekledi. Doğru sonuca nasıl ulaşır?",["7750'den 100 çıkararak","7750'ye 100 ekleyerek","7750'den 900 çıkararak","7750'yi olduğu gibi bırakarak"],"1000 eklemek, 900'den 100 fazla eklemektir. 7750 − 100 = 7650.",2],
 {y:"1850 + 400 işlemini zihninden iki farklı yoldan yap. Yollarını yaz.",c:"Birinci yol: 1850 + 200 = 2050, 2050 + 200 = 2250. İkinci yol: 18 yüzlük + 4 yüzlük = 22 yüzlük, yanına 50 koyarım, 2250.",ol:["İki farklı yol yazdım","Her adımı gösterdim","İki yolda da 2250 buldum"]}],
"m2.3":[
 {s:"Bir çiftlikte 1365 tavuk ve 870 hindi var. Toplam kaç hayvan var?",c:2235,b:"hayvan",n:"1365 + 870 = 2235.",z:1,i:"Toplam sorulursa iki sayı birleştirilir. Basamakları alt alta hizala."},
 {s:"Ada pazartesi 45 sayfa okudu. Salı, pazartesiden 15 sayfa fazla okudu. İki günde kaç sayfa okudu?",c:105,b:"sayfa",n:"Salı: 45 + 15 = 60. Toplam: 45 + 60 = 105.",z:1,i:"Önce salı günü okuduğunu bul."},
 {s:"Tabloya bak. Mavi takımın toplam puanı kaçtır?",c:3480,b:"puan",n:"1150 + 980 = 2130, 2130 + 1350 = 3480.",z:2,i:"Yalnız mavi takımın satırına bak.",tb:[["Takım","1. gün","2. gün","3. gün"],["Kırmızı","1240","860","1190"],["Mavi","1150","980","1350"]]},
 ["Müzeye mayısta 2350 kişi geldi. Haziranda mayıstan 450 fazla, temmuzda hazirandan 300 fazla kişi geldi. Temmuzda kaç kişi geldi?",["3100","2650","2800","8250"],"Haziran: 2350 + 450 = 2800. Temmuz: 2800 + 300 = 3100. Üç ayın toplamı sorulmuyor.",2],
 {y:"\"2400\" ve \"650 fazla\" ifadelerini kullanarak iki toplama işlemiyle çözülen bir problem yaz. Sonra çöz.",c:"Bir bahçeden bu yıl 2400 kilogram elma toplandı. Armut, elmadan 650 kilogram fazla. Toplam kaç kilogram meyve toplandı? 2400 + 650 = 3050, 2400 + 3050 = 5450 kilogram.",ol:["Problemimde olay ve soru var","İki toplama işlemi gerekiyor","Çözümünü yaptım ve kontrol ettim"]}],
"m2.4":[
 {s:"2500 biletin 1840 tanesi satıldı. Kaç bilet kaldı?",c:660,b:"bilet",n:"2500 − 1840 = 660.",z:1,i:"Bütünden satılanları çıkar."},
 {s:"Defne'nin 128 boncuğu var. Can'ın boncukları Defne'ninkinden 35 az. Can'ın kaç boncuğu var?",c:93,b:"boncuk",n:"128 − 35 = 93.",z:1,i:"Can'ınki daha mı çok, daha mı az?"},
 {s:"Bir kamyon 3600 kilogram yükle yola çıktı. Birinci durakta 1250 kilogram indirdi, ikinci durakta 400 kilogram aldı. Üçüncü durakta 900 kilogram indirdi. Kamyonda kaç kilogram yük kaldı?",c:1850,b:"kg",n:"3600 − 1250 = 2350, 2350 + 400 = 2750, 2750 − 900 = 1850.",z:2,i:"Durakları sırayla izle. Alınca ekle, indirince çıkar."},
 ["Kitaplıktaki 1420 kitabın 560'ı masal, 385'i bilim kitabı, kalanı romandır. Roman sayısını hangi işlemler bulur?",["560 + 385 = 945, 1420 − 945 = 475","560 − 385 = 175, 1420 − 175 = 1245","1420 + 560 = 1980, 1980 − 385 = 1595","1420 − 560 = 860"],"Masal ve bilim kitapları toplanır, bütünden çıkarılır. Son yolda bilim kitapları unutulmuş.",2],
 {y:"\"Yusuf'un 640 TL'si var. Bu, Ece'nin parasından 90 TL fazla.\" Bu bilgiyle bir soru yaz ve çöz.",c:"İkisinin toplam kaç TL'si var? Ece'nin parası 640 − 90 = 550 TL. Toplam 640 + 550 = 1190 TL.",ol:["Verilen bilgiye uygun bir soru yazdım","Ece'nin parasını 550 TL buldum","Sorumu işlemle çözdüm"]}],
"m3.1":[
 {s:"213 × 32 = ?",c:6816,n:"213 × 2 = 426, 213 × 30 = 6390. 426 + 6390 = 6816.",z:1,i:"Önce 2 ile, sonra 30 ile çarp."},
 {s:"146 × 25 = ?",c:3650,n:"146 × 5 = 730, 146 × 20 = 2920. 730 + 2920 = 3650.",z:1,i:"146 × 5 işleminde eldeleri unutma."},
 {s:"405 × 36 işleminin sonucu kaçtır?",c:14580,n:"405 × 6 = 2430, 405 × 30 = 12 150. 2430 + 12 150 = 14 580.",z:2,i:"5 × 6 = 30. 0 yaz, elde 3'ü ortadaki 0'ın çarpımına ekle."},
 ["Emir'in işlemine bak. Hangi hatayı yapmış?",["İkinci satırı bir basamak kaydırmamış","Birinci satırda eldeyi unutmuş","İki satırı toplamamış","2 ile çarpmak yerine toplamış"],"2 onlukla çarpınca 312 × 20 = 6240 olur. 1248 + 6240 = 7488.",2,null,()=>M1G.tek(M1G.carp(312,24,200,38,{p2:624,sonuc:1872}),166)],
 {y:"134 × 26 işlemini 26'yı parçalayarak nasıl yaparsın? Adımlarını yaz.",c:"26'yı 20 ve 6 diye ayırırım. 134 × 6 = 804, 134 × 20 = 2680. 804 + 2680 = 3484.",ol:["26'yı onluk ve birlik diye ayırdım","İki çarpmayı da yazdım","Sonucu 3484 buldum"]}],
"m3.2":[
 {s:"(3 × 4) × 5 = ?",c:60,n:"Önce parantez: 3 × 4 = 12, 12 × 5 = 60.",z:1,i:"Önce parantezin içini yap."},
 {s:"6 × (9 × 5) = (6 × ?) × 5. Soru işareti yerine hangi sayı gelir?",c:9,n:"İki tarafta da 6, 9 ve 5 çarpılıyor.",z:1,i:"Sol taraftaki üç sayıya bak. Sağda hangisi eksik?"},
 {s:"4 × 17 × 25 işlemini en kolay sırayla yap. Sonuç kaçtır?",c:1700,n:"4 × 25 = 100, 100 × 17 = 1700.",z:2,i:"4 ile hangi sayıyı çarparsan 100 olur?"},
 ["Hangi işlemin sonucu ötekilerden farklıdır?",["(8 × 5) + 2","(8 × 5) × 2","8 × (5 × 2)","(2 × 8) × 5"],"Üç işlemde 8, 5 ve 2 çarpılıyor, sonuç 80. (8 × 5) + 2 = 42.",2],
 {y:"5 × 13 × 2 işleminde neden önce 5 ile 2'yi çarpmak kolaydır? Açıkla.",c:"5 × 2 = 10 eder. 10 ile çarpmak çok kolaydır: 10 × 13 = 130. Sıra değişince sonuç değişmediği için bunu yapabiliriz.",ol:["5 × 2 = 10 olduğunu yazdım","Sıranın sonucu değiştirmediğini yazdım","Sonucu 130 buldum"]}],
"m3.3":[
 {s:"583 × 1000 = ?",c:583000,n:"Sağına üç sıfır yazılır: 583 000.",z:1,i:"1000'in kaç sıfırı var?"},
 {s:"46 × 5 işlemini kısa yoldan yap. Sonuç kaçtır?",c:230,n:"46 × 10 = 460, yarısı 230.",z:1,i:"10 ile çarp, yarısını al."},
 {s:"36 × 25 işlemini kısa yoldan yap. Sonuç kaçtır?",c:900,n:"36 × 100 = 3600, 3600 ÷ 4 = 900.",z:2,i:"100 ile çarp, sonra 4'e böl."},
 ["Mert 60 × 500 işlemini 3000 buldu. Nerede yanıldı?",["Sıfırlardan birini yazmadı","6 × 5 işlemini yanlış yaptı","Bir sıfır fazla yazdı","6 ile 5'i çarpmak yerine topladı"],"6 × 5 = 30. 60'ta bir, 500'de iki sıfır var. 30'un yanına üç sıfır: 30 000.",2],
 {y:"Arkadaşın 28 × 50 işlemini akıldan yapamıyor. Ona kısa yolu nasıl anlatırsın?",c:"50, 100'ün yarısıdır. Önce 28'i 100 ile çarp, 2800 olur. Sonra yarısını al, 1400 olur.",ol:["50'nin 100'ün yarısı olduğunu yazdım","Önce 100 ile çarpmayı anlattım","Sonucu 1400 buldum"]}],
"m3.4":[
 {s:"58 × 6 işleminde 58'i en yakın onluğa yuvarla ve çarpımı tahmin et.",c:360,n:"58 → 60, 60 × 6 = 360. İşlem sonucu 58 × 6 = 348.",z:1,i:"58'in en yakın onluğu kaç?"},
 ["43'ü en yakın onluğa yuvarlayarak 43 × 9 işlemini tahmin edelim. Hangisi doğrudur?",["40 × 9 = 360","50 × 9 = 450","43 × 10 = 430"],"43'ün en yakın onluğu 40. İşlem sonucu 387.",1],
 {s:"29 × 8 çarpımını tahmin et, sonra hesapla. Tahmin ile işlem sonucu arasındaki fark kaçtır?",c:8,n:"Tahmin 30 × 8 = 240. İşlem sonucu 29 × 8 = 232. Fark 240 − 232 = 8.",z:2,i:"29'u 30 say. Bir tane 8 fazla almış olursun."},
 ["Tabloya bak. Hangi satırdaki işlem sonucu büyük olasılıkla yanlıştır?",["3. satır","1. satır","2. satır","4. satır"],"71 → 70, 70 × 6 = 420. 4206 bunun yaklaşık on katı. Doğrusu 71 × 6 = 426.",2,[["Satır","İşlem","Bulunan sonuç"],["1","38 × 5","190"],["2","62 × 7","434"],["3","71 × 6","4206"],["4","89 × 3","267"]]],
 {y:"34 × 6 işleminin tahmini, işlem sonucundan büyük mü çıkar, küçük mü? Hesaplamadan açıkla, sonra kontrol et.",c:"34'ü 30'a yuvarlarım. Sayı küçüldüğü için tahmin de küçük çıkar. 30 × 6 = 180, 34 × 6 = 204. Evet, 180 daha küçük.",ol:["34'ü 30'a yuvarladım","Tahminin küçük çıkacağını söyledim","İki sonucu da hesaplayıp karşılaştırdım"]}],
"m3.5":[
 {s:"Bir sinema salonunda 24 sıra, her sırada 18 koltuk var. Salonda kaç koltuk var?",c:432,b:"koltuk",n:"24 × 18 = 432. 24 × 8 = 192, 24 × 10 = 240, 192 + 240 = 432.",z:1,i:"24 × 10 ile 24 × 8'i topla."},
 {s:"Tanesi 65 TL olan 8 fidan alan bir okul kaç TL öder?",c:520,b:"TL",n:"65 × 8 = 520.",z:1,i:"8 tane eşit fiyat var. Parçalayabilirsin: 60 × 8 ve 5 × 8."},
 {s:"Fiyatlara bak. 12 defter ve 5 cetvel alan kaç TL öder?",c:665,b:"TL",n:"12 × 45 = 540, 5 × 25 = 125, 540 + 125 = 665.",z:2,i:"Defterlerin ve cetvellerin tutarını ayrı bul.",g:()=>M1G.fiyat([["📓","Defter","45 TL"],["✏️","Kalem","18 TL"],["📏","Cetvel","25 TL"]])},
 ["Nehir hafta içi 5 günün her birinde 15 dakika, hafta sonu 2 günün her birinde 30 dakika kitap okuyor. Bir haftada toplam kaç dakika okur?",["135","105","210","45"],"5 × 15 = 75, 2 × 30 = 60, 75 + 60 = 135.",2],
 {y:"\"25 × 16\" işlemiyle çözülen bir problem yaz. Çözümünü de ekle.",c:"Bir okulda 16 sınıf var. Her sınıfa 25 kitap verildi. Toplam kaç kitap verildi? 25 × 16 = 400 kitap.",ol:["Eşit gruplar kullandım","Sorum çarpma gerektiriyor","25 × 16 = 400 sonucunu buldum"]}],
"m3.6":[
 {s:"875 ÷ 7 = ?",c:125,n:"875 ÷ 7 = 125. Kontrol: 125 × 7 = 875.",z:1,i:"8'de 7 bir kez var, 1 kalır. 7'yi indir."},
 {s:"4936 ÷ 4 = ?",c:1234,n:"4936 ÷ 4 = 1234. Kontrol: 1234 × 4 = 4936.",z:1,i:"Tek tek ilerle: 4'te 4 kaç kez var? Sonra 9'u indir."},
 {s:"5427 ÷ 9 işleminin bölümü kaçtır?",c:603,n:"54'te 9 altı kez var. 2'de 9 yok, bölüme 0 yazılır. 27'de 9 üç kez var. 603 × 9 = 5427.",z:2,i:"2'yi indirince 9 sığmıyor. Bölüme ne yazmalısın?"},
 ["Bir sayının 6'ya bölümünden kalan en çok kaç olabilir?",["5","6","1","0"],"Kalan bölenden küçük olmalı. 6'dan küçük en büyük doğal sayı 5'tir.",2],
 {y:"Azra 618 ÷ 3 işlemini 26 buldu. Bölmeyi yeniden yapmadan sonucun yanlış olduğunu nasıl anlarsın?",c:"6, 3'ten küçük değil. Bölüm üç basamaklı olmalı ama 26 iki basamaklı. Çarparak da görebilirim: 26 × 3 = 78, 618 değil. Doğrusu 206.",ol:["Bölümün basamak sayısına baktım","Çarparak kontrol etmeyi yazdım","Doğru sonucun 206 olduğunu ekledim"]}],
"m3.7":[
 {s:"384 ÷ 12 = ?",c:32,n:"38'de 12 üç kez var, 2 kalır. 24'te 12 iki kez var. 32 × 12 = 384.",z:1,i:"12 × 3 = 36."},
 {s:"Bölme yapmadan söyle: 736 ÷ 23 işleminin bölümü kaç basamaklıdır?",c:2,n:"73, 23'ten büyük. Bölüm iki basamaklı: 32.",z:1,i:"İlk iki rakamda 23 var mı?"},
 {s:"750 ÷ 36 işleminde kalan kaçtır?",c:30,n:"75'te 36 iki kez var, 3 kalır. 30'da 36 yok, bölüme 0 yazılır. Bölüm 20, kalan 30. 20 × 36 = 720, 720 + 30 = 750.",z:2,i:"0'ı indirince 30 oldu. 30'da 36 var mı?"},
 ["Umut 598 ÷ 26 işlemini 203 buldu. Bu sonuç neden doğru olamaz?",["Bölüm iki basamaklı olmalı","Kalan 26 olmalı","598 tek sayı değil","Bölüm bölünenden büyük"],"59'da 26 var. İlk iki rakamla başladığımız için bölüm iki basamaklı olur. Doğrusu 23.",2],
 {y:"645 ÷ 15 işlemini nasıl yaptığını adım adım yaz ve çarparak kontrol et.",c:"64'te 15 dört kez var, 60. 4 kalır. 5'i indiririm, 45 olur. 45'te 15 üç kez var, kalan 0. Bölüm 43. Kontrol: 43 × 15 = 645.",ol:["64'ten başladığımı yazdım","Bölümü 43 buldum","Çarparak kontrol ettim"]}],
"m3.8":[
 {s:"Zihninden böl: 27 000 ÷ 1000 = ?",c:27,n:"1000'de üç sıfır var, üç sıfır silinir: 27.",z:1,i:"1000'in kaç sıfırı varsa o kadar sıfır sil."},
 {s:"Zihninden böl: 90 000 ÷ 100 = ?",c:900,n:"İki sıfır silinir: 900. Kontrol: 900 × 100 = 90 000.",z:1,i:"Bölendeki sıfırları say."},
 {s:"? ÷ 100 = 560. Soru işareti yerine hangi sayı gelir?",c:56000,n:"560 × 100 = 56 000.",z:2,i:"Tersini yap. Bölmenin tersi çarpmadır."},
 ["Tabloya bak. Tahminine göre hangi bölümün yanlış olduğu bellidir?",["Kerem'in","Ada'nın","Ece'nin","Baran'ın"],"798 ÷ 4 yaklaşık 800 ÷ 4 = 200 olmalı. 24, 200'e çok uzak.",2,[["Kim","İşlem","Bulduğu bölüm"],["Ada","594 ÷ 6","99"],["Kerem","798 ÷ 4","24, kalan 2"],["Ece","357 ÷ 7","51"],["Baran","459 ÷ 9","51"]]],
 {y:"295 ÷ 5 işleminin sonucunu nasıl tahmin edersin? Tahminini işlem sonucuyla karşılaştır.",c:"295'e yakın ve 5'e kolay bölünen sayı 300'dür. 300 ÷ 5 = 60. İşlem sonucu 59. Aralarındaki fark 1, tahminim çok yakın.",ol:["Kolay bölünen yakın bir sayı seçtim","Tahminimi yazdım","İşlem sonucuyla karşılaştırdım"]}],
"m3.9":[
 {s:"32 × 14 = 448 olduğuna göre 448 ÷ 32 kaçtır?",c:14,n:"32, 14 ve 448 aynı işlem ailesinden. 448 ÷ 32 = 14.",z:1,i:"32, 14 ve 448 bir işlem ailesi."},
 {s:"? ÷ 7 = 45. Kalan yok. Bölünen kaçtır?",c:315,n:"45 × 7 = 315.",z:1,i:"Bölüm ile böleni çarp."},
 {s:"Bir sayı 12'ye bölününce bölüm 30, kalan 7 oluyor. Bu sayı kaçtır?",c:367,n:"30 × 12 = 360, 360 + 7 = 367.",z:2,i:"Çarptıktan sonra kalanı unutma."},
 ["Can bir sayıyı 6 ile çarpacağına yanlışlıkla 6'ya böldü ve 12 buldu. Doğru sonuç kaçtır?",["432","72","2","18"],"Sayı: 12 × 6 = 72. Doğru sonuç: 72 × 6 = 432.",2],
 {y:"5, 24 ve 120 sayılarıyla iki çarpma, iki bölme yaz. Bunlardan birini bir olayla anlat.",c:"5 × 24 = 120, 24 × 5 = 120, 120 ÷ 5 = 24, 120 ÷ 24 = 5. 120 fındık 5 çocuğa eşit bölünürse her birine 24 fındık düşer.",ol:["İki çarpma yazdım","İki bölme yazdım","Birini bir olayla anlattım"]}],
"m3.10":[
 {s:"648 öğrenci 27 kişilik gruplara ayrılıyor. Kaç grup olur?",c:24,b:"grup",n:"648 ÷ 27 = 24. Kontrol: 24 × 27 = 648.",z:1,i:"64'te 27 iki kez var: 54."},
 {s:"9 aynı kitap 765 TL. Bir kitap kaç TL?",c:85,b:"TL",n:"765 ÷ 9 = 85.",z:1,i:"Toplam belli, birinin fiyatı soruluyor. 76'da 9 kaç kez var?"},
 {s:"200 bardak 12'lik kutulara konuyor. Hiç bardak açıkta kalmasın istiyoruz. En az kaç kutu gerekir?",c:17,b:"kutu",n:"200 ÷ 12 işleminde bölüm 16, kalan 8. Kalan 8 bardak için bir kutu daha gerekir: 16 + 1 = 17.",z:2,i:"Kalan bardakları nereye koyacaksın?"},
 ["Bir okul 8 kolide 25'er defter aldı. 20 defteri ayırdı, kalanları 12 sınıfa eşit dağıttı. Her sınıfa kaç defter düştü?",["15","16","18","25"],"8 × 25 = 200, 200 − 20 = 180, 180 ÷ 12 = 15.",2],
 {y:"\"144 ÷ 6\" işlemini kullanan bir problem yaz. İçinde bir işlem daha olsun. Çözümünü ekle.",c:"144 fide 6 sıraya eşit dikildi. Her sıradaki fidelerin 4 tanesi kurudu. Bir sırada kaç fide kaldı? 144 ÷ 6 = 24, 24 − 4 = 20 fide.",ol:["144 ÷ 6 işlemini kullandım","İkinci bir işlem ekledim","Çözümünü yaptım"]}],
"m3.11":[
 {s:"14 + ? = 30 − 7 eşitliğinde soru işareti yerine hangi sayı gelir?",c:9,n:"30 − 7 = 23. 14 + 9 = 23.",z:1,i:"Önce sağ tarafı hesapla."},
 ["Hangisinde araya ≠ işareti gelir?",["6 × 4 ile 20 + 5","9 + 9 ile 6 × 3","40 ÷ 5 ile 11 − 3"],"6 × 4 = 24, 20 + 5 = 25. Eşit değil. Ötekilerde iki taraf da aynı.",1],
 {s:"6 × 25 = ? − 12 eşitliğinde soru işareti yerine hangi sayı gelir?",c:162,n:"6 × 25 = 150. 162 − 12 = 150.",z:2,i:"Sol taraf 150. Hangi sayıdan 12 çıkarsa 150 kalır?"},
 ["Teraziye bak. Denge için hangisi yapılabilir?",["Sola 6 eklenir","Sağa 6 eklenir","Soldan 6 çıkarılır","Sola 12 eklenir"],"Sol: 7 × 4 = 28. Sağ: 40 − 6 = 34. Fark 34 − 28 = 6. Hafif olan sola 6 eklenir.",2,null,()=>M1G.terazi("7 × 4","40 − 6",1)],
 {y:"10 + 6 ≠ 5 × 4. Bu iki ifadeyi eşitlemek için iki farklı yol yaz.",c:"Sol 16, sağ 20. Birinci yol: Sola 4 eklerim, 10 + 6 + 4 = 20. İkinci yol: Sağdan 4 çıkarırım, 5 × 4 − 4 = 16.",ol:["İki tarafı da hesapladım","Farkın 4 olduğunu buldum","İki farklı yol yazdım"]}]
});

// ---------- dersin kaydı ----------
const MAT_UNITE=[
{ad:"Doğal Sayılar, Toplama ve Çıkarma",e:"🔢",r:"#1f6fae"},
{ad:"Tahmin ve Problemler",e:"🕵️",r:"#8f5f00"},
{ad:"Çarpma ve Bölme",e:"✖️",r:"#7a3fc0"},
{ad:"Kesirler, Zaman ve Veri",e:"🍕",r:"#b3402e"},
{ad:"Geometri",e:"📐",r:"#237a46"},
{ad:"Ölçme",e:"📏",r:"#bf3560"}];
// 2025-2026 yıllık planının 2026-2027 takvimine kaydırılmış hâli. Dönem sonu tekrar haftaları ve yarıyıl tatili 3. üniteye sayılır.
function matUnitesi(d=new Date()){const x=(d.getMonth()+1)*100+d.getDate();if(x>=914)return x<1026?0:x<1121?1:2;if(x<206)return 2;if(x<327)return 3;if(x<501)return 4;if(x<=625)return 5;return -1}
const m1a=(y,u)=>({tip:"alistir",y,u,n:10});
DONEK.m="mat";
DRS.mat={ad:"Matematik",e:"🧮",r:"#8a3a12",U:MAT_UNITE,D:[...MAT_D1,...(typeof MAT_D2!=="undefined"?MAT_D2:[])],P:{...MAT_P1,...(typeof MAT_P2!=="undefined"?MAT_P2:{})},tkv:matUnitesi,pas:["🧭","Hazine haritam"],kaz:"6 ünite ve 71 kazanımı",
 labAd:"🏋️ İşlem spor salonu",labA:"Sorular hiç bitmez. İstediğin kadar çalış.",labG:"Spor salonu",lab:[
 ["m1.7","alistir","➕","Toplama",m1a("Kâğıda alt alta yaz, topla.",["m1top"])],
 ["m1.8","alistir","➖","Çıkarma",m1a("Kâğıda alt alta yaz, çıkar.",["m1cik"])],
 ["m2.2","alistir","🧠","Zihinden işlem",m1a("Kâğıt yok, akıldan yap.",["m1zih"])],
 ["m3.2","alistir","✖️","Çarpım tablosu",m1a("Çarpım tablosu turu.",["m1tablo"])],
 ["m3.1","alistir","💪","Büyük çarpma",m1a("Üç basamaklıyı iki basamaklıyla çarp.",["m1carp"])],
 ["m3.3","alistir","🚀","Kısa yoldan çarpma",m1a("Sıfırları ve kısa yolları kullan.",["m1kisa"])],
 ["m3.6","alistir","➗","Bölme",m1a("Kâğıda yaz ve böl.",["m1bol","m1bol2"])],
 ["m3.10","alistir","🧩","Bölme problemi",m1a("Problemi oku, karala, çöz.",["m1pb","m1pb2","m1pk"])],
 ["m3.1","alistir","🎬","Çarpma problemi",m1a("Problemi oku, karala, çöz.",["m1pc"])],
 ["m3.10","alistir","🪜","İki adımlı problem",m1a("Önce ne bulmalı? Adım adım çöz.",["m1pi"])],
 ["m3.6","alistir","🍬","Kalanlı bölme",m1a("Böl ve kalanı bul.",["m1kalan"])],
 ["m1.6","alistir","🧩","Örüntü",m1a("Kuralı bul, eksik sayıyı yaz.",["m1oru"])],
 ["m1.4","alistir","🎯","Yuvarlama",m1a("En yakın onluğa ya da yüzlüğe yuvarla.",["m1yuv"])]]};
