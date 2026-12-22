/*
Motion spring (Git, v12.23.12)
The MIT License (MIT)

Copyright (c) 2024 [Motion](https://motion.dev) B.V.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

three
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

motion
The MIT License (MIT)

Copyright (c) 2024 [Motion](https://motion.dev) B.V.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

motion-dom
The MIT License (MIT)

Copyright (c) 2024 [Motion](https://motion.dev) B.V.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

motion-utils
The MIT License (MIT)

Copyright (c) 2024 [Motion](https://motion.dev) B.V.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

framer-motion
The MIT License (MIT)

Copyright (c) 2018 Framer B.V.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

tslib
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
*/
var Studio=(()=>{var zt=Object.defineProperty;var fo=Object.getOwnPropertyDescriptor;var po=Object.getOwnPropertyNames;var mo=Object.prototype.hasOwnProperty;var ho=(e,t)=>{for(var n in t)zt(e,n,{get:t[n],enumerable:!0})},go=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of po(t))!mo.call(e,a)&&a!==n&&zt(e,a,{get:()=>t[a],enumerable:!(r=fo(t,a))||r.enumerable});return e};var yo=e=>go(zt({},"__esModule",{value:!0}),e);var or={};ho(or,{markup:()=>tr,mount:()=>nr});var ot=(e,t,n)=>n>t?t:n<e?e:n;var Ot=()=>{};var Xe=e=>e*1e3,je=e=>e/1e3;var Rt=(e,t)=>t?e*(1e3/t):0;var hn=(e,t,n=10)=>{let r="",a=Math.max(Math.round(t/n),2);for(let i=0;i<a;i++)r+=Math.round(e(i/(a-1))*1e4)/1e4+", ";return`linear(${r.substring(0,r.length-2)})`};var rt=2e4;function bt(e){let t=0,n=50,r=e.next(t);for(;!r.done&&t<rt;)t+=n,r=e.next(t);return t>=rt?1/0:t}function gn(e,t=100,n){let r=n({...e,keyframes:[0,t]}),a=Math.min(bt(r),rt);return{type:"keyframes",ease:i=>r.next(a*i).value/t,duration:je(a)}}var bo=5;function yn(e,t,n){let r=Math.max(t-bo,0);return Rt(n-e(r),t-r)}var K={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1};var It=.001;function bn({duration:e=K.duration,bounce:t=K.bounce,velocity:n=K.velocity,mass:r=K.mass}){let a,i;Ot(e<=Xe(K.maxDuration),"Spring duration must be 10 seconds or less","spring-duration-limit");let c=1-t;c=ot(K.minDamping,K.maxDamping,c),e=ot(K.minDuration,K.maxDuration,je(e)),c<1?(a=d=>{let L=d*c,A=L*e,$=L-n,x=vt(d,c),k=Math.exp(-A);return It-$/x*k},i=d=>{let A=d*c*e,$=A*n+n,x=Math.pow(c,2)*Math.pow(d,2)*e,k=Math.exp(-A),u=vt(Math.pow(d,2),c);return(-a(d)+It>0?-1:1)*(($-x)*k)/u}):(a=d=>{let L=Math.exp(-d*e),A=(d-n)*e+1;return-It+L*A},i=d=>{let L=Math.exp(-d*e),A=(n-d)*(e*e);return L*A});let f=5/e,p=xo(a,i,f);if(e=Xe(e),isNaN(p))return{stiffness:K.stiffness,damping:K.damping,duration:e};{let d=Math.pow(p,2)*r;return{stiffness:d,damping:c*2*Math.sqrt(r*d),duration:e}}}var vo=12;function xo(e,t,n){let r=n;for(let a=1;a<vo;a++)r=r-e(r)/t(r);return r}function vt(e,t){return e*Math.sqrt(1-t*t)}var ko=["duration","bounce"],Mo=["stiffness","damping","mass"];function vn(e,t){return t.some(n=>e[n]!==void 0)}function wo(e){let t={velocity:K.velocity,stiffness:K.stiffness,damping:K.damping,mass:K.mass,isResolvedFromDuration:!1,...e};if(!vn(e,Mo)&&vn(e,ko))if(e.visualDuration){let n=e.visualDuration,r=2*Math.PI/(n*1.2),a=r*r,i=2*ot(.05,1,1-(e.bounce||0))*Math.sqrt(a);t={...t,mass:K.mass,stiffness:a,damping:i}}else{let n=bn(e);t={...t,...n,mass:K.mass},t.isResolvedFromDuration=!0}return t}function xt(e=K.visualDuration,t=K.bounce){let n=typeof e!="object"?{visualDuration:e,keyframes:[0,1],bounce:t}:e,{restSpeed:r,restDelta:a}=n,i=n.keyframes[0],c=n.keyframes[n.keyframes.length-1],f={done:!1,value:i},{stiffness:p,damping:d,mass:L,duration:A,velocity:$,isResolvedFromDuration:x}=wo({...n,velocity:-je(n.velocity||0)}),k=$||0,u=d/(2*Math.sqrt(p*L)),m=c-i,E=je(Math.sqrt(p/L)),R=Math.abs(m)<5;r||(r=R?K.restSpeed.granular:K.restSpeed.default),a||(a=R?K.restDelta.granular:K.restDelta.default);let T;if(u<1){let h=vt(E,u);T=D=>{let I=Math.exp(-u*E*D);return c-I*((k+u*E*m)/h*Math.sin(h*D)+m*Math.cos(h*D))}}else if(u===1)T=h=>c-Math.exp(-E*h)*(m+(k+E*m)*h);else{let h=E*Math.sqrt(u*u-1);T=D=>{let I=Math.exp(-u*E*D),N=Math.min(h*D,300);return c-I*((k+u*E*m)*Math.sinh(N)+h*m*Math.cosh(N))/h}}let v={calculatedDuration:x&&A||null,next:h=>{let D=T(h);if(x)f.done=h>=A;else{let I=h===0?k:0;u<1&&(I=h===0?Xe(k):yn(T,h,D));let N=Math.abs(I)<=r,ae=Math.abs(c-D)<=a;f.done=N&&ae}return f.value=f.done?c:D,f},toString:()=>{let h=Math.min(bt(v),rt),D=hn(I=>v.next(h*I).value,h,30);return h+"ms "+D},toTransition:()=>{}};return v}xt.applyToOptions=e=>{let t=gn(e,100,xt);return e.ease=t.ease,e.duration=Xe(t.duration),e.type="keyframes",e};var To=["M4 1H26L23 4H7Z","M27 2V23L25 25L23 23V6Z","M25 27L27 29V50L23 46V29Z","M4 51L8 47H22L26 51Z","M3 29L5 27L7 29V46L3 50Z","M3 2L7 6V23L5 25L3 23Z","M6 26L8 24H22L24 26L22 28H8Z"],So=[63,6,91,79,102,109,125,7,127,111];function Ao(e){let t=216,n=[];for(let r of[...e].reverse())r==="."?(t-=8,n.push(`<rect x="${t+1}" y="46" width="5" height="5" rx=".8"/>`)):(t-=34,n.push(`<g transform="translate(${t},0)">${To.map((a,i)=>`<path opacity="${So[r]&1<<i?1:.045}" d="${a}"/>`).join("")}</g>`));return`<svg viewBox="0 0 216 52" fill="currentColor">${n.join("")}</svg>`}function xn(e){let t=HIZLI_ORNEKLER["/api/ornek/tuketim"].modeller,n=HIZLI_ORNEKLER["/api/ornek/pwt"].modeller.vecm?.raporlar.vecm,[r,a,i,c]=[["OLS","R\xB2",t.ls.sonuc.gozlem,t.ls.sonuc.ozet.r2.toFixed(4)],["ARDL","F",t.ardl.sonuc.gozlem,t.ardl.sonuc.f.toFixed(4)],["VECM","RANK",n?.gozlem,String(n?.rank??"")]][e];return`<div class="lcd-meta"><span>${r}</span><span>${i?i+" OBS":""}</span></div><div class="lcd-data"><span>${a}</span>${Ao(c)}</div>`}function kn(e){let n=["OLS","ARDL","VECM","AC","7","8","9","\xF7","4","5","6","\xD7","1","2","3","\u2212","0",",","=","+"].map((r,a)=>{let i=`<span class="cap-face">${r}</span>`;return a<4?`<button type="button" class="key-slot ${a===3?"dismiss":"pick-key"}" tabindex="-1" aria-label="${a===3?"Geri d\xF6n":r+" modelini a\xE7"}" ${a<3?`data-row="${a}" data-e="${e[a][0]}"`:""}>${i}</button>`:`<div class="key-slot" aria-hidden="true">${i}</div>`}).join("");return`<div class="desk-calc">
    <div class="calc-shell">
      <div class="visor" aria-hidden="true"><div class="lcd">${xn(0)}</div></div>
      <div class="engraving" aria-hidden="true"><b>EKONOMETR\u0130</b><i></i></div>
      <div class="keyboard">${n}</div>
    </div>
  </div>`}function Mn(e,t){let n=e.querySelector(".lcd");n.innerHTML=xn(t),e.querySelectorAll(".pick-key").forEach((r,a)=>r.classList.toggle("chosen",t===a))}var Eo={tuketim:[["TUKETIM","T\xFCketim"],["GELIR","Gelir"],["FAIZ","Faiz"]],talep:[["TALEP","Talep"],["GELIR","Gelir"],["FIYAT","Fiyat"]],pwt:[["GSYH","GSYH",2],["SERMAYE","Sermaye",2],["ISGUCU","\u0130\u015Fg\xFCc\xFC"]],mroz:[["hours","Saat",0],["educ","E\u011Fitim",0],["wage","\xDCcret"]],grunfeld:[["invest","Yat\u0131r\u0131m",2],["value","De\u011Fer",2],["capital","Sermaye",2]],getiri:[["GETIRI","Getiri (%)"],["PIYASA","Piyasa (%)"]]},Ct=new Map;function Lo(e,t=4){return Number.isFinite(e)?(Ct.has(t)||Ct.set(t,new Intl.NumberFormat("tr-TR",{minimumFractionDigits:t,maximumFractionDigits:t})),Ct.get(t).format(e).replace("-","\u2212")):"\u2014"}var wn=e=>String(e).padStart(2,"0");function Tn(e,t){let[n,r,a]=e[t],{tablo:i,veri:c}=HIZLI_ORNEKLER["/api/ornek/"+n],f=Eo[n],p=n==="grunfeld",d=p?i.degerler.year:i.etiketler,L=p||n==="pwt"?"Y\u0131l":n==="mroz"?"G\xF6zlem":"D\xF6nem",$={pwt:a+" \xB7 Penn World Table 11.0",mroz:"Mroz (1987) \xB7 "+a,grunfeld:"Grunfeld \xB7 "+c.onizleme[0][0]+" \xB7 "+d[0]+"\u2013"+d[19]}[n]||c.aralik.join("\u2013")+" \xB7 "+a+" \xB7 Sentetik veri",x=n==="talep"||n==="tuketim"?c.ad:r,k=d.slice(0,20).map((u,m)=>`<tr><th scope="row">${u}</th>${f.map(([E,,R])=>`<td>${Lo(i.degerler[E][m],R)}</td>`).join("")}</tr>`).join("");return`<div class="print-ink">
    <div class="print-running"><span>Ekonometri</span><span>${wn(t+1)} / ${wn(e.length)}</span></div>
    <div class="print-title">${x}</div>
    <p>${$}</p>
    ${n==="pwt"?"<p>GSYH ve sermaye milyon ABD dolar\u0131, i\u015Fg\xFCc\xFC milyon ki\u015Fi</p>":""}
    <table><thead><tr><th>${L}</th>${f.map(([,u])=>`<th>${u}</th>`).join("")}</tr></thead><tbody>${k}</tbody></table>
  </div>`}function Sn(e){return`<div class="print-stack" aria-hidden="true">
    <div class="print-folder"></div>
    <div class="print-leaves"></div>
    <div class="print-sheet" data-sheet="0">${Tn(e,0)}</div>
  </div>`}function An(e,t,n){let r=e.querySelector(".print-sheet");!r||!t[n]||Number(r.dataset.sheet)===n||(r.dataset.sheet=n,r.innerHTML=Tn(t,n))}var Gt=570,Pt=30,$o=xt({keyframes:[0,1],duration:Gt,bounce:.105}),Do=Array.from({length:Pt+1},(e,t)=>t===Pt?1:$o.next(t*Gt/Pt).value);function En(e,t,n,r,a){let i=e.id==="apps1",c=e.querySelector(".prop"),f=[...e.querySelectorAll(".app-item")],p=new AbortController,d=(u,m)=>e.addEventListener(u,m,{signal:p.signal}),L=[],A=-1;c.firstChild||(c.innerHTML=i?Sn(r):kn(n));function $(u,m){u===A||!f[u]||(m&&A>=0&&a(),A=u,f.forEach((E,R)=>E.classList.toggle("chosen",R===u)),i?An(c,r,u):Mn(c,u))}$(0,!1),d("pointerover",u=>{let m=u.target.closest("[data-row]");m&&u.pointerType!=="touch"&&$(Number(m.dataset.row),!1)}),d("focusin",u=>{let m=u.target.closest("[data-row]");m&&$(Number(m.dataset.row),!0)}),d("keydown",u=>{let m=u.key;if(!["ArrowDown","ArrowUp","ArrowLeft","ArrowRight","Home","End"].includes(m))return;u.preventDefault();let E=f.length,R=m==="Home"?0:m==="End"?E-1:(A+(m==="ArrowDown"||m==="ArrowRight"?1:-1)+E)%E;$(R,!0),f[R].focus({preventScroll:!0});let T=f[R].getBoundingClientRect();(T.top<0||T.bottom>innerHeight)&&f[R].scrollIntoView({block:"nearest"})});let x=(u,m,E,R=0,T="linear")=>{let v=u.animate(m,{duration:E,delay:R,easing:T,fill:"backwards"});return L.push(v),v.finished},k=!t.matches&&!!e.animate;return k&&(x(e,[{opacity:0},{opacity:1}],210,0,"ease-out"),x(c,Do.map(u=>({transform:`translate3d(${(1-u)*13}%,${(1-u)*16}%,0) rotate(${(1-u)*9}deg)`})),Gt),f.forEach((u,m)=>x(u.querySelector(".line"),[{opacity:0,transform:"translate3d(0,85%,0)"},{opacity:1,transform:"none"}],365,45+m*36,"cubic-bezier(.18,.74,.22,1)"))),{async close(){t.matches||!k||await x(e,[{opacity:1},{opacity:0}],180,0,"ease-in").catch(()=>{})},dispose(){p.abort();for(let u of L)u.cancel()}}}var Ht=globalThis.AudioContext||globalThis.webkitAudioContext,Ln="ekonometri.ses",st=!0,fe;try{st=localStorage.getItem(Ln)!=="off"}catch{}var dt=new Map,at=new Set,Be=24e3,qo=2*Math.PI,$n={scene:.3,open:.34,press:.09,close:.21,select:.14,paper:.27,toggle:.185};function Dn(e){let t=Math.ceil(Be*$n[e]),n=fe?fe.createBuffer(1,t,Be):new AudioBuffer({numberOfChannels:1,length:t,sampleRate:Be}),r=n.getChannelData(0),a=4129;function i(p,d,L,A,$,x,k=.002){let u=0;for(let m=Math.round(p*Be),E=0;m<r.length;m++,E++){let R=E/Be;u+=qo/Be*(A+(L-A)*Math.exp(-R/x)),r[m]+=d*Math.sin(u)*(1-Math.exp(-R/k))*Math.exp(-R/$)}}function c(p,d,L,A,$,x=.44){let k=Math.round(Be*d),u=Math.round(Be*p),m=0,E=0,R=0;for(let T=0;T<k&&u+T<r.length;T++){let v=T/k,h=Math.sin(Math.PI*.5*(v<x?v/x:(1-v)/(1-x)))**2;a=Math.imul(a,1664525)+1013904223>>>0;let D=a/2147483648-1;m+=A*(D-m),E+=$*(.52+.48*h)*(D-E),R+=.38*(E-m-R),r[u+T]+=L*R*h}}function f(p,d){c(p,.021,.21*d,.15,.85,.08),i(p,.14*d,840,287,.011,.002,6e-4),i(p,.055*d,1850,1120,.006,.001,4e-4),i(p+.007,.064*d,296,167,.019,.004)}e==="scene"?(c(0,.26,.29,.015,.108,.22),c(.015,.21,.061,.12,.52,.3),i(.02,.058,152,63,.05,.045,.012)):e==="press"?f(0,1):e==="open"?(c(0,.215,.115,.017,.22,.29),i(0,.114,158,392,.055,.019),i(.054,.06,492,587,.063,.012,.006),i(.057,.023,1120,1175,.046,.011)):e==="close"?(c(0,.18,.115,.022,.18),i(0,.074,465,202,.042,.031),f(.089,.46)):e==="paper"?(c(0,.22,.14,.072,.45,.32),c(.071,.19,.085,.042,.62,.41),c(.153,.07,.21,.02,.17,.16)):e==="toggle"?(f(0,.39),i(.011,.065,480,740,.039,.016)):(f(0,.74),i(.01,.061,403,523,.029,.009));for(let p=0;p<320;p++)r[r.length-1-p]*=p/320;return n}var jt=new Set,qn=()=>{for(let e of jt)e()};function Fn(e){return jt.add(e),()=>jt.delete(e)}function he(){return!!(st&&Ht)}function Ze(){return he()&&fe?.state==="running"}function zn(){return he()&&!Ze()}function kt(){return Ht?((!fe||fe.state==="closed")&&(fe=new Ht,fe.addEventListener("statechange",qn)),fe):null}var On=()=>{kt().state!=="running"&&fe.resume().catch(()=>{})};if(he()&&globalThis.AudioBuffer){let e=globalThis.requestIdleCallback||(n=>setTimeout(n,80)),t=["open","scene","press","close","select","paper","toggle"];e(function n(){if(!(!st||document.hidden)){try{let r=t.shift();dt.has(r)||dt.set(r,Dn(r))}catch{return}t.length&&e(n)}})}function Mt(){if(he())try{On()}catch{}}function Rn(e){let t=fe.currentTime;e.gain.gain.setTargetAtTime(0,t,.003),e.source.stop(t+.018),at.delete(e)}function In(e){st=!!e;try{localStorage.setItem(Ln,st?"on":"off")}catch{}if(!st)for(let t of at)Rn(t);qn()}function ve(e){if(!(!he()||!Object.prototype.hasOwnProperty.call($n,e)||document.hidden))try{On(),dt.has(e)||dt.set(e,Dn(e));let t=fe.createBufferSource(),n=fe.createGain();t.buffer=dt.get(e),t.connect(n),n.connect(fe.destination);for(let a of at)(a.name===e||at.size>=3)&&Rn(a);let r={name:e,source:t,gain:n};t.onended=()=>{at.delete(r),t.disconnect(),n.disconnect()},t.start(),at.add(r)}catch{}}var Cn=document.currentScript?.src,Fo=Cn?new URL(Cn).search:"",it=e=>globalThis.parcaAdresi?.[e]||e+Fo,Bt=new Map;function zo(e){return Bt.has(e)||Bt.set(e,new Promise((t,n)=>{let r=document.createElement("script");r.src=it(e),r.onload=t,r.onerror=n,document.head.append(r)})),Bt.get(e)}function Vt(e,t,n,r,a,i,c){let f=null,p=null,d=!1,L=!1,A=[];async function $(){if(d||L)return;L=!0,f?.terminate(),f=null;let x=t.cloneNode();t.replaceWith(x),c&&queueMicrotask(()=>{d||c()});try{if(await zo(e),d)return;p=r(x,k=>queueMicrotask(()=>d||a(k)));for(let k of A)p.on(k)}catch(k){if(d)return;console.warn("\xC7izim par\xE7as\u0131 y\xFCklenemedi.",k),i()}}if(t.transferControlToOffscreen&&typeof OffscreenCanvas=="function"&&typeof Worker=="function")try{f=new Worker(it(e)),f.onmessage=({data:k})=>{d||!f||(k.k==="yok"?$():a(k))},f.onerror=k=>{k.preventDefault?.(),$()};let x=t.transferControlToOffscreen();f.postMessage({k:"start",canvas:x,...n},[x])}catch{$()}else $();return{post(x){if(!d&&(f?f.postMessage(x):p&&p.on(x),!p&&(x.k==="clock"||x.k==="size"))){let k=A.findIndex(u=>u.k===x.k);k>=0&&A.splice(k,1),A.push(x)}},end(){d||(d=!0,f?.terminate(),p?.end(),A.length=0,f=p=null)}}}var Pn=()=>{let e=document.getElementById("ders-filmi");return e?"data:video/mp4;base64,"+e.textContent:it("en-kucuk-kareler.mp4")};function Gn(e,t,n,r){let a=e("M3 4v6h6M3.6 9A9 9 0 1 1 4 16");return`<dialog class="film-dialog" aria-labelledby="film-title">
    <div class="screening">
      <header><h2 id="film-title">En k\xFC\xE7\xFCk kareler</h2>
        <button type="button" class="finish" aria-label="Filmi kapat" autofocus>${n}</button>
      </header>
      <div class="screen">
        <video controls preload="none" playsinline aria-label="60 \xE7eyreklik gelir ve t\xFCketim verisine regresyon do\u011Frusu uyduruluyor"></video>
        <span class="loading-note" role="status">Film haz\u0131rlan\u0131yor\u2026</span>
        <div class="ending" hidden>
          <p>Gelir ve t\xFCketim \xB7 60 \xE7eyrek</p>
          <strong>R\xB2 = <span></span></strong>
          <button type="button" class="again">${a}Tekrar izle</button>
        </div>
        <button type="button" class="resume" hidden>${t}Filmi ba\u015Flat</button>
        <p class="film-error" hidden>Film y\xFCklenemedi. Denklemi a\u015Fa\u011F\u0131dan a\xE7abilirsin.</p>
      </div>
      <footer>
        <div><b>T\xFCketimi gelirle a\xE7\u0131klamak</b><code>ls tuketim c gelir</code></div>
        <button type="button" class="open-fit" data-e="ilk-film">Denklemi a\xE7 ${r}</button>
      </footer>
    </div>
  </dialog>`}function Hn(e,t,n,r){let a=e.querySelector(".film-dialog"),i=a.querySelector("video"),c=e.querySelector(".watch"),f=a.querySelector(".ending"),p=a.querySelector(".resume"),d=a.querySelector(".film-error"),L="",A=!1,$=!1,x=!1,k=HIZLI_ORNEKLER["/api/ornek/tuketim"].modeller.film;f.querySelector("span").textContent=k.sonuc.ozet.r2.toFixed(4).replace(".",",");function u(){p.hidden=f.hidden=d.hidden=!0,i.hidden=!1,i.src||(i.classList.add("loading"),i.src=Pn()),i.ended&&(i.currentTime=0),i.play().catch(m=>{$&&m.name==="NotAllowedError"&&(p.hidden=!1)})}return t(c,"click",()=>{e.querySelector("dialog[open]")||($=!0,n.sleep(!0),r.stop(),a.showModal(),i.muted=!he(),i.currentTime&&(i.currentTime=0),u())}),t(i,"loadeddata",()=>i.classList.remove("loading")),t(i,"error",async()=>{if(!A&&!document.getElementById("ders-filmi")){A=!0;try{let m=await fetch(Pn());if(!m.ok)throw new Error;let E=await m.blob();if(x)return;i.src=L=URL.createObjectURL(E),$&&u();return}catch{}}i.classList.remove("loading"),i.hidden=p.hidden=!0,d.hidden=!1}),t(i,"ended",()=>{i.hidden=!0,f.hidden=!1,document.activeElement===i&&a.querySelector(".again").focus({preventScroll:!0})}),t(a.querySelector(".again"),"click",u),t(p,"click",u),t(a.querySelector(".open-fit"),"click",()=>i.pause()),t(document,"visibilitychange",()=>{document.hidden&&$&&i.pause()}),t(a,"click",m=>{(m.target===a||m.target.closest(".finish"))&&a.close()}),t(a,"close",()=>{$=!1,i.pause(),n.sleep(!1),c.focus({preventScroll:!0})}),()=>{x=!0,i.pause(),L&&URL.revokeObjectURL(L)}}var H=[0,4.8,9.6,14.4,19.2],B=24,we=[...H.slice(1),B],lt=[[3.75,4.2],[1.8,3.4],[1.6,3.4],[2,3.4],[2.75,3.3]],ie={from:-.44,full:-.09,hold:.12,to:.42},_e={write:[.2,2.6],fly:[3.4,4.1],leap:[4.15,4.8]},X=e=>(e%B+B)%B,Ue=e=>{let t=4;for(;e<H[t];)t--;return t},Te=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),V=(e,t,n)=>e+(t-e)*n,_=(e,t,n)=>Te((e-t)/(n-t)),mt=e=>e*e*e,ge=e=>1-(1-e)**3,Qe=e=>e<.5?4*e**3:1-(2-2*e)**3/2,Ee=e=>Math.sin(Math.PI*Te(e));function Nt(e,t=1.6,n=.6){if(e<=0)return 0;let r=2*Math.PI*t,a=r*Math.sqrt(1-n*n);return 1-Math.exp(-n*r*e)*(Math.cos(a*e)+n*r/a*Math.sin(a*e))}function Je(e){let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}var Q=()=>performance.timeOrigin+performance.now();function Kt(e,t){let n=Math.max(0,(t-e.at)/1e3),r=e.t0,a=e.r0;if(e.seek){let p=Te(n/e.seek.len);if(p<1)return{time:V(r,e.seek.to,Qe(p)),rate:Math.sign(e.seek.to-r)*2,still:!1};n-=e.seek.len,r=e.seek.to,a=0}let i=n>9*e.tau?0:Math.exp(-n/e.tau),c=r+e.r1*n+(a-e.r1)*e.tau*(1-i),f=e.r1+(a-e.r1)*i;return e.max!==void 0&&c>=e.max?{time:e.max,rate:0,still:!0}:{time:c,rate:Math.abs(f-e.r1)<.002?e.r1:f,still:Math.abs(f-e.r1)<.002}}var $e=[[105.072,72.174],[99.539,68.098],[101.98,72.792],[104.059,69.306],[101.432,68.966],[104.778,74.889],[105.75,74.366],[101.479,70.392],[110.796,77.817],[110.553,75.813],[107.894,66.644],[110.284,71.471],[113.352,72.3],[112.1,72.57],[113.212,68.106],[110.648,65.688],[117.749,77.617],[117.544,71.444],[119.093,71.513],[114.798,80.291],[125.447,80.337],[122.087,82.96],[121.602,79.587],[130,85.166],[124.937,80.766],[121.892,82.639],[126.211,86.676],[121.755,79.86],[132.973,89.868],[129.791,84.327],[130.041,91.346],[136.724,88.953],[129.804,91.988],[137.626,101.349],[131.1,99.63],[136.593,105.342],[136.264,89.23],[145.573,106.85],[147.808,111.895],[142.856,107.871],[147.713,104.066],[146.011,106.59],[149.628,114.71],[147.05,101.781],[145.582,105.904],[146.71,110.327],[154.693,105.555],[161.724,116.755],[157.241,104.615],[156.324,107.448],[165.113,112.701],[161.582,113.062],[162.68,111.164],[164.655,116.813],[165.035,111.348],[166.053,112.894],[164.24,115.745],[171.629,119.287],[171.433,111.453],[176.905,119.558]],Yt=$e.length,jn=e=>$e.reduce((t,n)=>t+n[e],0)/Yt,Bn=jn(0),Vn=jn(1),Nn=$e.reduce((e,[t])=>e+(t-Bn)**2,0),Oo=$e.reduce((e,[t,n])=>e+(t-Bn)*(n-Vn),0)/Nn,Yr=Oo**2*Nn/$e.reduce((e,[,t])=>e+(t-Vn)**2,0),Wt=e=>(e-138)/39*2.15,Ro=e=>(e-92.6)/27*1.45;var Le={burst:[0,.62],home:[.48,1.12],axis:[.75,1.2],sweep:[1.2,1.8],retract:[1.98,2.22],out:[2.12,2.42],pour:[2.2,2.78]},Io=e=>V(-2.4,2.5,Qe(_(e,...Le.sweep))),Co=e=>[-.1,V(-.75,-.16,ge(_(e,.36,2.05)))],Kn=26,Wn=11.98,Xr=2*Wn*Math.tan(Kn/2*Math.PI/180),Po=.062,Go=e=>({z:Wn-2.6*(1-ge(_(e,0,1.36))),roll:.1*(1-ge(_(e,0,1.75)))});function Xt(e,t,{W:n,H:r,anchor:a,size:i,lcd:c}){let f=Je(e)*.2,p=Je(e+90)*6.283,d=.9+3.6*Je(e+40),L=Math.max(.7,n/r*.62),A=ge(_(t,...Le.burst)),$=a.x+Math.cos(p)*d*L*A,x=a.y+Math.sin(p)*d*.74*A,k=(Je(e+7)*8.4-1)*A,[u,m]=Co(t),E=Wt($e[e][0])*i,R=Ro($e[e][1])*i,T=(Je(e+3)-.5)*.5*i,v=E*Math.cos(m)+T*Math.sin(m),h=-E*Math.sin(m)+T*Math.cos(m),D=R*Math.cos(u)-h*Math.sin(u),I=R*Math.sin(u)+h*Math.cos(u),N=Qe(_(t,Le.home[0]+f,Le.home[1]+f));$=V($,a.x+v,N),x=V(x,a.y+D,N),k=V(k,I,N);let ae=Io(t),Y=Po*i*(1+.95*Ee(_(ae,Wt($e[e][0])-.35,Wt($e[e][0])+.45)));e?Y*=_(t,0,.05):Y*=V(1.9,1,ge(_(t,.05,.55)))*(1+.4*Ee(_(t,0,.16)));let{z:U,roll:le}=Go(t),J=r/2/Math.tan(Kn/2*Math.PI/180),ne=Math.cos(le),de=Math.sin(le),se=ne*$+de*x,oe=-de*$+ne*x,C=Math.max(.6,U-k),ee=n/2+se/C*J,G=r/2-oe/C*J,ye=Y/C*J,s=_(t,Le.pour[0]+f*1.6,Le.pour[1]+f*1.6);if(s>0){let q=mt(s);ee=V(ee,c.x+(Je(e+60)-.5)*c.w,q),G=V(G,c.y,q)-Ee(s)*.13*r*i,ye*=(1+.7*Ee(s))*(1-.72*q),s>=1&&(ye=0)}return[ee,G,ye]}var Yn=e=>e===0||e%9===4?"o":e%7===3?"y":"";var pe=14,et=562+2*pe,Ve=(120+2*pe)/et;function Xn(e){let t=[],n=0,r=null;for(let a of e){let i=a.getTotalLength(),c=Math.max(12,Math.round(i)),f=i/c,p=Math.min(11,i*.22),d=a.getAttribute("stroke-width")!==null,L=Array.from({length:c+1},(k,u)=>{let m=a.getPointAtLength(u*f);return[m.x+pe,m.y+pe]});r&&(n+=26+Math.hypot(L[0][0]-r[0],L[0][1]-r[1])*.42);let A={from:n,time:[],width:[],p:L},$=.5,x=0;for(let k=0;k<=c;k++){let u=L[Math.max(0,k-4)],m=L[k],E=L[Math.min(c,k+4)],R=Math.abs(Math.atan2((m[0]-u[0])*(E[1]-m[1])-(m[1]-u[1])*(E[0]-m[0]),(m[0]-u[0])*(E[0]-m[0])+(m[1]-u[1])*(E[1]-m[1])));$=V($,Te(R*1.5),.15);let T=E[0]-u[0],v=E[1]-u[1],h=Math.hypot(T,v)||1,D=i<40?2.5:d?2+1.5*Math.sin(Math.PI*k/c):2.5+2.1*$+1.9*Math.max(0,v/h);x=k?V(x,D,.1):D;let I=Math.min(k,c-k)*f,N=x*V(.42,1,Te(I/p))/2;A.width.push(N),A.time.push(n),n+=f*(d?.52:V(.72,1.75,$))}A.to=n,r=L[c],t.push(A)}for(let a of t)a.from/=n,a.to/=n,a.time=a.time.map(i=>i/n);return t}var Zn=e=>{let[t,n]=e.at(-1).p.at(-1);return{x:t/et,y:n/et}};var Ho=H[4]+.1,_n=H[4]+3.1,jo=H[4]+4,_t=1.5,Bo=["#2253e7","#bda5ff","#ffd451","#ff9eb5","#2253e7"],Vo=28,Un=.06,Qn=1e-5,No=e=>(e%(.6*1e3)+.6*1e3)%(.6*1e3),Jn=!1,Ko;function eo(e,{sets:t,reduced:n,onScene:r,onKey:a,onFlow:i,onPlayback:c,pulse:f}){let p=o=>e.querySelector(o),d=o=>[...e.querySelectorAll(o)],L=p(".object"),A=p(".still"),$=p(".pool"),x=p(".go"),k=d(".desc"),u=d(".name").map(o=>[...o.children]),m=d("nav .fill"),E=document.querySelector(".imza"),R=E.querySelector(".hand"),T=p(".autograph"),v=T.querySelector("p"),h=p(".wipe.front"),D=p(".wipe.back"),I=Ko??(Ko=Xn(E.querySelectorAll(".hand path[pathLength]"))),N=Zn(I),ae=Array.from({length:Yt},(o,l)=>{let y=document.createElement("i");return y.className=Yn(l),y});p(".dots").append(...ae);let Y=!n.matches,U=!1,le=!1,J=!1,ne=!1,de=!1,se=!1,oe=!Jn,C,ee=-1,G=null,ye=[],s=null,q=0,te=[],Z=-1,xe=0,Ke={},De=null,qe=-1,Tt=0,ct=[],tt=[],ce=null,ut=0;Jn=!0,C=n.matches?{t0:H[0]+lt[0][0]+.2,at:Q(),r0:0,r1:0,tau:.11}:oe?{t0:Ho,at:Q(),r0:_t,r1:_t,tau:.11,max:_n}:{t0:B-.72,at:Q(),r0:0,r1:0,tau:.11};let ke=Vt("sahne.js",p(".stage"),{sets:t},(o,l)=>globalThis.Sahne.scenes(o,t,l),lo,()=>Et()),St=Vt("kalem.js",T.querySelector("canvas"),{strokes:I},o=>globalThis.Kalem.pen(o,I),()=>{},()=>{if(se)return;let o=T.querySelector("canvas"),l=R.cloneNode(!0);l.removeAttribute("class"),l.querySelector("[id]")?.removeAttribute("id"),l.setAttribute("viewBox",[-pe,-pe,et,et*Ve].join(" ")),Object.assign(l.style,{position:"absolute",top:"0",left:"0",transformOrigin:"0 0",opacity:"0",width:o.style.width,height:o.style.height}),o.replaceWith(l),yt()},()=>{G&&!se&&yt()});function en(){let o=e.getBoundingClientRect(),l=o.width,y=o.height,w=devicePixelRatio||1,g=L.getBoundingClientRect(),O=g.left-o.left+g.width/2,j=g.top-o.top+g.height/2,F=Math.min(l*(l>y?.64:.9),1080,y*.46/Ve),S=R.getBoundingClientRect(),P=S.width/562;if(G&&G.W===l&&G.H===y&&G.dpr===w&&G.x===O&&G.y===j&&G.size===g.height/y&&G.home.w===S.width+2*pe*P&&G.home.x===S.left-o.left-pe*P&&G.home.y===S.top-o.top-pe*P)return;let b=g.height*.64,M=Math.max(0,Math.floor(O-b)),z=O+b>l-90?l:Math.min(l,Math.ceil(O+b));G={W:l,H:y,dpr:w,x:O,y:j,size:g.height/y,area:{x:M,y:0,w:Math.round(z-M),h:Math.round(y)},centre:{x:(l-F)/2,y:y*.455-F*Ve/2,w:F},home:{x:S.left-o.left-pe*P,y:S.top-o.top-pe*P,w:S.width+2*pe*P}};let W=p(".stage"),re=T.querySelector("canvas,svg"),{area:ue,centre:Se}=G,Ie=Math.min(w,1.6);Object.assign(W.style,{left:ue.x+"px",top:"0",width:ue.w+"px",height:ue.h+"px"}),Object.assign(re.style,{width:F+"px",height:F*Ve+"px"}),v.style.top=Se.y+F*Ve*1.1+"px",ke.post({k:"size",...G}),St.post({k:"size",w:Math.round(F*Ie),h:Math.round(F*Ve*Ie)}),yt()}function me(o,l,y=ct){let w=l[0][0],g=l.at(-1)[0];y.push({el:o,a:w,b:g,run:null,keys:l.map(([O,j])=>({...j,offset:(O-w)/(g-w)}))})}function We(o,l,y,w){let g=Math.max(1,Math.round((l-o)/y));return Array.from({length:g+1},(O,j)=>{let F=o+(l-o)*j/g;return[F,w(F)]})}let tn=(o,l,y)=>{let w=o.animate(l,{duration:y*1e3,easing:"linear",fill:"both"});return w.pause(),w},ft=o=>{for(let l of o)l.run?.cancel();o.length=0};function yt(){ft(ct),ft(tt),nt();let{centre:o,home:l}=G,y=.35;u.forEach((F,S)=>F.forEach((P,b)=>{let M=H[S]||B,z=M+(S?.3:.24)+b*.042,W=re=>{let ue=re-z,Se=Nt(ue,1.75,.6);return{opacity:Te(ue/.09),transform:"translate3d(0,"+((1-Se)*.92).toFixed(4)+"em,0) rotateX("+((1-Se)*-98).toFixed(2)+"deg) rotateZ("+((1-Se)*(b%2?9:-9)).toFixed(2)+"deg)"}};me(P,[[M-y,W(z)],[z,W(z)],...We(z+1/60,z+.5,1/60,W),...We(z+.53,z+1.4,1/30,W),[z+1.5,W(z+9)]])})),k.forEach((F,S)=>{let P=H[S]||B,b=M=>{let z=ge(_(M-P,.6,1.1));return{opacity:z,transform:"translate3d(0,"+((1-z)*18).toFixed(2)+"px,0)"}};me(F,[[P-y,b(P)],...We(P+.6,P+1.1,1/30,b)])}),m.forEach((F,S)=>me(F,[[H[S],{transform:"scaleX(0)"}],[we[S],{transform:"scaleX(1)"}]])),me(x,[[B-y,{opacity:0}],[B+.25,{opacity:0}],[B+.55,{opacity:1}]]),me(x,[[H[3]+4.15,{opacity:1}],[H[3]+4.36,{opacity:0}],[we[3]+.1,{opacity:0}]]),me(E,[[H[3]+4.05,{opacity:1}],[H[3]+4.28,{opacity:0}],[we[3]+.1,{opacity:0}]]),me(E,[[H[4]+_e.fly[1],{opacity:1}],[B+.1,{opacity:1}]]),[[2.2,2.8,4.3],[.2,.46,4.3],[.45,.95,3.9],[.05,.4,4.2]].forEach(([F,S,P],b)=>{let M=z=>({opacity:z,transform:"rotate(-1deg) scaleX("+V(.5,1,z).toFixed(3)+")"});me($,[[H[b]+F,M(0)],[H[b]+S,M(1)],[H[b]+P,M(1)],[H[b]+P+.3,M(0)]])});let w=T.querySelector("canvas,svg"),g=H[4],O=F=>{let S=Qe(_(F-g,..._e.fly)),P=S?1:1.045-.045*ge(_(F-g,.2,2.9)),b=V(o.w,l.w,S),M=V(o.x,l.x,S)+b*(1-P)/2,z=V(o.y,l.y,S)-Ee(S)*o.w*.03+b*Ve*(1-P)/2;return{opacity:1,transform:"translate3d("+M.toFixed(2)+"px,"+z.toFixed(2)+"px,0) scale("+(b*P/o.w).toFixed(5)+")"}};me(w,[[g-y,O(g)],...We(g+.2,g+2.9,.1,O),...We(g+_e.fly[0],g+_e.fly[1],1/60,O),[g+_e.fly[1]+.03,O(g+4.2)]]);let j=(F,S)=>({opacity:S,transform:"translate3d(0,"+((1-ge(F))*10).toFixed(1)+"px,0) scale("+V(1.09,1,ge(F)).toFixed(4)+")"});me(v,[[g+2.2,j(0,0)],...We(g+2.4,g+2.9,1/20,F=>j(_(F-g,2.4,2.9),_(F-g,2.4,2.7))),[g+3.25,j(1,1)],[g+3.45,j(1,0)]]),de?io():s&&nn(),Fe()}function nn(){ft(tt);let{W:o,H:l,x:y,y:w,size:g,home:O}=G,j=5.5315,F={W:o,H:l,size:g,lcd:s,anchor:{x:(y/o-.5)*j*o/l,y:(.5-w/l)*j}},S=[];for(let b=0;b<.52;b+=1/60)S.push(b);for(let b=.52;b<1.95;b+=1/30)S.push(b);for(let b=1.95;b<Le.pour[0];b+=.08)S.push(b);for(let b=Le.pour[0];b<3.2;b+=1/40)S.push(b);let P={x:O.x+N.x*O.w,y:O.y+N.y*O.w,r:4.2*O.w/et};ae.forEach((b,M)=>{let z=[],W=0,re=null,ue=(Pe,Ge,He,Me)=>{let Ae=1;if(re){let dn=Ge-re[1],mn=He-re[2],uo=Math.hypot(dn,mn)/Math.max(.001,Pe-re[0]);if(Ae=1+Math.min(2.6,uo*.0085/Math.max(4,2*Me)),Ae>1.03){let Ft=Math.atan2(mn,dn);Ft+=Math.round((W-Ft)/Math.PI)*Math.PI,W=Ft}}re=[Pe,Ge,He];let pt=2*Me/Vo,co=W.toFixed(3);z.push([Pe,{opacity:Me>.05?1:0,transform:"translate3d("+Ge.toFixed(1)+"px,"+He.toFixed(1)+"px,0) rotate("+co+"rad) scale("+(pt*Ae).toFixed(4)+","+(pt/Math.sqrt(Ae)).toFixed(4)+") rotate("+(-W).toFixed(3)+"rad)"}])},[Se,Ie,Ce]=Xt(M,0,F);if(M)z.push([B-.4,{opacity:0,transform:"translate3d("+Se.toFixed(1)+"px,"+Ie.toFixed(1)+"px,0) rotate(0rad) scale(0,0) rotate(0rad)"}]);else{let Pe=H[4],[Ge,He]=_e.leap;for(let Me=Ge-.05;Me<He-.008;Me+=1/60){let Ae=_(Me,Ge,He),pt=Qe(Ae);ue(Pe+Me,V(P.x,Se,pt),V(P.y,Ie,pt)-Ee(Ae)*.27*l*g,V(P.r,Ce,ge(Ae))*(1+.9*Ee(Ae)))}}for(let Pe of S){let[Ge,He,Me]=Xt(M,Pe,F);ue(B+Pe,Ge,He,Me)}me(b,z,tt)})}function io(){for(let o=0;o<4;o++){let l=y=>{let w=y-H[o],g=Nt(w-.15,1.2,.68);return{opacity:_(w,.1,.35),transform:"perspective(1000px) translate3d("+((1-g)*22).toFixed(2)+"%,0,0) rotateY("+((1-g)*-42).toFixed(2)+"deg)"}};me(A,[...We(H[o],H[o]+1.6,1/30,l),[we[o],l(we[o])]])}}function nt(){if(ce){for(let o of ce.list)o.cancel();ce=null}}function At(o,l){if(!o){nt();return}nt();let{W:y,H:w}=G,g=[],O=ie.to-ie.from,j=M=>(M-ie.from)/O,F=(M,z)=>g.push(tn(M,z,O));h.style.background=D.style.background=Bo[o];let S=l||{x:G.x,y:G.y,hw:30,hh:30,angle:0,round:1},P=[{opacity:1,offset:j(ie.hold)},{opacity:0,offset:1}],b=M=>[{...M,opacity:0},{...M,opacity:0,offset:.004},{...M,offset:.004}];if(o===3){D.style.transformOrigin=S.x+"px 50%";let M=Array.from({length:22},(z,W)=>{let re=W/21;return{offset:j(V(ie.from,ie.full,re)),transform:"scaleX("+V(3/y,1.02,mt(re)).toFixed(5)+")",opacity:1}});F(D,[...b(M[0]),...M.slice(1),...P.map(z=>({...z,transform:"scaleX(1.02)"}))])}else{let M=Math.min(S.hw,S.hh),z=300/M,W=Math.hypot(y,w)*.64/M;Object.assign(h.style,{width:2*S.hw*z+"px",height:2*S.hh*z+"px",margin:-S.hh*z+"px 0 0 "+-S.hw*z+"px",borderRadius:S.round*300+"px"});let re=Array.from({length:26},(Se,Ie)=>{let Ce=mt(Ie/25);return{offset:j(V(ie.from,ie.full,Ie/25)),opacity:1,transform:"translate3d("+V(S.x,y/2,Ce*Ce).toFixed(1)+"px,"+V(S.y,w/2,Ce*Ce).toFixed(1)+"px,0) rotate("+(S.angle*(1-Ce)).toFixed(4)+"rad) scale("+(Math.exp(Ce*Math.log(W))/z).toFixed(5)+")"}}),ue=re.at(-1).transform;F(h,[...b(re[0]),...re.slice(1),{opacity:1,transform:ue,offset:j(.045)},{opacity:0,transform:ue,offset:j(.045)},{opacity:0,transform:ue,offset:1}]),D.style.transformOrigin="",F(D,[{opacity:0,offset:0},{opacity:0,offset:j(-.07)},{opacity:1,offset:j(-.07)},...P])}ce={n:o,list:g}}function on(o,l=0){for(let y=1;y<5;y++){let w=o-H[y];if(w>ie.from-l&&w<ie.to)return y}return null}let be=()=>Kt(C,Q());function rn(o){if(ee===o)return;let l=ee;ee=o,qe=-1,e.dataset.page=o,k.forEach((y,w)=>y.setAttribute("aria-hidden",String(o!==w))),x.style.visibility=o===4&&!x.matches(":focus-visible")?"hidden":"",L.inert=o===4,o!==4&&oe&&(oe=!1,queueMicrotask(()=>se||Re())),r(o,l)}function Fe(){if(se||!G)return;let o=Q(),{time:l,rate:y,still:w}=Kt(C,o),g=X(l),O=Ue(X(g+Un));Tt=g,O!==ee&&rn(O);let j=w&&y>0,F=o-performance.timeOrigin,S=on(g,j?.3:0);S===null?nt():ce?.n!==S&&At(S,ye[S-1]);let P=(b,M)=>{if(j){let z=F-M*1e3/y;if(b.playbackRate===y&&Math.abs(b.zero-z)<.5)return;b.playbackRate!==y&&(b.playbackRate=y),b.startTime=b.zero=z}else b.zero=NaN,b.playState!=="paused"&&b.pause(),b.currentTime=M*1e3};for(let b of[ct,tt])for(let M of b){let z=g+Qn,W=z<M.a?z+B:z;W>=M.a&&W<M.b?P(M.run??(M.run=tn(M.el,M.keys,M.b-M.a)),W-M.a):M.run&&(M.run.cancel(),M.run=null)}if(ce)for(let b of ce.list)P(b,g-H[ce.n]-ie.from);return{t:g,rate:y,still:w,flowing:j}}function an(){if(q=0,se)return;if(C.seek&&Q()>=C.at+C.seek.len*1e3)return C={t0:X(C.seek.to),at:Q(),r0:0,r1:Oe(),tau:.11},Ye();let o=Fe();o&&!o.still?q=requestAnimationFrame(an):ze()}function ze(){for(let b of te)clearTimeout(b);te=[];let{time:o,rate:l,still:y}=be(),w=X(o);if(!y||!(l>0))return;let g=Ue(w),O=(g+1)%5,j=(we[g]-w)/l*1e3,F=(b,M)=>te.push(setTimeout(M,Math.max(0,b))),S=B;for(let b of[ct,tt])for(let M of b)for(let z of[M.a,M.b]){let W=X(z-Tt);W>Qn&&W<S&&(S=W)}if(S-=X(w-Tt),C.max!==void 0){F(Math.min(S,C.max-w)/l*1e3+1,()=>{Fe(),ze()});return}F(S/l*1e3+1,()=>{Fe(),ze()});let P=j-Un/l*1e3;if(P>1?F(P,()=>{rn(O),ze()}):F(j+2,ze),oe&&F((jo-w)/l*1e3,()=>{oe=!1,Re()}),ce?.n===g&&F((H[g]+ie.to+.06-w)/l*1e3,()=>{ce?.n===g&&nt()}),O&&ce?.n!==O){let b=we[g]+ie.from;qe!==O&&F((b-.34-w)/l*1e3,()=>{qe=O,ke.post({k:"where",i:g,at:Q()+(b-X(be().time))/l*1e3})}),F((b-.2-w)/l*1e3,()=>{ce?.n!==O&&(At(O,ye[g]),Fe())})}if(le&&!J&&ne){let b=w-H[g],[M,z]=lt[g];b<=z&&F((M-b)/l*1e3+4,sn)}}function Ye(){let o={k:"clock",c:C};ke.post(o),St.post(o),cancelAnimationFrame(q),q=0;let l=Fe();l&&!l.still&&(q=requestAnimationFrame(an)),ze(),i?.(ln())}let Oe=()=>Y&&!U&&!J&&!document.hidden?oe&&ee===4?_t:1:0;function Re(o){let l=be(),y=Oe(),w=Q();y===1&&!l.rate&&De!==null&&f?.()&&(w+=No(De-(w-(X(l.time)-.11)*1e3))),C={t0:X(l.time),at:w,r0:o?y:l.rate,r1:y,tau:.11,sleep:U||document.hidden},!ne&&!de&&(C.max=_n),Ye()}function sn(){let o=X(be().time),l=Ue(o),y=o-H[l],[w,g]=lt[l],O=J?le:le&&Y&&ne&&y>=w&&y<=g;O!==J?(J=O,Re()):ze()}function ln(){let o=C,l=o.r1===1&&!o.seek&&o.max===void 0,y=l?o.at-(o.t0+(o.r0-1)*o.tau)*1e3:null;return l&&(De=y),{run:l,zero:y,from:l?o.at+Math.max(0,o.tau*Math.log(Math.abs(o.r0-1)*o.tau/.03))*1e3:0,time:X(be().time),held:J,asleep:U,playing:Y,ready:ne,strokes:I}}function lo(o){if(!(se||de)){if(o.k==="slow")return e.classList.add("slow");if(o.k==="light")return Et();if((o.k==="ready"||o.k==="spots")&&(ye=o.spots,s=o.lcd,nn(),o.k==="ready"?(clearTimeout(ut),ne=!0,e.classList.add("three"),Re()):Fe()),o.k==="spot"&&(ye[o.i]=o.spot,o.i+1<5&&ce?.n!==o.i+1)){let l=X(be().time);on(l,.4)===o.i+1&&(At(o.i+1,o.spot),Fe(),ze())}o.k==="key"&&o.id===xe&&(Z=o.key,a?.(Z)),o.k==="stats"&&(Ke=o)}}function Et(){de||se||(clearTimeout(ut),de=!0,ne=!0,ke.end(),e.classList.remove("three"),e.classList.add("light"),G&&yt(),Re())}let Lt=[],cn=o=>{if(se)return;if(Lt.push(o)<12)return void requestAnimationFrame(cn);Lt.slice(1).map((y,w)=>y-Lt[w]).sort((y,w)=>y-w)[5]>28&&(e.classList.add("slow"),ke.post({k:"weak"}))};requestAnimationFrame(cn);let $t=0,un=new ResizeObserver(()=>{cancelAnimationFrame($t),$t=requestAnimationFrame(()=>{se||en()})});function Dt(o){o===4&&(o=0),J=le=oe=!1,C={t0:H[o]+lt[o][0]+.15,at:Q(),r0:Oe(),r1:Oe(),tau:.11,sleep:U||document.hidden},Ye()}function fn(){n.matches&&(Y=!1,Dt(ee),c?.(!1))}n.addEventListener("change",fn);function qt(){clearTimeout(ut),!ne&&!U&&!document.hidden&&(ut=setTimeout(()=>{!ne&&!se&&Et()},3e3))}let pn=()=>{qt(),Re(!0)};return document.addEventListener("visibilitychange",pn),document.hidden&&(C={t0:C.t0,at:Q(),r0:0,r1:0,tau:.11,sleep:!0}),en(),Ye(),un.observe(e),qt(),{get scene(){return ee<0?0:ee},get playing(){return Y},get time(){return X(be().time)},set time(o){oe=!1,C={...C,t0:X(o),at:Q(),r0:Oe(),r1:Oe(),seek:void 0,max:void 0},Ye()},play(o){if(Y=o,!o)return Dt(ee);Re()},sleep(o){U=o,J=!1,qt(),Re(o)},hold(o){le!==o&&(le=o,sn())},push(o){if(!ne||!Y||U||n.matches||C.seek&&Q()<C.at+C.seek.len*1e3)return;let l=be();oe=!1,C={t0:X(l.time),at:Q(),r0:Te(l.rate+o,-15,15),r1:Oe(),tau:.2},Ye()},jump(o){if(!ne||U||document.hidden)return;let l=X(be().time),y=Ue(l),w=(y+o+5)%5;if(n.matches){let O=(y+o+4)%4;return Dt(O)}let g=H[w]+lt[w][0]+.15;o>0&&g<l&&(g+=B),o<0&&g>l&&(g-=B),J=oe=!1,C={t0:l,at:Q(),r0:0,r1:Oe(),tau:.11,seek:{to:g,len:Te(Math.abs(g-l)*.24,.75,1.25)}},Ye()},move(o,l,y,w,g){let O=e.getBoundingClientRect();ke.post({k:"move",x:o,y:l,over:y,px:w-O.left,py:g-O.top})},down(o,l){let y=e.getBoundingClientRect();Z=-1,ke.post({k:"down",id:++xe,px:o-y.left,py:l-y.top})},up(){ke.post({k:"up"})},get key(){return Z},state:ln,stats:()=>(ke.post({k:"stats"}),{...Ke,time:X(be().time),rate:be().rate,page:ee,held:J,light:de,ready:ne,running:document.getAnimations().length}),end(){se=!0,cancelAnimationFrame(q),cancelAnimationFrame($t),un.disconnect();for(let o of te)clearTimeout(o);clearTimeout(ut),n.removeEventListener("change",fn),document.removeEventListener("visibilitychange",pn),ft(ct),ft(tt),nt(),ke.end(),St.end()}}}var Wo=2.4,Yo=null,Xo=e=>Yo??(Yo=new Promise((t,n)=>{let r=new Worker(it("muzik.js"));r.onmessage=({data:a})=>{r.terminate();let i=kt();t([a.music,a.scenes].map(c=>{let f=i.createBuffer(2,c[0].length,a.rate);return c.forEach((p,d)=>f.copyToChannel(p,d)),f}))},r.onerror=a=>{a.preventDefault?.(),r.terminate(),n(a)},r.postMessage({strokes:e})}));function to(){let e=null,t,n,r,a,i=null,c=null,f="off",p=null,d=0,L=!1,A=!1;function $(v){let h=e.getOutputTimestamp?.(),D=e.currentTime,I=performance.now();return h?.contextTime>0&&h.performanceTime>0&&Math.abs(D-h.contextTime-(I-h.performanceTime)/1e3)<.4?h.contextTime+(v-performance.timeOrigin-h.performanceTime)/1e3:D+(v-Q())/1e3-(e.outputLatency||e.baseLatency||0)}function x(v){e=kt(),i=v,t=e.createBiquadFilter(),t.type="lowpass",t.frequency.value=2e4,t.Q.value=.4,n=e.createGain(),r=e.createGain(),a=e.createGain(),a.gain.value=.92;let h=e.createDynamicsCompressor();h.threshold.value=-3,h.knee.value=2,h.ratio.value=16,h.attack.value=.002,h.release.value=.12,t.connect(n).connect(a),r.connect(a),a.connect(h).connect(e.destination)}function k(v,h,D){c={parts:i.map((N,ae)=>{let Y=e.createBufferSource(),U=e.createGain();return Y.buffer=N,Y.loop=!0,Y.connect(U).connect(ae?r:t),U.gain.setValueAtTime(0,h),U.gain.linearRampToValueAtTime(1,h+D),Y.start(h,X(v)),{node:Y,g:U}}),zero:h-v}}function u(v,h){if(c){for(let{node:D,g:I}of c.parts)I.gain.cancelScheduledValues(v),I.gain.setTargetAtTime(0,v,h/3),D.stop(v+h*2),D.onended=()=>{D.disconnect(),I.disconnect()};c=null}}function m(v,h){t.frequency.cancelScheduledValues(h),t.frequency.setTargetAtTime(v?2e4:430,h,v?.1:.07),n.gain.cancelScheduledValues(h),n.gain.setTargetAtTime(v?1:.62,h,.08),r.gain.cancelScheduledValues(h),r.gain.setTargetAtTime(v?1:0,h,v?.02:.04)}function E(v=.13){f!=="off"&&(f="off",u(e.currentTime+.005,v))}function R(){let v=e.currentTime;if(f==="off")return;f==="run"&&(f="wait",m(!1,v+.005));let h=v-c.zero,D=we[Ue(X(p.time))],I=c.zero+Math.floor(h/B)*B+D;if(I-v>.45||I<v){d=setTimeout(()=>T(p),Math.max(60,(I<v?.1:I-v-.3)*1e3));return}u(I,.03),k(D-Wo,I,.012),d=setTimeout(()=>T(p),700)}function T(v){if(p=v,clearTimeout(d),A||(!L&&Ze()&&v.playing&&!v.asleep&&!document.hidden&&(L=!0,setTimeout(()=>{if(!A){if(!Ze()||p.asleep||document.hidden){L=!1;return}Xo(v.strokes).then(ae=>{A||(x(ae),T(p))},ae=>console.warn("M\xFCzik haz\u0131rlanamad\u0131.",ae))}},350)),!i||!Ze()))return;if(!v.run)return v.playing&&v.held&&!v.asleep&&!document.hidden?R():E();let h=v.from-Q();if(h>70){f==="run"&&E(.06),d=setTimeout(()=>T(p),h-40);return}let D=e.currentTime+.03,I=$(v.zero),N=c?(c.zero-I)%B:99;N>B/2&&N<99&&(N-=B),N<-B/2&&(N+=B),!(f==="run"&&Math.abs(N)<.03)&&(m(!0,D),u(D,f==="run"?.03:.11),k(D-I,D,f==="off"?.05:.03),f="run")}return{follow:T,refresh(){p&&T(p)},stop(){clearTimeout(d),i&&E(.1)},waiting:()=>f==="wait",drift(){if(!c||f!=="run")return null;let v=(c.zero-$(p.zero))%B;return v>12&&(v-=B),v<-12&&(v+=B),v},mode:()=>f,end(){A=!0,clearTimeout(d),i&&E(.45)}}}var Ut=document.documentElement.dataset.ders!=="denklem",ht=matchMedia("(prefers-reduced-motion: reduce)"),Ne=e=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${e}"/></svg>`,Zo=Ne("M9 5v14M15 5v14"),Qt=Ne("M8 5.2v13.6L19 12z"),gt=Ne("M5 19 19 5M6 5h13v13"),_o=Ne("M5 5l14 14M5 19 19 5"),Uo=Ne("M3 9h4l5-4v14l-5-4H3zM15.5 8.6a5 5 0 0 1 0 6.8M18 5a9.2 9.2 0 0 1 0 14"),Qo=Ne("M3 9h4l5-4v14l-5-4H3zM16 9l6 6M16 15l6-6"),oo='<button type="button" class="speaker"></button>',wt=[["Modeller","\xD6rnek verilerle OLS, ARDL veya VECM \xE7al\u0131\u015Ft\u0131r.","Model se\xE7"],["Veri setleri","Alt\u0131 \xF6rnekten birini se\xE7ip kendi denklemini kur.","Veri se\xE7"],["Dosya a\xE7","Excel veya CSV dosyan\u0131 buraya b\u0131rak. En fazla 10 MB.","Dosya se\xE7"],["K\u0131lavuz","EViews\u2019te kulland\u0131\u011F\u0131n i\u015Flemleri burada ad\u0131m ad\u0131m bul.","K\u0131lavuzu a\xE7"]],ro=[["ilk-model","OLS","En k\xFC\xE7\xFCk kareler","T\xFCketim, gelir ve faiz"],["ilk-ardl","ARDL","K\u0131sa ve uzun d\xF6nem","T\xFCketim ve gelir"],["ilk-vecm","VECM","Hata d\xFCzeltme","T\xFCrkiye \xB7 1950\u20132023"]],Jt=[["tuketim","T\xFCketim","60 \xE7eyrek","M3 5h3l3 12h10l2-9H7M10 20h.1M18 20h.1","#fb7331"],["talep","Talep","60 \xE7eyrek","M4 4h8l9 9-8 8-9-9zM8 8h.1","#556dff"],["pwt","T\xFCrkiye","1950\u20132023","M2 9l10-6 10 6H2zm4 3v6m6-6v6m6-6v6M3 21h18","#f64660"],["mroz","Emek arz\u0131","753 g\xF6zlem","M8 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8m-6 9v-1a6 5 0 0 1 12 0v1m2-16a4 4 0 0 1 0 7m1 3q5 1 5 6","#8052ea"],["grunfeld","Yat\u0131r\u0131m","10 firma","M3 8h18v12H3zM8 8V4h8v4M3 12q9 4 18 0M12 13v3","#0e9d9d"],["getiri","Hisse getirisi","600 ay","M10 15h4a3 3 0 1 0 0-6h-4a2 2 0 0 1 0-4h5M12 2v16M5 3q-7 8 0 15m14-15q7 8 0 15M6 21h12","#1378de"]],ao='<div class="word"><svg viewBox="0 0 36 32" fill="currentColor" aria-hidden="true"><path d="M8 2h27l-5 7H3zM5 12.5h25l-5 7H0zM4 23h20l-5 7H0z"/></svg>Ekonometri</div>',Jo=Ne("M20 12H4m7-7-7 7 7 7");function no(e){let t=(e?Jt:ro).map((n,r)=>`<button type="button" ${r?"":"autofocus"} class="app-item" data-row="${r}" data-e="${e?"ornek":n[0]}" ${e?'data-ornek="'+n[0]+'"':""}>
   <span class="line"><b>${n[1]}</b><span class="caption">${n[2]}${e?"":"<small>"+n[3]+"</small>"}</span>${gt}</span>
 </button>`).join("");return`<dialog class="kit ${e?"data-kit":"model-kit"}" aria-labelledby="folder${e}" id="apps${e}">
 <section class="desk">
 <header>${ao}<div class="kit-controls">${oo}<button type="button" class="dismiss back">${Jo}Geri</button></div></header>
 <div class="selection"><h2 id="folder${e}">${e?"Veri setleri":"Model se\xE7"}</h2>
 <div class="choices">${t}</div><p role="status" class="note"></p></div>
 <div class="prop" ${e?'aria-hidden="true"':""}></div><div class="credit" aria-hidden="true"></div>
 </section></dialog>`}var er=e=>[...e].map(t=>t===" "?'<span class="gap"> </span>':"<span>"+t+"</span>").join(""),so=e=>`<span>${wt[e][2]}</span>${gt}`;function tr(e,t){return`<div class="giris gallery" id="birak" data-page="4">
 <header class="mast">
 ${ao}
 <nav aria-label="H\u0131zl\u0131 eri\u015Fim">${wt.map((n,r)=>`<button type="button" data-jump="${r}">${n[0]}${r===3?gt:""}<i class="fill"></i></button>`).join("")}</nav>
 </header>
 <div class="feature">
 <button class="object" tabindex="-1" aria-label="Modelleri a\xE7" type="button"><span class="pool"></span><span class="still" aria-hidden="true"></span></button>
 <div class="legend"><h1 class="gizli">Ekonometri</h1>
 <div class="mask" aria-hidden="true">${wt.map(n=>`<div class="name">${er(n[0])}</div>`).join("")}</div>
 <div class="descs">${wt.map(n=>`<p class="desc">${n[1]}</p>`).join("")}</div>
 <button type="button" class="go">${so(0)}</button>
 <input type="file" id="dosya" hidden accept=".xlsx,.xlsm,.csv" aria-label="Dosya se\xE7">
 </div>
 </div>
 <div class="wipe back" aria-hidden="true"></div>
 <div class="autograph" aria-hidden="true"><canvas></canvas><p>startup builder and developer</p></div>
 <canvas class="stage" aria-hidden="true"></canvas>
 <div class="dots" aria-hidden="true"></div>
 <div class="wipe front" aria-hidden="true"></div>
 <div class="basement"><div class="message"><p class="alt" role="status"></p>${e?`<p class="oops" role="alert">${e} <a target="_blank" href="${t}#veri" rel="noopener">Aktar\u0131m k\u0131lavuzu</a></p>`:""}</div>
 ${Ut?`<button type="button" class="watch" aria-haspopup="dialog">${Qt}Filmi izle <small>0:08</small></button>`:`<button type="button" class="watch" data-e="ilk-film">Ders \xF6rne\u011Fi ${gt}</button>`}
 <div class="advance">${oo}<button type="button" class="flow"></button></div></div>
 <div class="droptext">Dosyan\u0131 buraya b\u0131rak</div>${no(0)}${no(1)}${Ut?Gn(Ne,Qt,_o,gt):""}</div>`}function nr(e,t){let n=new AbortController,r=(s,q,te,Z)=>s.addEventListener(q,te,{signal:n.signal,...Z}),a=s=>e.querySelector(s),i=a(".object"),c=a(".go"),f=a(".flow"),p=!1,d=null,L=!1,A,$=!1,x=!1,k,u=()=>{let s=a(".alt").textContent;for(let q of e.querySelectorAll(".note"))q.textContent=s},m=new MutationObserver(u);m.observe(a(".alt"),{childList:!0}),u();let E=0,R=to(),T=eo(e,{sets:Jt,reduced:ht,onPlayback:()=>h(),onFlow:s=>R.follow(s),pulse:()=>R.waiting(),onKey(s){s>=0&&ve("press")},onScene(s,q){R.refresh(),e.querySelectorAll("[data-jump]").forEach((te,Z)=>te.setAttribute("aria-current",s===Z?"true":"false")),s!==4&&(i.setAttribute("aria-label",["Modelleri a\xE7","Veri setlerini a\xE7","Disketten dosya se\xE7","Ders k\u0131lavuzunu a\xE7"][s]),E!==s&&(E=s,c.innerHTML=so(s),q>=0&&!ht.matches&&c.animate([{transform:"scale(.94)"},{transform:"scale(1.02)",offset:.55},{transform:"none"}],{duration:340,easing:"ease-out"})))}}),v=Ut?Hn(e,r,T,R):null;function h(){let s=T.playing;f.innerHTML=s?Zo:Qt,f.title=s?"Ak\u0131\u015F\u0131 durdur":"Ak\u0131\u015F\u0131 ba\u015Flat",f.setAttribute("aria-label",f.title)}h();let D=()=>T.hold($||x||c.matches(":focus-visible"));function I(){clearTimeout(k),($||x)&&(k=setTimeout(()=>{$=x=!1,D()},$?6e3:1600))}function N(s){ve("scene"),T.jump(s)}let ae,Y,U=()=>he()?zn()?"wait":"on":"off",le="";function J(){let s=U();for(let q of e.querySelectorAll(".speaker"))q.dataset.state!==s&&(q.dataset.state=s,q.title=s==="on"?"Sesi kapat":"Sesi a\xE7",q.setAttribute("aria-label",q.title),q.innerHTML=(s==="on"?Uo:Qo)+"<span>Sesi a\xE7</span>")}let ne=Fn(()=>{J(),he()?R.refresh():R.stop()});J();function de(s){s.target.closest?.(".film-dialog,.watch,.flow")||s.metaKey||s.ctrlKey||s.altKey||(le=U(),Mt())}function se(){let s=le||U();le="",s==="wait"?Mt():In(!he()),he()&&ve("toggle")}async function oe(s){if(!(p||!s.open)){p=!0,ve("close");try{await Y?.close()}finally{n.signal.aborted||(s.close(),Y?.dispose(),Y=null,ae?.focus({preventScroll:!0}),T.sleep(!1)),p=!1}}}function C(s,q,te=!1){if(p||a("dialog[open]"))return;if(q===2)return ve("select"),a("#dosya").click();if(q===3){ve("paper"),window.open(t,"_blank","noopener");return}let Z=a("#apps"+q);ae=s===i?c:s,T.sleep(!0),te||ve("open");let xe=Z.querySelector(".credit");if(!xe.firstChild){let Ke=document.querySelector(".imza");for(let De of Ke.querySelectorAll(".hand,.imza-alt")){let qe=De.cloneNode(!0);qe.querySelector("[id]")?.removeAttribute("id"),xe.append(qe)}}Z.showModal(),Y=En(Z,ht,ro,Jt,()=>ve("press"))}function ee(){let s=["#modeller","#veriler"].indexOf(location.hash);if(!(s<0||a("dialog[open]"))){C(a('[data-jump="'+s+'"]'),s,!0);try{history.replaceState(null,"",location.href.split("#")[0])}catch{}}}r(window,"hashchange",ee),ee(),r(e,"pointerdown",s=>{e.classList.add("by-pointer"),de(s)}),r(e,"touchend",s=>{s.target.closest(".film-dialog,.watch,.flow")||Mt()},{passive:!0}),r(e,"click",s=>{let q=s.target.closest("button");if(!s.target.closest(".film-dialog,.watch")){if(s.target.matches("dialog"))return oe(s.target);if(q){if(q.matches(".speaker"))return se();if(q===f)return T.play(!T.playing),Ze()&&ve("toggle"),h();if(q.matches(".app-item,.pick-key")){if(p){s.stopPropagation();return}ve("select")}if(q.matches(".dismiss"))return oe(q.closest("dialog"));if(q.matches("[data-jump]")&&C(q,Number(q.dataset.jump)),q===c&&C(q,E),q===i){let te=E;if(clearTimeout(A),!L){let Z=T.key;te===0&&Z>=0&&Z<3?A=setTimeout(()=>{a("dialog[open]")||a('#apps0 .app-item[data-row="'+Z+'"]').click()},105):Z>=0?A=setTimeout(()=>C(q,te),105):C(q,te)}L=!1}}}});for(let s of e.querySelectorAll("dialog.kit"))r(s,"cancel",q=>{q.preventDefault(),oe(s)});r(window,"keydown",s=>{e.classList.remove("by-pointer"),["Enter"," ","ArrowLeft","ArrowRight"].includes(s.key)&&de(s),!(s.metaKey||s.ctrlKey||s.altKey||a("dialog[open]")||s.repeat)&&(s.key==="ArrowLeft"||s.key==="ArrowRight"?(s.preventDefault(),N(s.key==="ArrowLeft"?-1:1)):s.key===" "&&!s.target.closest?.("button,a,input")&&(s.preventDefault(),T.play(!T.playing),h()))}),r(e,"wheel",s=>{if(!T.playing||ht.matches||a("dialog[open]")||s.ctrlKey||document.documentElement.scrollHeight>innerHeight+4)return;let q=(Math.abs(s.deltaY)>Math.abs(s.deltaX)?s.deltaY:s.deltaX)*(s.deltaMode===1?18:1);T.push(Math.max(-160,Math.min(160,q))*.024)},{passive:!0}),r(i,"pointerdown",s=>{L=!1,T.down(s.clientX,s.clientY)}),r(e,"pointerdown",s=>{d=s.pointerType==="mouse"||s.target.closest("dialog")?null:[s.clientX,s.clientY]}),r(e,"pointercancel",()=>{d=null,T.up()}),r(e,"pointerup",s=>{T.up(),d&&Math.abs(s.clientX-d[0])>44&&Math.abs(s.clientX-d[0])>Math.abs(s.clientY-d[1])&&(L=!0,setTimeout(()=>L=!1,240),N(s.clientX<d[0]?1:-1)),d=null});let G=0,ye=null;return r(e,"pointermove",s=>{s.pointerType!=="mouse"||ht.matches||a("dialog[open]")||(ye=s,!G&&(G=requestAnimationFrame(()=>{if(G=0,a("dialog[open]"))return;let{clientX:q,clientY:te,target:Z}=ye;if(x=!!Z.closest(".object"),$=!!Z.closest(".go"),!e.classList.contains("light")){let xe=(x?i:e).getBoundingClientRect(),Ke=qe=>Math.min(1,Math.max(-1,qe)),De=x?1:.35;T.move(Ke((q-xe.left)/xe.width*2-1)*De,Ke((te-xe.top)/xe.height*2-1)*De,x,q,te)}D(),I()})))}),r(e,"pointerleave",()=>{cancelAnimationFrame(G),G=0,x=$=!1,T.move(0,0,!1,0,0),D(),I()}),r(c,"focus",D),r(c,"blur",D),r(e,"dragleave",s=>{s.relatedTarget&&e.contains(s.relatedTarget)&&s.stopPropagation()}),()=>{cancelAnimationFrame(G),clearTimeout(A),clearTimeout(k),ne(),R.end(),Y?.dispose(),m.disconnect(),n.abort(),v?.(),T.end()}}return yo(or);})();

const HIZLI_ORNEKLER = {"/api/ornek/tuketim":{"veri":{"ad":"Tüketim fonksiyonu","sutunlar":[{"ad":"DATE","tur":"metin","eksik":0,"rol":"donem"},{"ad":"TUKETIM","tur":"sayı","eksik":0,"rol":"degisken","dolu":60,"ort":91.51128166666668,"enaz":65.6875,"encok":119.5584},{"ad":"GELIR","tur":"sayı","eksik":0,"rol":"degisken","dolu":60,"ort":133.2532566666667,"enaz":99.5387,"encok":176.9046},{"ad":"FAIZ","tur":"sayı","eksik":0,"rol":"degisken","dolu":60,"ort":12.282891666666668,"enaz":6.5676,"encok":17.7877}],"satir_sayisi":60,"yapi":"zaman","panel":null,"yapi_neden":"DATE sütunu dönem gibi görünüyor, zaman serisi seçildi.","aralik":["2010Q1","2024Q4"],"veri_turu":"zaman","orneklem_metin":"2010Q1 2024Q4","filtreler":[],"toplam":60,"secili":60,"onizleme":[["2010Q1",72.174,105.0716,11.5574],["2010Q2",68.0983,99.5387,10.1858],["2010Q3",72.7923,101.9804,12.8207],["2010Q4",69.3057,104.0586,15.4333],["2011Q1",68.9663,101.4324,13.3677],["2011Q2",74.8888,104.7775,13.1683],["2011Q3",74.3657,105.7499,13.1807],["2011Q4",70.392,101.4789,13.6931],["2012Q1",77.8173,110.7957,14.8915],["2012Q2",75.8134,110.5533,14.0886],["2012Q3",66.6444,107.8941,17.5053],["2012Q4",71.4713,110.2838,15.5205]],"sayfalar":["Veri"],"sayfa":"Veri","sayiya_cevrilen":{},"belirsiz":{},"ayirici":{},"ornek":true,"not":"Sentetik örnek veri, 60 çeyrek. Tüketim, gelir ve faizle LS veya ARDL tahmin et."},"tablo":{"etiketler":["2010Q1","2010Q2","2010Q3","2010Q4","2011Q1","2011Q2","2011Q3","2011Q4","2012Q1","2012Q2","2012Q3","2012Q4","2013Q1","2013Q2","2013Q3","2013Q4","2014Q1","2014Q2","2014Q3","2014Q4","2015Q1","2015Q2","2015Q3","2015Q4","2016Q1","2016Q2","2016Q3","2016Q4","2017Q1","2017Q2","2017Q3","2017Q4","2018Q1","2018Q2","2018Q3","2018Q4","2019Q1","2019Q2","2019Q3","2019Q4","2020Q1","2020Q2","2020Q3","2020Q4","2021Q1","2021Q2","2021Q3","2021Q4","2022Q1","2022Q2","2022Q3","2022Q4","2023Q1","2023Q2","2023Q3","2023Q4","2024Q1","2024Q2","2024Q3","2024Q4"],"toplam_satir":60,"adlar":["TUKETIM","GELIR","FAIZ"],"degerler":{"TUKETIM":[72.174,68.0983,72.7923,69.3057,68.9663,74.8888,74.3657,70.392,77.8173,75.8134,66.6444,71.4713,72.2996,72.5698,68.1061,65.6875,77.6174,71.4442,71.5132,80.291,80.3369,82.9599,79.5874,85.1661,80.7662,82.6388,86.6757,79.8597,89.8679,84.3266,91.3462,88.9533,91.9879,101.349,99.6305,105.3425,89.2301,106.8505,111.8949,107.8711,104.0665,106.5898,114.7101,101.7809,105.9038,110.3274,105.5552,116.7551,104.6147,107.4476,112.7014,113.062,111.1641,116.8129,111.3484,112.894,115.7447,119.287,111.4534,119.5584],"GELIR":[105.0716,99.5387,101.9804,104.0586,101.4324,104.7775,105.7499,101.4789,110.7957,110.5533,107.8941,110.2838,113.352,112.0995,113.2125,110.6482,117.7487,117.5439,119.093,114.7977,125.4474,122.0868,121.6015,129.9999,124.937,121.8925,126.2112,121.7554,132.9732,129.7914,130.0405,136.7243,129.8041,137.6257,131.1,136.5926,136.2643,145.573,147.8078,142.8558,147.7134,146.0111,149.6277,147.0504,145.5823,146.7095,154.6928,161.7243,157.2412,156.3243,165.113,161.5815,162.6805,164.6547,165.0348,166.0529,164.2403,171.6286,171.4327,176.9046],"FAIZ":[11.5574,10.1858,12.8207,15.4333,13.3677,13.1683,13.1807,13.6931,14.8915,14.0886,17.5053,15.5205,16.0872,17.7243,17.7877,15.6578,16.1858,16.4905,15.1474,12.968,15.5665,15.4942,14.5256,12.4964,12.9244,11.9894,11.8676,13.3092,13.1176,11.6247,11.0357,10.7679,9.5486,9.1142,8.0775,8.5436,11.095,9.2491,7.6723,7.4482,6.9648,8.4954,8.6155,6.5676,9.0886,8.0765,10.7724,9.5903,11.8416,9.64,10.2791,11.4388,12.8133,12.6989,11.0129,13.179,13.4391,13.3306,13.4748,16.725]},"istat":{"TUKETIM":{"ortalama":91.51128166666668,"ortanca":89.0917,"en_buyuk":119.5584,"en_kucuk":65.6875,"std":17.497855110119726,"carpiklik":0.09843300958397572,"basiklik":1.4758258699416407,"jb":5.904657520605482,"jb_p":0.052217961131231005,"toplam":5490.6769,"kare_sapma":18064.321073829837,"gozlem":60},"GELIR":{"ortalama":133.2532566666667,"ortanca":130.0202,"en_buyuk":176.9046,"en_kucuk":99.5387,"std":22.046301221903505,"carpiklik":0.2368085381729351,"basiklik":1.8562088103454797,"jb":3.831428551344281,"jb_p":0.14723662747685498,"toplam":7995.1954000000005,"kare_sapma":28676.32445644733,"gozlem":60},"FAIZ":{"ortalama":12.282891666666668,"ortanca":12.7561,"en_buyuk":17.7877,"en_kucuk":6.5676,"std":2.902196304629882,"carpiklik":-0.030814759009422286,"basiklik":2.1822449304068194,"jb":1.6813038783414567,"jb_p":0.43142916615232085,"toplam":736.9735000000001,"kare_sapma":496.9418600458333,"gozlem":60}},"ortak_istat":{"TUKETIM":{"ortalama":91.51128166666668,"ortanca":89.0917,"en_buyuk":119.5584,"en_kucuk":65.6875,"std":17.497855110119726,"carpiklik":0.09843300958397572,"basiklik":1.4758258699416407,"jb":5.904657520605482,"jb_p":0.052217961131231005,"toplam":5490.6769,"kare_sapma":18064.321073829837,"gozlem":60},"GELIR":{"ortalama":133.2532566666667,"ortanca":130.0202,"en_buyuk":176.9046,"en_kucuk":99.5387,"std":22.046301221903505,"carpiklik":0.2368085381729351,"basiklik":1.8562088103454797,"jb":3.831428551344281,"jb_p":0.14723662747685498,"toplam":7995.1954000000005,"kare_sapma":28676.32445644733,"gozlem":60},"FAIZ":{"ortalama":12.282891666666668,"ortanca":12.7561,"en_buyuk":17.7877,"en_kucuk":6.5676,"std":2.902196304629882,"carpiklik":-0.030814759009422286,"basiklik":2.1822449304068194,"jb":1.6813038783414567,"jb_p":0.43142916615232085,"toplam":736.9735000000001,"kare_sapma":496.9418600458333,"gozlem":60}},"ortak_gozlem":60,"korelasyon":[[1.0,0.9559281113882708,-0.5875039082145536],[0.9559281113882708,1.0,-0.4149850660054534],[-0.5875039082145536,-0.4149850660054534,1.0]],"orneklem_metin":"2010Q1 2024Q4"},"modeller":{"ls":{"ayar":{"yontem":"ls","kovaryans":"ols","orneklem":"","bg_gecikme":2,"arch_gecikme":1,"reset_terim":1,"spec":"tuketim c gelir faiz"},"sonuc":{"bagimli":"TUKETIM","x":["GELIR","FAIZ"],"yontem":"En küçük kareler (OLS)","kovaryans":"ols","kovaryans_ad":"Sıradan standart hatalar","veri_turu":"zaman","nw_bant":3,"orneklem":["2010Q1","2024Q4"],"gozlem":60,"cikarilan":0,"denklem":"TUKETIM = C + GELIR + FAIZ","ozet":{"r2":0.9577804991226707,"r2_duz":0.9562991131269749,"ser":3.6578841056356204,"ssr":762.6666194249169,"ll":-161.41060518227906,"f":646.5435085153676,"f_p":6.716193497486036e-40,"f_ad":"F-statistic","wald_f":null,"wald_f_p":null,"ort_y":91.51128166666668,"sd_y":17.497855110119726,"aic":5.480353506075968,"sc":5.585070734187073,"hq":5.521314170718863,"dw":2.075431658183486},"katsayilar":[{"ad":"C","katsayi":17.59782800566747,"se":4.577707984274766,"t":3.8442443393329397,"p":0.0003069249674810682,"alt":8.431125884436591,"ust":26.76453012689835,"kat_var":20.955410389292936,"vif":null,"vif_merkezsiz":93.9696345769298},{"ad":"GELIR","katsayi":0.6827868346065753,"se":0.02374153497217519,"t":28.75916975910756,"p":1.268673411938146e-35,"alt":0.635245230874245,"ust":0.7303284383389056,"kat_var":0.0005636604828350175,"vif":1.2080396561355244,"vif_merkezsiz":46.08925612168578},{"ad":"FAIZ","katsayi":-1.3897473105438582,"se":0.18035066429928548,"t":-7.705806440710538,"p":2.12015668662467e-10,"alt":-1.750893286363365,"ust":-1.0286013347243514,"kat_var":0.03252636211319357,"vif":1.2080396561355247,"vif_merkezsiz":23.213380667734604}],"testler":[{"kod":"bg","konu":"Seri korelasyon","ad":"Breusch-Godfrey LM, 2 gecikme","istatistik":"Obs*R-squared","deger":0.20738352425599738,"p":0.9015031320064465,"dagilim":"Ki-kare(2)","ikinci":{"istatistik":"F-statistic","deger":0.09538045419628036,"p":0.909177051328729,"dagilim":"F(2, 55)"},"durum":"geçti","ek":{"denklem":{"gozlem":60,"katsayilar":[{"ad":"C","katsayi":0.047724773856448625,"se":4.6574448146465555,"t":0.010246986439080409,"p":0.9918613096094188},{"ad":"GELIR","katsayi":-0.00038645776936758114,"se":0.024152487170760663,"t":-0.01600074421467584,"p":0.9872917011593909},{"ad":"FAIZ","katsayi":-1.139522223921527e-05,"se":0.18350824044609418,"t":-6.209651518381069e-05,"p":0.9999506788342902},{"ad":"RESID(-1)","katsayi":-0.05349536689343527,"se":0.13657668425198416,"t":-0.3916874039403113,"p":0.6968027242419323},{"ad":"RESID(-2)","katsayi":-0.028145307154684364,"se":0.1384241967780418,"t":-0.20332649789410986,"p":0.8396302368563573}],"ozet":{"r2":0.0034563920709332896,"r2_duz":-0.06901950668754431,"ser":3.71735620757248,"ssr":760.0305445687709,"ll":-161.3067338064625,"f":0.04769022709813573,"f_p":0.995595040989134,"ort_y":-9.450218385609333e-14,"sd_y":3.5953515643965552,"aic":5.54355779354875,"sc":5.718086507067258,"hq":5.611825567953575,"dw":1.9630424367922568},"bagimli":"RESID","not":"Presample missing value lagged residuals set to zero."}}},{"kod":"bpg","konu":"Değişen varyans","ad":"Breusch-Pagan-Godfrey","istatistik":"Obs*R-squared","deger":3.9063601831915884,"p":0.14182234565277596,"dagilim":"Ki-kare(2)","ikinci":{"istatistik":"F-statistic","deger":1.984739545954726,"p":0.14680051442589806,"dagilim":"F(2, 57)"},"durum":"geçti","ek":{"denklem":{"gozlem":60,"katsayilar":[{"ad":"C","katsayi":19.397942469485283,"se":16.466228916894835,"t":1.178044017691411,"p":0.2436740520799148},{"ad":"GELIR","katsayi":0.042451107288495146,"se":0.08539940752735362,"t":0.4970890140531474,"p":0.6210382873720758},{"ad":"FAIZ","katsayi":-1.004940919126784,"se":0.648729742890441,"t":-1.5490902492758076,"p":0.12689491460106936}],"ozet":{"r2":0.06510600305319314,"r2_duz":0.03230270491470866,"ser":13.157579566406001,"ssr":9867.948302639368,"ll":-238.21739228800098,"f":1.984739545954726,"f_p":0.14680051442589806,"ort_y":12.711110323748613,"sd_y":13.375383451005714,"aic":8.040579742933366,"sc":8.145296971044472,"hq":8.081540407576261,"dw":2.159738892900732},"bagimli":"RESID^2"},"olcekli":{"deger":2.126613452420286,"p":0.34531206788512453,"df":2}}},{"kod":"white","konu":"Değişen varyans","ad":"White (çapraz terimli)","istatistik":"Obs*R-squared","deger":6.2458922805385075,"p":0.28302250386459826,"dagilim":"Ki-kare(5)","ikinci":{"istatistik":"F-statistic","deger":1.2548926861898926,"p":0.2968408746817745,"dagilim":"F(5, 54)"},"durum":"geçti","ek":{"denklem":{"gozlem":60,"katsayilar":[{"ad":"C","katsayi":51.99888719706166,"se":120.97510753593782,"t":0.42983129551353744,"p":0.6690287760383343},{"ad":"GELIR","katsayi":0.5452802632241709,"se":1.2875398325021759,"t":0.4235055486900825,"p":0.6736085669968606},{"ad":"GELIR^2","katsayi":-0.003349183568659936,"se":0.0047060618752635995,"t":-0.711674359035566,"p":0.4797297521681748},{"ad":"GELIR*FAIZ","katsayi":0.03255472699942081,"se":0.043308220483190885,"t":0.7516985606013573,"p":0.45549622844864324},{"ad":"FAIZ","katsayi":-12.102371367960325,"se":9.509257485555331,"t":-1.2726936236971145,"p":0.20857929838691486},{"ad":"FAIZ^2","katsayi":0.2848898427815042,"se":0.21776517628274739,"t":1.3082433456284204,"p":0.19633220740152776}],"ozet":{"r2":0.10409820467564179,"r2_duz":0.02114433473820132,"ser":13.233221161822744,"ssr":9456.379685156517,"ll":-236.93932187569806,"f":1.2548926861898926,"f_p":0.2968408746817745,"ort_y":12.711110323748613,"sd_y":13.375383451005714,"aic":8.097977395856601,"sc":8.307411852078811,"hq":8.179898725142392,"dw":2.2630530621232268},"bagimli":"RESID^2"},"olcekli":{"deger":3.400249317334844,"p":0.6385319517695326,"df":5}}},{"kod":"arch","konu":"Koşullu varyans","ad":"ARCH LM, 1 gecikme","istatistik":"Obs*R-squared","deger":0.051130333700678876,"p":0.8211079532751349,"dagilim":"Ki-kare(1)","ikinci":{"istatistik":"F-statistic","deger":0.049439947490712545,"p":0.8248354872537855,"dagilim":"F(1, 57)"},"durum":"geçti","ek":{"denklem":{"gozlem":59,"katsayilar":[{"ad":"C","katsayi":13.275174853560125,"se":2.419489783031975,"t":5.486766237518221,"p":9.796453061623512e-07},{"ad":"RESID^2(-1)","katsayi":-0.029315578421529678,"se":0.13184372575420458,"t":-0.22235095567750052,"p":0.8248354872538112}],"ozet":{"r2":0.0008666158254352352,"r2_duz":-0.016662040037276338,"ser":13.515282059027001,"ssr":10411.782400698256,"ll":-236.3254731903687,"f":0.049439947490712545,"f_p":0.8248354872537855,"ort_y":12.905914892524736,"sd_y":13.404073777547293,"aic":8.078829599673515,"sc":8.149254597772014,"hq":8.1063206666922,"dw":2.0001831102084027},"bagimli":"RESID^2","ornek_bas":"2010Q2","ornek_son":"2024Q4"}}},{"kod":"jb","konu":"Normallik","ad":"Jarque-Bera","istatistik":"Jarque-Bera","deger":2.491214746382154,"p":0.2877660736428225,"dagilim":"Ki-kare(2)","ikinci":null,"durum":"geçti","ek":{"skewness":-0.23379406438995562,"kurtosis":2.088795376100084}},{"kod":"reset","konu":"Model kurulumu","ad":"Ramsey RESET, 1 uydurulan terim","istatistik":"F-statistic","deger":2.064585084505807,"p":0.15631979215848626,"dagilim":"F(1, 56)","ikinci":{"istatistik":"Likelihood ratio","deger":2.172254173784653,"p":0.14052012324437713,"dagilim":"Ki-kare(1)"},"durum":"geçti","ek":{"denklem":{"gozlem":60,"katsayilar":[{"ad":"C","katsayi":39.10450590886425,"se":15.639858509117998,"t":2.500310721229762,"p":0.015362870167032437},{"ad":"GELIR","katsayi":0.19179174106053987,"se":0.3425210965548274,"t":0.5599413962807974,"p":0.5777524921991544},{"ad":"FAIZ","katsayi":-0.5288248094112309,"se":0.6252445423863724,"t":-0.8457887651331812,"p":0.4012701652062868},{"ad":"FITTED^2","katsayi":0.0038493187464996594,"se":0.0026789677284423867,"t":1.4368664115031133,"p":0.15631979215848305}],"ozet":{"r2":0.9592816852873485,"r2_duz":0.9571003469991707,"ser":3.6241962423081455,"ssr":735.5487105545869,"ll":-160.3244780953867,"f":439.76749983548416,"f_p":7.033751387442252e-39,"ort_y":91.51128166666668,"sd_y":17.497855110119726,"aic":5.477482603179557,"sc":5.617105573994364,"hq":5.5320968227034175,"dw":2.205105410954583}},"reset":{"t":1.4368664115031133,"t_p":0.15631979215848305,"df_t":56,"test_ssr":27.117908870329984,"kisitli_ssr":762.6666194249169,"serbest_ssr":735.5487105545869,"df_test":1,"df_kisitli":57,"df_serbest":56,"kisitli_ll":-161.41060518227906,"serbest_ll":-160.3244780953867}}},{"kod":"chow","konu":"Yapısal kırılma","ad":"Chow kırılma noktası, 2017Q3","istatistik":"F-statistic","deger":1.6408347186555812,"p":0.19073240949874928,"dagilim":"F(3, 54)","ikinci":{"istatistik":"Likelihood ratio","deger":5.234342704613542,"p":0.1554199815567806,"dagilim":"Ki-kare(3)"},"durum":"geçti","ek":{"nokta":30,"not":null,"wald":{"deger":4.9225041559667435,"p":0.1775605214057274,"df":3}}}],"test_ayar":{"bg":2,"arch":1,"reset":1},"seri":{"etiket":["2010Q1","2010Q2","2010Q3","2010Q4","2011Q1","2011Q2","2011Q3","2011Q4","2012Q1","2012Q2","2012Q3","2012Q4","2013Q1","2013Q2","2013Q3","2013Q4","2014Q1","2014Q2","2014Q3","2014Q4","2015Q1","2015Q2","2015Q3","2015Q4","2016Q1","2016Q2","2016Q3","2016Q4","2017Q1","2017Q2","2017Q3","2017Q4","2018Q1","2018Q2","2018Q3","2018Q4","2019Q1","2019Q2","2019Q3","2019Q4","2020Q1","2020Q2","2020Q3","2020Q4","2021Q1","2021Q2","2021Q3","2021Q4","2022Q1","2022Q2","2022Q3","2022Q4","2023Q1","2023Q2","2023Q3","2023Q4","2024Q1","2024Q2","2024Q3","2024Q4"],"gercek":[72.174,68.0983,72.7923,69.3057,68.9663,74.8888,74.3657,70.392,77.8173,75.8134,66.6444,71.4713,72.2996,72.5698,68.1061,65.6875,77.6174,71.4442,71.5132,80.291,80.3369,82.9599,79.5874,85.1661,80.7662,82.6388,86.6757,79.8597,89.8679,84.3266,91.3462,88.9533,91.9879,101.349,99.6305,105.3425,89.2301,106.8505,111.8949,107.8711,104.0665,106.5898,114.7101,101.7809,105.9038,110.3274,105.5552,116.7551,104.6147,107.4476,112.7014,113.062,111.1641,116.8129,111.3484,112.894,115.7447,119.287,111.4534,119.5584],"uydurulan":[73.27746760983612,71.40585374378337,69.41116916929022,67.19928294544272,68.27681020505834,70.83791605922323,71.48462511054392,67.85633601801656,72.55225122172334,73.50257180865037,66.93855542212937,71.32858158275614,72.63593834781084,69.50559251537476,70.17742428280339,71.3865767995491,75.50091813870594,74.9376273894558,77.86190208773631,77.95794308564997,81.6181596517114,79.42406494588487,80.43881774004306,88.99320993435853,84.94151662051613,84.1621858379149,87.28020856295457,82.23438726243457,90.16002900038441,90.06229160994414,91.05093497635498,95.98671995126205,92.95621739416374,98.90040913142278,95.88549812167147,98.98801186798707,95.21805166206411,104.13924402989926,107.85648960714357,104.7867715744647,108.77528075216651,105.4858254900973,107.78828370413913,108.87460071257037,104.36864839080339,106.54484896377335,108.24912132599285,114.69295724932287,108.50321747087074,110.93683790111334,116.04945904825156,112.02650738580073,110.86668243869082,112.37362729989734,114.97626854130824,112.66108216825215,111.0619894763718,116.25741102968959,115.92325152660973,115.14243609816378],"artik":[-1.103467609836116,-3.307553743783373,3.381130830709779,2.1064170545572836,0.6894897949416645,4.050883940776771,2.8810748894560874,2.535663981983433,5.265048778276665,2.3108281913496285,-0.2941554221293643,0.1427184172438558,-0.3363383478108375,3.0642074846252427,-2.0713242828033884,-5.699076799549104,2.116481861294062,-3.4934273894558032,-6.348702087736314,2.333056914350024,-1.2812596517113946,3.5358350541151395,-0.8514177400430611,-3.827109934358532,-4.175316620516128,-1.5233858379149012,-0.6045085629545639,-2.3746872624345627,-0.29212900038440637,-5.735691609944141,0.2952650236450154,-7.033419951262047,-0.9683173941637477,2.4485908685772273,3.745001878328523,6.354488132012932,-5.98795166206412,2.711255970100737,4.038410392856434,3.084328425535304,-4.708780752166504,1.1039745099026987,6.921816295860864,-7.093700712570367,1.5351516091966175,3.78255103622665,-2.6939213259928465,2.0621427506771255,-3.888517470870738,-3.4892379011133414,-3.3480590482515566,1.0354926141992706,0.2974175613091887,4.439272700102663,-3.6278685413082457,0.23291783174785508,4.682710523628188,3.0295889703104137,-4.46985152660973,4.415963901836221]},"sabit":true,"chow_not":null,"etiket_not":null,"saglik":{"gecti":7,"sinirda":0,"kaldi":0,"hesaplanamadi":0,"toplam":7},"yorum":{"cumleler":["GELIR katsayısı 0,68 ve %5'te anlamlı: GELIR bir birim artınca TUKETIM ortalama 0,68 birim artıyor.","FAIZ katsayısı -1,39 ve %5'te anlamlı: FAIZ bir birim artınca TUKETIM ortalama 1,39 birim azalıyor.","Değişkenler TUKETIM değişimindeki payın %95,8'ini açıklıyor."],"nw_oner":false,"nw_acik":false,"white_oner":false,"white_acik":false,"dw_uyari":false,"sahte_regresyon":false,"cokluluk":false},"korelogram":{"gecikme":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29],"ac":[-0.05129868260898587,-0.025302627528699623,0.20366466633670666,0.04588164393234557,0.0333951074315862,-0.04063730472130881,0.03718017888865043,-0.05929726566135772,-0.019478493910394617,-0.20778580772214078,-0.05786473368899925,0.04096619658665302,-0.14266739007071208,0.17384727568502173,-0.12671193936509642,-0.1697262164565462,0.0060829982461643286,0.07733924511509148,-0.020594698264435683,-0.1675704796385889,-0.03386780241996372,0.019292078487869874,-0.05494246265330141,-0.1501577320892478,0.07009419768067518,0.10650041405636129,-0.12352221018271238,-0.009609961749779737,0.04717396897430898],"pac":[-0.0512986826089859,-0.02800788665573184,0.2015817395941833,0.06837571538964954,0.05062403013707422,-0.0787448634871692,0.008730501066672234,-0.08404567262692376,-0.006518145080849495,-0.23246571812309197,-0.05794957745485279,0.030029334042995487,-0.03893439711628782,0.23255502527046856,-0.10861510837256268,-0.17786161689980365,-0.10858487760660614,0.09296974221579103,0.040120120971819904,-0.1647070044742399,-0.1833479618911571,0.02317863554628334,0.009463662217282131,-0.0432488304221901,0.022003554272583478,-0.009401077496845085,-0.0729077752259275,-0.04840113558664281,0.052309027780313384],"q":[0.16592176263038957,0.20698433867633304,2.9140542033822356,3.0538946664136017,3.129324984692982,3.2430874437716213,3.3401138666424592,3.5916549524016657,3.619329689991161,6.8315453666624,7.0857449165853295,7.215807684450493,8.82680387988177,11.270914662028437,12.598203683115317,15.033703624385184,15.036904802703923,15.566682299515747,15.605165390719742,18.216592895826267,18.326001724329313,18.362436607688824,18.665935743714854,20.995828009354106,21.518030613937277,22.75901585165305,24.478978864966095,24.489714711127842,24.756760712982533],"p":[0.683761995606097,0.901683083489518,0.4050670272136222,0.5488471197542715,0.6800555322187201,0.7777763142431082,0.8518589516296637,0.8919610734989064,0.9346368413102029,0.7412466540865951,0.7920977837653599,0.8430286624342271,0.785894802678959,0.6646345748057199,0.6333013522064489,0.5221714090840286,0.5928233330921524,0.6227600431952314,0.6834373311468097,0.5731426563925239,0.6282908611689639,0.6842962234524266,0.7204345665881227,0.6389713326262199,0.6633983601335922,0.6465419638300713,0.6036355016973396,0.6554438367954011,0.6908059399856991],"sinir":0.2530349119522179},"filtreler":[],"toplam":60,"histogram":{"kenar":[-7.093700712570367,-5.091483997080191,-3.0892672815900157,-1.0870505660998404,0.9151661493903358,2.917382864880512,4.9195995803706865,6.921816295860864],"sayi":[6,10,6,11,12,12,3],"ozet":{"ortalama":-9.450218385609333e-14,"ortanca":0.26409142769643523,"en_buyuk":6.921816295860864,"en_kucuk":-7.093700712570367,"std":3.5953515643965552,"carpiklik":-0.23379406438995562,"basiklik":2.088795376100084,"jb":2.491214746382154,"jb_p":0.2877660736428225}},"veri_adi":"Tüketim fonksiyonu","zaman":{"tarih":"12/22/26","saat":"16:37"},"spec":"tuketim c gelir faiz","komut":"ls tuketim c gelir faiz","orneklem_metin":"2010Q1 2024Q4"},"veri":{"ad":"Tüketim fonksiyonu","sutunlar":[{"ad":"DATE","tur":"metin","eksik":0,"rol":"donem"},{"ad":"TUKETIM","tur":"sayı","eksik":0,"rol":"degisken","dolu":60,"ort":91.51128166666668,"enaz":65.6875,"encok":119.5584},{"ad":"GELIR","tur":"sayı","eksik":0,"rol":"degisken","dolu":60,"ort":133.2532566666667,"enaz":99.5387,"encok":176.9046},{"ad":"FAIZ","tur":"sayı","eksik":0,"rol":"degisken","dolu":60,"ort":12.282891666666668,"enaz":6.5676,"encok":17.7877},{"ad":"resid","tur":"sayı","eksik":0,"rol":"degisken","dolu":60,"ort":-9.450218385609333e-14,"enaz":-7.093700712570367,"encok":6.921816295860864,"turetilmis":{"islev":"resid"}}],"satir_sayisi":60,"yapi":"zaman","panel":null,"yapi_neden":"DATE sütunu dönem gibi görünüyor, zaman serisi seçildi.","aralik":["2010Q1","2024Q4"],"veri_turu":"zaman","orneklem_metin":"2010Q1 2024Q4","filtreler":[],"toplam":60,"secili":60,"onizleme":[["2010Q1",72.174,105.0716,11.5574,-1.103467609836116],["2010Q2",68.0983,99.5387,10.1858,-3.307553743783373],["2010Q3",72.7923,101.9804,12.8207,3.381130830709779],["2010Q4",69.3057,104.0586,15.4333,2.1064170545572836],["2011Q1",68.9663,101.4324,13.3677,0.6894897949416645],["2011Q2",74.8888,104.7775,13.1683,4.050883940776771],["2011Q3",74.3657,105.7499,13.1807,2.8810748894560874],["2011Q4",70.392,101.4789,13.6931,2.535663981983433],["2012Q1",77.8173,110.7957,14.8915,5.265048778276665],["2012Q2",75.8134,110.5533,14.0886,2.3108281913496285],["2012Q3",66.6444,107.8941,17.5053,-0.2941554221293643],["2012Q4",71.4713,110.2838,15.5205,0.1427184172438558]],"sayfalar":["Veri"],"sayfa":"Veri","sayiya_cevrilen":{},"belirsiz":{},"ayirici":{},"ornek":true,"not":"Sentetik örnek veri, 60 çeyrek. Tüketim, gelir ve faizle LS veya ARDL tahmin et."}},"film":{"ayar":{"yontem":"ls","kovaryans":"ols","orneklem":"","bg_gecikme":2,"arch_gecikme":1,"reset_terim":1,"spec":"tuketim c gelir"},"sonuc":{"bagimli":"TUKETIM","x":["GELIR"],"yontem":"En küçük kareler (OLS)","kovaryans":"ols","kovaryans_ad":"Sıradan standart hatalar","veri_turu":"zaman","nw_bant":3,"orneklem":["2010Q1","2024Q4"],"gozlem":60,"cikarilan":0,"denklem":"TUKETIM = C + GELIR","ozet":{"r2":0.9137985541423461,"r2_duz":0.9123123223172142,"ser":5.1814832701966616,"ssr":1557.1705950010178,"ll":-182.82474709481752,"f":614.8425425227383,"f_p":1.4695036866025957e-32,"f_ad":"F-statistic","wald_f":null,"wald_f_p":null,"ort_y":91.51128166666668,"sd_y":17.497855110119726,"aic":6.1608249031605835,"sc":6.230636388567987,"hq":6.188132012922514,"dw":1.1245957971927896},"katsayilar":[{"ad":"C","katsayi":-9.588948482011217,"se":4.131785135460865,"t":-2.3207761700177696,"p":0.023836034445257746,"alt":-17.85961502839462,"ust":-1.3182819356278141,"kat_var":17.071648405615353,"vif":null,"vif_merkezsiz":38.152105262110084},{"ad":"GELIR","katsayi":0.7587073868039141,"se":0.030597951893266293,"t":24.796018682900254,"p":1.469503686602601e-32,"alt":0.6974589315201282,"ust":0.8199558420877001,"kat_var":0.0009362346600626383,"vif":1.0,"vif_merkezsiz":38.15210526211008}],"testler":[{"kod":"bg","konu":"Seri korelasyon","ad":"Breusch-Godfrey LM, 2 gecikme","istatistik":"Obs*R-squared","deger":15.225001677172344,"p":0.0004942343114330551,"dagilim":"Ki-kare(2)","ikinci":{"istatistik":"F-statistic","deger":9.520939428901887,"p":0.000275906022469949,"dagilim":"F(2, 56)"},"durum":"kaldı","ek":{"denklem":{"gozlem":60,"katsayilar":[{"ad":"C","katsayi":1.1123117185507547,"se":3.64487997942131,"t":0.3051710138141103,"p":0.7613673206006886},{"ad":"GELIR","katsayi":-0.009071110951672606,"se":0.027013131712454803,"t":-0.33580375086574044,"p":0.7382737749957222},{"ad":"RESID(-1)","katsayi":0.31703378388918224,"se":0.12804729829065742,"t":2.4759115430107723,"p":0.016339227608606417},{"ad":"RESID(-2)","katsayi":0.29644276137219633,"se":0.1321689588250403,"t":2.2429075934888374,"p":0.028878396654941605}],"ozet":{"r2":0.2537500279528724,"r2_duz":0.2137723508789191,"ser":4.555292277340952,"ssr":1162.0385129921185,"ll":-174.04390754282417,"f":6.347292952601256,"f_p":0.000881696721454484,"ort_y":-3.007964248051091e-14,"sd_y":5.137384738285599,"aic":5.93479691809414,"sc":6.074419888908946,"hq":5.989411137617999,"dw":2.1538316835011946},"bagimli":"RESID","not":"Presample missing value lagged residuals set to zero."}}},{"kod":"bpg","konu":"Değişen varyans","ad":"Breusch-Pagan-Godfrey","istatistik":"Obs*R-squared","deger":0.34441450027710374,"p":0.5572921048151758,"dagilim":"Ki-kare(1)","ikinci":{"istatistik":"F-statistic","deger":0.3348561722885916,"p":0.5650539477124616,"dagilim":"F(1, 58)"},"durum":"geçti","ek":{"denklem":{"gozlem":60,"katsayilar":[{"ad":"C","katsayi":11.344451066978667,"se":25.582371708270067,"t":0.443447980364984,"p":0.6590915619172597},{"ad":"GELIR","katsayi":0.10962878167834375,"se":0.1894503593924163,"t":0.5786675835819617,"p":0.5650539477124645}],"ozet":{"r2":0.005740241671285062,"r2_duz":-0.011402167955071985,"ser":32.081685439232906,"ssr":59695.603356069536,"ll":-292.2163846568697,"f":0.3348561722885916,"f_p":0.5650539477124616,"ort_y":25.95284325001696,"sd_y":31.90033443709961,"aic":9.807212821895657,"sc":9.87702430730306,"hq":9.834519931657587,"dw":1.529857369638233},"bagimli":"RESID^2"},"olcekli":{"deger":0.25584255172568526,"p":0.6129908735984424,"df":1}}},{"kod":"white","konu":"Değişen varyans","ad":"White (çapraz terimli)","istatistik":"Obs*R-squared","deger":3.8985826269739166,"p":0.142374935038265,"dagilim":"Ki-kare(2)","ikinci":{"istatistik":"F-statistic","deger":1.9805133287448602,"p":0.1473817205388056,"dagilim":"F(2, 57)"},"durum":"geçti","ek":{"denklem":{"gozlem":60,"katsayilar":[{"ad":"C","katsayi":-312.2451617818562,"se":172.1135366333297,"t":-1.814181312461568,"p":0.07491400639953973},{"ad":"GELIR","katsayi":5.0023413869194115,"se":2.5813823011608306,"t":1.9378537555905189,"p":0.057600456578763455},{"ad":"GELIR^2","katsayi":-0.01800886408377445,"se":0.00947691150956335,"t":-1.9002883023231067,"p":0.062457249141770484}],"ozet":{"r2":0.06497637711623194,"r2_duz":0.032168530699257736,"ser":31.383046892989803,"ssr":56139.051040393024,"ll":-290.3735835153482,"f":1.9805133287448602,"f_p":0.1473817205388056,"ort_y":25.95284325001696,"sd_y":31.90033443709961,"aic":9.779119450511605,"sc":9.88383667862271,"hq":9.8200801151545,"dw":1.6212401375634993},"bagimli":"RESID^2"},"olcekli":{"deger":2.8959969066225075,"p":0.23504026165732472,"df":2}}},{"kod":"arch","konu":"Koşullu varyans","ad":"ARCH LM, 1 gecikme","istatistik":"Obs*R-squared","deger":3.2904315090051623,"p":0.06968470639110048,"dagilim":"Ki-kare(1)","ikinci":{"istatistik":"F-statistic","deger":3.3666495916874943,"p":0.07174904694899928,"dagilim":"F(1, 57)"},"durum":"sınırda","ek":{"denklem":{"gozlem":59,"katsayilar":[{"ad":"C","katsayi":20.216670958107983,"se":5.271961592361153,"t":3.834753080788956,"p":0.00031648276500429226},{"ad":"RESID^2(-1)","katsayi":0.23520681615798528,"se":0.1281890547110589,"t":1.834843206295162,"p":0.07174904694899864}],"ozet":{"r2":0.055770025576358684,"r2_duz":0.039204587428575466,"ser":31.41029298365039,"ssr":56236.57080316915,"ll":-286.0810340973069,"f":3.3666495916874943,"f_p":0.07174904694899928,"ort_y":26.321885261953522,"sd_y":32.044723378497544,"aic":9.765458782959556,"sc":9.835883781058055,"hq":9.79294984997824,"dw":1.9849681206099872},"bagimli":"RESID^2","ornek_bas":"2010Q2","ornek_son":"2024Q4"}}},{"kod":"jb","konu":"Normallik","ad":"Jarque-Bera","istatistik":"Jarque-Bera","deger":1.5330442984627908,"p":0.46462616209052454,"dagilim":"Ki-kare(2)","ikinci":null,"durum":"geçti","ek":{"skewness":0.30406589061658323,"kurtosis":2.4856665530623356}},{"kod":"reset","konu":"Model kurulumu","ad":"Ramsey RESET, 1 uydurulan terim","istatistik":"F-statistic","deger":2.2052496343145047,"p":0.1430513976927018,"dagilim":"F(1, 57)","ikinci":{"istatistik":"Likelihood ratio","deger":2.2775367827529407,"p":0.13126019537256314,"dagilim":"Ki-kare(1)"},"durum":"geçti","ek":{"denklem":{"gozlem":60,"katsayilar":[{"ad":"C","katsayi":-50.545072307321426,"se":27.881274674107747,"t":-1.8128680592304722,"p":0.07511906461462338},{"ad":"GELIR","katsayi":1.3253911455220544,"se":0.3828029472488827,"t":3.462332657173456,"p":0.0010224155847445666},{"ad":"FITTED^2","katsayi":-0.003995213228468381,"se":0.002690364251597251,"t":-1.4850082943588216,"p":0.143051397692703}],"ozet":{"r2":0.9170093455523836,"r2_duz":0.9140973927647479,"ser":5.128471999908185,"ssr":1499.1698280690086,"ll":-181.68597870344104,"f":314.91216116073826,"f_p":1.5571551869545988e-31,"ort_y":91.51128166666668,"sd_y":17.497855110119726,"aic":6.156199290114701,"sc":6.260916518225806,"hq":6.197159954757597,"dw":1.185544171426938}},"reset":{"t":-1.4850082943588216,"t_p":0.143051397692703,"df_t":57,"test_ssr":58.00076693200913,"kisitli_ssr":1557.1705950010178,"serbest_ssr":1499.1698280690086,"df_test":1,"df_kisitli":58,"df_serbest":57,"kisitli_ll":-182.82474709481752,"serbest_ll":-181.68597870344104}}},{"kod":"chow","konu":"Yapısal kırılma","ad":"Chow kırılma noktası, 2017Q3","istatistik":"F-statistic","deger":14.752736015465953,"p":7.135679059103538e-06,"dagilim":"F(2, 56)","ikinci":{"istatistik":"Likelihood ratio","deger":25.39372101128437,"p":3.0607196018538313e-06,"dagilim":"Ki-kare(2)"},"durum":"kaldı","ek":{"nokta":30,"not":null,"wald":{"deger":29.505472030931905,"p":3.9171315382361435e-07,"df":2}}}],"test_ayar":{"bg":2,"arch":1,"reset":1},"seri":{"etiket":["2010Q1","2010Q2","2010Q3","2010Q4","2011Q1","2011Q2","2011Q3","2011Q4","2012Q1","2012Q2","2012Q3","2012Q4","2013Q1","2013Q2","2013Q3","2013Q4","2014Q1","2014Q2","2014Q3","2014Q4","2015Q1","2015Q2","2015Q3","2015Q4","2016Q1","2016Q2","2016Q3","2016Q4","2017Q1","2017Q2","2017Q3","2017Q4","2018Q1","2018Q2","2018Q3","2018Q4","2019Q1","2019Q2","2019Q3","2019Q4","2020Q1","2020Q2","2020Q3","2020Q4","2021Q1","2021Q2","2021Q3","2021Q4","2022Q1","2022Q2","2022Q3","2022Q4","2023Q1","2023Q2","2023Q3","2023Q4","2024Q1","2024Q2","2024Q3","2024Q4"],"gercek":[72.174,68.0983,72.7923,69.3057,68.9663,74.8888,74.3657,70.392,77.8173,75.8134,66.6444,71.4713,72.2996,72.5698,68.1061,65.6875,77.6174,71.4442,71.5132,80.291,80.3369,82.9599,79.5874,85.1661,80.7662,82.6388,86.6757,79.8597,89.8679,84.3266,91.3462,88.9533,91.9879,101.349,99.6305,105.3425,89.2301,106.8505,111.8949,107.8711,104.0665,106.5898,114.7101,101.7809,105.9038,110.3274,105.5552,116.7551,104.6147,107.4476,112.7014,113.062,111.1641,116.8129,111.3484,112.894,115.7447,119.287,111.4534,119.5584],"uydurulan":[70.12965058129492,65.93179848084755,67.78433430720666,69.36107999846256,67.36856265923812,69.9065147388359,70.64428180176402,67.4038425527245,74.47256753409921,74.28865686353794,72.27110218054897,74.08418522279429,76.41205122698607,75.46177022501416,76.30621154652691,74.36065819454564,79.74785999454683,79.59247672172938,80.76779033462734,77.50891449608848,85.58892055333412,83.03920850924088,82.67100781442495,89.04293593175893,85.2016763031094,82.89179166398489,86.16842125537495,82.78777288125407,91.29880060494301,88.88474544161033,89.07373945166319,94.14478788358318,88.89438102542273,94.82868672204822,89.87758992798192,94.0448661207411,93.79578248565338,100.85836193719499,102.55392120522436,98.79680222577137,102.48229922791008,101.19075164335376,103.93469277846881,101.97927623045908,100.86541791589225,101.72063288229762,107.77762156336931,113.11247255368103,109.7111114679004,109.01545266493989,115.68350427534345,113.00412913884544,113.83794855694293,115.33578867997122,115.62417335769538,116.39661334820045,115.02138033887968,120.62693812480303,120.47830734772815,124.62987829758048],"artik":[2.0443494187050817,2.1665015191524475,5.007965692793334,-0.05537999846255559,1.5977373407618813,4.982285261164108,3.7214181982359804,2.9881574472754977,3.3447324659007904,1.5247431364620638,-5.6267021805489605,-2.61288522279429,-4.112451226986067,-2.8919702250141626,-8.200111546526912,-8.673158194545636,-2.1304599945468254,-8.148276721729388,-9.254590334627338,2.7820855039115173,-5.25202055333412,-0.07930850924087451,-3.0836078144249512,-3.876835931758933,-4.435476303109397,-0.2529916639848864,0.5072787446250544,-2.9280728812540673,-1.4309006049430053,-4.5581454416103355,2.2724605483368094,-5.191487883583179,3.0935189745772647,6.520313277951786,9.752910072018082,11.297633879258896,-4.565682485653383,5.992138062805012,9.340978794775651,9.074297774228626,1.584200772089929,5.399048356646233,10.775407221531182,-0.1983762304590755,5.038382084107752,8.606767117702375,-2.222421563369309,3.6426274463189685,-5.096411467900396,-1.5678526649398918,-2.9821042753434455,0.05787086115455509,-2.6738485569429287,1.4771113200287829,-4.275773357695385,-3.502613348200441,0.7233196611203141,-1.3399381248030267,-9.024907347728146,-5.0714782975804695]},"sabit":true,"chow_not":null,"etiket_not":null,"saglik":{"gecti":4,"sinirda":1,"kaldi":2,"hesaplanamadi":0,"toplam":7},"yorum":{"cumleler":["GELIR katsayısı 0,76 ve %5'te anlamlı: GELIR bir birim artınca TUKETIM ortalama 0,76 birim artıyor.","Değişkenler TUKETIM değişimindeki payın %91,4'ini açıklıyor.","Artıklar birbirine bağlı görünüyor (Breusch-Godfrey p = 0,000), standart hatalar olduğundan küçük çıkmış olabilir."],"nw_oner":true,"nw_acik":false,"white_oner":false,"white_acik":false,"dw_uyari":true,"sahte_regresyon":false,"cokluluk":false},"korelogram":{"gecikme":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29],"ac":[0.4281015936735675,0.39814552824706706,0.43437544136864864,0.37480684587888197,0.29447640970435673,0.16403724977653172,0.20818745919920145,0.061870088679359704,0.0020938170698025964,-0.07578636729727835,-0.12007385613339258,-0.0873258420166297,-0.2311269234430097,-0.18951873298839775,-0.29142560378824167,-0.3239914924297351,-0.33489167526718105,-0.2718370340173208,-0.23565469580781281,-0.4199103019079357,-0.31466328461066356,-0.27151174378282483,-0.2670306788840416,-0.362140735291691,-0.24787262947481803,-0.06529257171500633,-0.16935408825840334,-0.044090657037349504,-0.0428982257427923],"pac":[0.4281015936735675,0.26309160937584125,0.25801442101944744,0.11902952201455139,0.0024423961076604273,-0.15275652875323809,0.01597159076802612,-0.14704439903973376,-0.09041620756800801,-0.13440800932151048,-0.08012926422511019,0.049815946939307014,-0.10189790776419903,0.008245209680918318,-0.14380348790702507,-0.12641234999113046,-0.10296575868363848,0.0691968710202126,0.06199933334653208,-0.21319593586270602,-0.08769786935479496,-0.02809563465234988,-0.005802477048449974,-0.21226023780396436,-0.029015911254228192,0.14560455885991336,0.01403378473535225,0.1132828927122871,-0.05468416070142006],"q":[11.555390256978908,21.72252621192488,34.03651094032584,43.36840806157146,49.23358704057527,51.087264371112376,54.12938338213666,54.40322602229577,54.403545801513594,54.83086766754157,55.92543826034734,56.51643796835062,60.74454681161996,63.64916730229654,70.66995492587942,79.54473247725831,89.24722213045189,95.79224088749005,100.83085709825431,117.22905063155679,126.67336590276022,133.89003149446032,141.0591132915093,154.61085754779532,161.14114116056868,161.60757663429553,164.84068581067692,165.0666741875927,165.28750512021824],"p":[0.0006755312760831468,1.918727793771668e-05,1.9463359249078793e-07,8.677475373274942e-09,1.9881925389497806e-09,2.8447765817225588e-09,2.2172919507151085e-09,5.765458196334808e-09,1.5820187433766954e-08,3.396298098359724e-08,5.244086850626514e-08,9.662363186757189e-08,3.864895949991668e-08,2.6617250754219563e-08,3.3928767835248376e-09,2.009827359712652e-10,8.364665506248523e-12,1.2976957700696867e-12,3.786494617110945e-13,9.27258413074151e-16,4.205627348354546e-17,4.9265797909053445e-18,5.896072623986799e-19,4.586113411106382e-21,7.233064411512083e-22,1.530945503421941e-21,9.83906008528136e-22,2.2461405453105444e-21,5.051433664299329e-21],"sinir":0.2530349119522179},"filtreler":[],"toplam":60,"histogram":{"kenar":[-9.254590334627338,-6.318558304072162,-3.3825262735169854,-0.4464942429618084,2.489537787593367,5.425569818148542,8.361601848703721,11.297633879258896],"sayi":[5,12,11,14,10,2,6],"ozet":{"ortalama":-3.007964248051091e-14,"ortanca":-0.138842369849975,"en_buyuk":11.297633879258896,"en_kucuk":-9.254590334627338,"std":5.137384738285599,"carpiklik":0.30406589061658323,"basiklik":2.4856665530623356,"jb":1.5330442984627908,"jb_p":0.46462616209052454}},"veri_adi":"Tüketim fonksiyonu","zaman":{"tarih":"12/22/26","saat":"16:37"},"spec":"tuketim c gelir","komut":"ls tuketim c gelir","orneklem_metin":"2010Q1 2024Q4"},"veri":{"ad":"Tüketim fonksiyonu","sutunlar":[{"ad":"DATE","tur":"metin","eksik":0,"rol":"donem"},{"ad":"TUKETIM","tur":"sayı","eksik":0,"rol":"degisken","dolu":60,"ort":91.51128166666668,"enaz":65.6875,"encok":119.5584},{"ad":"GELIR","tur":"sayı","eksik":0,"rol":"degisken","dolu":60,"ort":133.2532566666667,"enaz":99.5387,"encok":176.9046},{"ad":"FAIZ","tur":"sayı","eksik":0,"rol":"degisken","dolu":60,"ort":12.282891666666668,"enaz":6.5676,"encok":17.7877},{"ad":"resid","tur":"sayı","eksik":0,"rol":"degisken","dolu":60,"ort":-3.007964248051091e-14,"enaz":-9.254590334627338,"encok":11.297633879258896,"turetilmis":{"islev":"resid"}}],"satir_sayisi":60,"yapi":"zaman","panel":null,"yapi_neden":"DATE sütunu dönem gibi görünüyor, zaman serisi seçildi.","aralik":["2010Q1","2024Q4"],"veri_turu":"zaman","orneklem_metin":"2010Q1 2024Q4","filtreler":[],"toplam":60,"secili":60,"onizleme":[["2010Q1",72.174,105.0716,11.5574,2.0443494187050817],["2010Q2",68.0983,99.5387,10.1858,2.1665015191524475],["2010Q3",72.7923,101.9804,12.8207,5.007965692793334],["2010Q4",69.3057,104.0586,15.4333,-0.05537999846255559],["2011Q1",68.9663,101.4324,13.3677,1.5977373407618813],["2011Q2",74.8888,104.7775,13.1683,4.982285261164108],["2011Q3",74.3657,105.7499,13.1807,3.7214181982359804],["2011Q4",70.392,101.4789,13.6931,2.9881574472754977],["2012Q1",77.8173,110.7957,14.8915,3.3447324659007904],["2012Q2",75.8134,110.5533,14.0886,1.5247431364620638],["2012Q3",66.6444,107.8941,17.5053,-5.6267021805489605],["2012Q4",71.4713,110.2838,15.5205,-2.61288522279429]],"sayfalar":["Veri"],"sayfa":"Veri","sayiya_cevrilen":{},"belirsiz":{},"ayirici":{},"ornek":true,"not":"Sentetik örnek veri, 60 çeyrek. Tüketim, gelir ve faizle LS veya ARDL tahmin et."}},"ardl":{"ayar":{"spec":"tuketim c gelir","p":1,"q":1,"case":3,"secim":"sabit","orneklem":""},"sonuc":{"baslik":"ARDL(1, 1)","bloklar":[{"ust":["Dependent Variable: TUKETIM","Method: ARDL","Date: 12/22/26   Time: 16:37","Sample (adjusted): 2010Q2 2024Q4","Included observations: 59 after adjustments","Fixed regressors: C","Selected Model: ARDL(1, 1)"]},{"kat":[["TUKETIM(-1)","0.436316","0.122550","3.560312","0.0008"],["GELIR","0.736999","0.133143","5.535413","0.0000"],["GELIR(-1)","-0.310531","0.162908","-1.906175","0.0619"],["C","-5.291474","4.148969","-1.275371","0.2075"]]},{"iki":[["R-squared","0.928644","Mean dependent var","91.83903"],["Adjusted R-squared","0.924752","S.D. dependent var","17.46131"],["S.E. of regression","4.789883","Akaike info criterion","6.036278"],["Sum squared resid","1261.864","Schwarz criterion","6.177128"],["Log likelihood","-174.0702","Hannan-Quinn criter.","6.091260"],["F-statistic","238.5943","Durbin-Watson stat","2.249536"],["Prob(F-statistic)","0.000000","",""]]},{"ust":["Conditional Error Correction Regression","Dependent Variable: D(TUKETIM)","Case 3: Unrestricted Constant and No Trend"]},{"kat":[["C","-5.291474","4.148969","-1.275371","0.2075"],["TUKETIM(-1)*","-0.563684","0.122550","-4.599621","0.0000"],["GELIR(-1)","0.426468","0.098482","4.330402","0.0001"],["D(GELIR)","0.736999","0.133143","5.535413","0.0000"]]},{"ust":["* Ordinary p-value does not apply to the t-Bounds Test."]},{"ust":["Levels Equation","Case 3: Unrestricted Constant and No Trend"]},{"kat":[["GELIR","0.756574","0.052023","14.54309","0.0000"]]},{"ust":["EC = TUKETIM - (0.756574*GELIR)"]},{"ust":["F-Bounds Test","Null Hypothesis: No levels relationship","Asymptotic critical values: Pesaran, Shin and Smith (2001)"]},{"tablo":{"bas":["Test Statistic","Value","Signif.","I(0)","I(1)"],"satir":[["F-statistic","10.59928","10%","4.04","4.78"],["k","1","5%","4.94","5.73"],["","","2.5%","5.77","6.68"],["","","1%","6.84","7.84"]]}},{"ust":["t-Bounds Test","Null Hypothesis: No levels relationship","Asymptotic critical values: Pesaran, Shin and Smith (2001)"]},{"tablo":{"bas":["Test Statistic","Value","Signif.","I(0)","I(1)"],"satir":[["t-statistic","-4.599621","10%","-2.57","-2.91"],["k","1","5%","-2.86","-3.22"],["","","2.5%","-3.13","-3.50"],["","","1%","-3.43","-3.82"]]}},{"ust":["ECM Regression","Dependent Variable: D(TUKETIM)"]},{"kat":[["C","-5.291474","1.292330","-4.094521","0.0001"],["D(GELIR)","0.736999","0.131933","5.586174","0.0000"],["CointEq(-1)*","-0.563684","0.121330","-4.645858","0.0000"]]},{"iki":[["R-squared","0.477903","Mean dependent var","0.803125"],["Adjusted R-squared","0.459257","S.D. dependent var","6.455304"],["S.E. of regression","4.746923","Akaike info criterion","6.002380"],["Sum squared resid","1261.864","Schwarz criterion","6.108017"],["Log likelihood","-174.0702","Hannan-Quinn criter.","6.043616"],["F-statistic","25.62990","Durbin-Watson stat","2.249536"],["Prob(F-statistic)","0.000000","",""]]},{"ust":["t-Bounds Test","Null Hypothesis: No levels relationship","Asymptotic critical values: Pesaran, Shin and Smith (2001)"]},{"tablo":{"bas":["Test Statistic","Value","Signif.","I(0)","I(1)"],"satir":[["t-statistic","-4.645858","10%","-2.57","-2.91"],["k","1","5%","-2.86","-3.22"],["","","2.5%","-3.13","-3.50"],["","","1%","-3.43","-3.82"]]}}],"p":1,"q":[1],"case":3,"gozlem":59,"orneklem":["2010Q2","2024Q4"],"orneklem_metin":"2010Q1 2024Q4","secim":"sabit","model_sayisi":1,"ortak_gozlem":59,"katsayilar":[{"ad":"TUKETIM(-1)","katsayi":0.4363163322216128,"se":0.12255002850189009,"t":3.560311960391617,"p":0.0007728462798153919},{"ad":"GELIR","katsayi":0.7369992603345759,"se":0.1331425953907573,"t":5.535413052236009,"p":8.942553795181221e-07},{"ad":"GELIR(-1)","katsayi":-0.310531078158999,"se":0.16290796551197148,"t":-1.9061749201955338,"p":0.06185820581780003},{"ad":"C","katsayi":-5.291473845954272,"se":4.148968525085304,"t":-1.2753709298976852,"p":0.20753878849825508}],"ozet":{"r2":0.9286439783475819,"r2_duz":0.9247518317119955,"ser":4.789882623363517,"ssr":1261.8636550079868,"ll":-174.0701963179436,"aic":6.036277841286224,"sic":6.177127837483223,"hq":6.091259975323596,"dw":2.249535669404097,"f":238.59429391916055,"f_p":1.705391112579926e-31},"cec":[{"ad":"C","katsayi":-5.291473845954243,"se":4.148968525085303,"t":-1.2753709298976788,"p":0.2075387884982573},{"ad":"TUKETIM(-1)*","katsayi":-0.5636836677783864,"se":0.12255002850189015,"t":-4.599620862345964,"p":2.5290164896896176e-05},{"ad":"GELIR(-1)","katsayi":0.4264681821755763,"se":0.09848235762956042,"t":4.33040183481115,"p":6.356136418857651e-05},{"ad":"D(GELIR)","katsayi":0.7369992603345752,"se":0.1331425953907573,"t":5.535413052236004,"p":8.942553795181384e-07}],"alfa":-0.5636836677783864,"f":10.599283381942382,"t":-4.599620862345964,"f_sinir":[{"yuzde":10,"i0":4.04,"i1":4.78,"karar":"reject"},{"yuzde":5,"i0":4.94,"i1":5.73,"karar":"reject"},{"yuzde":2.5,"i0":5.77,"i1":6.68,"karar":"reject"},{"yuzde":1,"i0":6.84,"i1":7.84,"karar":"reject"}],"t_sinir":[{"yuzde":10,"i0":-2.57,"i1":-2.91,"karar":"reject"},{"yuzde":5,"i0":-2.86,"i1":-3.22,"karar":"reject"},{"yuzde":2.5,"i0":-3.13,"i1":-3.5,"karar":"reject"},{"yuzde":1,"i0":-3.43,"i1":-3.82,"karar":"reject"}],"k":1,"cec_ssr":1261.8636550079866,"uzun_donem":[{"ad":"GELIR","katsayi":0.7565736006799532,"se":0.05202288157936966,"t":14.543092918174338,"p":1.703133968606774e-20}],"ecm":[{"ad":"C","katsayi":-5.291473845954245,"se":1.2923302927820315,"t":-4.094521250107941,"p":0.00013735697569908117},{"ad":"D(GELIR)","katsayi":0.7369992603345752,"se":0.13193274840601402,"t":5.58617378352879,"p":7.088673645626247e-07},{"ad":"CointEq(-1)*","katsayi":-0.5636836677783865,"se":0.12133037316844734,"t":-4.64585785948094,"p":2.097465673645947e-05}],"ecm_ozet":{"r2":0.47790314215150165,"r2_duz":0.45925682579976956,"ser":4.746923167032941,"ssr":1261.8636550079868,"ll":-174.0701963179436,"aic":6.002379536201478,"sic":6.108017033349227,"hq":6.043616136729507,"dw":2.2495356694040987,"f":25.62989563925898,"f_p":1.2503460479539326e-08}},"veri":{"ad":"Tüketim fonksiyonu","sutunlar":[{"ad":"DATE","tur":"metin","eksik":0,"rol":"donem"},{"ad":"TUKETIM","tur":"sayı","eksik":0,"rol":"degisken","dolu":60,"ort":91.51128166666668,"enaz":65.6875,"encok":119.5584},{"ad":"GELIR","tur":"sayı","eksik":0,"rol":"degisken","dolu":60,"ort":133.2532566666667,"enaz":99.5387,"encok":176.9046},{"ad":"FAIZ","tur":"sayı","eksik":0,"rol":"degisken","dolu":60,"ort":12.282891666666668,"enaz":6.5676,"encok":17.7877},{"ad":"resid","tur":"sayı","eksik":1,"rol":"degisken","dolu":59,"ort":2.167757498929119e-14,"enaz":-9.451520344568848,"encok":8.5601833383366,"turetilmis":{"islev":"resid"}}],"satir_sayisi":60,"yapi":"zaman","panel":null,"yapi_neden":"DATE sütunu dönem gibi görünüyor, zaman serisi seçildi.","aralik":["2010Q1","2024Q4"],"veri_turu":"zaman","orneklem_metin":"2010Q1 2024Q4","filtreler":[],"toplam":60,"secili":60,"onizleme":[["2010Q1",72.174,105.0716,11.5574,null],["2010Q2",68.0983,99.5387,10.1858,1.167127841417397],["2010Q3",72.7923,101.9804,12.8207,4.121753820348189],["2010Q4",69.3057,104.0586,15.4333,-2.186323172386551],["2011Q1",68.9663,101.4324,13.3677,1.576390495658032],["2011Q2",74.8888,104.7775,13.1683,4.366123315607695],["2011Q3",74.3657,105.7499,13.1807,1.5810392668255133],["2011Q4",70.392,101.4789,13.6931,1.2852606015014203],["2012Q1",77.8173,110.7957,14.8915,2.2515978673481953],["2012Q2",75.8134,110.5533,14.0886,0.07972277539991524],["2012Q3",66.6444,107.8941,17.5053,-6.33038722672525],["2012Q4",71.4713,110.2838,15.5205,-0.08987415204721572]],"sayfalar":["Veri"],"sayfa":"Veri","sayiya_cevrilen":{},"belirsiz":{},"ayirici":{},"ornek":true,"not":"Sentetik örnek veri, 60 çeyrek. Tüketim, gelir ve faizle LS veya ARDL tahmin et."}}}},"/api/ornek/talep":{"veri":{"ad":"Talep fonksiyonu","sutunlar":[{"ad":"DATE","tur":"metin","eksik":0,"rol":"donem"},{"ad":"TALEP","tur":"sayı","eksik":0,"rol":"degisken","dolu":60,"ort":33.699625,"enaz":9.0941,"encok":55.6236},{"ad":"GELIR","tur":"sayı","eksik":0,"rol":"degisken","dolu":60,"ort":132.26456666666667,"enaz":99.4992,"encok":172.1685},{"ad":"FIYAT","tur":"sayı","eksik":0,"rol":"degisken","dolu":60,"ort":51.76265,"enaz":37.0255,"encok":63.0872}],"satir_sayisi":60,"yapi":"zaman","panel":null,"yapi_neden":"DATE sütunu dönem gibi görünüyor, zaman serisi seçildi.","aralik":["2010Q1","2024Q4"],"veri_turu":"zaman","orneklem_metin":"2010Q1 2024Q4","filtreler":[],"toplam":60,"secili":60,"onizleme":[["2010Q1",19.7131,99.4992,50.0684],["2010Q2",18.6601,102.4671,54.3785],["2010Q3",14.3894,100.9382,55.7214],["2010Q4",16.4357,102.7003,53.7736],["2011Q1",14.948,104.3513,55.5878],["2011Q2",14.4653,102.8503,56.347],["2011Q3",16.2898,106.7457,59.5542],["2011Q4",16.1952,106.2928,59.0823],["2012Q1",17.2382,108.4505,61.2132],["2012Q2",19.4469,107.3934,56.2803],["2012Q3",15.6742,111.5898,63.0872],["2012Q4",13.1538,111.617,59.4645]],"sayfalar":["Sheet1"],"sayfa":"Sheet1","sayiya_cevrilen":{},"belirsiz":{},"ayirici":{},"ornek":true,"not":"Sentetik örnek veri, 60 çeyrek. Hata terimleri birbirine bağlı."},"tablo":{"etiketler":["2010Q1","2010Q2","2010Q3","2010Q4","2011Q1","2011Q2","2011Q3","2011Q4","2012Q1","2012Q2","2012Q3","2012Q4","2013Q1","2013Q2","2013Q3","2013Q4","2014Q1","2014Q2","2014Q3","2014Q4","2015Q1","2015Q2","2015Q3","2015Q4","2016Q1","2016Q2","2016Q3","2016Q4","2017Q1","2017Q2","2017Q3","2017Q4","2018Q1","2018Q2","2018Q3","2018Q4","2019Q1","2019Q2","2019Q3","2019Q4","2020Q1","2020Q2","2020Q3","2020Q4","2021Q1","2021Q2","2021Q3","2021Q4","2022Q1","2022Q2","2022Q3","2022Q4","2023Q1","2023Q2","2023Q3","2023Q4","2024Q1","2024Q2","2024Q3","2024Q4"],"toplam_satir":60,"adlar":["TALEP","GELIR","FIYAT"],"degerler":{"TALEP":[19.7131,18.6601,14.3894,16.4357,14.948,14.4653,16.2898,16.1952,17.2382,19.4469,15.6742,13.1538,9.0941,15.7652,17.3271,20.1269,19.8943,29.1263,31.9732,33.5503,35.9724,38.408,32.3148,36.4245,38.3582,34.5596,36.9525,39.7007,41.9906,36.5999,36.9629,37.2937,42.5959,42.8451,40.6292,39.0334,41.1398,41.556,46.3045,50.0295,42.2106,42.1357,39.6872,43.2397,41.7649,40.2575,42.0579,35.9085,34.1593,34.4392,35.032,35.844,41.2387,43.7105,44.6001,50.2371,51.0806,52.8087,55.6236,52.8034],"GELIR":[99.4992,102.4671,100.9382,102.7003,104.3513,102.8503,106.7457,106.2928,108.4505,107.3934,111.5898,111.617,111.0487,113.6759,115.9477,118.036,112.3413,118.2988,118.5162,118.4614,117.7084,123.3185,119.3728,124.1321,126.714,122.0329,125.7594,124.8884,129.1477,132.8515,135.0436,128.6245,132.2258,135.9886,138.957,137.8684,136.7724,140.109,140.7428,141.6413,141.864,145.4033,146.5521,147.0697,148.1436,147.3604,150.3134,155.0663,153.6524,152.5467,159.5001,159.3096,163.8959,161.2484,161.6572,161.1545,168.1806,172.1685,166.8976,168.769],"FIYAT":[50.0684,54.3785,55.7214,53.7736,55.5878,56.347,59.5542,59.0823,61.2132,56.2803,63.0872,59.4645,60.4537,58.0035,56.4727,56.9109,56.2218,52.6289,51.1056,51.1207,46.3536,43.4634,45.7772,42.2801,38.5913,39.8244,39.7747,37.8383,37.0255,40.1463,42.2053,40.548,40.3795,43.7146,45.6525,45.0517,48.2952,50.9232,50.0874,50.5242,54.4368,55.7232,58.7675,55.1604,57.3517,57.7037,56.357,60.2507,60.9492,58.0375,61.6442,59.6287,58.1303,56.379,56.0325,49.8886,52.141,50.454,44.0692,46.7212]},"istat":{"TALEP":{"ortalama":33.699625,"ortanca":36.7762,"en_buyuk":55.6236,"en_kucuk":9.0941,"std":12.17791099469807,"carpiklik":-0.41580112801902686,"basiklik":2.0561711253503168,"jb":3.9559381421751705,"jb_p":0.13834993105490187,"toplam":2021.9775,"kare_sapma":8749.7894554925,"gozlem":60},"GELIR":{"ortalama":132.26456666666667,"ortanca":130.68675,"en_buyuk":172.1685,"en_kucuk":99.4992,"std":20.785738836345665,"carpiklik":0.20384712542417516,"basiklik":1.8874750189227818,"jb":3.5098160892391563,"jb_p":0.17292314277401524,"toplam":7935.874,"kare_sapma":25490.76939939334,"gozlem":60},"FIYAT":{"ortalama":51.76265,"ortanca":54.07605,"en_buyuk":63.0872,"en_kucuk":37.0255,"std":7.246612473506945,"carpiklik":-0.4843953550134082,"basiklik":2.0110790461073784,"jb":4.791300232205389,"jb_p":0.0911134253588394,"toplam":3105.759,"kare_sapma":3098.29014813,"gozlem":60}},"ortak_istat":{"TALEP":{"ortalama":33.699625,"ortanca":36.7762,"en_buyuk":55.6236,"en_kucuk":9.0941,"std":12.17791099469807,"carpiklik":-0.41580112801902686,"basiklik":2.0561711253503168,"jb":3.9559381421751705,"jb_p":0.13834993105490187,"toplam":2021.9775,"kare_sapma":8749.7894554925,"gozlem":60},"GELIR":{"ortalama":132.26456666666667,"ortanca":130.68675,"en_buyuk":172.1685,"en_kucuk":99.4992,"std":20.785738836345665,"carpiklik":0.20384712542417516,"basiklik":1.8874750189227818,"jb":3.5098160892391563,"jb_p":0.17292314277401524,"toplam":7935.874,"kare_sapma":25490.76939939334,"gozlem":60},"FIYAT":{"ortalama":51.76265,"ortanca":54.07605,"en_buyuk":63.0872,"en_kucuk":37.0255,"std":7.246612473506945,"carpiklik":-0.4843953550134082,"basiklik":2.0110790461073784,"jb":4.791300232205389,"jb_p":0.0911134253588394,"toplam":3105.759,"kare_sapma":3098.29014813,"gozlem":60}},"ortak_gozlem":60,"korelasyon":[[1.0,0.8455556817162636,-0.4513660177817217],[0.8455556817162636,1.0,-0.012825001645223117],[-0.4513660177817217,-0.012825001645223117,1.0]],"orneklem_metin":"2010Q1 2024Q4"},"modeller":{}},"/api/ornek/pwt":{"veri":{"ad":"Türkiye, Cobb-Douglas (Penn World Table 11.0)","sutunlar":[{"ad":"YIL","tur":"sayı","eksik":0,"rol":"donem","dolu":74,"ort":1986.5,"enaz":1950.0,"encok":2023.0},{"ad":"GSYH","tur":"sayı","eksik":0,"rol":"degisken","dolu":74,"ort":824652.8435388514,"enaz":79897.265625,"encok":2904107.0},{"ad":"SERMAYE","tur":"sayı","eksik":0,"rol":"degisken","dolu":74,"ort":2217359.6286951015,"enaz":88921.8125,"encok":9800645.0},{"ad":"ISGUCU","tur":"sayı","eksik":0,"rol":"degisken","dolu":74,"ort":16.271050388748584,"enaz":8.74670028686523,"encok":31.6075744628906}],"satir_sayisi":74,"yapi":"zaman","panel":null,"yapi_neden":"YIL sütunu dönem gibi görünüyor, zaman serisi seçildi.","aralik":["1950","2023"],"veri_turu":"zaman","orneklem_metin":"1950 2023","filtreler":[],"toplam":74,"secili":74,"onizleme":[[1950,79897.265625,88921.8125,8.74670028686523],[1951,98736.078125,91903.2109375,8.8690185546875],[1952,106992.5234375,97089.4140625,8.9935884475708],[1953,120836.421875,103057.984375,9.1240816116333],[1954,109303.5703125,109535.375,9.26402378082275],[1955,120461.0,116693.03125,9.41637229919434],[1956,121796.28125,124029.5078125,8.98250675201416],[1957,148307.875,133744.84375,9.09607982635498],[1958,159961.109375,147574.296875,9.21121501922607],[1959,156924.546875,158543.875,9.32322692871094],[1960,154930.734375,168832.375,9.53171062469482],[1961,157593.5,179214.203125,9.64138793945313]],"sayfalar":["Veri","Kaynak"],"sayfa":"Veri","sayiya_cevrilen":{},"belirsiz":{},"ayirici":{},"ornek":true,"not":"Gerçek veri, yıllık 1950–2023 (74 gözlem). GSYH ve sermaye: sabit 2021 ulusal fiyatlarla, milyon ABD doları; işgücü: çalışan, milyon kişi. Kaynak: Feenstra, Inklaar ve Timmer (2015), Penn World Table 11.0, CC BY 4.0."},"tablo":{"etiketler":["1950","1951","1952","1953","1954","1955","1956","1957","1958","1959","1960","1961","1962","1963","1964","1965","1966","1967","1968","1969","1970","1971","1972","1973","1974","1975","1976","1977","1978","1979","1980","1981","1982","1983","1984","1985","1986","1987","1988","1989","1990","1991","1992","1993","1994","1995","1996","1997","1998","1999","2000","2001","2002","2003","2004","2005","2006","2007","2008","2009","2010","2011","2012","2013","2014","2015","2016","2017","2018","2019","2020","2021","2022","2023"],"toplam_satir":74,"adlar":["GSYH","SERMAYE","ISGUCU"],"degerler":{"GSYH":[79897.265625,98736.078125,106992.5234375,120836.421875,109303.5703125,120461.0,121796.28125,148307.875,159961.109375,156924.546875,154930.734375,157593.5,167166.0,182925.5625,190499.359375,195486.34375,219184.28125,227864.859375,243055.859375,256076.6875,269097.53125,284080.59375,305176.40625,315130.59375,332759.65625,356628.9375,393943.15625,407356.1875,413484.90625,410902.71875,400852.875,420314.96875,435290.0625,456919.875,487587.34375,508268.75,543925.3125,595512.625,608139.625,609670.0,666096.75,672268.3125,712498.75,769798.0,727800.4375,780138.1875,834789.25,897638.9375,925392.75,895195.625,957261.625,902219.125,960391.625,1015740.9375,1115242.375,1215528.25,1299983.25,1365547.875,1376677.25,1310277.5,1420697.25,1579816.25,1655465.25,1795945.25,1884659.5,1999331.625,2065771.75,2220745.25,2287660.5,2306385.5,2349280.75,2618024.0,2762891.75,2904107.0],"SERMAYE":[88921.8125,91903.2109375,97089.4140625,103057.984375,109535.375,116693.03125,124029.5078125,133744.84375,147574.296875,158543.875,168832.375,179214.203125,190314.65625,203262.40625,216239.71875,228848.015625,249153.140625,268755.03125,290708.34375,312583.1875,340917.5,364395.6875,394034.15625,425681.28125,478303.15625,531057.4375,599927.375,643092.8125,671596.625,702117.5,720226.4375,757500.5,789437.1875,822007.8125,854320.75,894542.8125,940886.125,1024980.1875,1103769.125,1181061.0,1275515.75,1365261.875,1460726.0,1589932.5,1681591.125,1785073.25,1908644.75,2052130.875,2175746.5,2259053.75,2384086.25,2438819.0,2528489.25,2658071.25,2863557.5,3113557.0,3403840.25,3695331.0,3953534.0,4110565.75,4345502.0,4674676.5,5001464.5,5395631.0,5806579.5,6265647.0,6718667.5,7218943.0,7702868.5,8060471.5,8455769.0,8893598.0,9321762.0,9800645.0],"ISGUCU":[8.74670028686523,8.8690185546875,8.9935884475708,9.1240816116333,9.26402378082275,9.41637229919434,8.98250675201416,9.09607982635498,9.21121501922607,9.32322692871094,9.53171062469482,9.64138793945313,9.62427711486816,9.76897239685059,9.89421081542969,9.98600196838379,10.1042451858521,10.1229152679443,10.1680364608765,10.1882638931274,10.528208732605,10.7188625335693,11.0068817138672,11.1743440628052,11.4170083999634,11.5030755996704,11.6332530975342,11.9892120361328,12.1382522583008,12.30517578125,12.4591388702393,12.5330295562744,12.9728298187256,13.2538328170776,13.5728425979614,14.0565576553345,14.7086000442505,15.3681688308716,16.0421485900879,16.3996067047119,16.1260776519775,16.7546043395996,17.0585556030273,16.3480854034424,17.6107406616211,18.0960083007813,18.6520233154297,18.787088394165,19.2822647094727,19.5571670532227,19.4090595245361,19.2610321044922,19.2046203613281,19.042516708374,19.5711135864258,20.0669860839844,20.4468612670898,20.7662334442139,21.2253513336182,21.260082244873,22.5815200805664,24.0761661529541,24.798152923584,25.5230007171631,25.9309997558594,26.6200008392334,27.2049999237061,28.1889991760254,28.7409992218018,28.0819530487061,26.8138656616211,28.7990016937256,30.7261581420898,31.6075744628906]},"istat":{"GSYH":{"ortalama":824652.8435388514,"ortanca":569718.96875,"en_buyuk":2904107.0,"en_kucuk":79897.265625,"std":742065.1750146217,"carpiklik":1.1728931841219288,"basiklik":3.3946516253551713,"jb":17.446929405072073,"jb_p":0.00016272242830950526,"toplam":61024310.421875,"kare_sapma":40198232849772.12,"gozlem":74},"SERMAYE":{"ortalama":2217359.6286951015,"ortanca":982933.15625,"en_buyuk":9800645.0,"en_kucuk":88921.8125,"std":2626780.7141657486,"carpiklik":1.4288740037259668,"basiklik":3.9717718074429413,"jb":28.092447702828952,"jb_p":7.939670689650545e-07,"toplam":164084612.5234375,"kare_sapma":503698315182857.7,"gozlem":74},"ISGUCU":{"ortalama":16.271050388748584,"ortanca":15.03838443756105,"en_buyuk":31.6075744628906,"en_kucuk":8.74670028686523,"std":6.552623785489264,"carpiklik":0.6638858752068754,"basiklik":2.2951604783029773,"jb":6.967644432007224,"jb_p":0.030689883204728,"toplam":1204.0577287673952,"kare_sapma":3134.3921286136547,"gozlem":74}},"ortak_istat":{"GSYH":{"ortalama":824652.8435388514,"ortanca":569718.96875,"en_buyuk":2904107.0,"en_kucuk":79897.265625,"std":742065.1750146217,"carpiklik":1.1728931841219288,"basiklik":3.3946516253551713,"jb":17.446929405072073,"jb_p":0.00016272242830950526,"toplam":61024310.421875,"kare_sapma":40198232849772.12,"gozlem":74},"SERMAYE":{"ortalama":2217359.6286951015,"ortanca":982933.15625,"en_buyuk":9800645.0,"en_kucuk":88921.8125,"std":2626780.7141657486,"carpiklik":1.4288740037259668,"basiklik":3.9717718074429413,"jb":28.092447702828952,"jb_p":7.939670689650545e-07,"toplam":164084612.5234375,"kare_sapma":503698315182857.7,"gozlem":74},"ISGUCU":{"ortalama":16.271050388748584,"ortanca":15.03838443756105,"en_buyuk":31.6075744628906,"en_kucuk":8.74670028686523,"std":6.552623785489264,"carpiklik":0.6638858752068754,"basiklik":2.2951604783029773,"jb":6.967644432007224,"jb_p":0.030689883204728,"toplam":1204.0577287673952,"kare_sapma":3134.3921286136547,"gozlem":74}},"ortak_gozlem":74,"korelasyon":[[1.0,0.9935827566770037,0.9799311263812078],[0.9935827566770037,1.0,0.9565413669799022],[0.9799311263812078,0.9565413669799022,1.0]],"orneklem_metin":"1950 2023"},"modeller":{"vecm":{"adlar":["GSYH","SERMAYE","ISGUCU"],"alanlar":{"johansen":{"gecikme":2},"vecm":{"gecikme":2,"rank":1}},"raporlar":{"johansen":{"baslik":"Johansen Cointegration Test","gozlem":71,"ozdeger":[0.3896966722842796,0.1415701265839378,0.0471187147871808],"iz":[49.324724281110136,14.264982014299916,3.426811637702327],"maks":[35.05974226681022,10.838170376597589,3.426811637702327],"iz_rank":1,"maks_rank":1,"bloklar":[{"ust":["Date: 12/22/26   Time: 16:37","Sample (adjusted): 1953 2023","Included observations: 71 after adjustments","Trend assumption: Linear deterministic trend (unrestricted constant)","Series: GSYH SERMAYE ISGUCU","Lags interval (in first differences): 1 to 2"]},{"ust":["Unrestricted Cointegration Rank Test (Trace)"]},{"tablo":{"bas":["No. of CE(s)","Eigenvalue","Statistic","Critical Value","Prob. range"],"satir":[["None *","0.389697","49.32472","29.79610","< 0.01"],["At most 1","0.141570","14.26498","15.49430","0.05 ≤ p < 0.10"],["At most 2","0.047119","3.426812","3.841500","0.05 ≤ p < 0.10"]],"bas0":["Hypothesized","","Trace","0.05",""]}},{"ust":["Trace test indicates 1 cointegrating eqn(s) at the 0.05 level","* denotes rejection of the hypothesis at the 0.05 level"]},{"ust":["Unrestricted Cointegration Rank Test (Maximum Eigenvalue)"]},{"tablo":{"bas":["No. of CE(s)","Eigenvalue","Statistic","Critical Value","Prob. range"],"satir":[["None *","0.389697","35.05974","21.13140","< 0.01"],["At most 1","0.141570","10.83817","14.26390","≥ 0.10"],["At most 2","0.047119","3.426812","3.841500","0.05 ≤ p < 0.10"]],"bas0":["Hypothesized","","Max-Eigen","0.05",""]}},{"ust":["Max-eigenvalue test indicates 1 cointegrating eqn(s) at the 0.05 level","* denotes rejection of the hypothesis at the 0.05 level"]},{"ust":["Probability ranges from statsmodels critical values (10%, 5%, 1%)."]}]},"vecm":{"baslik":"Vector Error Correction Estimates","gozlem":71,"rank":1,"gecikme":2,"beta":[[1.0],[-0.7815724228535811],[-3206.959761775975]],"ce_sabit":[932460.618887234],"beta_sh":[[0.10659644239346733],[30123.768356808447]],"alpha":[[-0.07622566679985113],[-0.04144501425441248],[-3.9203348525110984e-07]],"terimler":["CointEq1","D(GSYH(-1))","D(GSYH(-2))","D(SERMAYE(-1))","D(SERMAYE(-2))","D(ISGUCU(-1))","D(ISGUCU(-2))","C"],"katsayilar":[[-0.07622566679985113,-0.04144501425441248,-3.9203348525110984e-07],[-0.6420497688242741,-0.2728789373189259,-2.518383452859669e-06],[0.060555621304239624,-0.031282063949040685,6.548988177463541e-07],[0.7685662574395016,1.1303104852875998,6.942936026360385e-06],[-1.0883477934645538,-0.433493020245395,-8.878028767746425e-06],[15471.420250521114,10087.39814128448,0.1851889906970931],[-3190.727676577977,13021.012262093996,-0.2271949776450467],[92514.78146662483,48063.68973799392,0.59514176487665]],"sh":[[0.013438688591505559,0.012550379157264665,1.6087154511971953e-07],[0.21109314713899963,0.1971396997597887,2.526949003483881e-06],[0.13945390962441082,0.13023588044562298,1.6693716623841607e-06],[0.23069950183459445,0.21545005672996717,2.761652304521698e-06],[0.24432893383228993,0.22817857098226965,2.9248071964327527e-06],[11225.593977207198,10483.572092630306,0.1343790828772842],[11125.303414915375,10389.910826943023,0.1331785269147769],[15254.930607317678,14246.565938034697,0.18261337337963876]],"kov":[[1128974342.6057143,893714175.5093235,5213.06496587349],[893714175.5093235,984654758.9821668,3462.276734754227],[5213.06496587349,3462.276734754227,0.161781462693789]],"log_olabilirlik":-1661.5466565213324,"log_olabilirlik_duz":-1674.2782150655341,"portmanteau":[{"h":1,"q":2.4539425100007337,"q_duz":2.488998831572173,"sd":null,"p":null,"p_duz":null},{"h":2,"q":9.409462745925488,"q_duz":9.646128349697644,"sd":null,"p":null,"p_duz":null},{"h":3,"q":13.303133876965752,"q_duz":13.711579089460272,"sd":6,"p":0.038466905996792006,"p_duz":0.03302927082260504},{"h":4,"q":24.984217497846807,"q_duz":26.09004083696109,"sd":15,"p":0.05015579214743339,"p_duz":0.037086848765862074},{"h":5,"q":28.884857644880263,"q_duz":30.286184025436473,"sd":24,"p":0.2244943730309066,"p_duz":0.1754468211364882},{"h":6,"q":37.67023659723222,"q_duz":39.88252103492861,"sd":33,"p":0.2640062498710722,"p_duz":0.19067948344738792},{"h":7,"q":47.55058582947538,"q_duz":50.84353346444836,"sd":42,"p":0.25691705421245326,"p_duz":0.16451268233374527},{"h":8,"q":49.65106969072398,"q_duz":53.21074543506187,"sd":51,"p":0.5273233211232251,"p_duz":0.3891067666771869},{"h":9,"q":57.479103802360314,"q_duz":62.17510707903251,"sd":60,"p":0.5684024353351791,"p_duz":0.3986147454027935},{"h":10,"q":68.70439750027674,"q_duz":75.24061285857458,"sd":69,"p":0.48739140199230274,"p_duz":0.2835287411793703},{"h":11,"q":83.78149804257815,"q_duz":93.08184850029791,"sd":78,"p":0.30677552836164834,"p_duz":0.11701654874522911},{"h":12,"q":93.7411574730941,"q_duz":105.06720137430864,"sd":87,"p":0.29161862158097446,"p_duz":0.0909943790091664}],"normallik":{"jb":86.63347486065422,"p":1.5139328039895492e-16,"sd":6},"bloklar":[{"ust":["Vector Error Correction Estimates","Date: 12/22/26   Time: 16:37","Sample (adjusted): 1953 2023","Included observations: 71 after adjustments","Trend assumption: Linear deterministic trend (unrestricted constant)","Lags interval (in first differences): 1 to 2","Number of cointegrating relations: 1","Standard errors in ( ) & t-statistics in [ ]"]},{"tablo":{"bas":["Cointegrating Eq:","CointEq1"],"satir":[["GSYH(-1)","1.000000"],["SERMAYE(-1)","-0.781572"],["","(0.10660)"],["","[-7.33207]"],["ISGUCU(-1)","-3206.960"],["","(30123.76836)"],["","[-0.10646]"],["C","932460.6"]],"bas0":null}},{"tablo":{"bas":["Error Correction:","D(GSYH)","D(SERMAYE)","D(ISGUCU)"],"satir":[["CointEq1","-0.076226","-0.041445","-3.92E-07"],["","(0.01344)","(0.01255)","(1.61E-07)"],["","[-5.67211]","[-3.30229]","[-2.43693]"],["D(GSYH(-1))","-0.642050","-0.272879","-2.52E-06"],["","(0.21109)","(0.19714)","(2.53E-06)"],["","[-3.04155]","[-1.38419]","[-0.99661]"],["D(GSYH(-2))","0.060556","-0.031282","6.55E-07"],["","(0.13945)","(0.13024)","(1.67E-06)"],["","[0.43423]","[-0.24020]","[0.39230]"],["D(SERMAYE(-1))","0.768566","1.130310","6.94E-06"],["","(0.23070)","(0.21545)","(2.76E-06)"],["","[3.33146]","[5.24628]","[2.51405]"],["D(SERMAYE(-2))","-1.088348","-0.433493","-8.88E-06"],["","(0.24433)","(0.22818)","(2.92E-06)"],["","[-4.45444]","[-1.89980]","[-3.03542]"],["D(ISGUCU(-1))","15471.42","10087.40","0.185189"],["","(11225.59398)","(10483.57209)","(0.13438)"],["","[1.37823]","[0.96221]","[1.37811]"],["D(ISGUCU(-2))","-3190.728","13021.01","-0.227195"],["","(11125.30341)","(10389.91083)","(0.13318)"],["","[-0.28680]","[1.25324]","[-1.70594]"],["C","92514.78","48063.69","0.595142"],["","(15254.93061)","(14246.56594)","(0.18261)"],["","[6.06458]","[3.37370]","[3.25903]"],["R-squared","0.609714","0.957221","0.367595"],["Adj. R-squared","0.566349","0.952467","0.297328"],["Sum sq. resids","8.02E+10","6.99E+10","11.48648"],["S.E. equation","35669.82","33312.01","0.426995"],["F-statistic","14.06000","201.3823","5.231382"],["Log likelihood","-840.7271","-835.8716","-36.08107"],["Akaike AIC","23.90780","23.77103","1.241720"],["Schwarz SC","24.16275","24.02598","1.496670"],["Mean dependent","39395.98","136669.8","0.318507"],["S.D. dependent","54166.48","152793.7","0.509386"]],"bas0":null}},{"iki":[["Determinant resid covariance (dof adj.)","6.10E+16"],["Determinant resid covariance","4.26E+16"],["Log Likelihood (d.f. adjusted)","-1674.278"],["Log Likelihood","-1661.547"],["Akaike information criterion","47.53653"],["Schwarz criterion","48.36511"],["Number of coefficients",26]]},{"ust":["VEC Residual Portmanteau Tests for Autocorrelations","Null Hypothesis: No residual autocorrelations up to lag h"]},{"tablo":{"bas":["Lags","Q-Stat","Prob.","Adj Q-Stat","Prob.","df"],"satir":[[1,"2.453943","NA","2.488999","NA","NA"],[2,"9.409463","NA","9.646128","NA","NA"],[3,"13.30313","0.0385","13.71158","0.0330",6],[4,"24.98422","0.0502","26.09004","0.0371",15],[5,"28.88486","0.2245","30.28618","0.1754",24],[6,"37.67024","0.2640","39.88252","0.1907",33],[7,"47.55059","0.2569","50.84353","0.1645",42],[8,"49.65107","0.5273","53.21075","0.3891",51],[9,"57.47910","0.5684","62.17511","0.3986",60],[10,"68.70440","0.4874","75.24061","0.2835",69],[11,"83.78150","0.3068","93.08185","0.1170",78],[12,"93.74116","0.2916","105.0672","0.0910",87]],"bas0":null}},{"ust":["VEC Residual Normality Tests","Orthogonalization: Cholesky (Lutkepohl)","Null Hypothesis: Residuals are multivariate normal","Probabilities in brackets"]},{"tablo":{"bas":["Component","Skewness","Kurtosis","Jarque-Bera"],"satir":[["RESID1","-0.853721","5.303919","24.32756"],["","[0.0033]","[0.0001]","[0.0000]"],["RESID2","-0.512147","5.576501","22.74229"],["","[0.0781]","[0.0000]","[0.0000]"],["RESID3","0.480543","6.528446","39.56363"],["","[0.0983]","[0.0000]","[0.0000]"],["Joint","14.46099","72.17249","86.63347"],["","[0.0023]","[0.0000]","[0.0000]"]],"bas0":null}}]}}}}},"/api/ornek/mroz":{"veri":{"ad":"Evli kadınların emek arzı (Mroz, 1987)","sutunlar":[{"ad":"obs","tur":"sayı","eksik":0,"rol":"kimlik","dolu":753,"ort":377.0,"enaz":1.0,"encok":753.0},{"ad":"hours","tur":"sayı","eksik":0,"rol":"degisken","dolu":753,"ort":740.5763612217795,"enaz":0.0,"encok":4950.0},{"ad":"kidsl6","tur":"sayı","eksik":0,"rol":"degisken","dolu":753,"ort":0.23771580345285526,"enaz":0.0,"encok":3.0},{"ad":"kids618","tur":"sayı","eksik":0,"rol":"degisken","dolu":753,"ort":1.3532536520584328,"enaz":0.0,"encok":8.0},{"ad":"age","tur":"sayı","eksik":0,"rol":"degisken","dolu":753,"ort":42.537848605577686,"enaz":30.0,"encok":60.0},{"ad":"educ","tur":"sayı","eksik":0,"rol":"degisken","dolu":753,"ort":12.286852589641434,"enaz":5.0,"encok":17.0},{"ad":"wage","tur":"sayı","eksik":0,"rol":"degisken","dolu":753,"ort":2.3745653381346075,"enaz":0.0,"encok":25.0},{"ad":"hhours","tur":"sayı","eksik":0,"rol":"degisken","dolu":753,"ort":2267.2709163346613,"enaz":175.0,"encok":5010.0},{"ad":"hage","tur":"sayı","eksik":0,"rol":"degisken","dolu":753,"ort":45.12084993359894,"enaz":30.0,"encok":60.0},{"ad":"heduc","tur":"sayı","eksik":0,"rol":"degisken","dolu":753,"ort":12.49136786188579,"enaz":3.0,"encok":17.0},{"ad":"hwage","tur":"sayı","eksik":0,"rol":"degisken","dolu":753,"ort":7.482178743577415,"enaz":0.4120999872684479,"encok":40.50899887084961},{"ad":"faminc","tur":"sayı","eksik":0,"rol":"degisken","dolu":753,"ort":23080.594953519256,"enaz":1500.0,"encok":96000.0},{"ad":"mtr","tur":"sayı","eksik":0,"rol":"degisken","dolu":753,"ort":0.6788632098342952,"enaz":0.4415000081062317,"encok":0.9415000081062317},{"ad":"mothereduc","tur":"sayı","eksik":0,"rol":"degisken","dolu":753,"ort":9.250996015936256,"enaz":0.0,"encok":17.0},{"ad":"fathereduc","tur":"sayı","eksik":0,"rol":"degisken","dolu":753,"ort":8.808764940239044,"enaz":0.0,"encok":17.0},{"ad":"unemployment","tur":"sayı","eksik":0,"rol":"degisken","dolu":753,"ort":8.623505976095618,"enaz":3.0,"encok":14.0},{"ad":"exper","tur":"sayı","eksik":0,"rol":"degisken","dolu":753,"ort":10.630810092961488,"enaz":0.0,"encok":45.0}],"satir_sayisi":753,"yapi":"kesit","panel":null,"yapi_neden":"Kesit veri: her satır bir kadın, sıranın anlamı yok.","aralik":["1","753"],"veri_turu":"kesit","orneklem_metin":"1 753","filtreler":[],"toplam":753,"secili":753,"onizleme":[[1,1610,1,0,32,12,3.3540000915527344,2708,34,12,4.028800010681152,16310,0.7214999794960022,12,7,5.0,14],[2,1656,0,2,30,12,1.3889000415802002,2310,30,9,8.44159984588623,21800,0.6614999771118164,7,7,11.0,5],[3,1980,1,3,35,12,4.545499801635742,3072,40,12,3.580699920654297,21040,0.6915000081062317,12,7,5.0,15],[4,456,0,3,34,12,1.096500039100647,1920,53,10,3.5416998863220215,7300,0.781499981880188,7,7,5.0,6],[5,1568,1,2,31,14,4.591800212860107,2000,32,12,10.0,27300,0.6215000152587891,12,14,9.5,7],[6,2032,0,0,54,12,4.742099761962891,1040,57,11,6.710599899291992,19495,0.6915000081062317,14,7,7.5,33],[7,1440,0,2,37,16,8.33329963684082,2670,37,12,3.4277000427246094,21152,0.6915000081062317,14,7,5.0,11],[8,1020,0,0,54,12,7.843100070953369,4120,53,8,2.5485000610351562,18900,0.6915000081062317,3,3,5.0,35],[9,1458,0,2,48,12,2.126199960708618,1995,52,4,4.220600128173828,20405,0.7515000104904175,7,7,3.0,24],[10,1600,0,2,39,12,4.6875,2100,43,12,5.714300155639648,20425,0.6915000081062317,7,7,5.0,21],[11,1969,0,1,33,12,4.063000202178955,2450,34,12,9.795900344848633,32300,0.5814999938011169,12,3,5.0,15],[12,1960,0,1,42,11,4.591800212860107,2375,47,14,8.0,28700,0.6215000152587891,14,7,5.0,14]],"sayfalar":["Sayfa1"],"sayfa":"Sayfa1","sayiya_cevrilen":{},"belirsiz":{},"ayirici":{},"ornek":true,"not":"Kesit veri, 753 evli kadın: çalışma saati, ücret, eğitim, çocuk sayısı ve eş bilgileri. Wooldridge'in ders kitaplarındaki MROZ verisi."},"tablo":{"etiketler":["1","2","3","4","5","6","7","8","9","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28","29","30","31","32","33","34","35","36","37","38","39","40","41","42","43","44","45","46","47","48","49","50","51","52","53","54","55","56","57","58","59","60","61","62","63","64","65","66","67","68","69","70","71","72","73","74","75","76","77","78","79","80","81","82","83","84","85","86","87","88","89","90","91","92","93","94","95","96","97","98","99","100","101","102","103","104","105","106","107","108","109","110","111","112","113","114","115","116","117","118","119","120","121","122","123","124","125","126","127","128","129","130","131","132","133","134","135","136","137","138","139","140","141","142","143","144","145","146","147","148","149","150","151","152","153","154","155","156","157","158","159","160","161","162","163","164","165","166","167","168","169","170","171","172","173","174","175","176","177","178","179","180","181","182","183","184","185","186","187","188","189","190","191","192","193","194","195","196","197","198","199","200","201","202","203","204","205","206","207","208","209","210","211","212","213","214","215","216","217","218","219","220","221","222","223","224","225","226","227","228","229","230","231","232","233","234","235","236","237","238","239","240","241","242","243","244","245","246","247","248","249","250","251","252","253","254","255","256","257","258","259","260","261","262","263","264","265","266","267","268","269","270","271","272","273","274","275","276","277","278","279","280","281","282","283","284","285","286","287","288","289","290","291","292","293","294","295","296","297","298","299","300","301","302","303","304","305","306","307","308","309","310","311","312","313","314","315","316","317","318","319","320","321","322","323","324","325","326","327","328","329","330","331","332","333","334","335","336","337","338","339","340","341","342","343","344","345","346","347","348","349","350","351","352","353","354","355","356","357","358","359","360","361","362","363","364","365","366","367","368","369","370","371","372","373","374","375","376","377","378","379","380","381","382","383","384","385","386","387","388","389","390","391","392","393","394","395","396","397","398","399","400","401","402","403","404","405","406","407","408","409","410","411","412","413","414","415","416","417","418","419","420","421","422","423","424","425","426","427","428","429","430","431","432","433","434","435","436","437","438","439","440","441","442","443","444","445","446","447","448","449","450","451","452","453","454","455","456","457","458","459","460","461","462","463","464","465","466","467","468","469","470","471","472","473","474","475","476","477","478","479","480","481","482","483","484","485","486","487","488","489","490","491","492","493","494","495","496","497","498","499","500","501","502","503","504","505","506","507","508","509","510","511","512","513","514","515","516","517","518","519","520","521","522","523","524","525","526","527","528","529","530","531","532","533","534","535","536","537","538","539","540","541","542","543","544","545","546","547","548","549","550","551","552","553","554","555","556","557","558","559","560","561","562","563","564","565","566","567","568","569","570","571","572","573","574","575","576","577","578","579","580","581","582","583","584","585","586","587","588","589","590","591","592","593","594","595","596","597","598","599","600","601","602","603","604","605","606","607","608","609","610","611","612","613","614","615","616","617","618","619","620","621","622","623","624","625","626","627","628","629","630","631","632","633","634","635","636","637","638","639","640","641","642","643","644","645","646","647","648","649","650","651","652","653","654","655","656","657","658","659","660","661","662","663","664","665","666","667","668","669","670","671","672","673","674","675","676","677","678","679","680","681","682","683","684","685","686","687","688","689","690","691","692","693","694","695","696","697","698","699","700","701","702","703","704","705","706","707","708","709","710","711","712","713","714","715","716","717","718","719","720","721","722","723","724","725","726","727","728","729","730","731","732","733","734","735","736","737","738","739","740","741","742","743","744","745","746","747","748","749","750","751","752","753"],"toplam_satir":753,"adlar":["hours","kidsl6","kids618","age","educ","wage","hhours","hage","heduc","hwage","faminc","mtr","mothereduc","fathereduc","unemployment","exper"],"degerler":{"hours":[1610,1656,1980,456,1568,2032,1440,1020,1458,1600,1969,1960,240,997,1848,1224,1400,640,2000,1324,2215,1680,1600,800,1955,660,525,1904,1516,346,1040,732,1880,1680,2081,690,4210,2205,1952,1302,112,893,583,480,1900,576,2056,1984,2640,240,1173,3640,340,500,1599,1830,1920,2052,2312,196,2500,1980,1840,320,419,1880,72,120,1885,240,1729,1850,2033,608,1153,2208,252,337,90,1174,372,30,1800,282,720,1440,2100,1000,952,1413,2100,120,3000,1000,336,1216,988,2581,2030,413,782,1388,1450,1720,800,360,2000,1176,2058,900,215,2000,757,1264,2064,1280,1715,2000,12,1528,561,2058,1823,1680,1440,4950,1176,1100,1516,900,1080,480,288,1875,630,234,1600,960,120,2025,1809,3087,910,1840,784,400,1000,1904,1771,1486,740,1820,1275,450,1221,1550,180,2090,1960,1440,794,993,160,105,1200,450,996,1052,1128,1840,1910,980,2317,1089,800,1230,1158,2272,528,1000,520,760,1920,1220,200,2480,2750,2014,1355,80,1670,520,288,2014,800,1984,1823,1500,2261,1728,1960,1578,1316,1530,2220,1336,1008,1944,2000,258,1785,480,772,900,1428,210,239,1878,215,2340,1960,532,394,675,1515,1030,1250,1158,112,336,1984,716,1410,1300,1640,1202,489,2076,526,1721,1327,584,1376,1040,548,15,1980,1520,1880,1260,1092,1587,156,1939,1250,610,270,660,1000,1920,200,1500,868,2318,2000,60,1715,550,1960,44,1920,2540,156,780,3120,2040,1610,215,1120,846,3225,1376,980,1838,1494,450,1976,2012,561,1715,1912,3686,1080,1799,1984,1839,1579,96,1920,1688,1589,345,1521,1490,989,600,2646,2149,320,1600,2419,2005,1960,2147,1207,2000,1260,90,1800,573,1825,75,1348,1880,1240,848,150,2000,1952,1456,1740,1400,2000,1750,1101,2000,1877,160,1886,1446,1500,860,1848,1678,160,108,1738,1170,15,2088,2490,135,1944,690,608,63,154,420,651,675,1663,1680,180,1581,1200,450,547,300,975,1621,300,1868,1803,2143,1080,1352,537,352,200,2045,1253,1960,2000,1960,2000,1568,1225,780,480,1923,2000,2110,1664,48,1791,1404,1920,2141,1720,3533,2000,800,3000,293,1872,2058,1832,120,1632,778,1984,225,1960,444,384,1170,1330,1350,480,1984,1944,50,460,680,2450,2144,1760,490,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"kidsl6":[1,0,1,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,0,0,0,2,0,0,0,0,0,0,0,0,0,0,1,0,2,1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,2,0,0,0,0,0,0,0,1,0,0,0,0,1,0,0,0,1,0,0,1,0,0,0,0,0,0,1,1,0,0,0,0,0,0,1,0,0,0,0,0,1,0,1,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,2,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,1,2,0,0,0,0,0,0,2,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,2,0,1,2,0,0,0,0,0,1,0,0,2,0,0,2,2,0,0,2,0,0,1,0,0,0,0,0,0,1,1,0,1,0,0,0,2,3,0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,2,0,1,1,0,0,0,1,0,0,0,0,0,1,1,0,0,0,0,2,0,0,1,1,0,1,1,0,1,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,2,0,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0,1,1,1,2,1,0,0,1,0,2,1,0,0,0,2,0,1,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1,1,0,3,1,1,0,0,0,0,0,0,0,0,0,2,1,0,0,1,0,1,1,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,2,1,0,0,1,0,1,0,0,0,0,1,0,0,1,0,1,0,0,1,0,1,0,1,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,1,0,0,0,1,0,0,1,0,1,0,0,0,0,1,0,0,1,0,0,0,1,0,1,1,0,0,0,1,1,0,0,0,3,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,2,0,0,0,1,0,0,1,0,1,0,0,0,0,2,1,0,0,2,0,0,0],"kids618":[0,2,3,3,2,0,2,0,2,2,1,1,2,2,1,3,2,5,0,4,2,0,0,0,1,2,0,3,0,0,0,0,2,1,3,1,0,1,0,0,2,0,2,2,3,2,2,0,0,2,1,0,8,0,0,0,0,0,0,2,3,4,0,0,4,0,2,0,3,1,0,0,0,4,1,1,2,0,2,0,0,0,1,0,0,1,0,2,1,3,2,0,2,2,4,1,1,2,0,2,1,1,2,1,2,3,0,3,1,4,0,0,1,0,3,0,0,2,3,0,3,0,2,1,0,2,3,0,1,4,2,0,2,1,1,1,2,0,2,0,0,0,2,1,0,2,2,2,1,3,2,1,3,0,0,0,3,0,1,3,3,2,3,0,0,3,0,0,2,0,2,1,1,0,1,0,1,0,2,1,4,1,2,2,2,5,0,1,3,0,0,4,3,3,3,3,1,0,1,3,1,1,0,0,0,2,1,1,0,0,0,0,2,0,0,0,5,2,0,2,1,1,0,2,4,3,2,2,0,3,1,0,0,1,1,3,1,0,2,0,0,2,1,2,3,3,4,1,0,0,0,5,0,2,4,0,3,0,3,3,0,1,1,1,0,1,1,4,2,2,0,1,3,2,0,0,3,3,0,2,0,1,0,0,1,0,0,2,1,1,0,0,2,0,1,0,3,0,0,1,0,2,3,2,1,2,1,3,0,1,1,0,1,0,1,1,0,1,0,1,0,0,4,0,1,1,5,2,2,2,2,0,0,2,2,2,0,2,1,4,1,0,1,2,3,0,0,2,2,0,0,1,3,1,2,2,0,1,0,3,3,0,3,1,2,0,3,1,1,1,5,1,2,1,2,3,1,2,3,3,2,1,0,3,2,0,3,3,0,0,0,2,0,1,0,3,0,0,1,2,2,1,0,2,1,1,1,3,0,0,2,2,1,0,3,2,2,4,4,3,2,1,0,5,1,2,1,1,1,0,0,4,1,5,1,0,0,2,0,3,1,0,1,3,1,2,3,1,0,0,1,2,2,0,2,1,3,0,0,0,3,2,3,1,2,0,2,0,2,0,1,1,0,2,2,3,4,3,2,0,0,5,1,1,0,0,1,0,0,3,3,3,0,3,1,2,4,0,5,2,0,0,2,1,1,0,0,1,0,0,3,2,3,0,1,2,0,0,4,0,0,2,0,1,3,0,2,0,0,1,3,0,2,1,2,3,2,0,1,1,0,1,4,4,2,1,2,0,1,1,1,1,2,0,2,2,0,4,0,0,2,1,0,1,0,1,1,0,2,2,1,1,1,0,1,0,3,1,0,1,1,2,1,0,1,0,1,0,3,0,0,3,0,4,5,2,2,0,2,3,1,1,3,4,3,2,1,1,4,0,2,2,1,0,1,1,1,3,1,2,4,0,1,1,3,0,0,1,0,3,0,1,2,0,3,0,0,2,0,3,2,3,0,0,1,0,2,0,0,0,0,1,2,4,3,0,3,1,0,2,0,1,0,2,2,0,0,1,1,2,3,1,2,0,2,0,0,5,1,0,4,3,2,2,0,2,0,0,1,2,2,0,0,1,2,3,1,2,3,0,1,1,1,0,1,1,0,1,2,3,1,0,3,1,0,0,3,3,0,7,3,3,1,2,2,0,0,3,2,1,1,0,1,0,2,1,0,0,2,0,1,1,1,1,3,6,2,2,2,3,0,0,3],"age":[32,30,35,34,31,54,37,54,48,39,33,42,30,43,43,35,43,39,45,35,42,30,48,45,31,43,59,32,31,42,50,59,36,51,45,42,46,46,51,30,30,57,31,48,30,34,48,45,51,30,46,58,37,52,52,31,55,34,55,39,40,43,48,47,41,36,46,34,41,51,33,52,58,34,31,48,32,49,32,58,50,60,50,56,51,54,59,46,46,39,44,33,33,48,31,45,45,32,47,34,37,36,47,48,42,33,46,47,44,36,31,55,45,47,46,49,49,45,38,47,54,41,43,31,47,35,45,33,54,35,31,55,34,38,45,47,39,36,33,50,58,49,41,51,53,36,46,36,53,40,42,33,43,31,47,54,33,43,46,35,37,37,34,43,46,35,46,46,43,30,41,54,31,44,32,47,46,37,51,49,36,39,48,38,40,39,37,49,33,30,54,39,43,31,33,40,36,51,44,42,40,34,30,54,51,44,43,34,45,39,50,52,41,59,52,46,41,33,45,36,48,47,45,37,46,43,42,34,52,37,37,52,30,31,38,43,49,55,38,52,48,32,32,38,46,40,31,43,51,30,52,30,51,31,34,49,35,53,32,38,54,47,45,47,59,32,45,40,47,36,56,41,48,36,41,41,36,37,38,43,54,38,30,49,45,51,34,34,41,49,32,32,32,47,39,49,37,59,50,32,46,43,37,32,39,34,39,45,50,40,30,57,39,53,48,46,47,43,47,47,47,46,34,48,30,51,52,37,32,36,35,45,56,40,45,32,45,40,38,49,47,52,34,44,36,50,45,44,57,35,46,30,42,34,45,35,40,32,54,38,43,54,39,37,46,56,41,45,44,50,37,44,32,34,32,37,44,34,33,43,35,43,34,36,41,41,35,32,30,43,54,35,50,34,52,35,55,35,49,38,42,48,51,43,43,38,44,36,38,47,34,40,31,46,36,39,36,37,39,36,49,45,32,36,40,43,33,30,49,30,30,41,45,43,42,60,57,38,56,32,49,55,36,44,44,35,44,45,34,30,39,36,38,53,36,32,51,38,33,54,38,30,34,34,50,30,38,54,30,55,51,44,53,42,38,38,41,35,33,48,47,34,33,31,58,49,55,44,44,36,38,37,47,47,32,43,42,56,38,52,50,33,44,41,45,53,53,42,32,56,37,40,54,53,48,36,57,51,33,52,56,36,36,46,31,52,46,35,59,36,51,31,31,32,35,40,33,54,36,50,54,48,41,50,46,42,31,53,51,47,50,37,30,49,52,47,49,44,53,30,54,47,56,49,48,49,56,46,45,32,43,34,30,38,33,52,43,33,45,36,34,37,46,47,31,57,30,30,44,53,51,39,52,46,47,52,45,60,41,39,49,32,33,36,37,30,44,48,40,47,36,40,46,52,44,45,30,40,43,49,46,52,31,42,33,57,49,45,56,41,56,48,52,51,35,45,54,54,31,53,35,36,59,54,37,44,34,49,49,60,51,30,47,36,35,58,41,51,47,45,60,30,55,32,36,55,47,47,37,50,30,48,43,48,41,50,58,38,37,50,42,37,41,31,51,36,54,49,48,42,41,55,42,32,43,33,48,43,47,54,51,51,43,53,34,31,56,42,32,35,30,51,47,54,31,47,47,40,48,34,38,32,48,41,49,59,58,41,45,30,41,30,53,31,43,31,51,43,31,48,31,44,48,53,42,39,32,36,40,31,43,60,39],"educ":[12,12,12,12,14,12,16,12,12,12,12,11,12,12,10,11,12,12,12,12,16,12,13,12,12,17,12,12,17,12,11,16,13,12,16,11,12,10,14,17,12,12,16,12,12,12,16,12,12,12,12,12,12,8,10,16,14,17,14,12,14,12,8,12,12,8,17,12,12,12,12,12,9,10,12,12,12,17,15,12,6,14,12,14,9,17,13,9,15,12,12,12,12,12,12,12,12,13,12,13,12,12,12,16,12,13,11,12,12,12,17,14,16,17,12,11,12,12,17,10,13,11,12,16,17,12,16,12,16,8,12,12,12,13,11,12,12,14,12,12,12,17,14,12,9,12,12,12,14,16,17,15,12,16,17,17,12,16,13,12,11,16,14,16,12,9,17,14,12,12,11,12,12,10,12,5,17,11,12,12,14,11,12,14,12,10,16,13,12,12,12,11,12,9,13,12,12,12,13,16,12,16,17,12,12,9,12,12,13,12,12,12,12,10,12,16,12,11,12,10,12,12,12,12,16,17,12,17,12,12,12,8,12,13,12,12,8,12,17,17,12,13,12,12,12,12,9,10,12,16,13,8,16,13,12,11,13,12,12,10,12,17,15,16,10,11,12,12,14,16,14,8,7,12,12,14,12,12,12,14,16,12,12,12,13,13,10,12,12,12,12,14,17,10,9,12,12,16,12,17,12,17,11,16,11,13,11,8,11,12,10,17,12,12,17,14,12,12,12,12,12,12,9,10,12,12,12,12,12,17,12,17,12,10,12,12,12,12,12,12,16,13,13,12,16,17,12,14,12,17,12,14,12,12,17,16,16,12,9,12,12,16,14,12,12,11,12,16,17,17,14,12,14,12,10,12,13,16,12,7,16,14,12,10,12,16,10,12,14,12,6,15,12,17,14,13,6,16,14,15,14,8,14,12,12,12,12,12,12,8,12,17,12,12,14,13,17,8,12,11,12,12,17,10,12,13,12,12,12,16,12,12,12,12,13,12,12,10,12,12,7,12,9,12,10,14,14,12,12,17,8,12,17,12,12,12,9,11,12,12,9,11,12,9,12,17,12,14,12,12,10,12,12,10,12,13,12,8,12,13,12,12,13,13,8,12,8,14,9,16,12,16,12,12,12,12,11,12,13,12,12,16,16,12,12,14,14,12,13,12,11,12,15,7,12,12,12,12,13,12,10,12,14,12,10,11,12,12,12,8,7,16,14,12,16,12,10,7,12,10,8,11,15,12,12,13,9,12,12,12,12,6,12,12,12,12,12,12,8,12,12,7,15,12,6,12,12,12,12,12,12,12,12,17,16,12,11,12,10,10,12,14,10,12,16,5,12,12,12,13,8,12,8,8,12,8,12,11,13,8,12,15,12,10,13,12,11,12,11,13,12,11,12,12,12,10,7,12,12,12,12,11,12,10,11,16,10,14,11,12,5,10,16,12,11,12,12,12,12,6,14,12,12,16,12,12,17,12,12,9,12,12,12,12,12,12,14,10,12,9,14,16,11,12,12,12,12,12,11,12,12,17,10,11,14,12,8,13,12,16,8,9,16,12,12,12,15,12,9,9,12,16,9,15,12,12,15,12,17,12,12,10,13,12,11,8,12,16,12,12,12,10,12,12,15,10,14,12,8,8,12,12,16,12,5,8,13,12,12,14,12,12,12,12,14,12,12,9,14,11,12,12,11,12,10,12,10,12,13,12,12,12,9],"wage":[3.3540000915527344,1.3889000415802002,4.545499801635742,1.096500039100647,4.591800212860107,4.742099761962891,8.33329963684082,7.843100070953369,2.126199960708618,4.6875,4.063000202178955,4.591800212860107,2.0833001136779785,2.2667999267578125,3.6796998977661133,1.3472000360488892,3.2142999172210693,5.175000190734863,2.0,7.5528998374938965,3.505199909210205,3.5713999271392822,3.25,3.25,2.1545000076293945,3.787899971008301,4.0,4.726900100708008,7.255899906158447,5.867099761962891,1.5384999513626099,2.4590001106262207,5.851099967956543,3.5713999271392822,3.80679988861084,2.4637999534606934,2.3752999305725098,4.535099983215332,5.618299961090088,14.630999565124512,2.6786000728607178,3.9193999767303467,2.5729000568389893,4.537499904632568,2.0,3.4721999168395996,2.0160999298095703,4.571599960327148,2.272700071334839,2.637500047683716,2.289900064468384,1.0988999605178833,1.1764999628067017,1.600000023841858,1.8761999607086182,4.043700218200684,9.63539981842041,8.040900230407715,4.598999977111816,2.142899990081787,4.400000095367432,3.535399913787842,2.717400074005127,6.25,11.932999610900879,3.593100070953369,6.944399833679199,2.9166998863220215,3.076900005340576,3.75,5.725900173187256,3.6756999492645264,5.16480016708374,8.223699569702148,4.33650016784668,4.981900215148926,0.3571000099182129,2.967400074005127,1.0,2.5553998947143555,0.8601999878883362,1.0,2.926100015640259,3.546099901199341,1.6263999938964844,8.33329963684082,3.0952000617980957,2.700000047683716,5.252099990844727,1.4154000282287598,4.798600196838379,1.666700005531311,1.1217000484466553,0.5,0.7142999768257141,2.796099901199341,4.85830020904541,1.743499994277954,2.463099956512451,2.421299934387207,1.534500002861023,2.8817999362945557,2.406899929046631,5.232600212097168,3.75,1.3889000415802002,4.0,3.231300115585327,3.401400089263916,1.333299994468689,9.302300453186035,4.5,4.623499870300293,3.955699920654297,5.814000129699707,0.5,4.081600189208984,6.0,3.6666998863220215,3.861299991607666,2.7629001140594482,2.930999994277954,4.388400077819824,5.4166998863220215,9.861100196838379,0.1615999937057495,0.38260000944137573,3.636399984359741,2.3747000694274902,4.6666998863220215,1.8518999814987183,5.199999809265137,3.2985999584198,8.533300399780273,2.063499927520752,2.5641000270843506,2.1875,6.25,3.3333001136779785,4.444399833679199,6.633500099182129,8.42240047454834,4.395599842071533,2.44569993019104,1.2244999408721924,1.625,3.0,4.726900100708008,1.1292999982833862,7.402400016784668,4.459499835968018,2.4725000858306885,1.8824000358581543,4.0,8.1899995803833,7.096799850463867,1.666700005531311,3.444999933242798,4.2347002029418945,2.7778000831604004,1.88919997215271,5.035200119018555,1.25,2.857100009918213,4.116700172424316,1.7777999639511108,13.553999900817871,4.562699794769287,2.127700090408325,2.9890999794006348,2.5653998851776123,5.612199783325195,2.8053998947143555,1.6069999933242798,2.25,2.0325000286102295,5.5320000648498535,1.5844999551773071,3.787899971008301,3.0,8.653800010681152,4.2104997634887695,4.6875,4.098400115966797,25.0,2.6331000328063965,6.0,5.412600040435791,0.6642000079154968,1.25,2.275399923324585,3.4614999294281006,4.1666998863220215,4.468699932098389,1.75,3.6693999767303467,6.582600116729736,2.5999999046325684,4.865099906921387,5.7870001792907715,4.540800094604492,9.50570011138916,10.637999534606934,1.1110999584197998,4.054100036621094,2.6870999336242676,2.9762001037597656,3.172800064086914,3.549999952316284,17.906999588012695,3.4173998832702637,3.3333001136779785,3.885999917984009,2.3111000061035156,1.710800051689148,2.114300012588501,9.933099746704102,3.0276999473571777,1.8604999780654907,0.1281999945640564,6.632699966430664,5.639100074768066,1.5989999771118164,2.6666998863220215,7.92080020904541,5.339799880981445,4.0,6.044899940490723,6.25,2.9762001037597656,4.23390007019043,3.4916000366210938,4.9644999504089355,2.769200086593628,3.6584999561309814,5.393499851226807,0.6564000248908997,4.768799781799316,8.555100440979004,10.458999633789062,2.637500047683716,6.849299907684326,5.087200164794922,0.9614999890327454,4.306600093841553,7.066699981689453,2.5253000259399414,7.894700050354004,4.148900032043457,8.174599647521973,9.597100257873535,2.016400098800659,7.621799945831299,3.197499990463257,1.600000023841858,4.098400115966797,1.4815000295639038,3.636399984359741,1.0,2.6041998863220215,1.75,4.800000190734863,5.53000020980835,4.098400115966797,1.25,1.666700005531311,3.79010009765625,2.363600015640259,10.204000473022461,6.81820011138916,7.214600086212158,2.4484000205993652,1.198699951171875,1.6410000324249268,1.782099962234497,2.941200017929077,4.968900203704834,1.8604999780654907,8.035699844360352,3.97160005569458,3.041599988937378,2.9070000648498535,3.061199903488159,4.896599769592285,4.01609992980957,5.555600166320801,1.2226999998092651,2.6839001178741455,2.673799991607666,9.329400062561035,3.1380999088287354,0.5425999760627747,8.611100196838379,3.6686999797821045,2.31850004196167,2.881999969482422,3.166599988937378,3.6458001136779785,6.25,10.24899959564209,3.2095999717712402,7.652200222015381,1.9723999500274658,4.697999954223633,2.1233999729156494,2.3333001136779785,2.3896000385284424,1.2563999891281128,1.0937999486923218,3.75,3.3071999549865723,5.135200023651123,6.632699966430664,4.564499855041504,11.847999572753906,3.75,4.365099906921387,3.933300018310547,3.3333001136779785,3.3159000873565674,3.5615999698638916,1.600000023841858,2.2255001068115234,4.787199974060059,5.80649995803833,2.3585000038146973,2.0,1.899999976158142,5.123000144958496,5.494500160217285,6.321800231933594,7.142899990081787,2.375,2.5429000854492188,2.179800033569336,2.5999999046325684,3.7293999195098877,4.375,4.443299770355225,4.287700176239014,1.666700005531311,3.2558000087738037,5.411300182342529,2.2049999237060547,4.0625,0.6481999754905701,5.382599830627441,0.17090000212192535,23.466999053955078,9.578499794006348,3.6947999000549316,2.2221999168395996,1.7489999532699585,1.1593999862670898,6.990099906921387,3.9683001041412354,21.429000854492188,0.47620001435279846,2.1505000591278076,1.857800006866455,4.329500198364258,8.928600311279297,2.7778000831604004,2.6565001010894775,2.5,18.267000198364258,0.8190000057220459,2.0,15.385000228881836,6.477499961853027,8.33329963684082,4.550300121307373,2.495800018310547,4.479700088500977,2.2323999404907227,2.071000099182129,1.6759999990463257,3.40910005569458,2.5,3.960900068283081,6.227499961853027,3.9286000728607178,2.9000000953674316,4.081600189208984,2.8499999046325684,7.0152997970581055,2.938800096511841,1.9230999946594238,6.875,3.9001998901367188,2.0,4.97629976272583,1.2019000053405762,22.5,6.867700099945068,3.561300039291382,1.979200005531311,5.371300220489502,1.7441999912261963,5.094799995422363,2.5,3.825000047683716,1.0,3.071700096130371,1.7163000106811523,4.020899772644043,5.458499908447266,25.0,2.389699935913086,3.213399887084961,3.377000093460083,1.7777999639511108,3.163300037384033,2.702699899673462,1.6927000284194946,0.21369999647140503,6.766900062561035,1.7407000064849854,2.5,4.485899925231934,2.572000026702881,3.4600000381469727,4.782599925994873,2.311800003051758,5.306099891662598,5.867499828338623,3.40910005569458,4.081600189208984,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],"hhours":[2708,2310,3072,1920,2000,1040,2670,4120,1995,2100,2450,2375,2830,3317,2024,1694,2156,2250,2024,2123,4160,2000,2420,1150,2024,1904,2448,2000,2390,1920,1840,3360,2284,1875,2140,1896,1040,2200,1952,1560,4030,2570,1530,3149,2690,3096,2552,2040,2180,1864,2068,2010,2152,1496,2100,1960,1985,2020,2178,3684,5010,1880,1904,2083,2125,1985,2640,2070,2107,2250,2880,1848,1927,1304,3000,1892,3644,1430,2350,1948,1804,2326,1739,1176,1100,1528,2250,1927,2414,768,1984,2246,3024,2921,2045,1928,1920,2280,2300,2480,1135,1384,1848,2499,2390,2400,1920,2301,1944,2100,1920,2880,1932,3234,2805,2272,2227,1720,2300,3410,2304,1984,1890,1970,2400,2504,2398,1960,2550,2500,2164,2640,1936,2136,1955,1980,2550,2058,2263,1763,2096,2059,1820,2832,1990,2000,1885,2860,1913,1800,2880,1993,2250,2286,1880,2350,3640,1770,1875,2200,2033,2739,1626,2248,2140,1985,1528,1920,1918,2112,2144,1920,2241,880,2070,1050,2635,3000,2500,1990,2390,1430,1800,2103,1350,2880,2400,1135,2750,2085,2600,3542,1975,2400,3000,1960,2000,3000,2400,2450,2423,2000,2526,2695,2048,1920,2338,2945,2047,1668,175,1798,1222,1820,1560,2210,2874,2499,3088,2020,1980,1968,2100,2651,1918,2585,2250,2480,2924,1896,2332,3482,2106,1160,2040,2856,950,2068,1896,2000,288,2160,3120,1944,2046,2005,2070,3000,2640,2450,1000,2080,2413,2570,2030,4684,2802,2090,2053,1984,2040,2794,3290,1911,2000,2580,2400,1740,2500,1840,2036,3536,880,2007,2632,2600,2156,3625,2420,2080,3443,2250,2535,2352,3036,2600,2223,2666,2006,1710,1920,1647,3080,1920,2420,2205,3035,2185,1880,1863,2456,1847,2000,1856,1880,3020,2646,1640,1950,1920,2025,2470,1800,1920,2039,2570,1914,1516,2520,2327,2188,1864,2183,1920,1824,2878,2390,3120,2040,2151,1976,2286,2032,1680,1560,2895,1820,2450,1748,1020,2342,2250,2880,2032,3120,1760,1725,2080,2040,2940,2280,2164,1999,1824,2182,2385,2460,2595,2400,3120,2850,760,2500,2630,2597,2760,2070,2256,1505,2364,2895,2041,2195,1935,1950,2375,1920,3300,3680,1968,2504,2000,1656,1968,2016,2602,1560,1827,2080,3390,2524,2777,3120,2700,1904,2360,1960,2000,2600,2000,2218,2000,2595,2400,2856,2601,2054,2500,1960,2058,2410,1278,2875,2340,3060,1920,3390,2400,1640,1656,1920,1780,1850,3430,2008,2140,3380,2430,2550,1928,1100,3193,2250,2012,3856,1645,1554,2352,1980,2352,1784,2500,2088,4640,3900,1988,1920,2400,1867,3570,2805,1110,2695,1950,2128,3260,1987,2185,2475,2610,1920,2352,3160,1040,3120,2240,1980,1960,2940,2467,2256,1680,2250,2400,2196,2400,3825,2860,2750,2103,1880,3185,2677,3600,4334,2874,1936,1964,1900,2500,3173,2916,2208,2094,2250,2000,2600,4368,3068,2218,1848,2430,2640,2108,1998,2500,1665,2990,1795,2500,2205,2460,1880,3481,2450,2062,2146,1575,3096,3280,1680,2625,1846,2178,960,2210,2192,1960,1920,2286,2000,2256,2370,1800,2250,1080,2840,2250,2746,2300,2860,1765,2520,2208,2119,2580,1984,1880,2185,2080,1920,3000,2100,1690,2600,1984,2064,2553,2776,2315,1880,2160,900,2467,1820,2223,2142,1928,2783,1960,1920,1587,2496,2280,2750,2115,2590,2372,2295,2096,3315,1777,1880,2184,3250,1520,3119,640,2250,3000,2028,2412,2452,2304,3120,1670,2137,2071,1960,2068,2190,2295,2970,2068,2419,2150,1152,2640,2550,1360,2420,2205,3268,3672,1800,1926,1920,2080,2856,2115,1880,2000,2044,1677,2184,3185,2680,3615,2139,3080,1261,2227,1920,2350,1785,2598,2455,2450,1218,2040,2600,2450,2717,2701,2600,3640,2940,1880,3500,3320,1605,2500,2400,1634,2260,3478,2550,840,1520,1920,2703,1896,1960,3060,2805,1944,1960,2112,2544,1700,2550,2080,2060,1955,2500,2750,2040,3275,2400,2024,1840,2033,1946,3660,2088,2048,1920,2000,2204,3157,1665,2304,2275,2760,1750,3366,2205,1990,1930,1350,3340,960,2732,1624,1804,2805,2160,2052,2250,1120,2450,3432,2700,2817,3000,2125,1864,2400,2160,1040,2450,2500,2131,2165,2230,1995,2025,2450,2160,1715,3018,2216,2499,2250,2116,2016,2470,1640,2016,2185,800,3022,1512,2677,3150,1430,3307,3120,3020,2056,2383,1705,3120],"hage":[34,30,40,53,32,57,37,53,52,43,34,47,33,46,45,38,45,40,51,40,48,35,52,53,31,43,53,33,30,47,53,57,35,50,47,44,49,52,58,30,33,58,34,48,32,33,53,47,50,37,46,58,40,54,47,35,55,33,56,39,42,47,56,47,44,37,48,51,48,54,34,53,53,38,35,52,32,47,31,59,42,51,55,57,55,58,52,47,47,49,43,36,30,52,37,44,44,37,47,35,34,39,50,46,43,44,53,48,43,37,32,55,48,48,47,52,52,49,38,50,57,42,33,32,46,37,48,39,55,41,37,60,36,41,51,48,42,37,32,54,59,47,40,53,60,40,46,37,48,54,45,32,47,30,47,58,33,47,49,38,39,39,38,44,48,42,59,48,46,30,46,54,41,47,31,53,57,47,50,49,37,44,50,43,42,36,43,47,35,32,56,40,43,32,37,39,39,51,43,48,40,33,41,53,54,46,42,37,52,47,48,53,45,59,60,49,48,35,38,37,56,47,45,48,49,46,46,39,53,52,40,59,30,32,46,48,51,58,42,56,51,33,33,41,47,42,36,50,51,34,53,33,51,31,52,59,41,59,46,42,54,58,47,46,60,31,49,47,50,37,56,43,51,38,44,43,36,41,42,43,59,41,34,48,49,57,39,34,41,49,46,39,35,48,47,53,39,60,56,33,48,46,42,35,43,35,41,48,54,39,34,56,43,56,53,48,54,47,47,48,50,48,33,55,31,54,54,39,33,35,37,51,60,45,49,30,50,44,42,45,49,53,40,46,42,57,47,46,57,42,52,35,44,36,47,37,44,35,57,42,42,60,37,39,48,60,44,48,47,52,38,46,34,40,35,38,55,33,33,43,33,45,37,39,41,44,43,37,34,47,57,34,54,36,57,38,58,42,45,38,45,52,53,47,48,38,48,35,31,51,49,38,35,49,43,47,38,41,40,38,53,46,31,43,40,43,34,33,54,34,39,40,46,44,46,58,57,41,58,37,58,58,39,50,60,34,45,45,38,32,44,39,42,54,42,31,51,46,36,53,44,31,30,37,49,30,42,58,31,56,56,46,55,49,42,40,41,44,34,50,51,41,37,36,58,52,56,49,48,37,46,38,51,47,33,46,48,57,40,51,56,33,44,42,45,55,56,46,35,53,40,42,55,53,51,38,52,49,37,49,60,38,50,47,33,51,55,44,56,40,52,31,36,39,38,43,38,52,37,60,49,49,42,53,51,47,34,58,57,57,50,52,31,39,49,49,53,31,59,31,55,51,56,52,55,53,60,46,49,35,41,39,51,39,36,55,45,34,48,38,39,50,51,55,32,58,30,43,45,53,54,36,54,50,49,54,46,52,54,45,51,37,34,37,39,34,37,49,45,49,40,42,46,54,45,46,35,44,43,53,48,52,33,47,38,57,51,47,56,43,53,48,53,55,39,51,58,54,32,54,34,40,60,54,47,54,40,50,51,60,55,30,49,45,38,53,42,52,52,35,55,46,57,50,38,53,47,52,39,53,31,45,49,46,44,52,59,43,39,51,44,37,40,31,55,41,52,54,47,45,44,56,46,33,44,37,51,48,57,60,52,57,42,59,36,31,59,55,35,37,36,50,48,55,34,45,42,39,50,51,42,34,45,46,43,55,57,48,45,32,42,33,54,37,44,30,60,45,34,48,33,46,50,53,44,34,36,39,43,33,43,55,48],"heduc":[12,9,12,10,12,11,12,8,4,12,12,14,16,12,17,12,12,12,11,10,16,12,17,17,12,17,16,13,17,10,10,17,13,8,17,8,16,12,12,17,16,12,16,8,12,12,16,11,13,12,12,12,10,11,4,14,15,17,16,12,13,12,8,12,12,12,17,8,8,10,16,12,7,9,12,12,12,17,14,16,12,12,11,17,8,17,15,10,16,8,14,12,17,12,17,12,10,17,17,13,10,12,14,17,12,14,8,13,10,17,16,14,16,17,12,9,14,6,13,12,16,12,14,12,12,12,17,12,12,12,10,12,12,12,10,10,11,13,14,13,14,13,17,8,10,7,12,12,16,16,16,16,14,16,16,17,11,14,13,9,12,17,14,17,12,12,17,16,10,12,9,15,9,11,16,5,17,8,11,12,13,12,8,17,12,17,17,12,17,16,8,12,12,12,14,14,9,12,12,14,8,16,16,12,12,11,9,8,12,7,10,12,12,7,8,12,16,8,12,8,10,11,12,17,14,16,17,17,12,9,12,7,14,12,12,16,8,10,17,16,11,12,17,17,12,9,10,12,12,17,15,8,16,12,12,17,17,12,16,10,16,8,14,16,12,12,17,12,12,17,14,11,11,12,13,12,13,12,12,9,17,12,16,15,6,14,7,10,17,17,14,14,15,10,4,15,14,15,12,17,16,17,6,14,14,12,8,9,11,12,12,17,12,8,17,16,12,10,16,12,12,12,10,12,12,12,16,13,12,15,14,16,10,4,14,12,8,12,8,12,17,12,16,12,16,16,12,13,10,17,12,16,12,13,16,16,17,16,10,8,12,12,17,14,8,11,8,16,16,17,14,12,17,12,10,14,8,12,16,12,10,14,12,7,12,17,9,10,14,12,6,12,13,17,12,14,8,16,16,9,14,5,16,12,12,14,9,12,12,8,10,17,12,12,17,12,12,12,11,8,16,10,17,12,8,11,12,11,15,16,17,16,16,13,15,12,12,8,12,7,6,12,14,12,12,17,10,12,12,17,12,15,16,16,12,12,12,11,12,12,12,14,12,13,12,16,16,14,17,11,12,12,12,9,11,12,11,9,12,16,12,13,17,17,8,8,9,8,8,17,14,17,12,10,12,12,10,8,16,11,12,17,17,16,12,16,17,12,16,12,11,14,16,9,12,14,14,7,12,11,8,11,16,10,9,12,12,16,10,12,7,12,17,13,16,12,12,11,12,8,8,12,16,12,8,17,12,8,12,12,12,5,12,12,16,16,12,16,9,13,12,7,12,16,12,10,12,11,17,12,12,12,10,12,17,12,12,12,12,12,17,16,12,10,16,5,13,17,12,13,8,14,12,12,12,8,15,11,7,12,12,13,13,8,14,11,10,12,11,16,12,14,12,12,12,14,7,12,12,10,12,12,15,11,8,13,10,14,12,12,6,10,16,12,10,12,17,13,8,4,14,16,12,17,17,10,16,12,12,8,12,14,9,17,12,12,16,8,12,9,17,16,13,8,12,7,12,8,12,17,12,17,12,8,17,10,5,15,12,17,6,17,17,12,11,12,15,12,8,10,14,11,8,17,14,13,16,9,16,12,12,10,13,8,12,10,8,15,16,12,14,11,12,13,17,11,16,12,7,7,16,16,17,7,3,12,16,15,12,17,16,16,12,14,17,14,10,12,16,12,14,12,14,12,12,12,4,12,16,12,12,8,12],"hwage":[4.028800010681152,8.44159984588623,3.580699920654297,3.5416998863220215,10.0,6.710599899291992,3.4277000427246094,2.5485000610351562,4.220600128173828,5.714300155639648,9.795900344848633,8.0,5.3003997802734375,4.341300010681152,10.869999885559082,9.149900436401367,6.122399806976318,6.149799823760986,6.916999816894531,4.710299968719482,3.13100004196167,4.0,7.222700119018555,7.965199947357178,4.088399887084961,14.180999755859375,6.535900115966797,8.5,6.276199817657471,5.2083001136779785,2.782099962234497,4.910699844360352,5.8668999671936035,7.519999980926514,7.544899940490723,5.538000106811523,6.923099994659424,5.0,7.306399822235107,11.218000411987305,3.8461999893188477,5.836599826812744,13.725000381469727,6.349299907684326,5.252799987792969,1.3075000047683716,2.799799919128418,2.6960999965667725,7.56879997253418,3.4077000617980957,6.54010009765625,7.213900089263916,6.273200035095215,5.882400035858154,3.809499979019165,6.377600193023682,6.045300006866455,8.81190013885498,8.876500129699707,3.3420000076293945,3.1835999488830566,6.914899826049805,5.514699935913086,5.280799865722656,3.200000047683716,5.8790998458862305,6.25,7.4878997802734375,6.9766998291015625,8.0,4.131899833679199,14.47599983215332,5.734300136566162,3.3742001056671143,1.833299994468689,5.602499961853027,4.297500133514404,3.916100025177002,4.878699779510498,9.24020004272461,6.651899814605713,4.621699810028076,9.974100112915039,20.917999267578125,1.940000057220459,8.835100173950195,4.6666998863220215,5.1894001960754395,18.724000930786133,10.416999816894531,8.845800399780273,7.568999767303467,4.450699806213379,9.32040023803711,9.168700218200684,6.483399868011475,7.8125,11.404000282287598,5.086999893188477,6.975800037384033,5.286300182342529,11.562000274658203,8.606100082397461,12.805000305175781,6.6946001052856445,8.33329963684082,4.1666998863220215,5.475900173187256,5.144000053405762,11.666999816894531,7.2916998863220215,4.861100196838379,12.163999557495117,10.822999954223633,12.477999687194824,6.1620001792907715,7.184599876403809,7.0929999351501465,17.826000213623047,6.39300012588501,11.718999862670898,4.788300037384033,4.232800006866455,7.106599807739258,8.33329963684082,6.988800048828125,9.591300010681152,6.020400047302246,2.968600034713745,7.0,7.162700176239014,4.736400127410889,8.781000137329102,9.831500053405762,6.649600028991699,9.84850025177002,9.803899765014648,8.26039981842041,9.06760025024414,8.508199691772461,7.156499862670898,7.042300224304199,6.593400001525879,4.345699787139893,7.236199855804443,1.7400000095367432,6.896599769592285,5.045499801635742,17.25,8.33329963684082,9.375,8.279000282287598,4.5,4.19950008392334,16.06399917602539,11.277000427246094,0.5493999719619751,9.54800033569336,5.3333001136779785,5.454500198364258,5.902599811553955,9.857600212097168,11.6850004196167,6.227799892425537,9.174799919128418,6.2972002029418945,10.470999717712402,14.583000183105469,6.214300155639648,6.628799915313721,3.8245999813079834,7.8125,3.480600118637085,5.550000190734863,11.593999862670898,9.523799896240234,7.2804999351501465,3.0,10.399999618530273,10.050000190734863,8.786600112915039,10.140000343322754,5.0,11.887999534606934,13.333000183105469,8.6806001663208,7.2916998863220215,3.524199962615967,6.18179988861084,2.9755001068115234,4.576900005340576,3.105600118637085,5.822800159454346,7.5,8.33329963684082,9.234700202941895,5.5,6.0,6.6666998863220215,13.060999870300293,12.793999671936035,12.0,6.730000019073486,6.678999900817871,4.394499778747559,4.6875,7.69890022277832,4.328700065612793,6.741600036621094,9.352499961853027,9.142900466918945,2.6417999267578125,7.364999771118164,1.406599998474121,1.5191999673843384,3.343899965286255,2.910599946975708,4.383399963378906,4.209799766540527,3.712899923324585,10.605999946594238,8.638199806213379,3.836699962615967,7.167099952697754,8.86340045928955,7.7368998527526855,9.17020034790039,11.289999961853027,6.326900005340576,4.746799945831299,4.888500213623047,2.4842000007629395,8.54699993133545,6.637899875640869,3.186300039291382,4.546599864959717,12.788999557495117,6.5279998779296875,16.402999877929688,7.0,13.541999816894531,6.7129998207092285,5.448699951171875,6.68720006942749,9.094300270080566,6.533699989318848,4.685999870300293,8.0,4.052999973297119,8.163299560546875,16.5,3.4614999294281006,11.361000061035156,3.8910999298095703,9.605899810791016,2.6686999797821045,8.886500358581543,6.36359977722168,17.72800064086914,5.292300224304199,15.685999870300293,5.242300033569336,3.0394999980926514,16.7450008392334,3.75,5.814000129699707,10.833000183105469,9.002900123596191,6.539999961853027,5.978300094604492,8.624799728393555,4.832900047302246,10.909000396728516,3.886399984359741,8.45740032196045,5.0,7.421199798583984,4.493800163269043,7.025199890136719,3.2788000106811523,1.2861000299453735,5.555600166320801,7.495100021362305,22.108999252319336,9.057999610900879,11.538000106811523,6.046800136566162,1.3653000593185425,16.549999237060547,8.771900177001953,9.63539981842041,6.678800106048584,7.572700023651123,7.8125,1.9835000038146973,9.523799896240234,6.425000190734863,10.984000205993652,12.765999794006348,9.554499626159668,5.496699810028076,9.761799812316895,5.0,5.999499797821045,6.914899826049805,4.966899871826172,2.3896000385284424,4.512199878692627,9.230799674987793,11.458000183105469,7.6992998123168945,4.183000087738037,8.33329963684082,5.1041998863220215,8.227100372314453,5.663400173187256,5.2220001220703125,7.190000057220459,13.906999588012695,6.016300201416016,7.678199768066406,5.311200141906738,4.122799873352051,7.8125,4.605299949645996,3.974600076675415,15.062999725341797,4.506400108337402,5.882400035858154,10.227999687194824,6.57889986038208,8.814499855041504,2.9528000354766846,4.517300128936768,5.128200054168701,4.145100116729736,8.791199684143066,7.306099891662598,6.006899833679199,8.33329963684082,11.529000282287598,6.6666998863220215,8.6806001663208,3.4679999351501465,3.032099962234497,13.807000160217285,6.217400074005127,4.230800151824951,11.470000267028809,12.244999885559082,9.21049976348877,6.330900192260742,7.803899765014648,7.6753997802734375,15.581999778747559,9.643600463867188,12.88599967956543,6.55109977722168,8.25,1.3791999816894531,5.263199806213379,10.526000022888184,10.0,12.54800033569336,4.620699882507324,1.8539999723434448,7.426599979400635,13.29800033569336,26.577999114990234,13.958999633789062,13.12600040435791,7.888299942016602,8.656000137329102,3.410900115966797,4.6255998611450195,4.2104997634887695,4.2708001136779785,3.342400074005127,8.635899543762207,6.7581000328063965,0.5842999815940857,5.335000038146973,4.710100173950195,4.979700088500977,2.9762001037597656,12.744000434875488,3.8461999893188477,7.223299980163574,8.807700157165527,5.38640022277832,3.6846001148223877,1.8437000513076782,1.301300048828125,7.2221999168396,7.35290002822876,11.86400032043457,5.332699775695801,5.5,7.230800151824951,7.0,7.213699817657471,4.5,8.863200187683105,9.33329963684082,3.8262999057769775,5.444799900054932,8.763400077819824,8.399999618530273,5.1020002365112305,7.410099983215332,5.352700233459473,19.562000274658203,5.0782999992370605,0.5127999782562256,5.4019999504089355,7.86460018157959,6.053100109100342,5.0,7.6828999519348145,6.038599967956543,5.85099983215332,6.741600036621094,8.108099937438965,5.306099891662598,7.270899772644043,8.177599906921387,7.100599765777588,6.584400177001953,7.85290002822876,11.928999900817871,18.0,10.022000312805176,9.33329963684082,6.085000038146973,5.705399990081787,9.118499755859375,7.207200050354004,5.314599990844727,8.28279972076416,7.057799816131592,6.165900230407715,2.700000047683716,7.662799835205078,1.8490999937057495,3.8461999893188477,9.054300308227539,9.375,8.33329963684082,9.373299598693848,4.481800079345703,5.347599983215332,3.202699899673462,12.800999641418457,6.910299777984619,4.229300022125244,4.44789981842041,8.052300453186035,7.50570011138916,7.474699974060059,6.321800231933594,2.1354000568389893,4.209199905395508,0.7595000267028809,4.807700157165527,12.788000106811523,7.142899990081787,15.152000427246094,7.908199787139893,6.972799777984619,4.918099880218506,8.311200141906738,7.142899990081787,5.688899993896484,7.0833001136779785,5.692200183868408,11.399999618530273,1.4151999950408936,2.750699996948242,6.618199825286865,9.272500038146973,12.286999702453613,2.8548998832702637,7.970900058746338,19.444000244140625,1.4805999994277954,1.891800045967102,6.921500205993652,10.692000389099121,9.947400093078613,19.0,7.4882001876831055,9.258999824523926,11.321999549865723,6.447000026702881,6.5777997970581055,6.099999904632568,4.230800151824951,2.2170000076293945,6.518899917602539,6.492300033569336,11.36400032043457,9.876500129699707,7.657599925994873,8.3016996383667,14.11400032043457,16.0,11.291000366210938,2.3394999504089355,7.7993998527526855,6.0,6.689300060272217,8.536600112915039,13.829999923706055,1.4800000190734863,8.571399688720703,8.229900360107422,8.387700080871582,7.365099906921387,3.441499948501587,3.3536999225616455,2.9762001037597656,5.181000232696533,10.293000221252441,13.243000030517578,3.6458001136779785,10.406999588012695,8.211700439453125,8.673500061035156,8.320799827575684,4.2870001792907715,10.5,7.978700160980225,11.814000129699707,6.111100196838379,12.57800006866455,11.244000434875488,2.740799903869629,4.444399833679199,5.826700210571289,2.3478000164031982,4.475500106811523,8.498600006103516,7.182499885559082,10.869999885559082,7.122200012207031,10.659199714660645,3.27620005607605,7.752099990844727,11.944999694824219,4.6153998374938965,13.020999908447266,2.6666998863220215,8.83329963684082,2.3668999671936035,5.0,7.459700107574463,7.7519001960754395,5.405399799346924,6.123899936676025,8.336899757385254,7.127699851989746,6.1203999519348145,3.1110999584198,12.16100025177002,5.3846001625061035,3.983799934387207,7.469699859619141,11.41100025177002,12.935999870300293,5.612199783325195,6.809899806976318,8.506600379943848,5.507999897003174,7.228499889373779,9.454500198364258,8.983499526977539,5.984600067138672,3.962899923324585,7.057499885559082,7.156499862670898,4.014500141143799,3.8828999996185303,7.978700160980225,5.036600112915039,7.076900005340576,3.6184000968933105,13.465999603271484,14.531000137329102,6.800000190734863,6.6666998863220215,5.917200088500977,10.239999771118164,8.156599998474121,6.677499771118164,0.9614999890327454,16.906999588012695,13.569999694824219,8.932900428771973,4.737199783325195,8.510600090026855,5.251100063323975,21.785999298095703,7.912499904632568,7.10830020904541,5.043399810791016,2.2441999912261963,8.5068998336792,7.575799942016602,5.882400035858154,40.441001892089844,6.23390007019043,9.297100067138672,0.7038000226020813,2.5425000190734863,5.0833001136779785,7.684299945831299,4.0625,6.5106000900268555,2.9509999752044678,5.673799991607666,12.765999794006348,6.0,9.295499801635742,5.132400035858154,9.065899848937988,11.930999755859375,6.716400146484375,4.585100173950195,9.256699562072754,8.565600395202637,6.740699768066406,9.878800392150879,9.375,6.2769999504089355,6.424099922180176,8.371800422668457,12.220000267028809,3.561199903488159,8.866999626159668,1.8515000343322754,8.076899528503418,8.979599952697754,6.661799907684326,11.107000350952148,14.07699966430664,0.4120999872684479,23.809999465942383,9.57450008392334,1.9285999536514282,2.5782999992370605,7.227399826049805,8.800000190734863,7.75,14.687999725341797,10.487000465393066,4.025300025939941,11.765000343322754,9.523799896240234,6.907899856567383,5.151000022888184,20.496000289916992,13.555000305175781,14.795999526977539,1.690500020980835,7.229599952697754,4.115200042724609,2.999000072479248,8.049200057983398,8.57699966430664,9.32349967956543,4.705900192260742,9.134599685668945,7.767000198364258,4.1269001960754395,10.0,4.072700023651123,7.85290002822876,7.816800117492676,9.16670036315918,29.643999099731445,4.076099872589111,8.362000465393066,12.062000274658203,2.3250999450683594,10.010000228881836,5.273399829864502,10.416999816894531,7.5,6.352099895477295,3.8071000576019287,9.909899711608887,2.670099973678589,4.395599842071533,7.9710001945495605,15.428999900817871,1.9853999614715576,7.256199836730957,7.035200119018555,8.134699821472168,11.980999946594238,5.992199897766113,4.1458001136779785,8.510199546813965,2.963099956512451,8.814900398254395,2.495500087738037,4.884300231933594,10.199999809265137,10.0,5.357100009918213,9.795900344848633,1.3740999698638916,3.4630000591278076,5.040800094604492,16.66699981689453,4.329400062561035,10.192999839782715,7.5833001136779785,4.1203999519348145,4.807700157165527,3.15310001373291,19.0,6.053500175476074,3.7874999046325684,2.9286999702453613,9.297200202941895,9.382699966430664,26.5310001373291,40.50899887084961,15.15999984741211,18.964000701904297,5.415200233459473,1.9988000392913818,8.0,11.152999877929688,5.952400207519531,2.1194000244140625,3.838399887084961,17.361000061035156,8.009200096130371,3.0,10.58899974822998,10.913000106811523,5.603300094604492,7.936500072479248,2.9475998878479004,2.0562000274658203,1.301300048828125,9.271499633789062,4.863800048828125,1.0898000001907349,12.4399995803833,6.089700222015381],"faminc":[16310,21800,21040,7300,27300,19495,21152,18900,20405,20425,32300,28700,15500,16860,31431,19180,18600,19151,18100,20300,30419,14090,22679,12160,12487,29850,18100,26000,26100,17730,6719,18550,24600,23100,24656,15897,20320,21384,25561,36550,15810,25500,24000,22172,17930,7000,25300,16212,22650,6985,30000,18500,16658,10300,11000,19900,32500,37300,30018,12807,39500,22050,15500,13810,11950,19175,17900,15850,27017,18900,21800,33552,22650,15200,13120,21660,18190,9600,13755,35350,12405,12180,22962,25700,3305,32950,17000,13250,50750,15632,28316,17290,33600,29200,19870,16225,28600,30800,25700,27000,12077,29612,24479,79750,20050,21500,16120,24686,24669,26400,16245,23300,27200,51000,55000,15389,23150,29774,91044,28200,36150,15652,18900,23600,36200,18700,24125,15800,19742,22600,17500,19820,20155,37300,24860,21450,29650,23000,21120,26000,28000,45500,16000,18232,28160,5965,19000,36872,42000,26900,30800,21520,24795,12900,42700,38800,2500,26921,18300,17200,14209,32300,21400,14700,25516,13300,31000,48800,15519,19500,14545,22897,14300,14884,27400,16400,25704,12800,40000,47000,25872,26868,18000,30200,26220,40500,33570,16917,18000,8337,17100,17800,13740,27000,32600,28030,23100,24580,29000,42430,41800,39100,31800,22200,19500,14027,21195,19013,20900,26820,12800,7850,18600,5380,6114,8234,20646,16640,13900,11500,34000,28700,9563,20960,38590,27900,25633,35200,29500,10000,19800,12900,26080,13066,12500,35600,19424,26250,36525,34700,8311,28626,24400,14025,21367,14136,19900,37000,18500,34550,49620,10400,33000,16200,22660,16000,25780,20675,40213,15500,35207,35702,17800,50900,17280,15150,36200,17465,45205,14500,32011,35200,13579,10455,32600,19150,24400,21700,26201,11920,16300,16500,30000,62500,58500,40900,16308,9300,35700,35700,24500,13000,52600,25360,9400,26800,33040,26350,39000,35100,22502,21950,13000,18180,20957,13700,20000,12260,24850,29150,23591,24717,30455,19600,31875,24055,18795,12198,52645,16600,32590,10020,12048,39750,15700,24250,43210,37100,23820,31600,24000,30750,11050,12239,12870,17200,23980,18600,23920,16084,31100,20460,36000,17302,16450,41170,20130,9200,24751,57300,37200,14000,20610,14800,40005,23750,35300,17350,21650,6740,32275,33220,26500,38700,15400,19007,16771,31100,66300,43550,37250,24900,24200,16200,11431,13200,15420,18400,43500,21972,7774,24470,13600,22500,13600,90800,10776,19007,23900,26060,13300,15620,16500,20880,30600,39000,15428,23300,42100,36430,26000,62060,28300,24149,28141,23057,28900,24000,13900,31810,19840,25490,20800,2400,32650,16370,35500,15100,14100,19600,19434,23882,17300,19772,35641,34220,30000,18000,21025,23600,22800,35910,21700,21823,31000,15300,12925,15830,30200,16600,11000,15000,20528,13126,15550,18010,18874,24800,17500,16150,15189,6000,37250,27760,9090,14500,19700,16788,18520,20950,7574,10027,5000,7040,40800,16050,33100,33856,20500,28600,18750,20300,13420,18400,16682,32685,7050,10867,18220,26613,25000,15700,40250,73600,10592,8000,13400,23700,18900,48300,24470,28630,25320,13530,14800,17400,15980,16576,21850,14600,21600,24000,20883,19500,42800,41500,18965,16100,14700,18800,14750,21000,35400,10700,24500,17045,18800,14000,18214,20177,8300,14200,21768,29553,4350,24000,18300,17200,16476,13400,44988,18200,28000,11550,28450,15096,8009,10040,16700,8400,13000,17970,18450,31000,24135,31700,10190,21574,26680,17700,29400,22159,35000,8630,17080,32500,16000,18850,17500,19392,14450,21800,7700,31800,17258,13399,16073,23260,37300,11000,13075,13700,25100,18600,29000,19237,19855,9450,30000,15000,24701,15900,16240,21100,23000,6340,42250,14694,21417,20200,12090,24760,23000,19365,5550,68035,29300,18500,22582,21500,28070,50300,23500,15500,13440,8100,9800,20300,15000,56100,22846,22225,17635,18500,13390,15150,16200,33920,14000,16736,30650,12400,19022,11203,19876,57000,18290,20220,22150,30623,9380,22000,23675,33671,12367,21950,32000,22610,12092,3777,36000,26900,32242,35020,37600,1500,96000,18150,15500,14000,14756,22000,24466,24400,24000,15500,30800,10660,13350,10090,55600,25700,29000,7286,37752,13072,7044,18200,27000,30300,12000,31500,27092,20968,27000,11225,37700,28200,34000,63200,7500,17410,51000,12916,21900,17640,20000,15000,14060,15825,16510,13000,10000,22000,29800,15000,22300,14550,19730,35000,21014,10876,27850,9560,30300,7720,10550,24106,22995,6000,24350,7608,28200,16150,51200,12646,19000,19000,14400,7232,21943,47500,28900,12400,6531,22422,22200,77000,88000,26040,63500,12100,17505,18000,28069,14000,8117,11895,45250,31106,4000,40500,21620,23426,26000,7840,6800,5330,28200,10000,9952,24984,28363],"mtr":[0.7214999794960022,0.6614999771118164,0.6915000081062317,0.781499981880188,0.6215000152587891,0.6915000081062317,0.6915000081062317,0.6915000081062317,0.7515000104904175,0.6915000081062317,0.5814999938011169,0.6215000152587891,0.7214999794960022,0.7214999794960022,0.5814999938011169,0.7214999794960022,0.6915000081062317,0.7214999794960022,0.6915000081062317,0.6915000081062317,0.6215000152587891,0.7214999794960022,0.6614999771118164,0.7214999794960022,0.7515000104904175,0.5814999938011169,0.6915000081062317,0.6614999771118164,0.6215000152587891,0.7214999794960022,0.7515000104904175,0.6915000081062317,0.6614999771118164,0.6915000081062317,0.6614999771118164,0.7515000104904175,0.6915000081062317,0.6614999771118164,0.6215000152587891,0.5799999833106995,0.7214999794960022,0.6215000152587891,0.6614999771118164,0.6614999771118164,0.7214999794960022,0.781499981880188,0.7214999794960022,0.7214999794960022,0.6614999771118164,0.781499981880188,0.6915000081062317,0.6915000081062317,0.7515000104904175,0.7515000104904175,0.7515000104904175,0.6915000081062317,0.6399999856948853,0.5799999833106995,0.5814999938011169,0.7515000104904175,0.5515000224113464,0.6915000081062317,0.7214999794960022,0.7214999794960022,0.7515000104904175,0.6915000081062317,0.6915000081062317,0.7214999794960022,0.6915000081062317,0.6915000081062317,0.6915000081062317,0.5515000224113464,0.6614999771118164,0.7914999723434448,0.7214999794960022,0.6614999771118164,0.7214999794960022,0.7515000104904175,0.7515000104904175,0.6614999771118164,0.7214999794960022,0.7515000104904175,0.6614999771118164,0.6215000152587891,0.7914999723434448,0.5814999938011169,0.6915000081062317,0.7515000104904175,0.4415000081062317,0.7714999914169312,0.6215000152587891,0.7214999794960022,0.6215000152587891,0.6215000152587891,0.6915000081062317,0.7214999794960022,0.6915000081062317,0.5814999938011169,0.6915000081062317,0.6215000152587891,0.7714999914169312,0.6614999771118164,0.6915000081062317,0.4415000081062317,0.6915000081062317,0.6915000081062317,0.6915000081062317,0.7214999794960022,0.6915000081062317,0.6614999771118164,0.7214999794960022,0.6614999771118164,0.6215000152587891,0.46149998903274536,0.46149998903274536,0.7214999794960022,0.6614999771118164,0.6215000152587891,0.4415000081062317,0.5814999938011169,0.5515000224113464,0.7214999794960022,0.7515000104904175,0.6614999771118164,0.6100000143051147,0.6915000081062317,0.6614999771118164,0.7214999794960022,0.7214999794960022,0.6915000081062317,0.7214999794960022,0.6915000081062317,0.6915000081062317,0.5799999833106995,0.7214999794960022,0.6614999771118164,0.6215000152587891,0.6614999771118164,0.6915000081062317,0.6215000152587891,0.6215000152587891,0.5199999809265137,0.7214999794960022,0.6915000081062317,0.7214999794960022,0.8015000224113464,0.7214999794960022,0.5515000224113464,0.49149999022483826,0.6215000152587891,0.5814999938011169,0.6915000081062317,0.6915000081062317,0.7214999794960022,0.49149999022483826,0.5214999914169312,0.9415000081062317,0.6215000152587891,0.6915000081062317,0.7214999794960022,0.7515000104904175,0.5814999938011169,0.7214999794960022,0.7214999794960022,0.6215000152587891,0.7515000104904175,0.5814999938011169,0.49149999022483826,0.7214999794960022,0.6915000081062317,0.7214999794960022,0.6915000081062317,0.7214999794960022,0.7515000104904175,0.6215000152587891,0.7214999794960022,0.6215000152587891,0.7214999794960022,0.6215000152587891,0.6614999771118164,0.6614999771118164,0.6915000081062317,0.6915000081062317,0.5814999938011169,0.6614999771118164,0.5814999938011169,0.6100000143051147,0.7214999794960022,0.7214999794960022,0.7515000104904175,0.7214999794960022,0.7515000104904175,0.7515000104904175,0.6215000152587891,0.6215000152587891,0.6614999771118164,0.6614999771118164,0.6614999771118164,0.6215000152587891,0.5214999914169312,0.5214999914169312,0.5799999833106995,0.5814999938011169,0.6915000081062317,0.6915000081062317,0.7515000104904175,0.6614999771118164,0.6915000081062317,0.6614999771118164,0.6215000152587891,0.7515000104904175,0.7515000104904175,0.7214999794960022,0.7714999914169312,0.7714999914169312,0.7515000104904175,0.7214999794960022,0.7214999794960022,0.7214999794960022,0.781499981880188,0.5515000224113464,0.6614999771118164,0.7515000104904175,0.6915000081062317,0.6215000152587891,0.6614999771118164,0.6215000152587891,0.5515000224113464,0.5814999938011169,0.7515000104904175,0.6915000081062317,0.7214999794960022,0.6215000152587891,0.7515000104904175,0.7214999794960022,0.5814999938011169,0.7515000104904175,0.6614999771118164,0.5515000224113464,0.6100000143051147,0.7515000104904175,0.6915000081062317,0.6614999771118164,0.7214999794960022,0.6915000081062317,0.7515000104904175,0.7515000104904175,0.5214999914169312,0.6915000081062317,0.5515000224113464,0.46149998903274536,0.781499981880188,0.5515000224113464,0.7214999794960022,0.6915000081062317,0.7214999794960022,0.6614999771118164,0.7214999794960022,0.5515000224113464,0.7214999794960022,0.5814999938011169,0.5515000224113464,0.7214999794960022,0.49149999022483826,0.6915000081062317,0.7214999794960022,0.5814999938011169,0.7214999794960022,0.6100000143051147,0.7515000104904175,0.5814999938011169,0.6215000152587891,0.7515000104904175,0.7515000104904175,0.5515000224113464,0.6915000081062317,0.6614999771118164,0.6915000081062317,0.6215000152587891,0.7515000104904175,0.7214999794960022,0.7214999794960022,0.5814999938011169,0.4415000081062317,0.4415000081062317,0.5214999914169312,0.6915000081062317,0.7515000104904175,0.5515000224113464,0.6399999856948853,0.6614999771118164,0.7214999794960022,0.4415000081062317,0.6614999771118164,0.7515000104904175,0.6215000152587891,0.6614999771118164,0.6215000152587891,0.5214999914169312,0.6100000143051147,0.6614999771118164,0.6915000081062317,0.7515000104904175,0.7214999794960022,0.6915000081062317,0.7214999794960022,0.6915000081062317,0.7515000104904175,0.6614999771118164,0.5814999938011169,0.6614999771118164,0.6614999771118164,0.6215000152587891,0.6915000081062317,0.6399999856948853,0.6614999771118164,0.7214999794960022,0.7515000104904175,0.49149999022483826,0.7214999794960022,0.6215000152587891,0.7515000104904175,0.7515000104904175,0.6215000152587891,0.7214999794960022,0.6614999771118164,0.5214999914169312,0.6215000152587891,0.6614999771118164,0.5814999938011169,0.6614999771118164,0.5814999938011169,0.7515000104904175,0.7515000104904175,0.7515000104904175,0.7214999794960022,0.6614999771118164,0.6915000081062317,0.6915000081062317,0.7515000104904175,0.5814999938011169,0.6614999771118164,0.5515000224113464,0.7214999794960022,0.7214999794960022,0.5814999938011169,0.6614999771118164,0.7515000104904175,0.6614999771118164,0.5,0.5814999938011169,0.7214999794960022,0.6915000081062317,0.7214999794960022,0.5515000224113464,0.6614999771118164,0.5515000224113464,0.6915000081062317,0.6614999771118164,0.7914999723434448,0.6915000081062317,0.7200000286102295,0.6215000152587891,0.5214999914169312,0.7214999794960022,0.6915000081062317,0.7214999794960022,0.5814999938011169,0.5,0.49149999022483826,0.6215000152587891,0.6614999771118164,0.6614999771118164,0.7214999794960022,0.7515000104904175,0.7515000104904175,0.7714999914169312,0.6915000081062317,0.49149999022483826,0.6915000081062317,0.7714999914169312,0.6915000081062317,0.7214999794960022,0.7214999794960022,0.7214999794960022,0.4415000081062317,0.7515000104904175,0.7515000104904175,0.6614999771118164,0.6215000152587891,0.7214999794960022,0.7214999794960022,0.7214999794960022,0.6915000081062317,0.6614999771118164,0.6215000152587891,0.7214999794960022,0.6614999771118164,0.5214999914169312,0.6399999856948853,0.6915000081062317,0.7515000104904175,0.6215000152587891,0.6614999771118164,0.6614999771118164,0.6614999771118164,0.6215000152587891,0.6614999771118164,0.7214999794960022,0.6915000081062317,0.6915000081062317,0.6614999771118164,0.6915000081062317,0.8015000224113464,0.5814999938011169,0.7214999794960022,0.5515000224113464,0.7515000104904175,0.7515000104904175,0.7214999794960022,0.7214999794960022,0.7214999794960022,0.7214999794960022,0.7214999794960022,0.6215000152587891,0.5814999938011169,0.5814999938011169,0.6915000081062317,0.6614999771118164,0.6614999771118164,0.6614999771118164,0.5814999938011169,0.6614999771118164,0.7515000104904175,0.6614999771118164,0.7214999794960022,0.7214999794960022,0.7515000104904175,0.6915000081062317,0.7214999794960022,0.7515000104904175,0.7214999794960022,0.7214999794960022,0.7515000104904175,0.7214999794960022,0.7214999794960022,0.7214999794960022,0.6614999771118164,0.6915000081062317,0.7214999794960022,0.7214999794960022,0.781499981880188,0.5515000224113464,0.6215000152587891,0.7714999914169312,0.7214999794960022,0.7214999794960022,0.6915000081062317,0.6915000081062317,0.6915000081062317,0.8015000224113464,0.7714999914169312,0.9415000081062317,0.7914999723434448,0.5214999914169312,0.7214999794960022,0.5814999938011169,0.7214999794960022,0.6915000081062317,0.5814999938011169,0.6915000081062317,0.7214999794960022,0.7214999794960022,0.7214999794960022,0.7214999794960022,0.6215000152587891,0.8015000224113464,0.781499981880188,0.7214999794960022,0.6915000081062317,0.6215000152587891,0.7515000104904175,0.5214999914169312,0.4415000081062317,0.7515000104904175,0.7515000104904175,0.7214999794960022,0.6614999771118164,0.6915000081062317,0.46149998903274536,0.6614999771118164,0.6215000152587891,0.6215000152587891,0.7515000104904175,0.7214999794960022,0.7515000104904175,0.781499981880188,0.7214999794960022,0.6915000081062317,0.7214999794960022,0.6614999771118164,0.6614999771118164,0.6915000081062317,0.6915000081062317,0.6215000152587891,0.5214999914169312,0.6915000081062317,0.7214999794960022,0.7214999794960022,0.7214999794960022,0.7515000104904175,0.6915000081062317,0.6215000152587891,0.7515000104904175,0.6614999771118164,0.7214999794960022,0.6915000081062317,0.7214999794960022,0.7214999794960022,0.7515000104904175,0.781499981880188,0.7515000104904175,0.6915000081062317,0.5814999938011169,0.9415000081062317,0.6614999771118164,0.6915000081062317,0.7214999794960022,0.6915000081062317,0.7515000104904175,0.5214999914169312,0.6915000081062317,0.6215000152587891,0.7515000104904175,0.6215000152587891,0.7515000104904175,0.781499981880188,0.7515000104904175,0.7214999794960022,0.781499981880188,0.7214999794960022,0.7214999794960022,0.7214999794960022,0.6614999771118164,0.7214999794960022,0.5814999938011169,0.7914999723434448,0.7214999794960022,0.6215000152587891,0.7515000104904175,0.6215000152587891,0.7515000104904175,0.5814999938011169,0.7914999723434448,0.7515000104904175,0.7214999794960022,0.7214999794960022,0.7515000104904175,0.6915000081062317,0.6915000081062317,0.7214999794960022,0.6915000081062317,0.7515000104904175,0.5814999938011169,0.7515000104904175,0.7515000104904175,0.7214999794960022,0.6614999771118164,0.5515000224113464,0.7515000104904175,0.7515000104904175,0.7214999794960022,0.6614999771118164,0.6915000081062317,0.6215000152587891,0.6915000081062317,0.7214999794960022,0.7515000104904175,0.5814999938011169,0.7214999794960022,0.6614999771118164,0.7214999794960022,0.7214999794960022,0.7515000104904175,0.6614999771118164,0.7714999914169312,0.49149999022483826,0.7214999794960022,0.7214999794960022,0.6614999771118164,0.7214999794960022,0.6614999771118164,0.6915000081062317,0.7214999794960022,0.9415000081062317,0.4415000081062317,0.6215000152587891,0.6915000081062317,0.7214999794960022,0.7214999794960022,0.7515000104904175,0.4415000081062317,0.6614999771118164,0.7515000104904175,0.7714999914169312,0.781499981880188,0.7515000104904175,0.6915000081062317,0.7515000104904175,0.4415000081062317,0.7214999794960022,0.6915000081062317,0.9415000081062317,0.6915000081062317,0.7515000104904175,0.7214999794960022,0.781499981880188,0.6614999771118164,0.7214999794960022,0.7515000104904175,0.6614999771118164,0.7515000104904175,0.6915000081062317,0.7515000104904175,0.6915000081062317,0.4415000081062317,0.6915000081062317,0.6915000081062317,0.6915000081062317,0.6215000152587891,0.7515000104904175,0.6915000081062317,0.6614999771118164,0.7214999794960022,0.7515000104904175,0.6614999771118164,0.5814999938011169,0.7214999794960022,0.7515000104904175,0.9415000081062317,0.5515000224113464,0.6614999771118164,0.6614999771118164,0.5814999938011169,0.5515000224113464,0.9415000081062317,0.4415000081062317,0.6915000081062317,0.7214999794960022,0.7214999794960022,0.7214999794960022,0.6614999771118164,0.6614999771118164,0.6614999771118164,0.6614999771118164,0.7214999794960022,0.6215000152587891,0.7515000104904175,0.7214999794960022,0.7515000104904175,0.4415000081062317,0.6614999771118164,0.5814999938011169,0.781499981880188,0.5214999914169312,0.7515000104904175,0.7714999914169312,0.6915000081062317,0.6215000152587891,0.5814999938011169,0.7515000104904175,0.6614999771118164,0.7214999794960022,0.7515000104904175,0.6614999771118164,0.7515000104904175,0.5814999938011169,0.6614999771118164,0.6614999771118164,0.4415000081062317,0.7914999723434448,0.7214999794960022,0.4415000081062317,0.7515000104904175,0.6614999771118164,0.7515000104904175,0.6915000081062317,0.7214999794960022,0.7214999794960022,0.7214999794960022,0.7214999794960022,0.7214999794960022,0.7515000104904175,0.6614999771118164,0.5814999938011169,0.7214999794960022,0.7214999794960022,0.7214999794960022,0.6915000081062317,0.5515000224113464,0.6614999771118164,0.7515000104904175,0.6215000152587891,0.7515000104904175,0.6215000152587891,0.781499981880188,0.7515000104904175,0.6614999771118164,0.6614999771118164,0.8015000224113464,0.6614999771118164,0.7714999914169312,0.7214999794960022,0.7214999794960022,0.4415000081062317,0.7515000104904175,0.6915000081062317,0.7214999794960022,0.7515000104904175,0.9415000081062317,0.7515000104904175,0.46149998903274536,0.6215000152587891,0.7714999914169312,0.781499981880188,0.6915000081062317,0.6614999771118164,0.4415000081062317,0.4415000081062317,0.6215000152587891,0.4415000081062317,0.7515000104904175,0.7515000104904175,0.6915000081062317,0.6614999771118164,0.7515000104904175,0.7515000104904175,0.7714999914169312,0.49149999022483826,0.6915000081062317,0.8015000224113464,0.5814999938011169,0.7214999794960022,0.7214999794960022,0.6614999771118164,0.9415000081062317,0.7914999723434448,0.7914999723434448,0.6215000152587891,0.7714999914169312,0.7515000104904175,0.6215000152587891,0.6915000081062317],"mothereduc":[12,7,12,7,12,14,14,3,7,7,12,14,16,10,7,16,10,12,7,12,10,12,7,7,12,16,3,3,12,12,7,3,12,7,12,10,3,10,7,14,12,9,14,3,12,12,14,10,7,12,7,7,12,7,7,12,7,17,17,12,14,12,7,7,7,12,12,12,7,12,12,10,7,0,7,12,7,3,10,7,12,12,7,7,7,7,7,7,7,10,7,12,10,12,7,7,7,14,7,12,12,7,7,14,12,10,7,7,7,7,12,7,12,10,10,7,7,7,12,7,7,12,14,12,7,10,7,7,12,10,7,7,12,10,7,12,7,7,7,7,3,12,16,7,3,12,7,12,12,16,12,12,7,14,7,10,7,14,7,7,12,12,17,7,7,3,12,7,7,7,3,7,10,10,12,7,14,10,7,7,10,12,12,7,7,7,12,7,12,12,12,10,12,10,12,12,12,7,12,12,12,12,16,7,16,7,7,10,12,10,0,7,12,12,10,12,3,7,12,10,7,7,7,7,12,12,7,12,7,10,10,7,12,17,7,7,7,7,12,14,7,12,7,7,16,7,10,12,7,16,10,3,16,7,12,7,7,7,12,12,7,10,14,16,7,10,7,14,14,12,7,7,3,7,7,7,12,10,7,3,12,7,12,7,10,7,0,7,10,9,12,12,12,3,9,12,12,14,7,12,12,12,7,12,10,12,7,7,3,12,7,16,12,12,7,14,7,7,12,10,7,3,7,7,10,7,7,12,12,12,10,14,7,7,14,10,10,7,7,7,14,7,12,14,14,14,0,16,7,12,7,10,7,10,10,14,7,12,7,7,12,14,12,7,7,7,12,16,3,16,7,16,7,10,10,10,10,12,10,7,16,7,7,7,7,7,10,10,12,7,7,7,7,14,14,7,7,7,16,12,7,7,12,12,12,10,3,12,12,12,7,16,12,10,10,12,7,7,7,7,7,7,7,7,7,7,12,12,14,14,12,7,7,7,10,7,9,12,12,10,7,7,7,9,7,3,10,12,12,12,7,7,10,10,7,12,7,10,10,16,7,7,12,12,10,12,10,12,12,7,10,7,7,3,10,7,3,12,12,7,12,7,12,12,12,7,7,12,7,7,14,16,12,12,7,12,10,7,12,7,12,12,7,7,14,7,12,12,12,7,10,12,0,7,7,7,7,10,7,7,0,14,12,10,7,7,7,7,7,0,3,12,12,12,12,7,7,0,12,12,0,7,14,12,10,12,3,10,3,7,12,7,12,16,7,10,7,12,9,7,7,0,7,7,7,10,12,7,12,12,7,7,7,12,16,7,12,12,7,10,12,10,7,12,12,7,10,12,12,7,7,12,7,3,7,7,10,7,17,7,7,12,12,7,7,12,7,7,7,9,12,7,12,3,12,7,7,12,7,12,12,7,7,7,7,7,10,14,7,10,3,7,12,7,7,7,7,10,7,7,16,12,7,16,7,7,12,7,7,7,7,12,7,12,7,12,14,7,7,12,16,12,7,10,7,3,3,7,12,10,3,16,10,7,17,7,3,12,7,12,3,10,16,10,7,7,14,7,10,7,3,12,7,12,7,7,10,3,14,12,7,14,12,0,7,7,10,12,12,12,14,7,7,3,7,7,7,7,3,3,7,7,12,7,0,3,7,7,10,12,7,10,12,10,12,12,10,7,16,7,12,7,10,0,3,7,7,7,10,12,10,12,7],"fathereduc":[7,7,7,7,14,7,7,3,7,7,3,7,16,10,7,10,7,12,7,7,16,10,3,7,7,14,7,7,12,12,7,3,10,14,12,3,3,3,7,17,12,9,16,3,7,7,16,10,7,7,7,3,7,7,3,12,7,17,7,7,3,12,7,7,7,12,16,7,7,7,12,10,9,0,10,14,7,3,12,12,7,17,3,7,7,12,7,7,12,10,0,12,10,7,7,7,3,12,7,12,7,7,10,14,7,12,7,7,10,7,12,7,7,17,7,7,7,10,10,12,7,12,7,10,7,10,7,7,7,7,7,7,16,12,7,3,7,7,7,12,7,12,12,14,7,7,7,12,12,14,10,12,7,16,7,17,3,10,9,7,3,16,12,7,7,7,12,3,7,7,7,7,10,10,7,12,17,10,7,7,12,7,12,7,7,7,7,14,7,12,7,7,12,3,7,12,12,7,7,14,12,17,17,7,7,10,7,7,7,3,0,7,12,7,7,12,7,7,12,7,7,3,7,7,10,12,7,12,7,7,7,7,12,7,7,7,7,7,14,17,7,10,7,7,12,7,7,9,7,14,7,3,16,3,16,7,16,12,7,7,12,12,12,16,7,9,7,12,12,10,7,12,7,7,3,10,17,7,3,3,12,7,7,7,10,7,10,7,9,9,12,12,12,7,9,12,7,12,7,12,12,14,7,14,10,12,7,7,12,7,7,12,12,12,12,14,10,7,7,7,7,7,7,7,7,7,12,12,7,14,10,12,7,7,12,7,10,12,10,7,14,7,12,12,7,16,0,12,7,17,7,12,3,7,14,7,12,12,7,7,14,7,12,12,7,7,7,7,3,12,7,7,14,10,10,10,10,12,3,7,16,7,7,0,7,7,10,7,12,7,7,7,7,16,12,10,7,7,16,7,7,7,12,10,10,10,7,10,12,12,7,17,12,16,10,16,7,7,9,3,7,7,7,7,7,7,16,12,12,7,12,7,7,7,7,7,3,7,12,7,7,10,7,9,14,12,10,12,17,12,3,7,12,10,7,7,7,7,10,10,3,7,12,7,7,12,7,12,12,7,10,7,7,3,7,7,3,7,12,7,10,7,10,16,7,7,3,12,7,12,14,7,7,10,7,7,10,7,7,7,12,12,7,7,12,7,12,10,17,7,7,7,7,7,7,7,7,7,0,7,7,9,12,7,7,7,7,3,7,0,3,12,12,12,7,10,7,0,12,7,0,7,17,7,7,12,3,10,3,9,12,7,12,16,0,7,7,10,9,12,10,0,7,7,7,12,16,7,12,7,7,7,10,16,16,7,14,7,7,10,12,14,7,12,12,7,10,10,12,12,7,7,3,3,7,3,14,7,7,7,7,12,12,9,0,12,12,12,7,9,7,12,7,12,12,7,3,12,12,3,12,7,10,7,14,12,10,12,7,10,3,7,10,7,7,7,7,10,7,7,14,16,7,17,7,7,12,7,7,7,7,10,7,12,7,9,12,7,7,3,14,12,3,7,7,3,3,7,7,12,7,17,10,7,7,10,3,16,12,7,3,10,17,7,7,7,16,7,12,14,16,12,7,12,7,7,14,16,12,12,3,7,10,3,7,7,7,7,14,12,14,7,7,7,10,7,7,7,3,7,10,10,7,7,0,7,7,14,10,10,7,10,7,7,12,14,3,7,16,10,7,7,7,0,3,0,3,12,10,12,3,12,7],"unemployment":[5.0,11.0,5.0,5.0,9.5,7.5,5.0,5.0,3.0,5.0,5.0,5.0,5.0,7.5,7.5,7.5,7.5,7.5,5.0,5.0,7.5,3.0,5.0,11.0,5.0,9.5,9.5,11.0,5.0,9.5,7.5,14.0,7.5,5.0,5.0,7.5,11.0,11.0,14.0,5.0,3.0,7.5,9.5,5.0,5.0,3.0,5.0,11.0,3.0,14.0,11.0,9.5,5.0,5.0,7.5,7.5,14.0,7.5,11.0,14.0,7.5,9.5,14.0,9.5,5.0,7.5,7.5,5.0,5.0,5.0,7.5,7.5,7.5,7.5,7.5,5.0,3.0,14.0,7.5,7.5,7.5,9.5,7.5,9.5,3.0,5.0,5.0,5.0,5.0,14.0,11.0,9.5,7.5,9.0,11.0,11.0,5.0,7.5,3.0,3.0,9.5,11.0,9.5,7.5,11.0,11.0,5.0,9.5,9.5,7.5,7.5,9.5,9.5,9.5,14.0,7.5,9.5,14.0,14.0,14.0,9.5,7.5,11.0,7.5,7.5,7.5,11.0,7.5,3.0,9.5,7.5,7.5,11.0,7.5,7.5,7.5,5.0,11.0,9.0,5.0,7.5,11.0,14.0,11.0,14.0,11.0,9.5,11.0,14.0,11.0,9.0,11.0,7.5,14.0,7.5,11.0,3.0,11.0,3.0,14.0,9.5,14.0,7.5,9.5,9.5,5.0,9.5,11.0,14.0,7.5,5.0,14.0,7.5,9.5,11.0,14.0,7.5,7.5,7.5,14.0,9.5,9.5,9.5,5.0,7.5,3.0,7.5,14.0,9.5,11.0,9.5,11.0,14.0,9.5,7.5,14.0,3.0,9.5,9.5,9.5,7.5,9.5,11.0,14.0,3.0,11.0,11.0,7.5,11.0,11.0,14.0,14.0,7.5,5.0,14.0,14.0,11.0,9.5,5.0,7.5,14.0,11.0,7.5,7.5,14.0,5.0,7.5,7.5,7.5,7.5,5.0,5.0,7.5,11.0,7.5,9.0,5.0,5.0,9.5,14.0,11.0,11.0,5.0,7.5,14.0,7.5,5.0,9.5,7.5,5.0,11.0,7.5,11.0,7.5,7.5,7.5,9.5,7.5,11.0,7.5,9.5,11.0,9.5,5.0,5.0,5.0,7.5,5.0,3.0,5.0,7.5,9.5,11.0,11.0,5.0,11.0,9.5,3.0,9.5,7.5,9.5,5.0,11.0,9.5,9.5,9.5,7.5,7.5,7.5,11.0,5.0,7.5,5.0,7.5,7.5,11.0,7.5,7.5,14.0,9.5,11.0,14.0,7.5,9.0,9.0,7.5,5.0,5.0,7.5,7.5,11.0,11.0,9.0,7.5,5.0,7.5,7.5,7.5,7.5,14.0,7.5,7.5,11.0,11.0,7.5,3.0,14.0,5.0,5.0,5.0,7.5,5.0,14.0,14.0,7.5,7.5,7.5,14.0,9.5,14.0,11.0,11.0,7.5,3.0,3.0,9.5,7.5,9.5,11.0,9.5,7.5,14.0,14.0,7.5,14.0,14.0,14.0,7.5,7.5,14.0,5.0,9.5,7.5,5.0,5.0,3.0,7.5,11.0,7.5,5.0,11.0,14.0,9.5,14.0,7.5,11.0,9.0,14.0,5.0,7.5,11.0,7.5,7.5,7.5,14.0,7.5,7.5,5.0,14.0,7.5,7.5,7.5,7.5,5.0,9.5,9.0,7.5,7.5,9.5,9.5,9.5,7.5,9.5,7.5,7.5,7.5,7.5,9.5,7.5,5.0,7.5,14.0,7.5,7.5,14.0,11.0,14.0,3.0,3.0,14.0,5.0,9.5,7.5,7.5,5.0,7.5,11.0,7.5,7.5,9.5,7.5,7.5,5.0,7.5,11.0,7.5,7.5,5.0,7.5,5.0,7.5,3.0,11.0,14.0,7.5,7.5,14.0,14.0,5.0,7.5,3.0,14.0,9.5,7.5,3.0,7.5,14.0,14.0,11.0,9.5,11.0,3.0,7.5,3.0,7.5,11.0,11.0,9.5,7.5,5.0,11.0,9.5,5.0,5.0,7.5,7.5,9.5,9.5,9.5,7.5,7.5,7.5,5.0,11.0,7.5,3.0,7.5,14.0,11.0,9.5,9.5,7.5,5.0,7.5,9.0,7.5,3.0,7.5,11.0,14.0,7.5,7.5,7.5,14.0,11.0,7.5,14.0,9.5,7.5,7.5,11.0,14.0,7.5,7.5,9.5,9.5,7.5,14.0,3.0,7.5,7.5,7.5,7.5,14.0,7.5,11.0,7.5,7.5,14.0,14.0,14.0,9.0,14.0,7.5,14.0,7.5,14.0,3.0,7.5,3.0,3.0,7.5,5.0,14.0,7.5,7.5,14.0,14.0,7.5,11.0,14.0,7.5,11.0,5.0,14.0,14.0,11.0,14.0,9.5,14.0,7.5,7.5,14.0,11.0,9.5,9.5,11.0,7.5,14.0,11.0,14.0,9.5,5.0,5.0,9.5,9.5,7.5,9.5,7.5,14.0,9.5,11.0,11.0,9.5,7.5,14.0,5.0,11.0,9.5,7.5,9.5,5.0,3.0,11.0,3.0,7.5,7.5,7.5,11.0,7.5,7.5,14.0,14.0,14.0,5.0,11.0,9.5,5.0,14.0,5.0,5.0,5.0,7.5,7.5,11.0,7.5,7.5,14.0,7.5,11.0,11.0,11.0,9.5,5.0,7.5,14.0,11.0,11.0,14.0,7.5,14.0,5.0,7.5,14.0,7.5,5.0,9.5,9.5,3.0,11.0,3.0,7.5,11.0,5.0,9.0,7.5,5.0,11.0,3.0,3.0,7.5,5.0,11.0,7.5,9.5,11.0,7.5,14.0,11.0,11.0,14.0,9.5,5.0,3.0,3.0,14.0,14.0,14.0,3.0,3.0,14.0,3.0,5.0,3.0,14.0,7.5,7.5,7.5,5.0,9.5,7.5,9.5,9.0,3.0,5.0,5.0,14.0,14.0,5.0,9.5,9.5,7.5,5.0,7.5,7.5,5.0,9.5,7.5,7.5,7.5,7.5,7.5,7.5,3.0,7.5,7.5,7.5,9.5,9.5,9.5,9.5,7.5,3.0,3.0,7.5,5.0,11.0,7.5,7.5,11.0,9.5,7.5,7.5,7.5,7.5,11.0,11.0,14.0,14.0,11.0,7.5,7.5,7.5,7.5,11.0,14.0,7.5,5.0,5.0,9.5,9.5,7.5,7.5,7.5,11.0,9.5,7.5,14.0,9.5,7.5,7.5,14.0,11.0],"exper":[14,5,15,6,7,33,11,35,24,21,15,14,0,14,6,9,20,6,23,9,5,11,18,15,4,21,31,9,7,7,32,11,16,14,27,0,17,28,24,11,1,14,6,10,6,4,10,22,16,6,12,32,15,17,34,9,37,10,35,6,19,10,11,15,12,12,14,11,9,24,12,13,29,11,13,19,2,24,9,6,22,30,10,6,29,29,36,19,8,13,16,11,15,6,13,22,24,2,6,2,2,14,9,11,9,6,19,26,19,3,7,28,13,9,15,20,29,9,1,8,19,23,3,13,8,17,4,15,11,7,0,0,10,8,2,4,6,18,3,22,33,28,23,27,11,6,11,14,17,17,14,11,7,8,6,8,4,25,24,11,19,9,19,14,22,6,23,15,6,11,2,22,10,14,12,9,13,18,8,11,9,9,14,9,2,12,15,11,7,9,19,11,8,13,4,7,19,14,14,3,9,7,7,14,29,19,14,16,10,12,24,6,9,14,26,7,4,15,23,1,29,9,6,11,17,6,7,2,24,4,11,25,11,2,19,7,2,20,10,19,17,12,11,6,10,4,2,13,21,9,4,2,19,4,9,14,6,24,1,13,3,10,16,9,19,4,10,5,7,3,38,16,13,1,7,15,10,2,19,25,25,7,15,11,25,19,4,14,19,18,14,11,4,29,21,24,19,31,28,15,27,13,4,10,8,4,18,3,11,8,10,33,19,35,21,7,18,4,12,16,14,3,1,27,12,6,9,2,6,9,16,22,26,11,11,15,13,6,20,17,8,13,15,14,14,6,24,10,2,9,23,12,8,16,10,7,19,2,9,14,9,16,7,6,22,9,9,14,17,12,13,8,10,16,1,6,4,8,4,15,7,14,16,15,23,19,4,12,12,25,14,14,11,7,18,4,37,13,14,17,5,2,0,3,21,20,19,4,19,11,14,8,13,24,1,1,3,4,21,10,13,9,14,2,21,22,14,7,2,5,12,1,12,4,9,9,6,5,5,8,2,6,0,3,7,3,10,3,2,12,15,5,4,10,1,8,20,4,7,10,3,5,10,0,3,10,2,10,4,0,10,5,0,0,19,2,12,5,5,5,10,0,4,3,2,1,0,1,1,6,12,6,9,14,13,8,0,1,3,13,3,8,8,18,2,3,5,2,10,30,1,5,8,0,4,2,30,25,3,20,20,0,15,10,4,3,10,9,7,12,0,16,4,7,7,14,2,20,5,10,20,10,8,11,3,6,4,4,9,10,3,2,2,0,8,6,15,15,9,8,18,3,10,6,20,8,3,4,13,4,17,4,0,15,11,23,1,5,1,5,3,3,19,20,5,0,3,3,7,7,1,13,0,0,12,0,5,45,10,2,3,1,5,10,4,7,9,5,4,11,9,4,2,23,3,15,8,3,25,2,0,19,3,7,1,9,3,8,0,5,20,3,12,5,1,0,7,13,3,0,2,0,2,1,10,10,1,3,32,0,7,5,2,5,3,25,0,3,10,10,7,5,15,1,5,9,18,1,0,6,1,2,15,25,1,0,0,0,8,22,5,10,1,1,6,4,6,0,1,3,15,33,2,1,10,0,14,15,15,10,6,18,15,30,15,10,0,0,4,0,3,20,3,1,5,7,6,2,0,10,6,4,8,18,7,15,7,8,8,3,10,9,24,12,2,6,18,17,7,6,10,5,7,11,14,5,2,4,5,14,4,15,12]},"istat":{"hours":{"ortalama":740.5763612217795,"ortanca":288.0,"en_buyuk":4950.0,"en_kucuk":0.0,"std":871.3142157561548,"carpiklik":0.922531476897883,"basiklik":3.1939488536954723,"jb":107.98877984889442,"jb_p":3.552502580610706e-24,"toplam":557654.0,"kare_sapma":570909723.8592298,"gozlem":753},"kidsl6":{"ortalama":0.23771580345285526,"ortanca":0.0,"en_buyuk":3.0,"en_kucuk":0.0,"std":0.5239590378839151,"carpiklik":2.3095188095993135,"basiklik":8.254322159781925,"jb":1535.599485184153,"jb_p":0.0,"toplam":179.0,"kare_sapma":206.4488711819389,"gozlem":753},"kids618":{"ortalama":1.3532536520584328,"ortanca":1.0,"en_buyuk":8.0,"en_kucuk":0.0,"std":1.31987393042821,"carpiklik":0.9077226351640176,"basiklik":3.809829230226205,"jb":123.98348660412317,"jb_p":1.1948900930105514e-27,"toplam":1019.0,"kare_sapma":1310.0345285524568,"gozlem":753},"age":{"ortalama":42.537848605577686,"ortanca":43.0,"en_buyuk":60.0,"en_kucuk":30.0,"std":8.072574014303674,"carpiklik":0.15087896662680195,"basiklik":1.9810765542530941,"jb":35.4306215602666,"jb_p":2.0245955734933997e-08,"toplam":32031.0,"kare_sapma":49005.171314741034,"gozlem":753},"educ":{"ortalama":12.286852589641434,"ortanca":12.0,"en_buyuk":17.0,"en_kucuk":5.0,"std":2.2802458342638103,"carpiklik":0.021033993407345058,"basiklik":3.744086893956609,"jb":17.426773792428918,"jb_p":0.00016437060447694465,"toplam":9252.0,"kare_sapma":3910.0398406374497,"gozlem":753},"wage":{"ortalama":2.3745653381346075,"ortanca":1.625,"en_buyuk":25.0,"en_kucuk":0.0,"std":3.2418290724678553,"carpiklik":2.7777712454105608,"basiklik":15.796654330283758,"jb":6106.152752304793,"jb_p":0.0,"toplam":1788.0476996153593,"kare_sapma":7903.110712793542,"gozlem":753},"hhours":{"ortalama":2267.2709163346613,"ortanca":2164.0,"en_buyuk":5010.0,"en_kucuk":175.0,"std":595.566649463809,"carpiklik":0.5664506483495612,"basiklik":4.850938855979803,"jb":147.758679894529,"jb_p":8.215052330125624e-33,"toplam":1707255.0,"kare_sapma":266734124.73306772,"gozlem":753},"hage":{"ortalama":45.12084993359894,"ortanca":46.0,"en_buyuk":60.0,"en_kucuk":30.0,"std":8.058793487125826,"carpiklik":-0.06446894901696855,"basiklik":1.9959001173536006,"jb":32.15440381573258,"jb_p":1.041741407443506e-07,"toplam":33976.0,"kare_sapma":48838.002656042496,"gozlem":753},"heduc":{"ortalama":12.49136786188579,"ortanca":12.0,"en_buyuk":17.0,"en_kucuk":3.0,"std":3.020804170070045,"carpiklik":-0.2766478044834375,"basiklik":2.664493587403125,"jb":13.136730816588505,"jb_p":0.0014040906523047634,"toplam":9406.0,"kare_sapma":6862.193891102257,"gozlem":753},"hwage":{"ortalama":7.482178743577415,"ortanca":6.975800037384033,"en_buyuk":40.50899887084961,"en_kucuk":0.4120999872684479,"std":4.230558728917899,"carpiklik":2.2671924805123074,"basiklik":14.504508342939403,"jb":4797.688019508708,"jb_p":0.0,"toplam":5634.080593913794,"kare_sapma":13459.015623435218,"gozlem":753},"faminc":{"ortalama":23080.594953519256,"ortanca":20880.0,"en_buyuk":96000.0,"en_kucuk":1500.0,"std":12190.20202635838,"carpiklik":1.9013866284731742,"basiklik":9.482973612611227,"jb":1772.3747322119389,"jb_p":0.0,"toplam":17379688.0,"kare_sapma":111747971133.46082,"gozlem":753},"mtr":{"ortalama":0.6788632098342952,"ortanca":0.6915000081062317,"en_buyuk":0.9415000081062317,"en_kucuk":0.4415000081062317,"std":0.08349554616563303,"carpiklik":-0.6409599261372534,"basiklik":4.388402486708046,"jb":112.03949664511214,"jb_p":4.687404427529996e-25,"toplam":511.1839970052242,"kare_sapma":5.242572684582012,"gozlem":753},"mothereduc":{"ortalama":9.250996015936256,"ortanca":10.0,"en_buyuk":17.0,"en_kucuk":0.0,"std":3.3674683007614252,"carpiklik":-0.11868950833003475,"basiklik":2.9033879892536776,"jb":2.060794027613527,"jb_p":0.3568652520086796,"toplam":6966.0,"kare_sapma":8527.561752988047,"gozlem":753},"fathereduc":{"ortalama":8.808764940239044,"ortanca":7.0,"en_buyuk":17.0,"en_kucuk":0.0,"std":3.572289582452245,"carpiklik":0.19781345329359198,"basiklik":2.961573256732724,"jb":4.957164152160281,"jb_p":0.08386205133791452,"toplam":6633.0,"kare_sapma":9596.462151394422,"gozlem":753},"unemployment":{"ortalama":8.623505976095618,"ortanca":7.5,"en_buyuk":14.0,"en_kucuk":3.0,"std":3.114933562058967,"carpiklik":0.1950680483522214,"basiklik":2.357689544514916,"jb":17.719624086185732,"jb_p":0.0001419817481054603,"toplam":6493.5,"kare_sapma":7296.5139442231075,"gozlem":753},"exper":{"ortalama":10.630810092961488,"ortanca":9.0,"en_buyuk":45.0,"en_kucuk":0.0,"std":8.069129939869214,"carpiklik":0.9605118200710105,"basiklik":3.701369839187995,"jb":131.2181401005101,"jb_p":3.208801960893676e-29,"toplam":8005.0,"kare_sapma":48963.36520584329,"gozlem":753}},"ortak_istat":{"hours":{"ortalama":740.5763612217795,"ortanca":288.0,"en_buyuk":4950.0,"en_kucuk":0.0,"std":871.3142157561548,"carpiklik":0.922531476897883,"basiklik":3.1939488536954723,"jb":107.98877984889442,"jb_p":3.552502580610706e-24,"toplam":557654.0,"kare_sapma":570909723.8592298,"gozlem":753},"kidsl6":{"ortalama":0.23771580345285526,"ortanca":0.0,"en_buyuk":3.0,"en_kucuk":0.0,"std":0.5239590378839151,"carpiklik":2.3095188095993135,"basiklik":8.254322159781925,"jb":1535.599485184153,"jb_p":0.0,"toplam":179.0,"kare_sapma":206.4488711819389,"gozlem":753},"kids618":{"ortalama":1.3532536520584328,"ortanca":1.0,"en_buyuk":8.0,"en_kucuk":0.0,"std":1.31987393042821,"carpiklik":0.9077226351640176,"basiklik":3.809829230226205,"jb":123.98348660412317,"jb_p":1.1948900930105514e-27,"toplam":1019.0,"kare_sapma":1310.0345285524568,"gozlem":753},"age":{"ortalama":42.537848605577686,"ortanca":43.0,"en_buyuk":60.0,"en_kucuk":30.0,"std":8.072574014303674,"carpiklik":0.15087896662680195,"basiklik":1.9810765542530941,"jb":35.4306215602666,"jb_p":2.0245955734933997e-08,"toplam":32031.0,"kare_sapma":49005.171314741034,"gozlem":753},"educ":{"ortalama":12.286852589641434,"ortanca":12.0,"en_buyuk":17.0,"en_kucuk":5.0,"std":2.2802458342638103,"carpiklik":0.021033993407345058,"basiklik":3.744086893956609,"jb":17.426773792428918,"jb_p":0.00016437060447694465,"toplam":9252.0,"kare_sapma":3910.0398406374497,"gozlem":753},"wage":{"ortalama":2.3745653381346075,"ortanca":1.625,"en_buyuk":25.0,"en_kucuk":0.0,"std":3.2418290724678553,"carpiklik":2.7777712454105608,"basiklik":15.796654330283758,"jb":6106.152752304793,"jb_p":0.0,"toplam":1788.0476996153593,"kare_sapma":7903.110712793542,"gozlem":753},"hhours":{"ortalama":2267.2709163346613,"ortanca":2164.0,"en_buyuk":5010.0,"en_kucuk":175.0,"std":595.566649463809,"carpiklik":0.5664506483495612,"basiklik":4.850938855979803,"jb":147.758679894529,"jb_p":8.215052330125624e-33,"toplam":1707255.0,"kare_sapma":266734124.73306772,"gozlem":753},"hage":{"ortalama":45.12084993359894,"ortanca":46.0,"en_buyuk":60.0,"en_kucuk":30.0,"std":8.058793487125826,"carpiklik":-0.06446894901696855,"basiklik":1.9959001173536006,"jb":32.15440381573258,"jb_p":1.041741407443506e-07,"toplam":33976.0,"kare_sapma":48838.002656042496,"gozlem":753},"heduc":{"ortalama":12.49136786188579,"ortanca":12.0,"en_buyuk":17.0,"en_kucuk":3.0,"std":3.020804170070045,"carpiklik":-0.2766478044834375,"basiklik":2.664493587403125,"jb":13.136730816588505,"jb_p":0.0014040906523047634,"toplam":9406.0,"kare_sapma":6862.193891102257,"gozlem":753},"hwage":{"ortalama":7.482178743577415,"ortanca":6.975800037384033,"en_buyuk":40.50899887084961,"en_kucuk":0.4120999872684479,"std":4.230558728917899,"carpiklik":2.2671924805123074,"basiklik":14.504508342939403,"jb":4797.688019508708,"jb_p":0.0,"toplam":5634.080593913794,"kare_sapma":13459.015623435218,"gozlem":753},"faminc":{"ortalama":23080.594953519256,"ortanca":20880.0,"en_buyuk":96000.0,"en_kucuk":1500.0,"std":12190.20202635838,"carpiklik":1.9013866284731742,"basiklik":9.482973612611227,"jb":1772.3747322119389,"jb_p":0.0,"toplam":17379688.0,"kare_sapma":111747971133.46082,"gozlem":753},"mtr":{"ortalama":0.6788632098342952,"ortanca":0.6915000081062317,"en_buyuk":0.9415000081062317,"en_kucuk":0.4415000081062317,"std":0.08349554616563303,"carpiklik":-0.6409599261372534,"basiklik":4.388402486708046,"jb":112.03949664511214,"jb_p":4.687404427529996e-25,"toplam":511.1839970052242,"kare_sapma":5.242572684582012,"gozlem":753},"mothereduc":{"ortalama":9.250996015936256,"ortanca":10.0,"en_buyuk":17.0,"en_kucuk":0.0,"std":3.3674683007614252,"carpiklik":-0.11868950833003475,"basiklik":2.9033879892536776,"jb":2.060794027613527,"jb_p":0.3568652520086796,"toplam":6966.0,"kare_sapma":8527.561752988047,"gozlem":753},"fathereduc":{"ortalama":8.808764940239044,"ortanca":7.0,"en_buyuk":17.0,"en_kucuk":0.0,"std":3.572289582452245,"carpiklik":0.19781345329359198,"basiklik":2.961573256732724,"jb":4.957164152160281,"jb_p":0.08386205133791452,"toplam":6633.0,"kare_sapma":9596.462151394422,"gozlem":753},"unemployment":{"ortalama":8.623505976095618,"ortanca":7.5,"en_buyuk":14.0,"en_kucuk":3.0,"std":3.114933562058967,"carpiklik":0.1950680483522214,"basiklik":2.357689544514916,"jb":17.719624086185732,"jb_p":0.0001419817481054603,"toplam":6493.5,"kare_sapma":7296.5139442231075,"gozlem":753},"exper":{"ortalama":10.630810092961488,"ortanca":9.0,"en_buyuk":45.0,"en_kucuk":0.0,"std":8.069129939869214,"carpiklik":0.9605118200710105,"basiklik":3.701369839187995,"jb":131.2181401005101,"jb_p":3.208801960893676e-29,"toplam":8005.0,"kare_sapma":48963.36520584329,"gozlem":753}},"ortak_gozlem":753,"korelasyon":[[1.0,-0.22206329647164808,-0.0906320695545135,-0.03311417665909973,0.10596041619558375,0.4229444744245221,-0.05634758799702701,-0.031088746976691457,-0.009650429875589698,-0.09859893850391238,0.14630552227400168,-0.19192674211085428,0.05786374507614626,0.01367089837497944,-0.06028983254008628,0.4049587169804709],[-0.22206329647164808,1.0,0.08415987238109714,-0.43394868679606224,0.10869021826966671,-0.1228953434025874,0.024292256523025243,-0.44299143799466817,0.13362345253162686,0.03238423625946527,-0.027781251502301867,0.05980435394933377,0.10782887759867674,0.09607594590727968,-0.009050135535109593,-0.19403650747243192],[-0.0906320695545135,0.08415987238109714,1.0,-0.38541134089286383,-0.05889891206345349,-0.04734859832067242,0.09937789083823362,-0.35019943409191334,0.009437445702976856,-0.029707555368386773,-0.019510363531499552,0.14614977495334375,0.03238278179840289,-0.026830408053566002,0.014279274873151325,-0.2995133757746221],[-0.03311417665909973,-0.43394868679606224,-0.38541134089286383,1.0,-0.12022298985913757,-0.034559145203437884,-0.08437157355224074,0.8881379748786087,-0.1630494426827466,0.027014805368556428,0.05244005530125774,-0.05933638340195472,-0.23464156380135956,-0.16059085203862347,0.07707685105614766,0.33401587863092924],[0.10596041619558375,0.10869021826966671,-0.05889891206345349,-0.12022298985913757,1.0,0.31837807464282675,0.0789159246679107,-0.13352150364067508,0.6119537777377455,0.2849361142041552,0.36127495055592385,-0.40536781662904847,0.4353364971872674,0.44245823410564783,0.07214002781330456,0.06625556147412323],[0.4229444744245221,-0.1228953434025874,-0.04734859832067242,-0.034559145203437884,0.31837807464282675,1.0,-0.05991886008738558,-0.031835933463267914,0.12622373537115897,0.06128968865162561,0.23117514500249395,-0.26042792875365983,0.09030522023390282,0.09847684386981295,-0.00012772650265848926,0.25058007753850536],[-0.05634758799702701,0.024292256523025243,0.09937789083823362,-0.08437157355224074,0.0789159246679107,-0.05991886008738558,1.0,-0.09538703186227497,0.10784466867578736,-0.23602081398726907,0.1281415098466228,-0.136973473836964,0.05335375454729493,0.050345418812691535,-0.15521959256930581,-0.0993662488604573],[-0.031088746976691457,-0.44299143799466817,-0.35019943409191334,0.8881379748786087,-0.13352150364067508,-0.031835933463267914,-0.09538703186227497,1.0,-0.19532255342648655,0.0196808999519157,0.04050263368551118,-0.04461761935016359,-0.227456756916382,-0.13500022747322163,0.05309384247304871,0.27191045474316367],[-0.009650429875589698,0.13362345253162686,0.009437445702976856,-0.1630494426827466,0.6119537777377455,0.12622373537115897,0.10784466867578736,-0.19532255342648655,1.0,0.39466478917140846,0.3768718448508046,-0.43662899143557043,0.32447470974426185,0.36669956095495176,0.055017178472224364,-0.03630074192272841],[-0.09859893850391238,0.03238423625946527,-0.029707555368386773,0.027014805368556428,0.2849361142041552,0.06128968865162561,-0.23602081398726907,0.0196808999519157,0.39466478917140846,1.0,0.7250227452716411,-0.7206702165124858,0.12673585097634216,0.19322902114440046,0.15792017538794495,-0.10330619572768589],[0.14630552227400168,-0.027781251502301867,-0.019510363531499552,0.05244005530125774,0.36127495055592385,0.23117514500249395,0.1281415098466228,0.04050263368551118,0.3768718448508046,0.7250227452716411,1.0,-0.8842486168866928,0.1598939168886034,0.21106891945414166,0.06152144662968468,-0.02770269548938453],[-0.19192674211085428,0.05980435394933377,0.14614977495334375,-0.05933638340195472,-0.40536781662904847,-0.26042792875365983,-0.136973473836964,-0.04461761935016359,-0.43662899143557043,-0.7206702165124858,-0.8842486168866928,1.0,-0.18849023235585335,-0.24586885572127873,-0.05767401752103486,-0.03254126059306887],[0.05786374507614626,0.10782887759867674,0.03238278179840289,-0.23464156380135956,0.4353364971872674,0.09030522023390282,0.05335375454729493,-0.227456756916382,0.32447470974426185,0.12673585097634216,0.1598939168886034,-0.18849023235585335,1.0,0.5730717425208368,0.018402166150373274,-0.08217890230835087],[0.01367089837497944,0.09607594590727968,-0.026830408053566002,-0.16059085203862347,0.44245823410564783,0.09847684386981295,0.050345418812691535,-0.13500022747322163,0.36669956095495176,0.19322902114440046,0.21106891945414166,-0.24586885572127873,0.5730717425208368,1.0,0.058531825747092654,-0.07880217270073013],[-0.06028983254008628,-0.009050135535109593,0.014279274873151325,0.07707685105614766,0.07214002781330456,-0.00012772650265848926,-0.15521959256930581,0.05309384247304871,0.055017178472224364,0.15792017538794495,0.06152144662968468,-0.05767401752103486,0.018402166150373274,0.058531825747092654,1.0,0.004435374308851891],[0.4049587169804709,-0.19403650747243192,-0.2995133757746221,0.33401587863092924,0.06625556147412323,0.25058007753850536,-0.0993662488604573,0.27191045474316367,-0.03630074192272841,-0.10330619572768589,-0.02770269548938453,-0.03254126059306887,-0.08217890230835087,-0.07880217270073013,0.004435374308851891,1.0]],"orneklem_metin":"1 753"},"modeller":{}},"/api/ornek/grunfeld":{"veri":{"ad":"Firma yatırımları (Grunfeld, panel)","sutunlar":[{"ad":"firm","tur":"metin","eksik":0,"rol":"metin"},{"ad":"year","tur":"sayı","eksik":0,"rol":"degisken","dolu":200,"ort":1944.5,"enaz":1935.0,"encok":1954.0},{"ad":"invest","tur":"sayı","eksik":0,"rol":"degisken","dolu":200,"ort":145.95825000000002,"enaz":0.93,"encok":1486.7},{"ad":"value","tur":"sayı","eksik":0,"rol":"degisken","dolu":200,"ort":1081.6811000000002,"enaz":58.12,"encok":6241.7},{"ad":"capital","tur":"sayı","eksik":0,"rol":"degisken","dolu":200,"ort":276.01715,"enaz":0.8,"encok":2226.3}],"satir_sayisi":200,"yapi":"panel","panel":{"kimlik":"firm","donem":"year"},"yapi_neden":null,"aralik":["1","200"],"veri_turu":"kesit","orneklem_metin":"1 200","filtreler":[],"toplam":200,"secili":200,"onizleme":[["General Motors",1935.0,317.6,3078.5,2.8],["General Motors",1936.0,391.8,4661.7,52.6],["General Motors",1937.0,410.6,5387.1,156.9],["General Motors",1938.0,257.7,2792.2,209.2],["General Motors",1939.0,330.8,4313.2,203.4],["General Motors",1940.0,461.2,4643.9,207.2],["General Motors",1941.0,512.0,4551.2,255.2],["General Motors",1942.0,448.0,3244.1,303.7],["General Motors",1943.0,499.6,4053.7,264.1],["General Motors",1944.0,547.5,4379.3,201.6],["General Motors",1945.0,561.2,4840.9,265.0],["General Motors",1946.0,688.1,4900.9,402.2]],"sayfalar":[],"sayfa":null,"sayiya_cevrilen":{"year":["1935","1935"],"invest":["317,6","317.6"],"value":["3078,5","3078.5"],"capital":["2,8","2.8"]},"belirsiz":{},"ayirici":{},"ornek":true,"not":"10 firma, 1935–1954. Panel düğmesiyle invest c value capital tahmin et. Kaynak: statsmodels Grunfeld, American Steel hariç."},"tablo":{"etiketler":["1","2","3","4","5","6","7","8","9","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28","29","30","31","32","33","34","35","36","37","38","39","40","41","42","43","44","45","46","47","48","49","50","51","52","53","54","55","56","57","58","59","60","61","62","63","64","65","66","67","68","69","70","71","72","73","74","75","76","77","78","79","80","81","82","83","84","85","86","87","88","89","90","91","92","93","94","95","96","97","98","99","100","101","102","103","104","105","106","107","108","109","110","111","112","113","114","115","116","117","118","119","120","121","122","123","124","125","126","127","128","129","130","131","132","133","134","135","136","137","138","139","140","141","142","143","144","145","146","147","148","149","150","151","152","153","154","155","156","157","158","159","160","161","162","163","164","165","166","167","168","169","170","171","172","173","174","175","176","177","178","179","180","181","182","183","184","185","186","187","188","189","190","191","192","193","194","195","196","197","198","199","200"],"toplam_satir":200,"adlar":["year","invest","value","capital"],"degerler":{"year":[1935.0,1936.0,1937.0,1938.0,1939.0,1940.0,1941.0,1942.0,1943.0,1944.0,1945.0,1946.0,1947.0,1948.0,1949.0,1950.0,1951.0,1952.0,1953.0,1954.0,1935.0,1936.0,1937.0,1938.0,1939.0,1940.0,1941.0,1942.0,1943.0,1944.0,1945.0,1946.0,1947.0,1948.0,1949.0,1950.0,1951.0,1952.0,1953.0,1954.0,1935.0,1936.0,1937.0,1938.0,1939.0,1940.0,1941.0,1942.0,1943.0,1944.0,1945.0,1946.0,1947.0,1948.0,1949.0,1950.0,1951.0,1952.0,1953.0,1954.0,1935.0,1936.0,1937.0,1938.0,1939.0,1940.0,1941.0,1942.0,1943.0,1944.0,1945.0,1946.0,1947.0,1948.0,1949.0,1950.0,1951.0,1952.0,1953.0,1954.0,1935.0,1936.0,1937.0,1938.0,1939.0,1940.0,1941.0,1942.0,1943.0,1944.0,1945.0,1946.0,1947.0,1948.0,1949.0,1950.0,1951.0,1952.0,1953.0,1954.0,1935.0,1936.0,1937.0,1938.0,1939.0,1940.0,1941.0,1942.0,1943.0,1944.0,1945.0,1946.0,1947.0,1948.0,1949.0,1950.0,1951.0,1952.0,1953.0,1954.0,1935.0,1936.0,1937.0,1938.0,1939.0,1940.0,1941.0,1942.0,1943.0,1944.0,1945.0,1946.0,1947.0,1948.0,1949.0,1950.0,1951.0,1952.0,1953.0,1954.0,1935.0,1936.0,1937.0,1938.0,1939.0,1940.0,1941.0,1942.0,1943.0,1944.0,1945.0,1946.0,1947.0,1948.0,1949.0,1950.0,1951.0,1952.0,1953.0,1954.0,1935.0,1936.0,1937.0,1938.0,1939.0,1940.0,1941.0,1942.0,1943.0,1944.0,1945.0,1946.0,1947.0,1948.0,1949.0,1950.0,1951.0,1952.0,1953.0,1954.0,1935.0,1936.0,1937.0,1938.0,1939.0,1940.0,1941.0,1942.0,1943.0,1944.0,1945.0,1946.0,1947.0,1948.0,1949.0,1950.0,1951.0,1952.0,1953.0,1954.0],"invest":[317.6,391.8,410.6,257.7,330.8,461.2,512.0,448.0,499.6,547.5,561.2,688.1,568.9,529.2,555.1,642.9,755.9,891.2,1304.4,1486.7,209.9,355.3,469.9,262.3,230.4,361.6,472.8,445.6,361.6,288.2,258.7,420.3,420.5,494.5,405.1,418.8,588.2,645.5,641.0,459.3,33.1,45.0,77.2,44.6,48.1,74.4,113.0,91.9,61.3,56.8,93.6,159.9,147.2,146.3,98.3,93.5,135.2,157.3,179.5,189.6,40.29,72.76,66.26,51.6,52.41,69.41,68.35,46.8,47.4,59.57,88.78,74.12,62.68,89.36,78.98,100.66,160.62,145.0,174.93,172.49,39.68,50.73,74.24,53.51,42.65,46.48,61.4,39.67,62.24,52.32,63.21,59.37,58.02,70.34,67.42,55.74,80.3,85.4,91.9,81.43,20.36,25.98,25.94,27.53,24.6,28.54,43.41,42.81,27.84,32.6,39.03,50.17,51.85,64.03,68.16,77.34,95.3,99.49,127.52,135.72,24.43,23.21,32.78,32.54,26.65,33.71,43.5,34.46,44.28,70.8,44.12,48.98,48.51,50.0,50.59,42.53,64.77,72.68,73.86,89.51,12.93,25.9,35.05,22.89,18.84,28.57,48.51,43.34,37.02,37.81,39.27,53.46,55.56,49.56,32.04,32.24,54.38,71.78,90.08,68.6,26.63,23.39,30.65,20.89,28.78,26.93,32.08,32.21,35.69,62.47,52.32,56.95,54.32,40.53,32.54,43.48,56.49,65.98,66.11,49.34,2.54,2.0,2.19,1.99,2.03,1.81,2.14,1.86,0.93,1.18,1.36,2.24,3.81,5.66,4.21,3.42,4.67,6.0,6.53,5.12],"value":[3078.5,4661.7,5387.1,2792.2,4313.2,4643.9,4551.2,3244.1,4053.7,4379.3,4840.9,4900.9,3526.5,3254.7,3700.2,3755.6,4833.0,4924.9,6241.7,5593.6,1362.4,1807.1,2676.3,1801.9,1957.3,2202.9,2380.5,2168.6,1985.1,1813.9,1850.2,2067.7,1796.7,1625.8,1667.0,1677.4,2289.5,2159.4,2031.3,2115.5,1170.6,2015.8,2803.3,2039.7,2256.2,2132.2,1834.1,1588.0,1749.4,1687.2,2007.7,2208.3,1656.7,1604.4,1431.8,1610.5,1819.4,2079.7,2371.6,2759.9,417.5,837.8,883.9,437.9,679.7,727.8,643.6,410.9,588.4,698.4,846.4,893.8,579.0,694.6,590.3,693.5,809.0,727.0,1001.5,703.2,157.7,167.9,192.9,156.7,191.4,185.5,199.6,189.5,151.2,187.7,214.7,232.9,249.0,224.5,237.3,240.1,327.3,359.4,398.4,365.7,197.0,210.3,223.1,216.7,286.4,298.0,276.9,272.6,287.4,330.3,324.4,401.9,407.4,409.2,482.2,673.8,676.9,702.0,793.5,927.3,138.0,200.1,210.1,161.2,161.7,145.1,110.6,98.1,108.8,118.2,126.5,156.7,119.4,129.1,134.8,140.8,179.0,178.1,186.8,192.7,191.5,516.0,729.0,560.4,519.9,628.5,537.1,561.2,617.2,626.7,737.2,760.5,581.4,662.3,583.8,635.2,723.8,864.1,1193.5,1188.9,290.6,291.1,335.0,246.0,356.2,289.8,268.2,213.3,348.2,374.2,387.2,347.4,291.9,297.2,276.9,274.6,339.9,474.8,496.0,474.5,70.91,87.94,82.2,58.72,80.54,86.47,77.68,62.16,62.24,61.82,65.85,69.54,64.97,68.0,71.24,69.05,83.04,74.42,63.51,58.12],"capital":[2.8,52.6,156.9,209.2,203.4,207.2,255.2,303.7,264.1,201.6,265.0,402.2,761.5,922.4,1020.1,1099.0,1207.7,1430.5,1777.3,2226.3,53.8,50.5,118.1,260.2,312.7,254.2,261.4,298.7,301.8,279.1,213.8,132.6,264.8,306.9,351.1,357.8,342.1,444.2,623.6,669.7,97.8,104.4,118.0,156.2,172.6,186.6,220.9,287.8,319.9,321.3,319.6,346.0,456.4,543.4,618.3,647.4,671.3,726.1,800.3,888.9,10.5,10.2,34.7,51.8,64.3,67.1,75.2,71.4,67.1,60.5,54.6,84.8,96.8,110.2,147.4,163.2,203.5,290.6,346.1,414.9,183.2,204.0,236.0,291.7,323.1,344.0,367.7,407.2,426.6,470.0,499.2,534.6,566.6,595.3,631.4,662.3,683.9,729.3,774.3,804.9,6.5,15.8,27.7,39.2,48.6,52.5,61.5,80.5,94.4,92.6,92.3,94.2,111.4,127.4,149.3,164.4,177.2,200.0,211.5,238.7,100.2,125.0,142.4,165.1,194.8,222.9,252.1,276.3,300.3,318.2,336.2,351.2,373.6,389.4,406.7,429.5,450.6,466.9,486.2,511.3,1.8,0.8,7.4,18.1,23.5,26.5,36.2,60.8,84.4,91.2,92.4,86.0,111.1,130.6,141.8,136.7,129.7,145.5,174.8,213.5,162.0,174.0,183.0,198.0,208.0,223.0,234.0,248.0,274.0,282.0,316.0,302.0,333.0,359.0,370.0,376.0,391.0,414.0,443.0,468.0,4.5,4.71,4.57,4.56,4.38,4.21,4.12,3.83,3.58,3.41,3.31,3.23,3.9,5.38,7.39,8.74,9.07,9.93,11.68,14.33]},"istat":{"year":{"ortalama":1944.5,"ortanca":1944.5,"en_buyuk":1954.0,"en_kucuk":1935.0,"std":5.780751285701166,"carpiklik":0.0,"basiklik":1.793984962406015,"jb":12.120602257523512,"jb_p":0.002333698038109829,"toplam":388900.0,"kare_sapma":6650.0,"gozlem":200},"invest":{"ortalama":145.95825000000002,"ortanca":57.485,"en_buyuk":1486.7,"en_kucuk":0.93,"std":216.8752962303742,"carpiklik":2.8955129855405297,"basiklik":13.905044439325595,"jb":1270.4664668450118,"jb_p":1.3234636057931722e-276,"toplam":29191.65,"kare_sapma":9359943.928887501,"gozlem":200},"value":{"ortalama":1081.6811000000002,"ortanca":517.95,"en_buyuk":6241.7,"en_kucuk":58.12,"std":1314.4696949869117,"carpiklik":1.801321366270679,"basiklik":5.7279560712265365,"jb":170.17315820728987,"jb_p":1.1152396751843136e-37,"toplam":216336.22000000003,"kare_sapma":343838285.228758,"gozlem":200},"capital":{"ortalama":276.01715,"ortanca":205.6,"en_buyuk":2226.3,"en_kucuk":0.8,"std":301.1039071247773,"carpiklik":2.766389245999713,"basiklik":14.717215283366968,"jb":1399.2064319858325,"jb_p":1.466168121443697e-304,"toplam":55203.43,"kare_sapma":18042049.0142755,"gozlem":200}},"ortak_istat":{"year":{"ortalama":1944.5,"ortanca":1944.5,"en_buyuk":1954.0,"en_kucuk":1935.0,"std":5.780751285701166,"carpiklik":0.0,"basiklik":1.793984962406015,"jb":12.120602257523512,"jb_p":0.002333698038109829,"toplam":388900.0,"kare_sapma":6650.0,"gozlem":200},"invest":{"ortalama":145.95825000000002,"ortanca":57.485,"en_buyuk":1486.7,"en_kucuk":0.93,"std":216.8752962303742,"carpiklik":2.8955129855405297,"basiklik":13.905044439325595,"jb":1270.4664668450118,"jb_p":1.3234636057931722e-276,"toplam":29191.65,"kare_sapma":9359943.928887501,"gozlem":200},"value":{"ortalama":1081.6811000000002,"ortanca":517.95,"en_buyuk":6241.7,"en_kucuk":58.12,"std":1314.4696949869117,"carpiklik":1.801321366270679,"basiklik":5.7279560712265365,"jb":170.17315820728987,"jb_p":1.1152396751843136e-37,"toplam":216336.22000000003,"kare_sapma":343838285.228758,"gozlem":200},"capital":{"ortalama":276.01715,"ortanca":205.6,"en_buyuk":2226.3,"en_kucuk":0.8,"std":301.1039071247773,"carpiklik":2.766389245999713,"basiklik":14.717215283366968,"jb":1399.2064319858325,"jb_p":1.466168121443697e-304,"toplam":55203.43,"kare_sapma":18042049.0142755,"gozlem":200}},"ortak_gozlem":200,"korelasyon":[[1.0,0.22551281824137276,0.06753058931226447,0.5117352611008527],[0.22551281824137276,1.0,0.856932898508486,0.6625653253371563],[0.06753058931226447,0.856932898508486,1.0,0.4887058202185127],[0.5117352611008527,0.6625653253371563,0.4887058202185127,1.0]],"orneklem_metin":"1 200"},"modeller":{}},"/api/ornek/getiri":{"veri":{"ad":"Aylık hisse getirisi (sentetik, ARCH/GARCH için)","sutunlar":[{"ad":"DATE","tur":"metin","eksik":0,"rol":"donem"},{"ad":"GETIRI","tur":"sayı","eksik":0,"rol":"degisken","dolu":600,"ort":0.7434513333333332,"enaz":-9.8076,"encok":10.9101},{"ad":"PIYASA","tur":"sayı","eksik":0,"rol":"degisken","dolu":600,"ort":0.5189758333333333,"enaz":-10.8422,"encok":10.1087}],"satir_sayisi":600,"yapi":"zaman","panel":null,"yapi_neden":"DATE sütunu dönem gibi görünüyor, zaman serisi seçildi.","aralik":["1974M01","2023M12"],"veri_turu":"zaman","orneklem_metin":"1974M01 2023M12","filtreler":[],"toplam":600,"secili":600,"onizleme":[["1974M01",-0.6876,-1.9794],["1974M02",3.898,1.1217],["1974M03",-3.0384,-5.289],["1974M04",5.2619,4.5873],["1974M05",-2.6257,2.3149],["1974M06",-0.5806,-0.4761],["1974M07",0.8982,-0.5358],["1974M08",1.2586,1.3115],["1974M09",5.5416,-0.403],["1974M10",1.2853,-0.2777],["1974M11",3.0991,2.5602],["1974M12",-2.003,1.9441]],"sayfalar":["Veri"],"sayfa":"Veri","sayiya_cevrilen":{},"belirsiz":{},"ayirici":{},"ornek":true,"not":"Sentetik örnek veri, aylık 1974M01–2023M12 (600 gözlem): GETIRI ve PIYASA (%), oynaklık kümelenmesi GARCH(1,1) ile üretildi. Örnek: arch(1,1) getiri c piyasa"},"tablo":{"etiketler":["1974M01","1974M02","1974M03","1974M04","1974M05","1974M06","1974M07","1974M08","1974M09","1974M10","1974M11","1974M12","1975M01","1975M02","1975M03","1975M04","1975M05","1975M06","1975M07","1975M08","1975M09","1975M10","1975M11","1975M12","1976M01","1976M02","1976M03","1976M04","1976M05","1976M06","1976M07","1976M08","1976M09","1976M10","1976M11","1976M12","1977M01","1977M02","1977M03","1977M04","1977M05","1977M06","1977M07","1977M08","1977M09","1977M10","1977M11","1977M12","1978M01","1978M02","1978M03","1978M04","1978M05","1978M06","1978M07","1978M08","1978M09","1978M10","1978M11","1978M12","1979M01","1979M02","1979M03","1979M04","1979M05","1979M06","1979M07","1979M08","1979M09","1979M10","1979M11","1979M12","1980M01","1980M02","1980M03","1980M04","1980M05","1980M06","1980M07","1980M08","1980M09","1980M10","1980M11","1980M12","1981M01","1981M02","1981M03","1981M04","1981M05","1981M06","1981M07","1981M08","1981M09","1981M10","1981M11","1981M12","1982M01","1982M02","1982M03","1982M04","1982M05","1982M06","1982M07","1982M08","1982M09","1982M10","1982M11","1982M12","1983M01","1983M02","1983M03","1983M04","1983M05","1983M06","1983M07","1983M08","1983M09","1983M10","1983M11","1983M12","1984M01","1984M02","1984M03","1984M04","1984M05","1984M06","1984M07","1984M08","1984M09","1984M10","1984M11","1984M12","1985M01","1985M02","1985M03","1985M04","1985M05","1985M06","1985M07","1985M08","1985M09","1985M10","1985M11","1985M12","1986M01","1986M02","1986M03","1986M04","1986M05","1986M06","1986M07","1986M08","1986M09","1986M10","1986M11","1986M12","1987M01","1987M02","1987M03","1987M04","1987M05","1987M06","1987M07","1987M08","1987M09","1987M10","1987M11","1987M12","1988M01","1988M02","1988M03","1988M04","1988M05","1988M06","1988M07","1988M08","1988M09","1988M10","1988M11","1988M12","1989M01","1989M02","1989M03","1989M04","1989M05","1989M06","1989M07","1989M08","1989M09","1989M10","1989M11","1989M12","1990M01","1990M02","1990M03","1990M04","1990M05","1990M06","1990M07","1990M08","1990M09","1990M10","1990M11","1990M12","1991M01","1991M02","1991M03","1991M04","1991M05","1991M06","1991M07","1991M08","1991M09","1991M10","1991M11","1991M12","1992M01","1992M02","1992M03","1992M04","1992M05","1992M06","1992M07","1992M08","1992M09","1992M10","1992M11","1992M12","1993M01","1993M02","1993M03","1993M04","1993M05","1993M06","1993M07","1993M08","1993M09","1993M10","1993M11","1993M12","1994M01","1994M02","1994M03","1994M04","1994M05","1994M06","1994M07","1994M08","1994M09","1994M10","1994M11","1994M12","1995M01","1995M02","1995M03","1995M04","1995M05","1995M06","1995M07","1995M08","1995M09","1995M10","1995M11","1995M12","1996M01","1996M02","1996M03","1996M04","1996M05","1996M06","1996M07","1996M08","1996M09","1996M10","1996M11","1996M12","1997M01","1997M02","1997M03","1997M04","1997M05","1997M06","1997M07","1997M08","1997M09","1997M10","1997M11","1997M12","1998M01","1998M02","1998M03","1998M04","1998M05","1998M06","1998M07","1998M08","1998M09","1998M10","1998M11","1998M12","1999M01","1999M02","1999M03","1999M04","1999M05","1999M06","1999M07","1999M08","1999M09","1999M10","1999M11","1999M12","2000M01","2000M02","2000M03","2000M04","2000M05","2000M06","2000M07","2000M08","2000M09","2000M10","2000M11","2000M12","2001M01","2001M02","2001M03","2001M04","2001M05","2001M06","2001M07","2001M08","2001M09","2001M10","2001M11","2001M12","2002M01","2002M02","2002M03","2002M04","2002M05","2002M06","2002M07","2002M08","2002M09","2002M10","2002M11","2002M12","2003M01","2003M02","2003M03","2003M04","2003M05","2003M06","2003M07","2003M08","2003M09","2003M10","2003M11","2003M12","2004M01","2004M02","2004M03","2004M04","2004M05","2004M06","2004M07","2004M08","2004M09","2004M10","2004M11","2004M12","2005M01","2005M02","2005M03","2005M04","2005M05","2005M06","2005M07","2005M08","2005M09","2005M10","2005M11","2005M12","2006M01","2006M02","2006M03","2006M04","2006M05","2006M06","2006M07","2006M08","2006M09","2006M10","2006M11","2006M12","2007M01","2007M02","2007M03","2007M04","2007M05","2007M06","2007M07","2007M08","2007M09","2007M10","2007M11","2007M12","2008M01","2008M02","2008M03","2008M04","2008M05","2008M06","2008M07","2008M08","2008M09","2008M10","2008M11","2008M12","2009M01","2009M02","2009M03","2009M04","2009M05","2009M06","2009M07","2009M08","2009M09","2009M10","2009M11","2009M12","2010M01","2010M02","2010M03","2010M04","2010M05","2010M06","2010M07","2010M08","2010M09","2010M10","2010M11","2010M12","2011M01","2011M02","2011M03","2011M04","2011M05","2011M06","2011M07","2011M08","2011M09","2011M10","2011M11","2011M12","2012M01","2012M02","2012M03","2012M04","2012M05","2012M06","2012M07","2012M08","2012M09","2012M10","2012M11","2012M12","2013M01","2013M02","2013M03","2013M04","2013M05","2013M06","2013M07","2013M08","2013M09","2013M10","2013M11","2013M12","2014M01","2014M02","2014M03","2014M04","2014M05","2014M06","2014M07","2014M08","2014M09","2014M10","2014M11","2014M12","2015M01","2015M02","2015M03","2015M04","2015M05","2015M06","2015M07","2015M08","2015M09","2015M10","2015M11","2015M12","2016M01","2016M02","2016M03","2016M04","2016M05","2016M06","2016M07","2016M08","2016M09","2016M10","2016M11","2016M12","2017M01","2017M02","2017M03","2017M04","2017M05","2017M06","2017M07","2017M08","2017M09","2017M10","2017M11","2017M12","2018M01","2018M02","2018M03","2018M04","2018M05","2018M06","2018M07","2018M08","2018M09","2018M10","2018M11","2018M12","2019M01","2019M02","2019M03","2019M04","2019M05","2019M06","2019M07","2019M08","2019M09","2019M10","2019M11","2019M12","2020M01","2020M02","2020M03","2020M04","2020M05","2020M06","2020M07","2020M08","2020M09","2020M10","2020M11","2020M12","2021M01","2021M02","2021M03","2021M04","2021M05","2021M06","2021M07","2021M08","2021M09","2021M10","2021M11","2021M12","2022M01","2022M02","2022M03","2022M04","2022M05","2022M06","2022M07","2022M08","2022M09","2022M10","2022M11","2022M12","2023M01","2023M02","2023M03","2023M04","2023M05","2023M06","2023M07","2023M08","2023M09","2023M10","2023M11","2023M12"],"toplam_satir":600,"adlar":["GETIRI","PIYASA"],"degerler":{"GETIRI":[-0.6876,3.898,-3.0384,5.2619,-2.6257,-0.5806,0.8982,1.2586,5.5416,1.2853,3.0991,-2.003,0.0787,-1.572,7.4103,-1.777,0.3953,5.3871,2.5439,-5.9686,1.9136,4.1004,-0.2195,1.7788,2.1782,0.4668,-2.0896,3.2218,-2.9562,2.3865,1.0513,3.8463,1.3566,5.9289,-0.5132,2.8124,-1.9545,-0.5858,3.884,4.0302,0.6774,-0.372,-0.3164,1.3536,1.4063,0.951,1.7548,-0.3799,5.0281,3.2565,1.7711,2.0223,-7.0564,3.115,0.7401,2.536,-1.4197,-2.5459,4.8544,-4.072,0.5569,-2.9757,-3.7919,-1.0161,2.0751,2.6398,-0.9651,-2.9885,0.8651,1.2463,-3.1041,2.7588,0.642,-1.7752,2.7695,0.7784,-5.6968,0.6927,2.9635,3.3169,9.38,-1.1943,2.0689,2.3419,1.8962,-1.8547,0.5384,3.1819,-2.9729,6.8261,3.3019,-1.9204,-8.5998,-1.6022,-2.084,6.1828,2.8999,4.6135,-1.6802,-1.3583,-1.5975,-4.7821,1.0893,-1.515,4.7407,-0.1607,2.64,1.1686,3.7463,8.3409,4.0684,-0.2337,4.7132,-1.5846,-1.7395,1.133,-0.6522,6.327,0.2036,2.9697,-0.8087,-3.6956,2.1412,0.5354,-0.0617,8.8932,1.3522,3.5236,-0.4407,-0.0162,-4.8091,-1.0928,4.9189,-2.7182,-5.9308,2.4936,4.5737,7.2611,0.046,0.3804,0.3081,2.1067,1.5715,3.1546,-9.279,7.0835,4.4333,8.6292,1.4633,-2.6378,-4.2655,1.7941,1.6106,-2.8439,-1.0531,2.9318,-0.882,-3.5321,0.0497,6.0662,5.2388,2.8432,2.1946,-3.6383,10.9101,0.5509,1.2805,1.0784,0.6867,2.5839,5.3693,-0.8519,-3.9648,7.2227,-2.1363,1.7436,6.0763,-4.248,-1.1714,4.3554,2.1374,2.7216,1.0415,-0.7891,4.5663,6.0898,-0.0103,-0.2405,-6.3254,-1.5181,3.368,1.5438,3.4604,0.9467,3.1632,0.3664,0.9294,0.9772,1.7225,0.0789,0.3028,3.6597,0.9276,0.6846,2.4964,3.8377,-1.8045,0.7532,3.4264,2.0729,-0.5661,3.9187,2.0739,-5.3785,-1.1847,-2.8938,2.7061,1.056,-1.7287,-7.2439,-6.7938,-0.889,-5.9978,3.1659,1.0428,-0.0725,-0.7691,-3.3331,-4.34,-5.2104,0.4343,4.9473,2.7881,2.5985,1.9461,-0.7715,-4.3825,-1.5345,-0.5986,2.9362,5.975,1.9475,2.3406,1.9555,2.453,3.8693,4.1017,3.3888,1.7242,-2.9191,5.6986,-2.6905,6.2987,7.1179,-1.0622,-5.5812,-0.4148,4.4423,6.6041,-6.2495,4.1173,-9.8076,2.5267,1.6633,1.664,-0.884,0.1608,-0.2975,6.3774,-5.4201,-1.5571,-1.6676,2.9811,-4.8463,10.6524,0.3261,6.1624,-2.2255,-0.1778,5.5318,0.4635,-0.101,6.9534,3.2277,7.3454,10.0988,-7.5869,2.32,-0.2347,5.7697,6.3087,4.3991,-1.0986,1.9475,6.7586,5.8051,-2.6561,3.2701,3.147,6.3018,3.1877,3.8721,-4.729,2.4385,2.8755,4.7858,-6.1868,2.0058,0.9638,-2.927,4.5148,-4.415,-2.988,3.9459,2.4917,-1.3606,-1.3971,0.1844,4.8079,-1.2145,1.2284,-5.057,5.1633,7.7431,2.1988,-0.012,-3.1404,2.8109,-2.4102,0.9944,-6.8047,2.4628,0.4164,-2.0388,-1.5152,-2.0948,2.4577,-3.164,-0.7548,-5.2073,-4.2053,-2.0777,-0.1716,-0.058,0.8497,-0.7122,2.111,-0.4772,-9.4008,2.1996,-3.6186,2.7616,1.7283,3.8528,2.2482,5.8375,0.6694,-0.1858,3.1189,-0.4528,1.9159,-0.5821,-0.36,4.0435,1.7709,3.2666,1.622,-3.6942,-4.977,1.146,-5.0568,1.4584,4.6338,3.2093,6.58,4.9768,0.1491,2.2106,2.0383,3.5683,-0.8914,-1.4938,-7.8914,-0.3487,0.2504,-3.7096,-4.2693,-0.9621,8.341,-3.2454,3.614,-6.346,-3.5401,6.6166,2.8532,3.4839,1.6637,1.5072,-4.7876,0.3195,-2.2791,-0.0969,3.2815,3.0348,5.5404,-1.6344,2.796,3.4955,-0.8719,2.096,-1.4597,-1.0646,1.21,-0.6466,5.731,-4.3345,2.3351,-4.8395,-0.6997,3.5557,-2.2065,-0.281,1.3578,2.3988,6.0716,3.6253,3.2451,-0.1801,5.0983,2.4827,0.3125,6.1374,1.9276,4.2462,3.5765,-1.8839,-2.2037,0.4891,2.4198,-5.9658,1.9156,1.283,4.5104,-0.5788,-4.1671,3.6869,1.201,-2.8219,-0.8552,3.7376,-2.9148,-1.4543,0.1375,1.1654,5.1832,-6.3313,-0.3944,1.2351,1.2902,1.0663,1.4462,5.0354,0.1808,-1.2028,-1.0176,3.8464,4.2233,-3.467,-1.2682,1.6958,-1.0176,0.5578,2.6864,1.5006,2.9026,-0.5516,-1.9237,0.9778,-4.4969,2.8991,-2.1575,0.2257,1.461,3.9835,0.5031,0.4468,0.1481,1.5558,-3.8162,1.0365,-1.0487,-2.6596,-0.6407,-0.8783,2.7537,-6.9692,-3.76,-2.7573,-0.2471,3.9865,7.8796,3.7722,-0.0411,-2.8232,-1.5621,1.8376,2.8461,-2.439,-0.7682,6.3543,-2.2349,6.0557,3.7623,-1.245,4.4292,-4.0442,-3.4624,-5.1563,6.2621,-4.002,-0.2478,2.5178,4.6353,4.2761,3.5469,4.6224,-3.2952,-0.0046,5.8792,2.628,5.5531,0.1839,-5.5418,-1.5074,-2.7296,0.7647,-3.2551,0.1098,2.0808,3.5065,-1.7183,-0.4341,-4.3273,0.5179,3.9542,-0.5692,0.2233,2.9946,-4.18,-2.5175,0.252,-1.6716,1.7658,-1.77,-1.5836,1.3909,1.963,-2.4392,-1.0928,-0.6194,0.5357,-1.2814,-4.0375,-0.535,1.1149,-0.1718,4.0486,-0.4758,3.404,-2.8725,2.6272,-1.4871,-3.8328,4.1556,2.7361,1.031,0.9368,1.4326,-0.2577,1.0756,1.8153,-1.1118,-0.5417,-4.5274,-0.8956,2.0109,1.0735,-1.844,1.5759,-0.6084,-0.975,6.5112,-0.4312,4.4188,-2.2813,-2.6526,2.7786,3.71,-0.3008,3.6132],"PIYASA":[-1.9794,1.1217,-5.289,4.5873,2.3149,-0.4761,-0.5358,1.3115,-0.403,-0.2777,2.5602,1.9441,0.2076,0.1436,0.8827,-1.4421,-0.8113,2.0448,0.0086,-3.7233,-1.0318,2.3699,-0.2968,-0.0462,2.3255,5.8738,-1.7396,4.4446,-3.29,0.9249,-3.1086,4.4544,2.9018,3.8132,-2.2566,2.4537,-1.157,-0.9722,1.9196,3.0302,1.0133,-1.484,-2.0774,4.733,2.1818,2.5592,6.9505,-2.0476,8.0784,9.8527,5.2552,2.8813,-1.5915,3.3835,-0.9281,0.335,-0.4713,1.2515,4.2642,-1.2668,-2.5562,-2.6089,-2.5048,-3.8933,-2.3388,4.2798,-1.3799,1.1713,-3.2507,0.909,-4.8223,-1.6963,7.1636,-1.3489,3.7599,1.7652,-0.059,-1.5563,4.2607,-0.1322,4.9823,-1.7572,0.572,1.7965,1.5195,-3.3014,-1.5922,-0.1879,-2.1611,2.432,2.1641,-5.4713,-5.0158,-3.4447,0.7518,6.4995,-0.7471,1.152,-2.7893,-2.7405,-5.4717,0.315,3.2417,-0.6701,4.5894,0.9936,0.2908,1.9518,1.8621,3.8434,-2.0059,-6.4641,0.7442,-1.435,0.3185,5.3929,-2.9085,2.6944,3.2376,1.7822,3.7555,-0.9751,-1.6445,3.5169,2.5609,4.5711,1.0369,5.2707,-0.4462,-2.781,-5.7113,-2.9042,2.8555,-3.9948,-0.9571,6.7198,2.9404,5.773,-2.5747,-6.9799,4.9491,-3.8508,0.6728,1.0513,-2.4467,5.0579,5.048,2.0543,0.3115,0.9743,-2.8877,-0.3172,0.0852,-2.1567,2.9476,-3.8794,-0.9603,-6.3586,1.8905,2.6278,2.2639,9.1543,3.2194,-2.426,8.3906,-2.361,2.7662,2.6294,-2.2392,4.586,1.4638,2.1129,-1.6272,4.3079,-2.1828,-4.9375,4.6754,-0.8802,0.5301,6.1683,3.8095,2.2981,3.6097,-1.7825,2.6593,3.7298,2.6663,-0.2124,-10.8422,2.0719,0.7446,-0.7087,2.7343,1.1971,1.0119,-4.0508,-3.978,1.5116,0.6282,0.8162,0.8988,1.6344,0.5082,0.8733,1.1683,3.1882,-1.1441,2.7592,2.3092,0.7162,-1.0253,1.5074,2.9919,-2.8249,0.5864,0.5942,-1.5836,-1.4579,-4.2534,-2.9094,-4.2124,-1.4497,-1.28,-1.2239,1.5155,-0.1627,-1.7867,-1.7656,-2.9945,-0.1885,-0.2422,5.2689,5.0025,4.8337,6.6377,-3.2512,2.419,2.6832,1.8286,6.78,8.0136,3.3381,2.3594,-2.9672,-2.9611,2.5007,0.1731,-3.5917,0.0279,1.48,3.2078,0.077,-0.4077,0.4186,0.919,-3.0894,2.8999,6.971,2.8426,-3.9446,0.6835,-4.8969,-5.0876,2.3778,0.6329,-1.6613,-5.8623,-3.4068,0.8866,0.4957,2.4691,4.9702,-0.6178,1.8069,-0.0134,-1.0896,-0.3344,3.2823,-2.6853,3.8231,4.8319,0.5072,1.1648,-3.8354,7.4816,3.3367,0.9168,0.5723,1.7529,-1.5537,1.2498,-2.3707,1.892,-1.6346,3.0866,0.0389,1.2062,9.2827,2.8127,1.2034,0.5332,-2.7175,3.6527,5.207,0.5931,5.4303,0.0632,-4.9192,-1.5597,-2.771,-0.4236,2.2809,-2.3869,0.1593,0.9981,-1.7991,-2.328,0.6615,3.0171,-1.4097,-1.8542,-0.0238,1.2698,-1.2291,-0.6024,-0.2938,-2.8574,-0.1326,-1.2801,5.1502,-1.152,1.7713,1.5386,-2.9541,-3.3468,-0.9365,2.3877,-1.3197,-1.5685,-8.3007,-0.7905,1.3374,1.7341,1.6876,-0.5835,-0.2815,2.8968,-0.0071,-6.5091,3.46,-2.833,4.5259,5.4824,2.6873,3.1123,5.9734,-2.9064,1.1616,1.1172,-2.5013,6.4354,-1.3421,-1.7937,1.2031,3.4934,-1.4031,-1.3987,1.9123,-3.8768,-1.9178,-2.1147,-0.903,-0.0268,5.9326,3.1221,0.4672,-0.2741,3.0231,1.6852,3.0736,4.5429,-2.6246,-6.3586,0.3346,0.6384,1.2603,-1.3965,-0.2979,2.0762,2.2377,4.3929,-6.0988,-4.546,4.7858,2.2246,2.7803,-0.4545,-1.0225,0.9994,-2.4194,-4.1905,-2.9317,0.7496,2.3116,5.3538,1.5155,1.8176,5.4644,-1.93,-2.4779,-1.2138,0.1113,6.4697,-0.6465,4.3213,-1.018,1.8742,2.444,1.9989,2.6531,-1.6671,4.7684,3.343,-1.7056,1.9173,-2.8195,0.6847,-3.1133,2.5551,9.2931,4.8125,2.5923,-2.3086,1.5408,3.9537,0.1349,0.7878,-4.683,-2.1663,-5.1451,6.1434,1.8179,2.5741,-0.2081,-3.982,0.9279,-1.5095,-2.5095,0.5662,0.7295,-0.1415,-1.9228,-2.5576,0.419,4.0675,-4.4129,-1.5715,-0.0871,-0.0762,-1.3783,6.1855,1.5994,-2.5562,-5.2464,-0.1164,4.8384,0.9783,-6.548,-3.7308,0.7688,3.6028,0.8232,0.8479,3.619,4.1688,-1.6296,1.7141,-2.4721,-2.8297,2.165,-3.8703,0.9096,1.3426,2.9839,-3.0513,1.5424,0.0237,4.8582,-1.8283,-2.9301,1.9007,-2.1674,-3.4829,3.1302,1.6912,-8.9343,-2.363,-2.9241,2.333,4.8177,6.5743,2.5184,-2.888,-2.9938,-2.4582,1.8682,4.1963,-5.3533,2.2277,3.1836,1.3479,10.1087,2.0057,0.4975,2.2316,-1.2325,-2.8978,1.6665,3.8609,-0.3048,3.1772,-0.7273,5.2942,1.0444,2.0029,2.6985,-3.6562,-0.1464,5.9216,0.5095,4.6078,3.0523,-5.0832,2.5221,-2.8649,1.1837,-0.8468,0.4653,0.1874,1.128,-0.9449,-3.6529,-2.6299,3.1487,5.5735,1.0977,2.9269,3.3306,-3.6975,-5.218,0.2462,-5.2769,-0.4175,-4.0347,-1.4721,-1.8536,1.96,-1.5417,-3.0433,0.5464,9.3016,1.8783,-5.4348,0.6739,8.1133,0.9074,4.242,3.7303,3.9651,3.5524,1.2479,-0.1529,-0.4356,0.7608,1.6811,-3.427,-0.4414,0.2783,0.7236,-0.5291,2.8192,0.088,-0.7263,-3.3106,-1.9322,1.0888,0.7575,-5.7161,3.1729,-1.7078,-2.3058,3.7441,3.8901,-1.7342,-0.6669,-3.2722,2.8427,3.114,-0.9164,4.5751]},"istat":{"GETIRI":{"ortalama":0.7434513333333332,"ortanca":0.88165,"en_buyuk":10.9101,"en_kucuk":-9.8076,"std":3.3781526385704788,"carpiklik":-0.11746323129853471,"basiklik":3.116626213498296,"jb":1.7198029125830598,"jb_p":0.42320378433332617,"toplam":446.07079999999996,"kare_sapma":6835.737234438933,"gozlem":600},"PIYASA":{"ortalama":0.5189758333333333,"ortanca":0.59365,"en_buyuk":10.1087,"en_kucuk":-10.8422,"std":3.1539539429563312,"carpiklik":0.0607951699640662,"basiklik":3.193395796466313,"jb":1.3046536213669597,"jb_p":0.5208324871653802,"toplam":311.3855,"kare_sapma":5958.507859099584,"gozlem":600}},"ortak_istat":{"GETIRI":{"ortalama":0.7434513333333332,"ortanca":0.88165,"en_buyuk":10.9101,"en_kucuk":-9.8076,"std":3.3781526385704788,"carpiklik":-0.11746323129853471,"basiklik":3.116626213498296,"jb":1.7198029125830598,"jb_p":0.42320378433332617,"toplam":446.07079999999996,"kare_sapma":6835.737234438933,"gozlem":600},"PIYASA":{"ortalama":0.5189758333333333,"ortanca":0.59365,"en_buyuk":10.1087,"en_kucuk":-10.8422,"std":3.1539539429563312,"carpiklik":0.0607951699640662,"basiklik":3.193395796466313,"jb":1.3046536213669597,"jb_p":0.5208324871653802,"toplam":311.3855,"kare_sapma":5958.507859099584,"gozlem":600}},"ortak_gozlem":600,"korelasyon":[[1.0,0.549856066019432],[0.549856066019432,1.0]],"orneklem_metin":"1974M01 2023M12"},"modeller":{}}}
;
/* Ekonometri: EViews'in web hâli (ISTEM-8). Workfile + komut satırı + pencereler. Sayılar sunucudan gelir. */
(function () {
  'use strict';

  const durum = {
    veri: null, ornekler: null, secim: [], pencereler: [], aktif: null, sayac: 0,
    diyalog: null, komut: { gecmis: [], konum: -1, ileti: null, hata: false }, veriHata: null,
  };
  const $ = (id) => document.getElementById(id);

  // ---------------------------------------------------------------- biçim
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const bicimler = {};
  function f(x, n) {
    if (n === undefined) n = 4;
    if (x === null || x === undefined || Number.isNaN(x)) return '—';
    bicimler[n] = bicimler[n] || new Intl.NumberFormat('tr-TR', { minimumFractionDigits: n, maximumFractionDigits: n });
    const s = bicimler[n].format(x);
    return (/^-0(,0*)?$/.test(s) ? s.slice(1) : s).replace('-', '−');
  }
  // EViews sayı biçimi (Users Guide II s. 32): |x|<10 -> 6 ondalık, >=10 -> 7 anlamlı basamak, çok küçük -> 2.21E-08
  function fEv(x, ondalik) {
    if (x === null || x === undefined || Number.isNaN(x)) return 'NA';
    if (ondalik !== undefined) return x.toFixed(ondalik);
    const a = Math.abs(x);
    if (a !== 0 && (a < 1e-4 || a >= 1e7)) {   // EViews: 1.15E+11 biçimi
      const [m, us] = x.toExponential(2).split('e'); const u = Number(us);
      return `${m}E${u < 0 ? '-' : '+'}${String(Math.abs(u)).padStart(2, '0')}`;
    }
    if (a < 10) return x.toFixed(6);
    return x.toFixed(Math.max(0, 7 - (Math.floor(Math.log10(a)) + 1)));
  }
  const fHucre = (x) => (x === null || x === undefined || Number.isNaN(x)) ? 'NA' : String(Number(x.toPrecision(7)));
  const evAd = (a) => String(a).toUpperCase();
  const durumSinif = { 'geçti': 'gecti', 'sınırda': 'sinirda', 'kaldı': 'kaldi' };

  // ---------------------------------------------------------------- sunucu
  // ---- site modu (ISTEM-9): <html data-hesap="tarayici"> ise hesaplar tarayıcıda, Pyodide işçisinde çalışır
  const TARAYICI = document.documentElement.dataset.hesap === 'tarayici';
  const ornekTablolari = TARAYICI && typeof HIZLI_ORNEKLER !== 'undefined' ? HIZLI_ORNEKLER : null;
  const surum = TARAYICI ? new URL(document.currentScript?.src || location.href).search : '';
  const bekleyen = new Map();
  function motorDurumu(metin) {
    const el = $('isci-durum'), alt = document.querySelector('.giris .alt');
    el.textContent = metin || '';
    // Arka plandaki ilk yüklemeyi sonuçlarda veya açılış filminde gösterme.
    el.hidden = !metin || !!alt || !bekleyen.size;
    if (!bekleyen.size) metin = '';
    if (!alt) return;
    alt.textContent = metin || '';
    if(alt.closest('.gallery') && metin){
      if(metin.includes('paketleri'))alt.textContent='İstatistik paketleri yükleniyor…';
      else if(metin.includes('hazırlanıyor. İlk'))alt.textContent='Hesap motoru hazırlanıyor…';
    }
    alt.classList.toggle('motor-bekle', !!metin && !metin.includes('yüklenemedi'));
  }
  let isci = null, isciNo = 0, isciHatasi = '', isciHazir = false;
  let ornekOturumu = null;
  function isciYuklenemedi() {
    if (!isciHazir) {
      // İlk yükleme başarısız olduysa işçide henüz kaybedilecek veri yok.
      // Sonraki gerçek istek yeni bir işçi oluşturur, açık örnek ekranda kalır.
      isci?.terminate();
      isci = null;
      if (ornekOturumu) ornekOturumu.kayit = null;
      isciHatasi = 'Hesap motoru yüklenemedi. İnternet bağlantını kontrol edip işlemi tekrar dene.';
    } else {
      // Kurulu oturumu boş bir işçiyle değiştirmek veri kimliklerini geçersiz kılar.
      isciHatasi = 'Hesap motoru durdu. Görünen sonuçları kopyalayıp sayfayı yenile.';
    }
    for (const coz of bekleyen.values()) coz({ kod: 500, veri: { hata: isciHatasi } });
    bekleyen.clear();
    motorDurumu('');
  }
  function isciBaslat() {
    if (isci) return;
    isciHatasi = '';
    try { isci = new Worker('hesap-isci.js' + surum); }
    catch (e) { isciYuklenemedi(); return; }
    const bu = isci;
    bu.onerror = () => { if (isci === bu) isciYuklenemedi(); };
    bu.onmessage = (e) => {
      if (isci !== bu) return;
      const m = e.data;
      if (m.baslatilamadi) return isciYuklenemedi();
      if ('durum' in m) {
        if (m.durum === null) isciHazir = true;
        motorDurumu(m.durum);
        return;
      }
      const coz = bekleyen.get(m.id);
      if (coz) { bekleyen.delete(m.id); coz(m); }
    };
  }
  function onHazirlik(kimlik) {
    // İlk yüklemeyi yalnız o örnek hâlâ açıksa ve tarayıcı çevrimiçiyse başlat.
    function baslat() {
      if (ornekOturumu?.kimlik === kimlik && !document.hidden && navigator.onLine !== false && !isciHatasi) isciBaslat();
    }
    setTimeout(() => {
      if (window.requestIdleCallback) window.requestIdleCallback(baslat, { timeout: 1500 });
      else baslat();
    }, 1200);
  }
  async function isciMesaji(ileti) {
    if (isciHatasi) throw new Error(isciHatasi);
    ileti.id = ++isciNo;
    const m = await new Promise((coz) => { bekleyen.set(ileti.id, coz); motorDurumu($('isci-durum').textContent); isci.postMessage(ileti, ileti.ham ? [ileti.ham] : []); });
    if (m.kod >= 400) throw new Error(m.veri?.hata || 'Beklenmeyen bir hata oldu.');
    return m.veri;
  }
  async function ornekKaydi(oturum) {
    const v = await isciMesaji({ yontem: 'GET', yol: oturum.yol });
    if (oturum !== ornekOturumu) throw new Error('Veri değişti, önceki işlem durduruldu.');
    // OLS ve ARDL, Workfile'a RESID yazar. Excel dahil ilk gerçek işlemden
    // önce aynı tahmini temiz veri üzerinde çalıştırarak bu seriyi de oluştur.
    if (oturum.tahmin) {
      const { yol, ayar } = oturum.tahmin;
      await isciMesaji({ yontem: 'POST', yol, govde: { ...ayar, veri_id: v.veri_id } });
    }
    return v.veri_id;
  }
  async function isciIstek(yol, secenek) {
    isciBaslat();
    if (isciHatasi) throw new Error(isciHatasi);
    const yontem = secenek && secenek.method === 'POST' ? 'POST' : 'GET';
    const ileti = { yontem, yol, govde: null, ham: null, dosyaAdi: null };
    if (yontem === 'POST') {
      if (secenek.body instanceof Blob) {
        ileti.ham = await secenek.body.arrayBuffer();
        ileti.dosyaAdi = decodeURIComponent((secenek.headers || {})['X-Dosya-Adi'] || 'yuklenen.xlsx');
      } else ileti.govde = JSON.parse(secenek.body);
    }
    // Her örnek açılışında ayrı bir işçi kaydı kullan. Hazırlanırken gönderilen
    // işlemler de yalnızca o açılışa ait kaydı bekler, eski veriye uygulanmaz.
    const kimlik = ileti.govde?.veri_id;
    if (kimlik && kimlik !== durum.veri?.veri_id) throw new Error('Veri değişti, önceki işlem durduruldu.');
    const oturum = kimlik && kimlik === ornekOturumu?.kimlik ? ornekOturumu : null;
    if (oturum) {
      if (yol !== '/api/excel' && yol !== '/api/seriler') oturum.degisti = true;
      if (!oturum.kayit) oturum.kayit = ornekKaydi(oturum);
      ileti.govde.veri_id = await oturum.kayit;
      if (kimlik !== durum.veri?.veri_id) throw new Error('Veri değişti, önceki işlem durduruldu.');
    }
    const sonuc = await isciMesaji(ileti);
    if (kimlik && kimlik !== durum.veri?.veri_id) throw new Error('Veri değişti, önceki işlem durduruldu.');
    if (oturum) {
      // /api/orneklem gibi uçlar doğrudan, /api/denklem ise veri alanında Workfile döndürür.
      for (const v of [sonuc, sonuc?.veri]) {
        if (v?.veri_id === ileti.govde.veri_id) v.veri_id = kimlik;
      }
    }
    return sonuc;
  }
  async function istek(yol, secenek) {
    if (TARAYICI) {
      if (yol === '/api/ornekler' && ornekTablolari) {
        return Object.entries(ornekTablolari).map(([yol, { veri }]) => ({ id: yol.split('/').pop(), ad: veri.ad, not: veri.not }));
      }
      return isciIstek(yol, secenek);
    }
    let r;
    try { r = await fetch(yol, secenek); } catch (e) { throw new Error('Sunucuya ulaşılamadı. Ekonometri uygulaması ya da server.py çalışıyor mu?'); }
    let g = null;
    try { g = await r.json(); } catch (e) { /* aşağıda */ }
    if (!r.ok) throw new Error((g && g.hata) || 'Beklenmeyen bir hata oldu.');
    return g;
  }
  const yolla = (yol, govde) => istek(yol, { method: 'POST', body: JSON.stringify(govde) });

  // ---------------------------------------------------------------- oturum (tarayıcıda; veri sunucuda bellekte)
  function kaydet() {
    if (TARAYICI) return;  // Ortak bilgisayarda komut ve değişken adlarını saklama.
    try {
      sessionStorage.setItem('ekonometri8', JSON.stringify({
        veri_id: durum.veri && durum.veri.veri_id, secim: durum.secim, aktif: durum.aktif, sayac: durum.sayac,
        pencereler: durum.pencereler.map((p) => ({ id: p.id, tur: p.tur, ornekTablo: p.ornekTablo, ad: p.ad, spec: p.spec, alanlar: p.alanlar, yontem: p.yontem, araclar: p.araclar, aracSabit: p.aracSabit, ikiliTur: p.ikiliTur, archQ: p.archQ, garchP: p.garchP, kov: p.kov, orneklem: p.orneklem, ayar: p.ayar, chow: p.chow, gorunum: p.gorunum, het: p.het, adlar: p.adlar, waldMetin: p.wald && p.wald.metin, kok: p.kok && { test: p.kok.test, derece: p.kok.derece, reg: p.kok.reg } })),
      }));
    } catch (e) { /* tarayıcı izin vermiyorsa oturum tutulmaz */ }
  }
  async function geriYukle() {
    if (TARAYICI) { try { sessionStorage.removeItem('ekonometri8'); } catch (e) { /* yok say */ } return; }  // işçinin belleği her açılışta boş
    let k = null;
    try { k = JSON.parse(sessionStorage.getItem('ekonometri8') || 'null'); } catch (e) { k = null; }
    if (!k || !k.veri_id) return;
    try { durum.veri = await istek('/api/veri/' + encodeURIComponent(k.veri_id)); } catch (e) {
      durum.komut.ileti = 'Önceki oturumun verisi sunucuda yok (uygulama yeniden başlamış olabilir). Veriyi yeniden aç.'; durum.komut.hata = true;
      try { sessionStorage.removeItem('ekonometri8'); } catch (e2) { /* yok say */ }
      return;
    }
    durum.secim = (k.secim || []).filter(seriVar);
    durum.sayac = k.sayac || 0;
    for (const q of k.pencereler || []) {
      const p = Object.assign(yeniPencere(q.tur, q), { id: q.id });
      if (q.waldMetin) p.wald.metin = q.waldMetin;
      if (q.kok) Object.assign(p.kok, q.kok);
      if (p.tur === 'denklem') { try { await denklemCalistir(p); } catch (e) { continue; } }
      durum.pencereler.push(p);
    }
    durum.aktif = durum.pencereler.some((p) => p.id === k.aktif) ? k.aktif : (durum.pencereler[0] || {}).id || null;
  }

  // ---------------------------------------------------------------- yardımcılar
  const sayisalSutunlar = () => (durum.veri ? durum.veri.sutunlar.filter((c) => c.tur === 'sayı') : []);
  function seriVar(ad) { return sayisalSutunlar().some((c) => c.ad === ad); }
  function seriBilgi(ad) { return sayisalSutunlar().find((c) => c.ad === ad); }
  const aktifPencere = () => durum.pencereler.find((p) => p.id === durum.aktif) || null;
  function yeniPencere(tur, o) {
    durum.sayac += 1;
    const p = { id: 'p' + durum.sayac, tur, alanlar: o.alanlar || {}, raporlar: {}, ad: (o && o.ad) || 'UNTITLED', gorunum: (o && o.gorunum) || null };
    if (tur === 'denklem') Object.assign(p, { spec: o.spec, yontem: o.yontem || 'ls', araclar: o.araclar || '', aracSabit: o.aracSabit !== false, ikiliTur: o.ikiliTur || 'probit', archQ: o.archQ || 1, garchP: o.garchP === undefined ? 1 : o.garchP, kov: o.kov || 'ols', orneklem: o.orneklem || '', ayar: Object.assign({ bg: 2, arch: 1, reset: 1 }, o.ayar || {}), chow: o.chow === undefined ? null : o.chow, het: o.het || 'bpg', gorunum: p.gorunum || 'cikti', sonuc: null, halka: null, wald: { metin: '', sonuc: null, hata: null } });
    if (tur === 'seri' || tur === 'grup') Object.assign(p, { adlar: o.adlar, ornekTablo: o.ornekTablo, veri: null, gorunum: p.gorunum || 'tablo', kok: { test: 'adf', derece: 0, reg: 'c', sonuc: null, hata: null } });
    if (tur === 'panel' || tur === 'ardl') p.spec = o.spec || '';
    return p;
  }
  function pencereyeGit() {
    const alan = $('pencere');
    if (window.innerWidth < 900) alan.scrollIntoView({ block: 'start' });
    else window.scrollTo(0, 0);
  }
  function pencereEkle(p) {
    durum.pencereler.push(p);
    while (durum.pencereler.length > 8) durum.pencereler.shift();
    durum.aktif = p.id;
  }
  function ileti(metin, hata) { durum.komut.ileti = metin; durum.komut.hata = !!hata; }
  function veriyiTazele(v) {
    durum.veri = v;
    durum.secim = durum.secim.filter(seriVar);
    durum.pencereler.forEach((p) => { if (p.tur === 'seri' || p.tur === 'grup') { p.veri = null; p.raporlar = {}; p.kok.sonuc = null; } });
    durum.pencereler = durum.pencereler.filter((p) => !(p.tur === 'seri' || p.tur === 'grup') || p.adlar.every(seriVar));
    if (!durum.pencereler.some((p) => p.id === durum.aktif)) durum.aktif = (durum.pencereler[durum.pencereler.length - 1] || {}).id || null;
  }

  // ================================================================ çizim
  function ciz() {
    $('komut').placeholder = !durum.veri ? 'Önce veri aç, ardından komut yaz' : durum.veri.panel ? 'Panel tahmini için Panel düğmesini kullan' : 'Komut: ls ' + ornekSpec();
    $('dosya-adi').textContent = durum.veri ? durum.veri.ad : '';
    document.body.classList.toggle('baslangic', !durum.veri);
    const yukseklik = $('wf').scrollTop, liste = $('wf').querySelector('.wf-liste')?.scrollTop || 0;
    const ayniVeri = durum.veri && $('wf').dataset.veri === durum.veri.veri_id;
    $('wf').dataset.veri = durum.veri?.veri_id || '';
    const wf = $('wf');
    if (!ayniVeri) wf.classList.toggle('wf-kapali', !!aktifPencere()?.ornekTablo);
    if (!durum.pencereler.length) wf.classList.remove('wf-kapali');
    wf.innerHTML = (durum.veri ? `<button type="button" class="wf-ac" data-e="wf-ac" aria-expanded="${!wf.classList.contains('wf-kapali')}">Seriler ve işlemler (Workfile)</button>` : '') + wfHtml();
    if (ayniVeri) {
      $('wf').scrollTop = yukseklik;
      $('wf').querySelector('.wf-liste').scrollTop = liste;
    }
    pencereCiz();
    diyalogCiz();
    const il = $('komut-ileti');
    il.textContent = durum.komut.ileti || '';
    il.classList.toggle('hata-ileti', durum.komut.hata);
    kaydet();
  }

  // ---------------------------------------------------------------- workfile paneli
  const SERI_IKON = '<svg class="ikon" viewBox="0 0 16 16" aria-hidden="true"><rect x="1.5" y="1.5" width="13" height="13" rx="1.5"/><polyline points="4,11 7,6 9.5,9 12,4.5"/></svg>';
  const KATSAYI_IKON = '<svg class="ikon" viewBox="0 0 16 16" aria-hidden="true"><rect x="1.5" y="1.5" width="13" height="13" rx="1.5"/><text x="8" y="11.6" text-anchor="middle">β</text></svg>';
  function secimMetni() {
    const [ilk, ...diger] = durum.secim;
    if (!ilk) return '<p class="mono wf-ipucu">Önce bağımlı seriyi, ardından açıklayıcıları seçip Denklem’e bas.</p>';
    const adlar = diger.map(ad => esc(evAd(ad))).join(' · ');
    return `<p class="wf-secim"><span>Bağımlı <b>${esc(evAd(ilk))}</b><br>${adlar ? 'Açıklayıcı ' + adlar : 'Şimdi açıklayıcıları seç.'}</span>
      <button type="button" class="baglanti" data-e="secim-temizle">Temizle</button></p>`;
  }
  function secimiGuncelle() {
    const wf = $('wf'), n = durum.secim.length;
    wf.querySelector('[data-e="ac-seri"]').disabled = n !== 1;
    wf.querySelector('[data-e="ac-grup"]').disabled = !n;
    wf.querySelector('.wf-durum').innerHTML = secimMetni();
    const sira = new Map(durum.secim.map((ad, i) => [ad, i + 1]));
    for (const el of wf.querySelectorAll('.wf-oge[data-ad]')) {
      const no = sira.get(el.dataset.ad);
      let rozet = el.querySelector('.sira');
      if (!no && !rozet) continue;
      el.classList.toggle('secili', !!no);
      el.setAttribute('aria-pressed', String(!!no));
      if (!no) { rozet.remove(); continue; }
      if (!rozet) {
        rozet = document.createElement('span');
        rozet.className = 'sira';
        el.append(rozet);
      }
      rozet.textContent = no;
      rozet.setAttribute('aria-label', `${no}. seçilen`);
    }
    kaydet();
  }
  function wfHtml() {
    const v = durum.veri;
    if (!v) {
      return `<div class="wf-bas"><h2 class="wf-ad">Workfile yok</h2><p class="mono">Örnek veri aç ya da Excel/CSV dosyanı yükle. Seriler burada listelenir.</p></div>`;
    }
    const sec = durum.secim, n = sec.length;
    const ogeler = sayisalSutunlar().map((c) => ({ ad: c.ad, c }));
    ogeler.push({ ad: 'c', katsayi: true });
    ogeler.sort((a, b) => a.ad.localeCompare(b.ad, 'tr', { sensitivity: 'base' }));
    const liste = ogeler.map((o) => {
      if (o.katsayi) return `<li><button type="button" class="wf-oge" data-e="ac-c" title="Katsayı vektörü (son denklem)">${KATSAYI_IKON}<span class="wf-isim">c</span><span class="wf-not">katsayılar</span></button></li>`;
      const i = sec.indexOf(o.ad), kim = o.c.rol === 'kimlik', donem = o.c.rol === 'donem';
      const not = kim ? 'gözlem no' : donem ? 'dönem' : o.c.turetilmis ? (o.c.turetilmis.islev === 'resid' ? 'son artık' : (o.c.turetilmis.ifade || '')) : '';
      return `<li><button type="button" class="wf-oge${kim || donem ? ' soluk' : ''}${i >= 0 ? ' secili' : ''}" data-e="sec" data-ad="${esc(o.ad)}" aria-pressed="${i >= 0}"
        title="${kim ? 'Gözlem numarası: modele girmez' : 'Seçmek için dokun, açmak için çift tıkla'}">${SERI_IKON}<span class="wf-isim">${esc(o.ad)}</span>${not ? `<span class="wf-not">${esc(not)}</span>` : ''}${i >= 0 ? `<span class="sira" aria-label="${i + 1}. seçilen">${i + 1}</span>` : ''}</button></li>`;
    }).join('');
    const ornk = `${v.orneklem_metin} — ${v.secili} obs`;
    const sayfa = v.sayfalar && v.sayfalar.length > 1 ? `<div class="alan wf-sayfa"><label for="sayfa-sec">Sayfa</label><select id="sayfa-sec" data-d="sayfa">${v.sayfalar.map((s) => `<option${s === v.sayfa ? ' selected' : ''}>${esc(s)}</option>`).join('')}</select></div>` : '';
    const belirsiz = Object.entries(v.belirsiz || {}).map(([c, b]) => { const mod = (v.ayirici || {})[c] || b.varsayilan; return `<div class="alan wf-sayfa"><label for="ay-${esc(c)}">${esc(c)}: “${esc(b.ornek)}”</label><select id="ay-${esc(c)}" data-d="ayirici" data-sutun="${esc(c)}"><option value="tr"${mod === 'tr' ? ' selected' : ''}>Türkçe: ${esc(b.tr)}</option><option value="en"${mod === 'en' ? ' selected' : ''}>İngilizce: ${esc(b.en)}</option></select></div>`; }).join('');
    return `<div class="wf-bas"><h2 class="wf-ad" title="${esc(v.ad)}">Workfile · ${esc(v.ad.replace(/\.(xlsx|xlsm|csv)$/i, ''))}</h2>
        <dl class="wf-bilgi">${v.panel ? `<div><dt>Panel</dt><dd>${esc(v.panel.kimlik)} × ${esc(v.panel.donem)}</dd></div>` : ''}<div><dt>Range</dt><dd>${esc(v.aralik[0])} ${esc(v.aralik[1])} — ${v.toplam} obs</dd></div><div><dt>Sample</dt><dd>${esc(ornk)}</dd></div></dl></div>
      <div class="wf-arac">
        <button type="button" class="dugme ana" data-e="dy-denklem" title="Seçili serilerle Equation Estimation penceresini aç">Denklem</button>
        <button type="button" class="dugme ince" data-e="ac-grup"${n ? '' : ' disabled'} title="Seçili serileri grup olarak aç">Grup</button>
        <button type="button" class="dugme ince" data-e="ac-seri"${n === 1 ? '' : ' disabled'} title="Tek seri seçiliyken açar">Seri</button>
        ${!v.panel && v.yapi !== 'kesit' ? '<button type="button" class="dugme ince" data-e="ardl-ac" title="Kısa ve uzun dönem ilişkilerini incele">ARDL</button>' : ''}
        <button type="button" class="dugme ince" data-e="panel-ac">Panel</button>
        <button type="button" class="dugme ince" data-e="dy-genr" title="Yeni seri üret (series)">Genr</button>
        <button type="button" class="dugme ince" data-e="dy-sample" title="Örneklemi ayarla (smpl)">Sample</button>
        <button type="button" class="dugme ince" data-e="dy-veri">Veri aç</button>
        <button type="button" class="dugme ince" data-e="excel" title="Bu sayfanın tüm satırlarını ve üretilmiş serileri yeni bir Excel dosyasına kaydet">Excel indir</button>
      </div>
      <div class="wf-durum" aria-live="polite">${secimMetni()}</div>
      <ul class="wf-liste" aria-label="Workfile nesneleri">${liste}</ul>
      ${sayfa}${belirsiz}
      ${v.not ? `<p class="mono wf-kaynak">${esc(v.not)}</p>` : ''}`;
  }

  // ---------------------------------------------------------------- pencereler
  let evMetinler = [];
  function yatayGoster(el) {
    if (!el) return;
    const alan = el.closest('.sekmeler, ul');
    if (alan.scrollWidth <= alan.clientWidth) return;
    const a = alan.getBoundingClientRect(), b = el.getBoundingClientRect();
    if (b.left < a.left || b.width > a.width) alan.scrollLeft += b.left - a.left;
    else if (b.right > a.right) alan.scrollLeft += b.right - a.right;
  }
  function okGuncelle(ul) {
    const oklar = ul.closest('nav').querySelectorAll('.gor-oklar button');
    oklar[0].disabled = ul.scrollLeft <= 1;
    oklar[1].disabled = ul.scrollLeft + ul.clientWidth >= ul.scrollWidth - 1;
  }
  function gezinmeDuzeni() {
    const kok = $('pencere');
    const nav = kok.querySelector('.gorunumler');
    if (nav) {
      const ul = nav.querySelector('ul');
      nav.classList.toggle('tasan', ul.scrollWidth > ul.clientWidth + 1);
    }
    yatayGoster(kok.querySelector('.gor.etkin'));
    yatayGoster(kok.querySelector('.sekme.etkin'));
    if (nav) okGuncelle(nav.querySelector('ul'));
    for (const kutu of kok.querySelectorAll('.ev-kart')) {
      let tasma = false;
      for (const alan of kutu.querySelectorAll('.kaydir')) {
        const genis = alan.scrollWidth > alan.clientWidth + 1;
        if (genis) tasma = true;
        if (alan.closest('.veri-tablosu')) continue; // Tab tuşu doğrudan etkin hücreye gider.
        if (genis || alan.scrollHeight > alan.clientHeight + 1) alan.tabIndex = 0;
        else alan.removeAttribute('tabindex');
      }
      kutu.classList.toggle('genis-tablo', tasma);
    }
  }
  let sonGenislik;
  const boyutIzle = new ResizeObserver(([girdi]) => {
    if (sonGenislik !== girdi.contentRect.width) gezinmeDuzeni();
    sonGenislik = girdi.contentRect.width;
  });
  boyutIzle.observe($('pencere'));
  document.fonts?.ready.then(gezinmeDuzeni);
  function pencereCiz() {
    evMetinler = [];
    const kok = $('pencere');
    if(masaKapat){
      masaKapat();masaKapat=null;
      if(durum.veri){$('icerik').classList.add('enter-work');setTimeout(()=>$('icerik').classList.remove('enter-work'),470)}
    }
    if (!durum.veri) {
      delete kok.dataset.aktif;
      kok.innerHTML = veriAcHtml(true);
      masaKapat=Studio.mount(kok.querySelector('.gallery'),document.querySelector('.kilavuz').href);
      if (TARAYICI) motorDurumu($('isci-durum').textContent);
      ornekleriDoldur();
      return;
    }
    const p = aktifPencere();
    const sekmeler = durum.pencereler.length ? `<div class="sekmeler" role="tablist" aria-label="Açık pencereler">${durum.pencereler.map((q) => `<div class="sekme${q.id === durum.aktif ? ' etkin' : ''}"><button type="button" role="tab" aria-selected="${q.id === durum.aktif}" data-e="pen-sec" data-id="${q.id}">${esc(pencereBasligi(q))}</button><button type="button" class="kapat" data-e="pen-kapat" data-id="${q.id}" aria-label="${esc(pencereBasligi(q))} penceresini kapat">×</button></div>`).join('')}</div>` : '';
    let govde;
    if (!p && durum.veri.panel) govde = '<div class="bos"><h2>Panel veri</h2><p>Kesit ve dönem sütunları tanımlı. Soldan <b>Panel</b> seçerek sabit etkiler, rassal etkiler ve Hausman testine ulaş.</p></div>';
    else if (!p) govde = `<div class="bos"><h2>Pencere yok</h2><p>Soldaki listeden serilere sırayla dokun (ilk seçtiğin bağımlı olur) ve <b>Denklem</b>'e bas. Ya da yukarıdaki komut satırına yaz: <code>ls ${esc(ornekSpec())}</code></p></div>`;
    else if (p.tur === 'denklem') govde = denklemPenceresi(p);
    else if (p.tur === 'seri' || p.tur === 'grup') govde = seriPenceresi(p);
    else if (p.tur === 'ardl') govde = ardlPenceresi(p);
    else if (p.tur === 'panel') govde = panelPenceresi(p);
    else govde = katsayiPenceresi();
    const onceki = kok.querySelector('.sekmeler')?.scrollLeft || 0;
    const menu = kok.querySelector('.gorunumler ul')?.scrollLeft || 0;
    const ayni = kok.dataset.aktif === p?.id;
    kok.dataset.aktif = p?.id || '';
    kok.innerHTML = sekmeler + `<div class="pen-govde">${govde}</div>`;
    const tablo = kok.querySelector('.veri-tablosu');
    if (tablo) tabloyuBagla(tablo, p.veri);
    kok.querySelectorAll('form[data-f="analiz"]:has(button:disabled) input, form[data-f="analiz"]:has(button:disabled) select').forEach(el => { el.disabled = true; });
    const serit = kok.querySelector('.sekmeler');
    if (serit) serit.scrollLeft = onceki;
    const liste = kok.querySelector('.gorunumler ul');
    if (liste) {
      if (ayni) liste.scrollLeft = menu;
      liste.addEventListener('scroll', () => okGuncelle(liste), { passive: true });
    }
    gezinmeDuzeni();
    if (p && (p.tur === 'seri' || p.tur === 'grup') && !p.veri && !p.yukleniyor) seriVerisiAl(p);
  }
  function pencereBasligi(p) {
    if (p.ornekTablo) return 'Veri tablosu';
    return { ardl: '', panel: '', denklem: 'Equation: ', seri: 'Series: ', grup: 'Group: ', katsayi: 'Coef: ' }[p.tur] + (p.tur === 'seri' ? evAd(p.adlar[0]) : p.tur === 'katsayi' ? 'C' : p.ad);
  }
  function ornekSpec() {
    if (durum.veri.ornek && seriVar('GETIRI')) return 'getiri c piyasa';
    if (durum.veri.ornek && seriVar('wage')) return 'log(wage) c educ exper exper^2';
    const s = sayisalSutunlar().filter((c) => c.rol === 'degisken' && !c.turetilmis).map((c) => c.ad);
    return s.length >= 2 ? `${s[0]} c ${s.slice(1, 3).join(' ')}` : 'y c x';
  }

  // ---- EViews kartı: bloklar {ust:[satır]}, {kat:[[5]]}, {iki:[[4]]}, {tablo:{bas:[], satir:[[]]}}
  function evKart(baslik, bloklar) {
    const tablo = (b) => b.kat ? { bas: ['Variable', 'Coefficient', 'Std. Error', 't-Statistic', 'Prob.'], satir: b.kat } : b.tablo;
    const no = evMetinler.push(bloklar.map((b) => b.ust ? b.ust.join('\n')
      : (b.kat || b.tablo) ? [...(tablo(b).bas0 ? [tablo(b).bas0.join('\t')] : []), tablo(b).bas.join('\t'), ...(tablo(b).kopya || tablo(b).satir).map((r) => r.join('\t'))].join('\n')
      : b.iki.map((r) => r.filter((h, k) => k < 2 || h !== '').join('\t')).join('\n')).join('\n\n')) - 1;
    const govde = bloklar.map((b) => b.ust ? `<div class="ev-ust">${b.ust.map((l) => `<div>${l === '' ? '&nbsp;' : esc(l)}</div>`).join('')}</div>`
      : (b.kat || b.tablo) ? `<div class="kaydir"><table class="ev-tablo"><thead>${tablo(b).bas0 ? `<tr>${tablo(b).bas0.map((h) => `<th>${esc(h)}</th>`).join('')}</tr>` : ''}<tr>${tablo(b).bas.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${tablo(b).satir.map((r) => `<tr>${r.map((h) => `<td>${esc(h)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
      : `<div class="kaydir"><table class="ev-tablo ev-alt"><tbody>${b.iki.map((r) => `<tr>${r.map((h) => `<td>${esc(h)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`).join('');
    return `<section class="ev-kart" aria-label="${esc(baslik)}"><div class="ev-bas"><span class="mono">${esc(baslik)}</span><span class="yatay-ipucu mono">↔ Yana kaydır</span><button type="button" class="baglanti" data-e="evkopya" data-no="${no}">Kopyala</button></div>${govde}</section>`;
  }

  // ================================================================ Equation
  const GORUNUMLER = [
    { k: 'temsil', ad: 'Representations' },
    { k: 'cikti', ad: 'Estimation Output' },
    { k: 'afr', ad: 'Actual, Fitted, Residual Table' },
    { k: 'forecast', ad: 'Forecast', ls: true },
    { k: 'kvar', ad: 'Conditional Variance', arch: true },
    { grup: 'Coefficient Diagnostics' },
    { k: 'testadd', ad: 'Omitted Variables Test', ls: true },
    { k: 'testdrop', ad: 'Redundant Variables Test', ls: true },
    { k: 'wald', ad: 'Wald Test' },
    { k: 'ga', ad: 'Confidence Intervals' },
    { k: 'vif', ad: 'Variance Inflation Factors', ls: true },
    { grup: 'Residual Diagnostics' },
    { k: 'korelo', ad: 'Correlogram – Q-statistics', zaman: true },
    { k: 'normal', ad: 'Histogram – Normality Test' },
    { k: 'bg', ad: 'Serial Correlation LM Test', zaman: true, ls: true },
    { k: 'het', ad: 'Heteroskedasticity Tests', ls: true },
    { grup: 'Stability Diagnostics' },
    { k: 'chow', ad: 'Chow Breakpoint Test', zaman: true, ls: true },
    { k: 'reset', ad: 'Ramsey RESET Test', ls: true },
  ];
  // yöntemde bulunan görünümler (TSLS'te OLS'ye özgü testler yok); boş kalan grup başlıkları düşer
  function gorunumListesi(s) {
    const IZIN = { arma: ['cikti', 'afr', 'wald', 'ga', 'korelo', 'normal'], binary: ['cikti', 'afr', 'wald', 'ga'], arch: ['temsil', 'cikti', 'afr', 'kvar', 'wald', 'ga'] };  // OLS artık testleri ve VIF yok
    const g = GORUNUMLER.filter((x) => x.grup || (IZIN[s.yontem] ? IZIN[s.yontem].includes(x.k) : !(x.ls || x.arch) || (x.arch ? false : s.yontem !== 'tsls')));  // LS'te s.yontem görünen ad
    return g.filter((x, i) => !x.grup || (g[i + 1] && !g[i + 1].grup));
  }
  function gorunumMenusu(liste) {
    return `<nav class="gorunumler" aria-label="View"><div class="gor-ust"><p class="et" lang="en">View</p>
      <div class="gor-oklar"><button type="button" data-e="gor-kaydir" data-yon="-1" aria-label="Önceki görünümler">‹</button>
      <button type="button" data-e="gor-kaydir" data-yon="1" aria-label="Sonraki görünümler">›</button></div></div><ul>${liste}</ul></nav>`;
  }
  // Yalnız aynı tahminler hâlâ açıksa karşılaştır. Estimate yeni bir sonuç üretir.
  function dersCifti(p) {
    const c = p.karsilastirma;
    if (!c) return null;
    const ilk = durum.pencereler.find(q => q.sonuc === c.ilk);
    const son = durum.pencereler.find(q => q.sonuc === c.son);
    return ilk && son ? { ilk, son } : null;
  }
  function karsilastirmaHtml(c) {
    if (!c) return '';
    const a = c.ilk.sonuc, b = c.son.sonuc;
    const satir = (ad, k, n) => `<div><dt>${ad}</dt><dd>${f(a.ozet[k],n)} <span>→</span> <b>${f(b.ozet[k],n)}</b></dd></div>`;
    return `<section class="model-farki" aria-label="OLS modellerinin karşılaştırması">
      <div><strong>Gelir → Gelir ve faiz</strong><small>Aynı ${b.gozlem} gözlem</small></div>
      <dl>${satir('R²','r2',4)}${satir('Düzeltilmiş R²','r2_duz',4)}${satir('Artık kareleri toplamı','ssr',2)}</dl>
    </section>`;
  }
  function denklemPenceresi(p) {
    const s = p.sonuc;
    if (!s) return `<p class="mono">${p.bekle ? 'Tahmin ediliyor…' : esc(p.hata || '')}</p>`;
    const cift = dersCifti(p);
    const filmOrnegi = p.ad === 'OLS1' && p.yontem === 'ls' && p.spec.toLowerCase() === 'tuketim c gelir' && durum.veri.ornek && seriVar('FAIZ');
    const faizDugmesi = filmOrnegi && !cift
      ? `<button type="button" class="dugme ana" data-e="faiz-ekle"${p.karsilastiriliyor ? ' disabled' : ''}>${p.karsilastiriliyor ? 'Hesaplanıyor…' : 'Faizi ekle'}</button>`
      : '';
    const kesit = s.veri_turu === 'kesit';
    const liste = gorunumListesi(s).map((g) => g.grup ? `<li class="gor-grup" lang="en">${esc(g.grup)}</li>`
      : `<li><button type="button" class="gor${p.gorunum === g.k ? ' etkin' : ''}${g.zaman && kesit ? ' soluk' : ''}" data-e="gor" data-k="${g.k}"${p.gorunum === g.k ? ' aria-current="true"' : ''}>${esc(g.ad)}</button></li>`).join('');
    return `<div class="pen-bas"><div><p class="ust-yazi">Equation: ${esc(p.ad)} · Workfile: ${esc(evAd(s.veri_adi.replace(/\.(xlsx|xlsm|csv)$/i, '')))}</p>
        <h1 class="pen-baslik">${esc(s.komut.toUpperCase())}</h1></div>
        <div class="arac">${faizDugmesi}<button type="button" class="dugme ince" data-e="dy-estimate">Estimate</button><button type="button" class="baglanti" data-e="yazdir">Yazdır</button></div></div>
      ${p.hata ? `<p class="hata" role="alert">${esc(p.hata)}</p>` : ''}
      ${p.gorunum === 'cikti' ? karsilastirmaHtml(cift) : ''}
      <div class="denk-izgara">
        ${gorunumMenusu(liste)}
        <div class="gor-icerik">${p.bekle ? '<p class="mono bekle">Yeniden hesaplanıyor…</p>' : ''}${gorunumHtml(p)}</div>
        <aside class="halka-kutu" aria-label="Model sağlığı"><h2 class="et">Model sağlığı</h2>${s.saglik.toplam ? saglik(s, p) : (s.yontem === 'arch' ? '<p class="mono">ARCH/GARCH’ta OLS artık testleri bu tabloda yok. Oynaklığın kalıcılığı için RESID(-1)^2 ve GARCH(-1) katsayılarının toplamına bak: 1’e yakınsa şoklar uzun sürer.</p>' : '<p class="mono">Logit/Probit’te EViews’teki OLS artık testleri (seri korelasyon, değişen varyans, normallik) yok. Modelin genel anlamlılığı için Estimation Output’taki LR statistic ve Prob(LR statistic) satırına bak.</p>')}</aside>
      </div>`;
  }

  function orneklemSatiri(s) {
    const m = s.orneklem_metin || '';
    const i = m.toLowerCase().indexOf(' if ');
    if (i >= 0) return `Sample: ${m.slice(0, i)} IF ${m.slice(i + 4).toUpperCase()}`;
    if (s.cikarilan > 0) return `Sample (adjusted): ${s.orneklem[0]} ${s.orneklem[1]}`;
    return `Sample: ${m || s.orneklem[0] + ' ' + s.orneklem[1]}`;
  }
  function evUstSatirlari(s, bagimli, gozlem, yontemsiz) {
    const z = s.zaman || {};
    const sat = [`Date: ${z.tarih || ''}   Time: ${z.saat || ''}`, orneklemSatiri(s), `Included observations: ${gozlem}${s.cikarilan > 0 ? ' after adjustments' : ''}`];
    return yontemsiz ? sat : [`Dependent Variable: ${bagimli}`, 'Method: Least Squares', ...sat];
  }
  const evKatSatirlari = (kats) => kats.map((k) => [evAd(k.ad), fEv(k.katsayi), fEv(k.se), fEv(k.t), fEv(k.p, 4)]);
  function evAltSatirlari(o) {
    const alt = [
      ['R-squared', fEv(o.r2), 'Mean dependent var', fEv(o.ort_y)],
      ['Adjusted R-squared', fEv(o.r2_duz), 'S.D. dependent var', fEv(o.sd_y)],
      ['S.E. of regression', fEv(o.ser), 'Akaike info criterion', fEv(o.aic)],
      ['Sum squared resid', fEv(o.ssr), 'Schwarz criterion', fEv(o.sc)],
      ['Log likelihood', fEv(o.ll), 'Hannan-Quinn criter.', fEv(o.hq)],
      ['F-statistic', fEv(o.f), 'Durbin-Watson stat', fEv(o.dw)],
    ];
    if (o.wald_f !== null && o.wald_f !== undefined) {
      alt.push(['Prob(F-statistic)', fEv(o.f_p, 6), 'Wald F-statistic', fEv(o.wald_f)]);
      alt.push(['Prob(Wald F-statistic)', fEv(o.wald_f_p, 6), '', '']);
    } else alt.push(['Prob(F-statistic)', fEv(o.f_p, 6), '', '']);
    return alt;
  }
  function tahminCiktisi(s, baslik = 'Estimation Output') {
    if (s.yontem === 'tsls') return tslsCiktisi(s);
    if (s.yontem === 'binary') return ikiliCiktisi(s);
    if (s.yontem === 'arch') return archCiktisi(s);
    const ust = evUstSatirlari(s, evAd(s.bagimli), s.gozlem);
    if (s.yontem === 'arma') {
      ust[1] = 'Method: ARMA Maximum Likelihood (L-BFGS)';
      ust.push(`Convergence achieved after ${s.iterasyon} iterations`, 'Coefficient covariance computed using outer product of gradients');
      const alt = evAltSatirlari(s.ozet);
      if (!s.sabit) { alt[5][0] = alt[5][1] = ''; alt.pop(); }
      const kok = [];
      if (s.ar_kok.length) kok.push('Inverted AR Roots       ' + s.ar_kok.join('    '));
      if (s.ma_kok.length) kok.push('Inverted MA Roots       ' + s.ma_kok.join('    '));
      return evKart(baslik, [{ ust }, { kat: evKatSatirlari(s.katsayilar) }, { iki: alt }, { ust: kok }]);
    }
    if (s.kovaryans === 'nw') ust.push(`HAC standard errors & covariance (Bartlett kernel, Newey-West fixed bandwidth = ${(s.nw_bant + 1).toFixed(4)})`);
    if (s.kovaryans === 'white') ust.push('White-Hinkley (HC1) heteroskedasticity consistent standard errors and covariance');
    const alt = evAltSatirlari(s.ozet);
    return evKart(baslik, [{ ust }, { kat: evKatSatirlari(s.katsayilar) }, { iki: s.sabit === false ? alt.filter((r) => !/^(F-statistic|Prob\(F)/.test(r[0])) : alt }]);
  }
  // Binary Probit/Logit (Users Guide II s. 365): z-Statistic, McFadden R², LR statistic, Obs with Dep=0/1
  function ikiliCiktisi(s) {
    const ust = evUstSatirlari(s, evAd(s.bagimli), s.gozlem);
    ust[1] = `Method: ML - Binary ${s.binary_tur === 'logit' ? 'Logit' : 'Probit'} (Newton-Raphson / Marquardt steps)`;
    ust.push(`Convergence achieved after ${s.yinelem} iterations`, 'Coefficient covariance computed using observed Hessian');
    const o = s.ozet, na = (x, n) => (x === null || x === undefined ? 'NA' : fEv(x, n));
    const alt = [
      ['McFadden R-squared', na(o.mcfadden), 'Mean dependent var', fEv(o.ort_y)],
      ['S.D. dependent var', fEv(o.sd_y), 'S.E. of regression', fEv(o.ser)],
      ['Akaike info criterion', fEv(o.aic), 'Sum squared resid', fEv(o.ssr)],
      ['Schwarz criterion', fEv(o.sc), 'Log likelihood', fEv(o.ll)],
      ['Hannan-Quinn criter.', fEv(o.hq), 'Restr. log likelihood', na(o.ll_r)],
      ['LR statistic', na(o.lr), 'Avg. log likelihood', fEv(o.ll_ort)],
      ['Prob(LR statistic)', na(o.lr_p, 6), '', ''],
    ];
    const dep = [['Obs with Dep=0', String(o.dep0), 'Total obs', String(s.gozlem)], ['Obs with Dep=1', String(o.dep1), '', '']];
    const kat = { tablo: { bas: ['Variable', 'Coefficient', 'Std. Error', 'z-Statistic', 'Prob.'], satir: evKatSatirlari(s.katsayilar) } };
    return evKart('Estimation Output', [{ ust }, kat, { iki: alt }, { iki: dep }]);
  }
  // ARCH/GARCH (Users Guide II s. 272): ortalama denklemi + Variance Equation bloğu, z-Statistic
  function archCiktisi(s) {
    const ust = evUstSatirlari(s, evAd(s.bagimli), s.gozlem);
    ust[1] = 'Method: ML ARCH - Normal distribution (BFGS / Marquardt steps)';
    ust.push(`Convergence achieved after ${s.yinelem} iterations`, 'Coefficient covariance computed using outer product of gradients',
      'Presample variance: backcast (parameter = 0.7)', s.varyans_denklemi);
    const satir = [...evKatSatirlari(s.katsayilar), ['', '', 'Variance Equation', '', ''], ...evKatSatirlari(s.varyans_katsayilar)];
    const o = s.ozet;
    const alt = [
      ['R-squared', fEv(o.r2), 'Mean dependent var', fEv(o.ort_y)],
      ['Adjusted R-squared', fEv(o.r2_duz), 'S.D. dependent var', fEv(o.sd_y)],
      ['S.E. of regression', fEv(o.ser), 'Akaike info criterion', fEv(o.aic)],
      ['Sum squared resid', fEv(o.ssr), 'Schwarz criterion', fEv(o.sc)],
      ['Log likelihood', fEv(o.ll), 'Hannan-Quinn criter.', fEv(o.hq)],
      ['Durbin-Watson stat', fEv(o.dw), '', ''],
    ];
    return evKart('Estimation Output', [{ ust }, { tablo: { bas: ['Variable', 'Coefficient', 'Std. Error', 'z-Statistic', 'Prob.'], satir } }, { iki: alt }])
      + '<p class="mono">GARCH sayısal en çoklamayla bulunur; EViews’le son basamaklarda küçük farklar olabilir.</p>';
  }
  // TSLS (Users Guide II s. 92): başlıkta araç listesi, altta Second-Stage SSR, Instrument rank, J-statistic
  function tslsCiktisi(s) {
    const ust = evUstSatirlari(s, evAd(s.bagimli), s.gozlem);
    ust[1] = 'Method: Two-Stage Least Squares';
    if (s.kovaryans === 'white') ust.push('White heteroskedasticity-consistent standard errors & covariance');
    if (s.kovaryans === 'nw') ust.push(`HAC standard errors & covariance (Bartlett kernel, Newey-West fixed bandwidth = ${(s.nw_bant + 1).toFixed(4)})`);
    ust.push(`Instrument specification: ${evAd(s.arac_metin)}`);
    if (s.sabit_eklendi) ust.push('Constant added to instrument list');
    const o = s.ozet;
    const alt = [
      ['R-squared', fEv(o.r2), 'Mean dependent var', fEv(o.ort_y)],
      ['Adjusted R-squared', fEv(o.r2_duz), 'S.D. dependent var', fEv(o.sd_y)],
      ['S.E. of regression', fEv(o.ser), 'Sum squared resid', fEv(o.ssr)],
    ];
    if (o.f !== null && o.f !== undefined) {
      alt.push(['F-statistic', fEv(o.f), 'Durbin-Watson stat', fEv(o.dw)]);
      alt.push(['Prob(F-statistic)', fEv(o.f_p, 6), 'Second-Stage SSR', fEv(o.ssr2)]);
    } else alt.push(['Durbin-Watson stat', fEv(o.dw), 'Second-Stage SSR', fEv(o.ssr2)]);
    alt.push(['Instrument rank', String(o.arac_rank), 'J-statistic', fEv(o.j)]);
    alt.push(['Prob(J-statistic)', o.j_p === null || o.j_p === undefined ? 'NA' : fEv(o.j_p, 6), '', '']);
    return evKart('Estimation Output', [{ ust }, { kat: evKatSatirlari(s.katsayilar) }, { iki: alt }]);
  }
  function temsilKarti(s) {
    const y = evAd(s.bagimli), adlar = s.katsayilar.map((k) => evAd(k.ad));
    const sayi = (x) => String(Number(x.toPrecision(12))).replace('e', 'E');
    const denk = y + ' = ' + adlar.map((a, i) => a === 'C' ? `C(${i + 1})` : `C(${i + 1})*${a}`).join(' + ');
    const yerine = y + ' = ' + s.katsayilar.map((k, i) => {
      const a = adlar[i], v = Math.abs(k.katsayi), isr = k.katsayi < 0 ? '- ' : (i ? '+ ' : '');
      return (i ? ' ' : (k.katsayi < 0 ? '-' : '')) + (i ? isr : '') + (a === 'C' ? sayi(v) : `${sayi(v)}*${a}`);
    }).join('');
    const cizgi = '=========================';
    return evKart('Representations', [{ ust: ['Estimation Command:', cizgi, s.komut.toUpperCase(), '', 'Estimation Equation:', cizgi, denk, '', 'Substituted Coefficients:', cizgi, yerine] }]);
  }
  function afrKarti(s) {
    const q = s.seri;
    return evKart('Actual, Fitted, Residual Table', [{ ust: [`Dependent Variable: ${evAd(s.bagimli)}`, orneklemSatiri(s), `Included observations: ${s.gozlem}`] },
      { tablo: { bas: ['obs', 'Actual', 'Fitted', 'Residual'], satir: q.etiket.map((e, i) => [e, fEv(q.gercek[i]), fEv(q.uydurulan[i]), fEv(q.artik[i])]) } }]);
  }
  function gaKarti(s) {
    return evKart('Coefficient Confidence Intervals', [{ ust: ['Coefficient Confidence Intervals', ...evUstSatirlari(s, '', s.gozlem, true)] },
      { tablo: { bas0: ['', '', '95% CI', ''], bas: ['Variable', 'Coefficient', 'Low', 'High'], satir: s.katsayilar.map((k) => [evAd(k.ad), fEv(k.katsayi), fEv(k.alt), fEv(k.ust)]) } }]);
  }
  function vifKarti(s) {
    return evKart('Variance Inflation Factors', [{ ust: ['Variance Inflation Factors', ...evUstSatirlari(s, '', s.gozlem, true)] },
      { tablo: { bas0: ['', 'Coefficient', 'Uncentered', 'Centered'], bas: ['Variable', 'Variance', 'VIF', 'VIF'], satir: s.katsayilar.map((k) => [evAd(k.ad), fEv(k.kat_var), fEv(k.vif_merkezsiz), k.vif === null || k.vif === undefined ? 'NA' : fEv(k.vif)]) } }]);
  }
  function koreloKarti(s) {
    const k = s.korelogram;
    return evKart('Correlogram of Residuals', [{ ust: ['Correlogram of Residuals', ...evUstSatirlari(s, '', s.gozlem, true)] },
      { tablo: { bas: ['Autocorrelation', 'Partial Correlation', '', 'AC', 'PAC', 'Q-Stat', 'Prob'],
        satir: k.gecikme.map((g, i) => [cubuk(k.ac[i]), cubuk(k.pac[i]), String(g), k.ac[i].toFixed(3), k.pac[i].toFixed(3), k.q[i].toFixed(3), k.p[i] === null ? '' : k.p[i].toFixed(3)]) } }]);
  }
  // EViews'teki AC/PAC çubukları: ortada |, sağda pozitif, solda negatif yıldızlar (her yıldız ≈ 0,125)
  function cubuk(v) {
    const n = Math.min(8, Math.round(Math.abs(v) * 8)), nb = ' ';
    const sol = (v < 0 ? '*'.repeat(n) : '').padStart(8, nb), sag = (v > 0 ? '*'.repeat(n) : '').padEnd(8, nb);
    return n === 0 ? `${nb.repeat(7)}.|.${nb.repeat(7)}` : `${sol}|${sag}`;
  }
  function testEsitlikUst(s, d) {
    const z = s.zaman || {}, ayar = d.ornek_bas !== undefined;
    const sat = ['Test Equation:', `Dependent Variable: ${d.bagimli}`, 'Method: Least Squares', `Date: ${z.tarih || ''}   Time: ${z.saat || ''}`,
      ayar ? `Sample (adjusted): ${d.ornek_bas} ${d.ornek_son}` : orneklemSatiri(s),
      `Included observations: ${d.gozlem}${ayar ? ' after adjustments' : ''}`];
    if (d.not) sat.push(d.not);
    return sat;
  }
  function testKarti(s, kod, baslik) {
    const t = s.testler.find((x) => x.kod === kod);
    if (!t) return '';
    if (t.durum === 'yok' || !t.ek || !t.ek.denklem || !t.ikinci) return `<p class="mono">${esc(t.neden || 'Bu test bu model için hesaplanamadı.')}</p>`;
    const d = t.ek.denklem, q = (t.dagilim.match(/\d+/) || [''])[0], fdf = t.ikinci.dagilim.replace(/^F|\s/g, '');
    const ust = [['F-statistic', fEv(t.ikinci.deger), `Prob. F${fdf}`, fEv(t.ikinci.p, 4)],
      ['Obs*R-squared', fEv(t.deger), `Prob. Chi-Square(${q})`, fEv(t.p, 4)]];
    if (t.ek.olcekli) ust.push(['Scaled explained SS', fEv(t.ek.olcekli.deger), `Prob. Chi-Square(${t.ek.olcekli.df})`, fEv(t.ek.olcekli.p, 4)]);
    return evKart(baslik, [{ ust: [baslik.startsWith('Heteroskedasticity') ? baslik : `${baslik}:`] }, { iki: ust }, { ust: testEsitlikUst(s, d) },
      { kat: evKatSatirlari(d.katsayilar) }, { iki: evAltSatirlari(d.ozet) }]);
  }
  function normallikKarti(s) {
    const h = s.histogram && s.histogram.ozet;
    if (!h) return '';
    const sat = [['Series: Residuals', ''], [orneklemSatiri(s).replace(/^Sample(?: \(adjusted\))?: /, 'Sample '), ''], ['Observations', String(s.gozlem)],
      ['Mean', fEv(h.ortalama)], ['Median', fEv(h.ortanca)], ['Maximum', fEv(h.en_buyuk)], ['Minimum', fEv(h.en_kucuk)],
      ['Std. Dev.', fEv(h.std)], ['Skewness', fEv(h.carpiklik)], ['Kurtosis', fEv(h.basiklik)], ['Jarque-Bera', fEv(h.jb)], ['Probability', fEv(h.jb_p, 6)]];
    return evKart('Histogram – Normality Test', [{ iki: sat }]);
  }
  function resetKarti(s, p) {
    const t = s.testler.find((x) => x.kod === 'reset');
    if (!t || t.durum === 'yok' || !t.ek || !t.ek.reset) return `<p class="mono">${esc((t && t.neden) || 'RESET bu model için hesaplanamadı.')}</p>`;
    const o = t.ek.reset, d = t.ek.denklem, n = o.df_test;
    const deger = [['', 'Value', 'df', 'Probability']];
    if (o.t !== null && o.t !== undefined) deger.push(['t-statistic', fEv(o.t), String(o.df_t), fEv(o.t_p, 4)]);
    deger.push(['F-statistic', fEv(t.deger), `(${n}, ${o.df_serbest})`, fEv(t.p, 4)]);
    deger.push(['Likelihood ratio', fEv(t.ikinci.deger), String(n), fEv(t.ikinci.p, 4)]);
    const fozet = [['F-test summary:', 'Sum of Sq.', 'df', 'Mean Squares'],
      ['Test SSR', fEv(o.test_ssr), String(o.df_test), fEv(o.test_ssr / o.df_test)],
      ['Restricted SSR', fEv(o.kisitli_ssr), String(o.df_kisitli), fEv(o.kisitli_ssr / o.df_kisitli)],
      ['Unrestricted SSR', fEv(o.serbest_ssr), String(o.df_serbest), fEv(o.serbest_ssr / o.df_serbest)],
      ['Unrestricted SSR', fEv(o.serbest_ssr), String(o.df_serbest), fEv(o.serbest_ssr / o.df_serbest)]];   // EViews bu satırı iki kez yazar (Users Guide II, Omitted Variables Test)
    const lozet = [['LR test summary:', 'Value', 'df', ''], ['Restricted LogL', fEv(o.kisitli_ll), String(o.df_kisitli), ''], ['Unrestricted LogL', fEv(o.serbest_ll), String(o.df_serbest), '']];
    return evKart('Ramsey RESET Test', [
      { ust: ['Ramsey RESET Test', `Equation: ${p.ad}`, `Specification: ${s.spec.toUpperCase()}`,
        `Omitted Variables: ${n === 1 ? 'Squares of fitted values' : 'Powers of fitted values from 2 to ' + (n + 1)}`] },
      { iki: deger }, { iki: fozet }, { iki: lozet }, { ust: ['Unrestricted Test Equation:', ...evUstSatirlari(s, evAd(s.bagimli), d.gozlem)] },
      { kat: evKatSatirlari(d.katsayilar) }, { iki: evAltSatirlari(d.ozet) }]);
  }
  function chowKarti(s) {
    const t = s.testler.find((x) => x.kod === 'chow');
    if (!t || t.durum === 'yok' || !t.ek || !t.ek.wald) return `<p class="mono">${esc((t && t.neden) || 'Chow testi bu model için hesaplanamadı.')}</p>`;
    const k = t.ek.wald.df, fdf = t.dagilim.replace(/^F|\s/g, '');
    return evKart('Chow Breakpoint Test', [
      { ust: [`Chow Breakpoint Test: ${s.seri.etiket[t.ek.nokta]}`, 'Null Hypothesis: No breaks at specified breakpoints',
        'Varying regressors: All equation variables', `Equation Sample: ${s.orneklem[0]} ${s.orneklem[1]}`] },
      { iki: [['F-statistic', fEv(t.deger), `Prob. F${fdf}`, fEv(t.p, 4)],
        ['Log likelihood ratio', fEv(t.ikinci.deger), `Prob. Chi-Square(${k})`, fEv(t.ikinci.p, 4)],
        ['Wald Statistic', fEv(t.ek.wald.deger), `Prob. Chi-Square(${k})`, fEv(t.ek.wald.p, 4)]] }]);
  }
  function waldKarti(p, w) {
    return evKart('Wald Test', [{ ust: ['Wald Test:', `Equation: ${p.ad}`] },
      { tablo: { bas: ['Test Statistic', 'Value', 'df', 'Probability'], satir: [['F-statistic', fEv(w.f), `(${w.f_df[0]}, ${w.f_df[1]})`, fEv(w.f_p, 4)], ['Chi-square', fEv(w.ki2), String(w.ki2_df), fEv(w.ki2_p, 4)]] } },
      { ust: [`Null Hypothesis: ${w.kisitlar.map((k) => k.kisit.replace(/\s+/g, '')).join(', ')}`, 'Null Hypothesis Summary:'] },
      { tablo: { bas: ['Normalized Restriction (= 0)', 'Value', 'Std. Err.'], satir: w.kisitlar.map((k) => [k.normal || k.kisit, fEv(k.deger), fEv(k.se)]) } },
      { ust: ['Restrictions are linear in coefficients.'] }]);
  }
  const sec = (ad, d, k, n, onc, en) => `<div class="alan gor-alan"><label for="g-${k}">${ad}</label><select id="g-${k}" data-d="${d}" data-k="${k}">${Array.from({ length: n - (en || 1) + 1 }, (_, i) => i + (en || 1)).map((v) => `<option${v === onc ? ' selected' : ''}>${v}</option>`).join('')}</select></div>`;
  function gorunumHtml(p) {
    const s = p.sonuc, kesit = s.veri_turu === 'kesit';
    const g = gorunumListesi(s).find((x) => x.k === p.gorunum) || GORUNUMLER[1];
    if (g.zaman && kesit) return `<div class="bos"><h2>${esc(g.ad)}</h2><p>Bu workfile kesit veri (sıra anlamsız): ${esc(g.ad)} gözlem sırasına dayandığı için hesaplanmaz.</p></div>`;
    switch (g.k) {
      case 'testadd': case 'testdrop': case 'forecast': return analizGorunumu(p);
      case 'temsil': return temsilKarti(s);
      case 'cikti': return tahminCiktisi(s);
      case 'afr': return afrKarti(s);
      case 'kvar': return evKart('Conditional Variance', [{ ust: ['GARCH: conditional variance (one-step ahead)', orneklemSatiri(s)] },
        { tablo: { bas: ['obs', 'GARCH', 'S.D.'], satir: s.seri.etiket.map((e, i) => [e, fEv(s.seri.kosullu_varyans[i]), fEv(Math.sqrt(s.seri.kosullu_varyans[i]))]) } }]);
      case 'ga': return gaKarti(s);
      case 'vif': return vifKarti(s);
      case 'korelo': return s.korelogram ? koreloKarti(s) : '<p class="mono">Korelogram hesaplanamadı.</p>';
      case 'normal': return normallikKarti(s);
      case 'bg': return `<div class="gor-ayar">${sec('Lags to include', 'ayar', 'bg', 12, p.ayar.bg)}</div>${testKarti(s, 'bg', 'Breusch-Godfrey Serial Correlation LM Test')}`;
      case 'het': {
        const turler = [['bpg', 'Breusch-Pagan-Godfrey'], ['white', 'White'], ['arch', 'ARCH']].filter(([k]) => !(kesit && k === 'arch'));
        const baslik = { bpg: 'Heteroskedasticity Test: Breusch-Pagan-Godfrey', white: 'Heteroskedasticity Test: White', arch: 'Heteroskedasticity Test: ARCH' }[p.het];
        return `<div class="gor-ayar"><div class="alan gor-alan"><label for="g-het">Test type</label><select id="g-het" data-d="het">${turler.map(([k, a]) => `<option value="${k}"${k === p.het ? ' selected' : ''}>${a}</option>`).join('')}</select></div>
          ${p.het === 'arch' ? sec('Number of lags', 'ayar', 'arch', 12, p.ayar.arch) : ''}</div>${testKarti(s, p.het, baslik)}`;
      }
      case 'chow': {
        const t = s.testler.find((x) => x.kod === 'chow'), T = s.gozlem, k = s.katsayilar.length, mevcut = t && t.ek ? t.ek.nokta : null;
        let secenek = '';
        for (let n = k + 1; n <= T - k - 1; n++) secenek += `<option value="${n}"${n === mevcut ? ' selected' : ''}>${esc(s.seri.etiket[n])}</option>`;
        return `<div class="gor-ayar"><div class="alan gor-alan"><label for="g-chow">Breakpoint</label><select id="g-chow" data-d="chow">${secenek}</select></div></div>
          ${s.chow_not ? `<p class="mono">${esc(s.chow_not)}</p>` : ''}${chowKarti(s)}`;
      }
      case 'reset': return `<div class="gor-ayar">${sec('Number of fitted terms', 'ayar', 'reset', 3, p.ayar.reset)}</div>${resetKarti(s, p)}`;
      case 'wald': {
        const adlar = s.katsayilar.map((k, i) => `C(${i + 1}) ${evAd(k.ad)}`).join(' · ');
        return `<form class="gor-ayar wald-form" data-f="wald" autocomplete="off"><div class="alan gor-alan genis"><label for="wald-kisit">Coefficient restrictions separated by commas</label>
            <input type="text" id="wald-kisit" value="${esc(p.wald.metin)}" placeholder="C(2)=0, C(3)=0" spellcheck="false"></div>
            <button type="submit" class="dugme ince">Testi çalıştır</button></form>
          <p class="mono">${esc(adlar)}</p>
          ${p.wald.hata ? `<p class="hata" role="alert">${esc(p.wald.hata)}</p>` : ''}${p.wald.sonuc ? waldKarti(p, p.wald.sonuc) : ''}`;
      }
      default: return '';
    }
  }

  // ---------------------------------------------------------------- model sağlığı (halka)
  const GRUP = {
    gecti: { ad: 'geçti', aciklama: 'Prob. 0,10 ve üstü. Test bu modelde sorun işareti bulmadı.' },
    sinirda: { ad: 'sınırda', aciklama: 'Prob. 0,05 ile 0,10 arasında. Sınırda: sonuca dikkatle bak.' },
    kaldi: { ad: 'kaldı', aciklama: 'Prob. 0,05’in altında. Test %5’te sorun işareti verdi.' },
    yok: { ad: 'hesaplanamadı', aciklama: 'Test bu veri ve model için hesaplanamadı. Nedeni satırda yazıyor.' },
  };
  const grupOf = (t) => ({ 'geçti': 'gecti', 'sınırda': 'sinirda', 'kaldı': 'kaldi', yok: 'yok' }[t.durum]);
  const TEST_GORUNUM = { bg: ['bg'], bpg: ['het', 'bpg'], white: ['het', 'white'], arch: ['het', 'arch'], jb: ['normal'], reset: ['reset'], chow: ['chow'] };
  function oneriBilgisi(s, t) {
    const kesit = s.veri_turu === 'kesit', kov = s.kovaryans;
    const saglam = kesit ? 'white' : 'nw', saglamAd = kesit ? 'White' : 'Newey-West';
    const duzeltildi = (kov === 'nw' || kov === 'white') ? `Standart hatalar zaten ${kov === 'nw' ? 'Newey-West' : 'White'} ile düzeltildi; katsayı yorumların bu hâliyle geçerli.` : null;
    const B = {
      bg: { anlam: 'Artıklar birbirine bağlı (otokorelasyon). Standart hatalar olduğundan küçük çıkabilir, bu da katsayıları yanlışlıkla anlamlı gösterebilir.',
            yap: duzeltildi || 'HAC (Newey-West) standart hatalarıyla yeniden tahmin et. Sorun sürüyorsa bağımlı değişkenin gecikmesini ekle: y(-1).', eylem: duzeltildi ? null : 'nw' },
      bpg: { anlam: 'Hata varyansı açıklayıcılara göre değişiyor (değişen varyans). Katsayılar sapmasız ama standart hatalar güvenilir değil.',
             yap: duzeltildi || `${saglamAd} standart hatalarıyla yeniden tahmin et.`, eylem: duzeltildi ? null : saglam },
      white: { anlam: 'Hata varyansı açıklayıcılara ya da onların karelerine göre değişiyor (değişen varyans). Standart hatalar güvenilir değil.',
               yap: duzeltildi || `${saglamAd} standart hatalarıyla yeniden tahmin et.`, eylem: duzeltildi ? null : saglam },
      arch: { anlam: 'Hata varyansı zaman içinde kümeleniyor: sakin ve oynak dönemler var (koşullu değişen varyans).',
              yap: duzeltildi || 'Standart hatalar için Newey-West kullan. Oynaklığı modellemek için ARCH veya GARCH tahminini incele.', eylem: duzeltildi ? null : 'nw' },
      jb: { anlam: 'Artıklar normal dağılmıyor. Küçük örneklemde t ve F testleri yanıltıcı olabilir; büyük örneklemde genelde sorun olmaz.',
            yap: 'Aykırı gözlemlere bak; bağımlı değişkenin logunu dene: log(y).', eylem: 'estimate' },
      reset: { anlam: 'Modelin biçimi eksik olabilir: doğrusal olmayan bir ilişki ya da modelde olmayan önemli bir değişken var.',
               yap: 'Değişkenlerin logunu ya da karesini ekle: log(x), x^2. Standart hata düzeltmesi bu sorunu çözmez.', eylem: 'estimate' },
      chow: { anlam: 'Kırılma noktasından önce ve sonra katsayılar farklı: ilişki dönem içinde değişmiş.',
              yap: 'Kırılma dönemi için kukla değişken üret (Genr: kukla = @trend>=n) ya da örneklemi böl. Standart hata düzeltmesi bu sorunu çözmez.', eylem: 'genr' },
    };
    if (t.durum === 'yok') return { anlam: t.neden, yap: 'Daha çok gözlemle ya da daha az açıklayıcıyla yeniden dene.', eylem: null };
    if (t.durum === 'geçti') return { anlam: 'Bu testte sorun işareti yok.', yap: null, eylem: null };
    const o = B[t.kod];
    if (!o) return null;
    return t.durum === 'sınırda' ? { anlam: o.anlam + ' (Sınırda: işaret zayıf.)', yap: o.yap, eylem: o.eylem } : o;
  }
  function oneriSatiri(s, t) {
    const o = oneriBilgisi(s, t);
    const eylemAd = { nw: 'HAC (Newey-West) ile yeniden tahmin et', white: 'White ile yeniden tahmin et', estimate: 'Denklemi düzenle', genr: 'Genr ile seri üret' };
    return `<li><div class="oz-ust"><span><b>${esc(t.konu)}</b><span class="mono">${esc(t.ad)}</span></span><span class="p">${t.p === null ? '—' : f(t.p, 4)}</span></div>
      ${o ? `<p class="oz-anlam">${esc(o.anlam)}</p>${o.yap ? `<p class="oz-yap"><b>Ne yapmalısın:</b> ${esc(o.yap)}</p>` : ''}${o.eylem ? `<button type="button" class="dugme ince" data-e="oneri" data-eylem="${o.eylem}">${eylemAd[o.eylem]}</button>` : ''}` : ''}</li>`;
  }
  function kararSatiri(s) {
    if (s.yontem === 'arma') return '<p class="mono">Halkada yalnızca normallik testi var. Artıkların seri korelasyonunu Correlogram görünümünden kontrol et.</p>';
    const kalan = s.testler.filter((x) => x.durum === 'kaldı').map((x) => x.kod);
    const saglam = s.kovaryans === 'nw' || s.kovaryans === 'white';
    const bicim = kalan.filter((k) => k === 'reset' || k === 'chow');
    const sh = kalan.filter((k) => ['bg', 'bpg', 'white', 'arch'].includes(k));
    let ton, metin;
    if (s.yorum.sahte_regresyon || bicim.length) {
      ton = 'kaldi';
      metin = s.yorum.sahte_regresyon ? 'Güvenme: sahte regresyon belirtisi var (R² > DW). Serileri aç, Unit Root Test ile durağanlığa bak.' : 'Güvenme: modelin biçiminde ya da kararlılığında sorun var. Standart hata düzeltmesi bunu çözmez.';
    } else if (sh.length && !saglam) {
      ton = 'sinirda'; metin = 'Dikkatli kullan: standart hatalar güvenilir değil. Aşağıdaki düzeltmeyi uygula.';
    } else if (kalan.length) {
      ton = 'sinirda'; metin = sh.length ? 'Kullanılabilir, dikkatle: sorunlar standart hata düzeltmesiyle karşılandı.' : 'Dikkatli kullan: bazı testler sorun işareti verdi.';
    } else { ton = 'gecti'; metin = 'Kullanılabilir: tanı testleri sorun işareti vermedi.'; }
    return `<p class="karar"><i class="isaret i-${ton}" aria-hidden="true"></i><span>${esc(metin)}</span></p>`;
  }
  function halkaBilgisi(s, secili) {
    const testler = s.testler.filter(t => grupOf(t) === secili);
    if (!testler.length) return {
      merkez: `<b>${s.saglik.toplam}</b><span>test</span>`,
      ozet: '<p class="mono halka-ipucu">Halkada bir dilimi veya altındaki etiketi seç. Test adına dokunarak sonuç tablosunu açabilirsin.</p>',
    };
    const grup = GRUP[secili];
    return {
      merkez: `<b>${testler.length}</b><span>${grup.ad}</span>`,
      ozet: `<div class="halka-ozet" role="region" aria-label="Seçilen grup">
        <div class="halka-baslik"><b><i class="isaret i-${secili}" aria-hidden="true"></i>${testler.length} test ${grup.ad}</b><button type="button" class="baglanti" data-e="halka" data-grup="${secili}">Seçimi kaldır</button></div>
        <p class="mono">${esc(grup.aciklama)}</p><ul>${testler.map(t => oneriSatiri(s, t)).join('')}</ul></div>`,
    };
  }
  function halkaSec(el) {
    const p = aktifPencere(), kutu = el.closest('.halka-kutu');
    p.halka = p.halka === el.dataset.grup ? null : el.dataset.grup;
    const { merkez, ozet } = halkaBilgisi(p.sonuc, p.halka);
    kutu.querySelector('.sekil').classList.toggle('secimli', !!p.halka);
    for (const oge of kutu.querySelectorAll('.dilim, .lej')) {
      const sec = oge.dataset.grup === p.halka;
      oge.classList.toggle('sec', sec);
      oge.setAttribute('aria-pressed', String(sec));
    }
    kutu.querySelectorAll('.test').forEach((oge, i) => {
      oge.classList.toggle('secili', grupOf(p.sonuc.testler[i]) === p.halka);
    });
    kutu.querySelector('.orta').innerHTML = merkez;
    if (el.closest('.halka-ozet')) kutu.querySelector(`.lej[data-grup="${el.dataset.grup}"]`)?.focus({ preventScroll: true });
    kutu.querySelector('.halka-detay').innerHTML = ozet;
  }
  function saglik(s, p) {
    const h = s.saglik, C = 2 * Math.PI * 76, ARALIK = 3, secili = p.halka;
    const sayi = { gecti: h.gecti, sinirda: h.sinirda, kaldi: h.kaldi, yok: h.hesaplanamadi || 0 };
    const dilimler = ['gecti', 'sinirda', 'kaldi'].filter((g) => sayi[g] > 0);
    let basla = 0;
    const yaylar = dilimler.map((g) => {
      const pay = sayi[g] / h.toplam, uzun = Math.max(0, pay * C - (dilimler.length > 1 ? ARALIK : 0));
      const yay = `<circle class="dilim d-${g}${secili === g ? ' sec' : ''}" cx="100" cy="100" r="76" stroke-dasharray="${uzun.toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${(-basla * C).toFixed(2)}" transform="rotate(-90 100 100)" data-e="halka" data-grup="${g}" role="button" tabindex="0" aria-pressed="${secili === g}" aria-label="${sayi[g]} test ${GRUP[g].ad}. Hangi testler olduğunu görmek için seç"/>`;
      basla += pay; return yay;
    }).join('');
    const satirlar = s.testler.map((t) => {
      const sn = durumSinif[t.durum] || 'yok', g = grupOf(t);
      const gor = TEST_GORUNUM[t.kod], etkin = gor && p.gorunum === gor[0] && (gor[1] === undefined || p.het === gor[1]);
      return `<li class="test${secili === g ? ' secili' : ''}${etkin ? ' etkin' : ''}"><button type="button" data-e="test-git" data-kod="${esc(t.kod)}" title="${esc(t.durum === 'yok' ? t.neden : 'Tabloyu aç')}"><i class="isaret i-${sn}" aria-hidden="true"></i>
        <span class="ad"><b>${esc(t.konu)}</b><span class="mono">${esc(t.ad)}</span></span>
        <span class="p ${t.durum === 'kaldı' ? 'kal' : ''}">${t.p === null ? '—' : f(t.p, 4)}</span></button></li>`;
    }).join('');
    const lejant = ['gecti', 'sinirda', 'kaldi', 'yok'].filter((g) => sayi[g] > 0)
      .map((g) => `<button type="button" class="lej${secili === g ? ' sec' : ''}" data-e="halka" data-grup="${g}" aria-pressed="${secili === g}"><i class="isaret i-${g}" aria-hidden="true"></i>${sayi[g]} ${GRUP[g].ad}</button>`).join('');
    const { merkez, ozet } = halkaBilgisi(s, secili);
    return `${kararSatiri(s)}<div class="saglik"><div class="sekil${secili && sayi[secili] > 0 ? ' secimli' : ''}"><svg viewBox="0 0 200 200" role="group" aria-label="Test sonuçları halkası"><circle class="zemin" cx="100" cy="100" r="76"/>${yaylar}</svg>
      <div class="orta">${merkez}</div></div><ul class="testler">${satirlar}</ul></div>
      <div class="lejant">${lejant}</div>${s.yontem === 'tsls' ? '<p class="mono">TSLS: seri korelasyon, değişen varyans ve RESET testleri EViews’te de bu yöntem için yok; burada yalnız artıkların normalliği var.</p>' : ''}<div class="halka-detay" aria-live="polite">${ozet}</div>`;
  }

  // ================================================================ Series / Group / Coef
  async function seriVerisiAl(p, arkaPlanda = false) {
    p.yukleniyor = true;
    try { p.veri = await yolla('/api/seriler', { veri_id: durum.veri.veri_id, adlar: p.adlar }); p.hata = null; }
    catch (e) { p.hata = e.message; p.veri = { hata: true }; }
    p.yukleniyor = false;
    if (!arkaPlanda && aktifPencere() === p) pencereCiz();
  }
  // Tanı testleri, öngörü ve çok değişkenli modeller aynı form ve kart yapısını kullanır.
  const GRUP_ANALIZ = [
    { k: 'granger', ad: 'Granger Causality' }, { k: 'var', ad: 'Vector Autoregression' },
    { k: 'lags', ad: 'VAR Lag Order Selection' },
    { k: 'irf', ad: 'Impulse Response' }, { k: 'fevd', ad: 'Variance Decomposition' },
    { k: 'eg', ad: 'Engle-Granger' }, { k: 'johansen', ad: 'Johansen Cointegration' },
    { k: 'vecm', ad: 'Vector Error Correction (VECM)' },
  ];
  const PANEL_ANALIZ = [
    { k: 'fe', ad: 'Fixed Effects' }, { k: 're', ad: 'Random Effects' },
    { k: 'hausman', ad: 'Hausman Test' },
  ];
  function sayilar(alt, ust) {
    return Array.from({ length: Math.max(0, ust - alt + 1) }, (_, i) => [alt + i, alt + i]);
  }
  function analizGorunumu(p) {
    const k = p.gorunum, a = p.alanlar[k] || {}, s = p.raporlar[k] || {};
    const alan = (ad, baslik, deger, ipucu = '') => `<div class="alan gor-alan${ad === 'spec' || ad === 'terimler' ? ' genis' : ''}"><label for="a-${ad}">${baslik}</label>
      <input id="a-${ad}" name="${ad}" type="text" spellcheck="false" value="${esc(a[ad] ?? deger)}" placeholder="${esc(ipucu)}"${ad !== 'orneklem' ? ' required' : ''}></div>`;
    const secenek = (ad, baslik, liste, varsayilan) => `<div class="alan gor-alan"><label for="a-${ad}">${baslik}</label>
      <select id="a-${ad}" name="${ad}">${liste.map(([x, ad_]) => `<option value="${esc(x)}"${String(x) === String(a[ad] ?? varsayilan) ? ' selected' : ''}>${esc(ad_)}</option>`).join('')}</select></div>`;
    let giris, not = '';
    if (k === 'forecast') {
      giris = alan('ad', 'Öngörü serisi', 'yf') + alan('aralik', 'Öngörü örneklemi', p.orneklem)
        + secenek('dinamik', 'Yöntem', [['0', 'Static'], ['1', 'Dynamic']], '0');
      not = 'Dynamic, bağımlı değişkenin gecikmelerinde önceki öngörüleri kullanır. Aynı adlı eski öngörü yenilenir.';
    } else if (k === 'testadd' || k === 'testdrop') {
      giris = alan('terimler', k === 'testadd' ? 'Eklenecek değişkenler' : 'Çıkarılacak değişkenler', '', 'Terimleri boşlukla ayır');
      not = 'Aynı gözlemlerle klasik F ve olabilirlik oranı testi yapılır. Açık denklem değişmez.';
    } else if (p.tur === 'ardl') {
      giris = alan('spec', 'Denklem · önce bağımlı seri', p.spec, 'y c x1 x2')
        + secenek('secim', 'Gecikme seçimi', [['sabit', 'Elle belirle'], ['aic', 'Otomatik · AIC'], ['sic', 'Otomatik · SIC']], 'sabit')
        + secenek('p', 'p · bağımlı seri', sayilar(1, 12), 1)
        + alan('q', 'q · açıklayıcı seriler', '1', '1 veya 1,2')
        + secenek('case', 'Sabit ve trend', [[1, '1 · Sabit ve trend yok'], [2, '2 · Kısıtlı sabit'], [3, '3 · Serbest sabit'], [4, '4 · Serbest sabit, kısıtlı trend'], [5, '5 · Serbest sabit ve trend']], 3)
        + alan('orneklem', 'Örneklem', '', durum.veri.orneklem_metin);
      not = 'q için 0–12 arasında bir sayı veya her seri için virgülle ayrılmış değerler yaz. Otomatik seçimde p ve q üst sınırdır. 1. seçenekte denklemden c’yi çıkar. I(2) serilerle sınır testi kullanma.';
    } else if (p.tur === 'grup') {
      const fark = ['eg', 'johansen', 'vecm'].includes(k);
      const j = p.raporlar.johansen;
      const ilk = k === 'vecm' ? (p.alanlar.johansen?.gecikme ?? 1) : k === 'lags' ? 4 : fark ? 1 : 2;
      giris = secenek('gecikme', k === 'lags' ? 'En yüksek gecikme' : fark ? 'Farkların gecikme sayısı' : k === 'granger' ? 'Gecikme sayısı' : 'VAR gecikme sayısı', sayilar(fark ? 0 : 1, 12), ilk);
      not = 'Örneklem · ' + durum.veri.orneklem_metin + ' · Sabit terim dahil. ';
      if (k === 'vecm') {
        const r = j?.iz_rank === j?.maks_rank ? j?.iz_rank : null;
        giris += secenek('rank', 'Eşbütünleşme sayısı (rank)', sayilar(1, p.adlar.length - 1), r > 0 && r < p.adlar.length ? r : 1);
        not += j?.baslik ? `Johansen (%5, ${p.alanlar.johansen.gecikme} fark gecikmesi) · Trace ${j.iz_rank}, Max-Eigen ${j.maks_rank}. ` : 'Önce Johansen testiyle rank değerini kontrol et. ';
        not += 'Aynı fark gecikmesini kullan. Rank sıfır veya seri sayısına eşitse bu VECM uygun olmaz.';
      } else if (k === 'irf' || k === 'fevd') {
        giris += secenek('ufuk', 'Dönem sayısı', sayilar(1, 100), 10);
        if (k === 'irf') giris += secenek('sh', 'Standart hatalar', [['1', 'Analitik'], ['0', 'Gösterme']], '1');
        not += (k === 'irf' ? 'Bir standart sapmalık şokun her dönemdeki tepkisi gösterilir.' : 'Her şokun öngörü hatası varyansındaki payı yüzde olarak gösterilir.')
          + ' Cholesky sırası seçtiğin sıradır. Sırayı değiştirmek için grubu yeniden aç.';
      } else if (k === 'lags') not += 'Yıldız, her ölçütün aynı örneklemde seçtiği gecikmeyi gösterir. Düzey VAR(p) için VECM’de p − 1 fark gecikmesi kullanılır (p ≥ 1).';
      else not += 'Seriler zaman sırasıyla ve kesintisiz olmalı.';
    } else {
      const liste = durum.veri.sutunlar.filter(c => !c.turetilmis).map(c => [c.ad, c.ad]);
      const yapi = durum.veri.panel || {};
      const bul = r => liste.find(([ad]) => r.test(ad))?.[0];
      giris = secenek('kimlik', 'Kesit kimliği', liste, yapi.kimlik || bul(/^(id|firm|firma|ülke|ulke|country|birim)$/i))
        + secenek('donem', 'Dönem', liste, yapi.donem || bul(/^(year|yil|yıl|tarih|date|dönem|donem|time)$/i) || liste[1]?.[0])
        + alan('spec', 'Denklem', p.spec, 'y c x1 x2') + alan('orneklem', 'Dönem aralığı', '', 'Aktif örneklem');
      not = 'Her kesit ve dönem çifti tek satır olmalı. Aralığı boş bırakırsan aktif örneklem kullanılır. Tüm dönemler için @all yaz.';
    }
    let cikti = '';
    if (s.baslik) {
      let ozet = '';
      if (k === 'ardl') ozet = ardlOzeti(s);
      if (k === 'vecm') ozet = `<section class="ders-ozet" aria-label="VECM özeti">
        <h2>VECM · ${s.rank} denge ilişkisi · ${s.gozlem} gözlem</h2>
        <p>Cointegrating Eq tablosu uzun dönem ilişkisini gösterir. Error Correction tablosundaki CointEq satırları her serinin geçmişteki denge sapmasına nasıl tepki verdiğini anlatır.</p>
        <p>İlk denge ilişkisinin D(${esc(evAd(p.adlar[0]))}) denklemindeki katsayısı ${f(s.alpha[0][0], 6)}. İşareti ve büyüklüğü, denge denklemi için seçilen normalizasyona bağlıdır.</p></section>`;
      cikti = ozet + evKart(s.baslik, s.bloklar);
      if (s.denklem) cikti += tahminCiktisi(s.denklem, s.denklem_baslik);
    }
    return `<form data-f="analiz" class="gor-ayar" autocomplete="off">${giris}
      <button type="submit" class="dugme ana"${s.bekle ? ' disabled' : ''}>${s.bekle ? 'Hesaplanıyor…' : 'Hesapla'}</button>
      <p class="mono analiz-not">${esc(not)}</p></form>${s.hata ? `<p class="hata" role="alert">${esc(s.hata)}</p>` : ''}${cikti}`;
  }
  function ardlOzeti(s) {
    const sinir = s.f_sinir.find(x => x.yuzde === 5);
    const yorum = {
      reject: 'F değeri üst sınırı aşıyor. “Uzun dönemli düzey ilişkisi yoktur” hipotezi reddediliyor.',
      retain: 'F değeri alt sınırın altında. “Uzun dönemli düzey ilişkisi yoktur” hipotezi reddedilemiyor.',
      inconclusive: 'F değeri iki sınır arasında veya sınırda. Bu testle kesin bir karar verilemiyor.',
    };
    const donem = s.uzun_donem.slice(0, s.q.length).map(x => {
      const simdi = s.katsayilar.find(b => b.ad === x.ad);
      return simdi ? `<li><b>${esc(x.ad)}</b> · aynı dönemde ${f(simdi.katsayi, 4)} · uzun dönemde ${f(x.katsayi, 4)}</li>` : '';
    }).join('');
    return `<section class="ders-ozet" aria-label="ARDL özeti"><h2>${esc(s.baslik)} · ${s.gozlem} gözlem</h2>
      <ul>${donem}</ul><p><b>F sınır testi (%5)</b> · F = ${f(s.f, 3)} · alt ${f(sinir.i0, 2)} · üst ${f(sinir.i1, 2)}</p>
      <p>${yorum[sinir.karar]} Eşikler büyük örneklemler içindir. Uzun dönem katsayılarını yorumlamadan önce birim kökleri ve hata düzeltme sonucunu da kontrol et.</p></section>`;
  }
  function ardlAc(spec) {
    const adlar = durum.secim;
    const ornek = durum.veri.ornek && seriVar('TUKETIM') && seriVar('GELIR');
    const denklem = spec ?? (adlar.length > 1 ? [adlar[0], 'c', ...adlar.slice(1)].join(' ') : ornek ? 'tuketim c gelir' : '');
    const p = yeniPencere('ardl', { ad: 'ARDL', gorunum: 'ardl', spec: denklem });
    pencereEkle(p);
    ciz();
    return p;
  }
  function ardlPenceresi(p) {
    return `<div class="pen-bas"><div><p class="ust-yazi">ARDL · ${esc(durum.veri.ad)}</p><h1 class="pen-baslik">Kısa ve uzun dönem ilişkisi</h1></div>
      <div class="arac"><button type="button" class="baglanti" data-e="yazdir">Yazdır</button></div></div>
      <p class="ders-giris">ARDL, bir seriyi kendi geçmişiyle ve diğer serilerin bugünkü ve geçmiş değerleriyle açıklar. Örneğin ARDL(1,1) ile bu çeyreğin tüketimini geçen çeyreğin tüketimi, bu çeyreğin geliri ve geçen çeyreğin geliriyle tahmin edebilirsin.</p>
      <div class="gor-icerik">${analizGorunumu(p)}</div>`;
  }
  function panelAc() {
    const v = durum.veri;
    const secim = durum.secim;
    const spec = secim.length > 1 ? [secim[0], 'c', ...secim.slice(1)].join(' ')
      : v.ornek && v.panel?.kimlik === 'firm' ? 'invest c value capital' : '';
    pencereEkle(yeniPencere('panel', { ad: 'Panel', gorunum: 'fe', spec }));
    ciz();
    pencereyeGit();
  }
  function panelPenceresi(p) {
    const liste = PANEL_ANALIZ.map(({ k, ad }) => `<li><button type="button" class="gor${p.gorunum === k ? ' etkin' : ''}" data-e="gor" data-k="${k}">${ad}</button></li>`).join('');
    return `<div class="pen-bas"><div><p class="ust-yazi">Panel · ${esc(durum.veri.ad)}</p><h1 class="pen-baslik">${PANEL_ANALIZ.find(x => x.k === p.gorunum).ad}</h1></div>
      <div class="arac"><button type="button" class="baglanti" data-e="yazdir">Yazdır</button></div></div>
      <div class="denk-izgara iki-sutun">${gorunumMenusu(liste)}
      <div class="gor-icerik">${analizGorunumu(p)}</div></div>`;
  }
  async function analizCalistir(p, alanlar, arkaPlanda = false) {
    const islem = p.gorunum, veri_id = durum.veri.veri_id;
    if (p.raporlar[islem]?.bekle) return;
    p.alanlar[islem] = alanlar;
    const g = { veri_id, islem, ...alanlar };
    const yol = p.tur === 'denklem' ? 'tani' : p.tur;
    if (p.tur === 'panel') {
      p.spec = g.spec;
      for (const x of PANEL_ANALIZ) p.alanlar[x.k] = alanlar;
      p.raporlar = {};
    } else if (p.tur === 'grup') {
      g.adlar = p.adlar;
      for (const ad of ['gecikme', 'rank', 'ufuk']) if (ad in g) g[ad] = Number(g[ad]);
      if ('sh' in g) g.sh = g.sh === '1';
    } else if (p.tur === 'ardl') {
      p.spec = g.spec;
      g.p = Number(g.p);
      g.case = Number(g.case);
      const q = String(g.q).split(',').map(x => /^\d+$/.test(x.trim()) ? Number(x) : null);
      g.q = q.length === 1 ? q[0] : q;
    } else {
      Object.assign(g, { spec: p.spec, orneklem: p.orneklem, denklem_adi: p.ad, kovaryans: p.kov, dinamik: g.dinamik === '1' });
    }
    const bekle = { bekle: true };
    p.raporlar[islem] = bekle;
    if (!arkaPlanda) {
      ileti('Hesaplanıyor…');
      ciz();
    }
    try {
      const r = await yolla('/api/' + yol, g);
      if (durum.veri?.veri_id !== veri_id || p.raporlar[islem] !== bekle) return;
      if (r.veri) { veriyiTazele(r.veri); delete r.veri; }
      p.raporlar[islem] = r;
      ileti(islem === 'forecast' ? `${evAd(r.ad)} serisine ${r.uretilen} öngörü yazıldı.` : r.baslik);
    } catch (e) {
      p.raporlar[islem] = { hata: e.message };
      ileti(e.message, true);
    }
    if (!arkaPlanda) ciz();
  }

  const SERI_GOR = [{ k: 'tablo', ad: 'Spreadsheet' }, { k: 'istat', ad: 'Descriptive Statistics' }, { k: 'kok', ad: 'Unit Root Test' }];
  const GRUP_GOR = [{ k: 'tablo', ad: 'Spreadsheet' }, { k: 'istat', ad: 'Descriptive Stats' }, { k: 'kor', ad: 'Correlation' }, ...GRUP_ANALIZ];
  const ISTAT_SATIR = [['Mean', 'ortalama'], ['Median', 'ortanca'], ['Maximum', 'en_buyuk'], ['Minimum', 'en_kucuk'], ['Std. Dev.', 'std'], ['Skewness', 'carpiklik'], ['Kurtosis', 'basiklik'], ['Jarque-Bera', 'jb'], ['Probability', 'jb_p'], ['Sum', 'toplam'], ['Sum Sq. Dev.', 'kare_sapma'], ['Observations', 'gozlem']];
  const istatDeger = (st, a) => a === 'gozlem' ? String(st.gozlem) : a === 'jb_p' ? fEv(st.jb_p, 6) : fEv(st[a]);
  // Yalnızca ekranda arama yapar. Workfile örneklemi ve tahmin sırası aynı kalır.
  function tabloAramaMetni(x) {
    const s = String(x).trim().toLowerCase().replace(/−/g, '-').replace(/\s+/g, '');
    if (!/^[+-]?[\d.,]+$/.test(s)) return s;
    if (s.includes(',') && s.lastIndexOf('.') > s.lastIndexOf(',')) return s.replace(/,/g, '');
    return s.includes(',') ? s.replace(/\./g, '').replace(',', '.') : s;
  }
  function veriTablosu(d, turkiye) {
    const ilk = turkiye ? 'Yıl' : durum.veri.yapi === 'zaman' ? 'Dönem' : 'Gözlem';
    const bas = [ilk, ...d.adlar.map(evAd)];
    const satirlar = d.etiketler.map((etiket, i) => {
      const hucreler = d.adlar.map(a => {
        const x = d.degerler[a][i];
        return `<td>${x == null ? 'NA' : turkiye ? f(x, a === 'ISGUCU' ? 4 : 2) : fHucre(x)}</td>`;
      });
      return `<tr><td${i === 0 ? ' tabindex="0"' : ''}>${esc(etiket)}</td>${hucreler.join('')}</tr>`;
    });
    const not = turkiye ? 'GSYH ve sermaye 2021 fiyatlarıyla milyon ABD doları, işgücü ise milyon kişi cinsindendir.' : '';
    const ipucu = turkiye ? 'Yıl veya değer' : 'Tabloda ara';
    return `<div class="veri-tablosu">
      <section class="ev-kart" aria-label="Veri tablosu">
        <div class="tablo-arac">
          <div class="tablo-ara">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg>
            <input type="search" aria-label="${ipucu}" placeholder="${ipucu}" autocomplete="off" spellcheck="false" aria-describedby="tablo-ipucu"
              title="${turkiye ? 'Yıl, 1950-1960 gibi bir yıl aralığı veya değer ara.' : 'Tablodaki değerlerde ara.'} Bu arama modelin örneklemini değiştirmez.">
            <button type="button" class="tablo-temizle" aria-label="Aramayı temizle" hidden>×</button>
            <span id="tablo-ipucu" class="gizli">Arama yalnızca görüntülenen satırları süzer. ${turkiye ? '1950-1960 gibi bir yıl aralığı da yazabilirsin.' : ''} Enter ile tabloya geç, ok tuşlarıyla gezin.</span>
          </div>
          <span role="status" class="tablo-sayi"><span>${satirlar.length} gözlem</span><span class="tablo-seri"> · ${d.adlar.length} seri</span></span>
          <button type="button" class="tablo-kopya" title="Görünen satırları tam hassasiyetle kopyala">Kopyala</button>
        </div>
        <div class="kaydir"><table class="ev-tablo" aria-label="${esc(d.adlar.map(evAd).join(', '))}">
          <colgroup>${'<col>'.repeat(bas.length)}</colgroup>
          <thead><tr>${bas.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead>
          <tbody>${satirlar.join('')}</tbody></table></div>
        <p class="tablo-bos" hidden>Eşleşen satır yok. <button type="button" class="baglanti">Tümünü göster</button></p>
      </section>
      ${d.toplam_satir > satirlar.length ? `<p class="tablo-birim">Arama ve kopyalama ${d.toplam_satir} gözlemden ilk ${satirlar.length} satırı kapsar.</p>` : ''}
      ${not ? `<p class="tablo-birim">${not}</p>` : ''}
    </div>`;
  }
  function tabloyuBagla(kok, d) {
    const tablo = kok.querySelector('table'), alan = kok.querySelector('.kaydir');
    const arama = kok.querySelector('input'), sayi = kok.querySelector('.tablo-sayi span');
    const bos = kok.querySelector('.tablo-bos'), kopyala = kok.querySelector('.tablo-kopya');
    const sifirla = kok.querySelector('.tablo-temizle');
    const bas = [...tablo.tHead.rows[0].cells], sutunlar = tablo.querySelectorAll('col');
    const satirlar = [...tablo.tBodies[0].rows];
    let gorunen = satirlar, odak = tablo.querySelector('[tabindex="0"]');
    let dizin;
    function hucreyiSec(hucre) {
      if (odak) {
        odak.removeAttribute('tabindex');
        bas[odak.cellIndex].classList.remove('vurgu');
        sutunlar[odak.cellIndex].classList.remove('vurgu');
      }
      odak = hucre;
      if (!hucre) return;
      hucre.tabIndex = 0;
      bas[hucre.cellIndex].classList.add('vurgu');
      sutunlar[hucre.cellIndex].classList.add('vurgu');
    }
    function filtrele() {
      const q = tabloAramaMetni(arama.value);
      const aralik = bas[0].textContent === 'Yıl' && q.match(/^(\d{4})[-–](\d{4})$/);
      const yil = bas[0].textContent === 'Yıl' && /^\d{4}$/.test(q);
      if (q && !aralik && !yil && !dizin) {
        dizin = satirlar.map((satir, i) => [
          ...[...satir.cells].map(h => tabloAramaMetni(h.textContent)),
          ...d.adlar.map(a => d.degerler[a][i] ?? 'NA'),
        ].join('\t'));
      }
      const grup = /^-?\d{1,3}(?:[.,]\d{3})+$/.test(q) ? q.replace(/[.,]/g, '') : null;
      gorunen = satirlar.filter((satir, i) => {
        const et = d.etiketler[i];
        const uygun = !q || (aralik ? +et >= +aralik[1] && +et <= +aralik[2]
          : yil ? String(et) === q : dizin[i].includes(q) || (grup && dizin[i].includes(grup)));
        if (satir.hidden !== !uygun) satir.hidden = !uygun;
        return uygun;
      });
      hucreyiSec(gorunen[0]?.cells[0]);
      alan.scrollTop = alan.scrollLeft = 0;
      sayi.textContent = (q ? gorunen.length + ' / ' : '') + satirlar.length + ' gözlem';
      sifirla.hidden = !arama.value;
      bos.hidden = gorunen.length !== 0;
      kopyala.disabled = !gorunen.length;
    }
    function temizle() {
      arama.value = '';
      filtrele();
      arama.focus();
    }
    arama.addEventListener('input', filtrele);
    sifirla.addEventListener('click', temizle);
    bos.querySelector('button').addEventListener('click', temizle);
    arama.addEventListener('keydown', e => {
      if (e.isComposing) return;
      if (e.key === 'Escape') { e.preventDefault(); temizle(); }
      if (e.key === 'Enter' || e.key === 'ArrowDown') { e.preventDefault(); odak?.focus(); }
    });
    kopyala.addEventListener('click', () => {
      const satirlarTSV = gorunen.map(satir => {
        const i = satir.sectionRowIndex;
        return [d.etiketler[i], ...d.adlar.map(a => d.degerler[a][i] ?? 'NA')];
      });
      const metin = [bas.map(h => h.textContent), ...satirlarTSV]
        .map(s => s.map(x => String(x).replace(/[\t\r\n]/g, ' ')).join('\t')).join('\n');
      panoyaKopyala(metin, kopyala);
    });
    tablo.addEventListener('click', e => {
      const hucre = e.target.closest('td');
      if (!hucre || !window.getSelection()?.isCollapsed) return;
      hucreyiSec(hucre);
      hucre.focus({ preventScroll: true });
    });
    tablo.addEventListener('keydown', e => {
      if (e.target !== odak || e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
      let i = gorunen.indexOf(odak.parentElement), j = odak.cellIndex;
      switch (e.key) {
        case 'ArrowLeft': j--; break;
        case 'ArrowRight': j++; break;
        case 'ArrowUp': i--; break;
        case 'ArrowDown': i++; break;
        case 'Home': j = 0; break;
        case 'End': j = bas.length - 1; break;
        case 'Escape': arama.focus(); return;
        default: return;
      }
      e.preventDefault();
      const yeni = gorunen[i]?.cells[j];
      if (!yeni) return;
      hucreyiSec(yeni);
      alan.style.setProperty('--etiket-genisligi', bas[0].offsetWidth + 'px');
      odak.focus({ preventScroll: true });
      odak.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });
    hucreyiSec(odak);
    kopyala.disabled = !satirlar.length;
  }
  function seriPenceresi(p) {
    const seri = p.tur === 'seri', gorler = seri ? SERI_GOR : GRUP_GOR;
    const liste = gorler.map((g) => `<li><button type="button" class="gor${p.gorunum === g.k ? ' etkin' : ''}" data-e="gor" data-k="${g.k}"${p.gorunum === g.k ? ' aria-current="true"' : ''}>${esc(g.ad)}</button></li>`).join('');
    const d = p.veri;
    const onizleme = p.ornekTablo && p.gorunum === 'tablo';
    const turkiye = onizleme && p.ornekTablo === 'pwt';
    let icerik;
    if (!d) icerik = '<p class="mono">Yükleniyor…</p>';
    else if (d.hata) icerik = `<p class="hata" role="alert">${esc(p.hata)}</p>`;
    else if (p.gorunum === 'tablo') {
      icerik = veriTablosu(d, turkiye);
    } else if (p.gorunum === 'istat') {
      const st = seri ? d.istat : d.ortak_istat;
      const bas = [`Sample: ${d.orneklem_metin}`];
      icerik = evKart(seri ? 'Descriptive Statistics' : 'Descriptive Stats (Common Sample)', [{ ust: bas },
        { tablo: { bas: ['', ...d.adlar.map(evAd)], satir: ISTAT_SATIR.map(([ad, a]) => [ad, ...d.adlar.map((c) => istatDeger(st[c], a))]) } }]);
    } else if (p.gorunum === 'kor') {
      icerik = d.korelasyon ? evKart('Correlation', [{ ust: ['Correlation', `Sample: ${d.orneklem_metin}`, `Included observations: ${d.ortak_gozlem}`] },
        { tablo: { bas: ['', ...d.adlar.map(evAd)], satir: d.adlar.map((a, i) => [evAd(a), ...d.korelasyon[i].map((x) => fEv(x))]) } }]) : '<p class="mono">Korelasyon için en az iki seri ve üç ortak gözlem gerekir.</p>';
    } else if (!seri) icerik = analizGorunumu(p);
    else icerik = birimKokGorunumu(p);
    const ust = turkiye ? 'Penn World Table 11.0' : onizleme ? 'Örnek veri' : `${pencereBasligi(p)} · Workfile: ${evAd(durum.veri.ad.replace(/\.(xlsx|xlsm|csv)$/i, ''))}`;
    const baslik = turkiye ? 'Türkiye · 1950–2023' : onizleme ? durum.veri.ad : p.adlar.map(evAd).join(' ');
    const eylem = durum.veri.panel && onizleme ? '<button type="button" class="dugme ince" data-e="panel-ac">Panel</button>'
      : !seri ? '<button type="button" class="dugme ince" data-e="grup-denklem">Denklem</button>' : '';
    return `<div class="pen-bas"><div><p class="ust-yazi">${esc(ust)}</p>
        <h1 class="pen-baslik">${esc(baslik)}</h1></div>
        <div class="arac">${eylem}<button type="button" class="baglanti" data-e="yazdir">Yazdır</button></div></div>
      <div class="denk-izgara iki-sutun">${gorunumMenusu(liste)}<div class="gor-icerik">${icerik}</div></div>`;
  }
  function birimKokGorunumu(p) {
    const k = p.kok;
    const secim = (id, d, sec_, sec2) => `<select id="${id}" data-d="kok" data-k="${d}">${sec_.map(([v, a]) => `<option value="${v}"${String(v) === String(sec2) ? ' selected' : ''}>${a}</option>`).join('')}</select>`;
    const regler = [['c', 'Intercept'], ['ct', 'Trend and intercept']].concat(k.test !== 'kpss' ? [['n', 'None']] : []);
    return `<form class="gor-ayar" data-f="kok">
        <div class="alan gor-alan"><label for="k-test">Test type</label>${secim('k-test', 'test', [['adf', 'Augmented Dickey-Fuller'], ['pp', 'Phillips-Perron'], ['kpss', 'Kwiatkowski-Phillips-Schmidt-Shin']], k.test)}</div>
        <div class="alan gor-alan"><label for="k-derece">Test for unit root in</label>${secim('k-derece', 'derece', [[0, 'Level'], [1, '1st difference'], [2, '2nd difference']], k.derece)}</div>
        <div class="alan gor-alan"><label for="k-reg">Include in test equation</label>${secim('k-reg', 'reg', regler, k.reg)}</div>
        <button type="submit" class="dugme ince">Testi çalıştır</button></form>
      ${k.hata ? `<p class="hata" role="alert">${esc(k.hata)}</p>` : ''}${k.sonuc ? birimKokKarti(k.sonuc, p.adlar[0], k) : ''}`;
  }
  function adfDenklemKarti(r) {
    const d = r.denklem, z = r.zaman || {};
    const baslik = r.test === 'pp' ? 'Phillips-Perron Test Equation' : 'Augmented Dickey-Fuller Test Equation';
    return evKart(baslik, [
      { ust: [baslik, `Dependent Variable: ${d.bagimli}`, 'Method: Least Squares', `Date: ${z.tarih || ''}   Time: ${z.saat || ''}`,
        `Sample (adjusted): ${d.ornek_bas} ${d.ornek_son}`, `Included observations: ${d.gozlem} after adjustments`] },
      { kat: evKatSatirlari(d.katsayilar) }, { iki: evAltSatirlari(d.ozet) }]);
  }
  function birimKokKarti(r, ad, k) {
    const sa = [evAd(ad), `D(${evAd(ad)})`, `D(${evAd(ad)},2)`][k.derece];
    const exo = { c: 'Constant', ct: 'Constant, Linear Trend', n: 'None' }[k.reg];
    const kr = (y) => fEv(r.kritik[y]);
    if (r.test === 'pp') {
      return evKart('Unit Root Test', [{ ust: [`Null Hypothesis: ${sa} has a unit root`, `Exogenous: ${exo}`, `Bandwidth: ${r.gecikme} (Newey-West fixed) using Bartlett kernel`] },
        { tablo: { bas: ['', 'Adj. t-Stat', 'Prob.*'], satir: [['Phillips-Perron test statistic', fEv(r.istatistik), fEv(r.p, 4)], ['Test critical values:  1% level', kr('1%'), ''], ['5% level', kr('5%'), ''], ['10% level', kr('10%'), '']] } },
        { ust: ['*MacKinnon (1994) one-sided p-values.'] },
        { tablo: { bas: ['', 'Variance'], satir: [['Residual variance (no correction)', fEv(r.ham_varyans)], ['HAC corrected variance (Bartlett kernel)', fEv(r.uzun_varyans)]] } }])
        + (r.denklem ? adfDenklemKarti(r) : '') + `<p class="mono">${esc(r.not)}</p>`;
    }
    if (r.test === 'adf') {
      return evKart('Unit Root Test', [{ ust: [`Null Hypothesis: ${sa} has a unit root`, `Exogenous: ${exo}`, `Lag Length: ${r.gecikme} (Automatic - based on SIC, maxlag=${r.en_cok_gecikme})`] },
        { tablo: { bas: ['', 't-Statistic', 'Prob.*'], satir: [['Augmented Dickey-Fuller test statistic', fEv(r.istatistik), fEv(r.p, 4)], ['Test critical values:  1% level', kr('1%'), ''], ['5% level', kr('5%'), ''], ['10% level', kr('10%'), '']] } },
        { ust: ['*MacKinnon (1996) one-sided p-values.'] }]) + (r.denklem ? adfDenklemKarti(r) : '') + `<p class="mono">${esc(r.not)}</p>`;
    }
    return evKart('Unit Root Test', [{ ust: [`Null Hypothesis: ${sa} is stationary`, `Exogenous: ${exo}`, `Bandwidth: ${r.gecikme} (automatic) using Bartlett kernel`] },
      { tablo: { bas: ['', '', 'LM-Stat.'], satir: [['Kwiatkowski-Phillips-Schmidt-Shin test statistic', '', fEv(r.istatistik)], ['Asymptotic critical values*:', '1% level', kr('1%')], ['', '5% level', kr('5%')], ['', '10% level', kr('10%')]] } },
      { ust: ['*Kwiatkowski-Phillips-Schmidt-Shin (1992, Table 1)'] }]) + `<p class="mono">${esc(r.not)}</p>`;
  }
  function katsayiPenceresi() {
    const d = [...durum.pencereler].reverse().find((p) => p.tur === 'denklem' && p.sonuc);
    if (!d) return '<div class="bos"><h2>Coef: C</h2><p>Katsayı vektörü son tahmin edilen denklemin katsayılarını tutar. Henüz denklem yok.</p></div>';
    return `<div class="pen-bas"><div><p class="ust-yazi">Coef: C · son denklem: ${esc(d.sonuc.komut.toUpperCase())}</p><h1 class="pen-baslik">C</h1></div></div>`
      + evKart('Coefficient vector C', [{ tablo: { bas: ['', 'C1'], satir: d.sonuc.katsayilar.map((k, i) => [`R${i + 1}`, fEv(k.katsayi)]) } }]);
  }

  // ================================================================ diyaloglar
  let geriOdak = null;
  function diyalogKapat() {
    if (durum.diyalog?.bekle) return;
    durum.diyalog = null;
    diyalogCiz();
    geriOdak?.focus({ preventScroll: true });
    geriOdak = null;
  }
  function diyalogCiz() {
    const k = $('diyalog-kok'), d = durum.diyalog;
    const onceki = k.querySelector('.diyalog'), ilkAcilis = !onceki;
    for (const el of [document.querySelector('.ust'), $('icerik')]) el.inert = !!d;
    if (!d) {
      k.replaceChildren();
      document.body.classList.remove('diyalog-acik');
      return;
    }
    const odak = document.activeElement?.id;
    const konum = onceki?.scrollTop || 0;
    document.body.classList.add('diyalog-acik');
    let ic = '';
    if (d.tur === 'denklem') {
      const kesit = durum.veri.veri_turu === 'kesit';
      const kov = [['ols', 'Ordinary'], ['white', 'White'], ['nw', 'HAC (Newey-West)']];
      ic = `<form data-f="denklem" autocomplete="off"><h2 id="dy-bas" class="dy-bas">Equation Estimation</h2>
        <div class="alan"><label for="dy-spec">Equation specification</label>
          <textarea id="dy-spec" rows="3" spellcheck="false">${esc(d.spec)}</textarea>
          <p class="mono">Bağımlı değişken, ardından c ve açıklayıcılar. Örnek: log(wage) c educ exper exper^2${!kesit && d.yontem === 'ls' ? ' · ARMA için sona ar(1) ma(1) ekle.' : ''}</p></div>
        <div class="dy-iki"><div class="alan"><label for="dy-yontem">Method</label><select id="dy-yontem" data-d="dy-yontem">${[['ls', 'LS / ARMA'], ['tsls', 'TSLS · İki aşamalı'], ['binary', 'Logit / Probit'], ['arch', 'ARCH / GARCH']].map(([v, a]) => `<option value="${v}"${(d.yontem || 'ls') === v ? ' selected' : ''}>${a}</option>`).join('')}</select></div>
          <div class="alan"><label for="dy-orneklem">Sample</label><input type="text" id="dy-orneklem" value="${esc(d.orneklem)}" spellcheck="false"></div></div>
        ${d.yontem === 'tsls' ? `<div class="alan"><label for="dy-arac">Instrument list</label>
          <textarea id="dy-arac" rows="2" spellcheck="false">${esc(d.araclar || '')}</textarea>
          <label class="secenek"><input type="checkbox" id="dy-arac-sabit"${d.aracSabit !== false ? ' checked' : ''}><span><b>Include a constant</b></span></label>
          <p class="mono">Dışsal açıklayıcılar ve dışlanmış araçlar. Örnek (Mroz): exper exper^2 mothereduc fathereduc</p></div>` : ''}
        ${d.yontem === 'binary' ? `<fieldset class="alan dy-kov"><legend>Binary estimation method</legend><div class="secenekler yatay">${[['probit', 'Probit'], ['logit', 'Logit']].map(([v, a]) => `<label class="secenek"><input type="radio" name="dy-ikili" value="${v}"${(d.ikiliTur || 'probit') === v ? ' checked' : ''}><span><b>${a}</b></span></label>`).join('')}<label class="secenek"><input type="radio" name="dy-ikili" value="extreme" disabled><span><b>Extreme value</b></span></label></div>
          <p class="mono">Bağımlı değişken 0/1 olmalı. Yoksa Genr ile üret: calisiyor = hours>0</p></fieldset>` : ''}
        ${d.yontem === 'arch' ? `<div class="dy-iki"><div class="alan"><label for="dy-arch">ARCH order</label><select id="dy-arch">${[1, 2, 3, 4, 5].map((n) => `<option${n === (d.archQ || 1) ? ' selected' : ''}>${n}</option>`).join('')}</select></div>
          <div class="alan"><label for="dy-garch">GARCH order</label><select id="dy-garch">${[0, 1, 2, 3].map((n) => `<option${n === (d.garchP === undefined ? 1 : d.garchP) ? ' selected' : ''}>${n}</option>`).join('')}</select></div></div>
          <p class="mono">Mean equation: bağımlı değişken, c ve açıklayıcılar. Varyans denkleminde yalnız sabit var. Error distribution: Normal (Gaussian). Yalnız zaman serisinde.</p>` : ''}
        <fieldset class="alan dy-kov"${d.yontem === 'binary' || d.yontem === 'arch' ? ' hidden' : ''}><legend>Options · Coefficient covariance matrix</legend><div class="secenekler yatay">${kov.map(([v, a]) => `<label class="secenek"><input type="radio" name="dy-kov" value="${v}"${d.kov === v ? ' checked' : ''}${kesit && v === 'nw' ? ' disabled' : ''}><span><b>${a}</b></span></label>`).join('')}</div>
          ${kesit ? '<p class="mono">Kesit veri: HAC (Newey-West) zaman serisi içindir.</p>' : ''}</fieldset>
        ${d.hata ? `<p class="hata" role="alert">${esc(d.hata)}</p>` : ''}
        <div class="dy-dugmeler"><button type="button" class="baglanti" data-e="dy-kapat">İptal</button><button type="submit" class="dugme ana"${d.bekle ? " disabled" : ""}>${d.bekle ? 'Tahmin ediliyor…' : 'Tamam'}</button></div></form>`;
    } else if (d.tur === 'genr') {
      ic = `<form data-f="genr" autocomplete="off"><h2 id="dy-bas" class="dy-bas">Generate Series by Equation</h2>
        <div class="alan"><label for="dy-genr">Enter equation</label><input type="text" id="dy-genr" value="${esc(d.metin)}" placeholder="lw = log(wage)" spellcheck="false">
          <p class="mono">İşlevler: log, exp, sqrt, abs, d, dlog, x(-1), ^, @trend. Örnek: exper2 = exper^2</p></div>
        ${d.hata ? `<p class="hata" role="alert">${esc(d.hata)}</p>` : ''}
        <div class="dy-dugmeler"><button type="button" class="baglanti" data-e="dy-kapat">İptal</button><button type="submit" class="dugme ana">Tamam</button></div></form>`;
    } else if (d.tur === 'sample') {
      ic = `<form data-f="sample" autocomplete="off"><h2 id="dy-bas" class="dy-bas">Sample</h2>
        <div class="alan"><label for="dy-aralik">Sample range pairs</label><input type="text" id="dy-aralik" value="${esc(d.aralik)}" spellcheck="false"><p class="mono">@all ya da başlangıç ve bitiş: ${esc(durum.veri.aralik[0])} ${esc(durum.veri.aralik[1])}</p></div>
        <div class="alan"><label for="dy-kosul">IF condition (optional)</label><input type="text" id="dy-kosul" value="${esc(d.kosul)}" placeholder="wage>0" spellcheck="false"><p class="mono">Birden çok koşul and ile: wage>0 and educ>=12</p></div>
        ${d.hata ? `<p class="hata" role="alert">${esc(d.hata)}</p>` : ''}
        <div class="dy-dugmeler"><button type="button" class="baglanti" data-e="dy-kapat">İptal</button><button type="submit" class="dugme ana">Tamam</button></div></form>`;
    } else if (d.tur === 'veri') {
      ic = `<h2 id="dy-bas" class="dy-bas">Veri aç</h2>${veriAcHtml(false)}<div class="dy-dugmeler"><button type="button" class="baglanti" data-e="dy-kapat">Kapat</button></div>`;
    }
    if (ilkAcilis) {
      k.innerHTML = '<div class="perde" data-e="perde"><div class="diyalog" role="dialog" aria-modal="true" aria-labelledby="dy-bas" tabindex="-1"></div></div>';
    }
    const kutu = k.querySelector('.diyalog');
    kutu.innerHTML = ic;
    kutu.scrollTop = konum;
    if (d.tur === 'veri') ornekleriDoldur();
    if (ilkAcilis) {
      const ilk = kutu.querySelector('textarea, input[type=text], button[data-ornek], select:not([disabled])') || kutu;
      ilk.focus({ preventScroll: true });
      if (ilk.setSelectionRange && ilk.value) ilk.setSelectionRange(ilk.value.length, ilk.value.length);
    } else if (d.hata) {
      const hata = kutu.querySelector('.hata');
      if (hata) { hata.tabIndex = -1; hata.focus(); }
    } else {
      const alan = odak && $(odak);
      (alan && kutu.contains(alan) ? alan : kutu).focus({ preventScroll: true });
    }
  }
  // Özetler, veri seçilmeden önce de ekrana sığar. Tam kaynak notu çalışma dosyasındadır.
  const ORNEK_OZET = {
    tuketim: '60 çeyrek · Tüketim, gelir ve faiz',
    talep: '60 çeyrek · Gelir, fiyat ve talep',
    pwt: '1950–2023 · GSYH, sermaye ve işgücü',
    mroz: '753 gözlem · Ücret, eğitim ve deneyim',
    grunfeld: '10 firma · 1935–1954 · 200 gözlem',
    getiri: '600 ay · Getiri ve oynaklık',
  };
  let masaKapat;
  function veriAcHtml(giris) {
    if(giris)return Studio.markup(esc(durum.veriHata||''),document.querySelector('.kilavuz').href);
    return `<div class="veri-sec">
      ${durum.veriHata ? `<p class="hata" role="alert">${esc(durum.veriHata)}</p>` : ''}
      <div class="iki"><div><h2 class="et">Örnek veriler</h2><ul class="satirlar" id="ornekler"><li class="satir"><span class="mono">Örnekler yükleniyor…</span></li></ul></div>
        <div><h2 class="et">Kendi verin</h2><label class="birak" id="birak">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 16V3m-5 5 5-5 5 5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/></svg>
          <span><b>Excel veya CSV dosyanı buraya bırak</b><span class="mono">.xlsx, .xlsm, .csv · En fazla 10 MB</span></span>
          <input type="file" id="dosya" accept=".xlsx,.xlsm,.csv" aria-label="Dosya seç"><span class="dugme ince">Dosya seç</span></label>
          <p class="dosya-notu">İlk satırda sütun adları olmalı.${TARAYICI ? ' Veriler bu sekmede işlenir. Kapatmadan önce kaydet.' : ''}
            <a href="${esc(document.querySelector('.kilavuz').href)}#veri" target="_blank" rel="noopener">EViews (.wf1) verisi nasıl aktarılır?</a></p>
        </div></div></div>`;
  }
  async function ornekleriDoldur() {
    const liste = $('ornekler');
    if (!liste) return;
    try {
      if (!durum.ornekler) durum.ornekler = await istek('/api/ornekler');
      if (!liste.isConnected) return;
      liste.innerHTML = durum.ornekler.map((e) => `<li class="satir"><span><b>${esc(e.ad)}</b><span class="mono" title="${esc(e.not)}">${esc(ORNEK_OZET[e.id] || e.not)}</span></span><button type="button" class="dugme ince" data-e="ornek" aria-label="${esc(e.ad)} · Aç" data-ornek="${esc(e.id)}"${e.eksik ? ' disabled' : ''}>${e.eksik ? 'Yüklenemedi' : 'Aç'}</button></li>`).join('');
    } catch (e) { liste.innerHTML = `<li class="satir"><span class="hata">${esc(e.message)}</span></li>`; }
  }

  // ================================================================ işler
  function calismaVar() {
    // Yalnızca açılmış ders sonucunu (otomatik RESID dahil) kullanıcı çalışmasından ayır.
    if (ornekOturumu?.degisti) return true;
    if (ornekOturumu?.hazirPencere && durum.pencereler.every(p => p === ornekOturumu.hazirPencere || p === ornekOturumu.ikinciPencere)) return false;
    return durum.veri && (durum.pencereler.some(p => !p.ornekTablo || p.gorunum !== 'tablo' || Object.keys(p.raporlar).length) || durum.veri.sutunlar.some(c => c.turetilmis));
  }
  if (TARAYICI) window.addEventListener('beforeunload', e => {
    if (!calismaVar()) return;
    e.preventDefault();
    e.returnValue = true;
  });
  async function veriYukle(yol, secenek, hazirModel = false) {
    if (durum.yukleniyor) return;
    if (calismaVar() && !window.confirm('Yeni veri açınca mevcut analizler ve ürettiğin seriler kapanır. Kaydettiysen devam et.')) return;
    durum.yukleniyor = true;
    const info=document.querySelector('.giris .alt');
    if(info&&!info.textContent)info.textContent=hazirModel?'Hesaplanıyor…':'Veri açılıyor…';
    try {
      const hizli = ornekTablolari?.[yol];
      if (hizli) {
        const kimlik = 'ornek:' + (++isciNo);
        ornekOturumu = { kimlik, yol, kayit: null };
        durum.veri = { ...hizli.veri, veri_id: kimlik };
        onHazirlik(kimlik);
      } else {
        durum.veri = await istek(yol, secenek);
        ornekOturumu = null;
      }
      $('komut').value = '';
      durum.komut.gecmis = [];
      durum.komut.konum = -1;
      Object.assign(durum, { secim: [], pencereler: [], aktif: null, diyalog: null, veriHata: null });
      if (!hazirModel && yol.startsWith('/api/ornek/')) {
        const adlar = sayisalSutunlar().filter(c => c.rol === 'degisken').map(c => c.ad);
        if (adlar.length) {
          const p = yeniPencere(adlar.length === 1 ? 'seri' : 'grup', { adlar, ornekTablo: yol.split('/').pop() });
          if (hizli) p.veri = hizli.tablo;
          pencereEkle(p);
        }
      }
      if (aktifPencere()?.ornekTablo && !durum.veri.panel) ileti(null);
      else ileti(durum.veri.panel ? 'Panel verisi açıldı. Panel düğmesiyle sabit etkiler, rassal etkiler ve Hausman testini çalıştırabilirsin.' : `${durum.veri.ad} açıldı: ${durum.veri.toplam} gözlem. Serileri sırayla seç (ilk seçilen bağımlı) ve Denklem'e bas.`);
    } catch (e) { durum.veriHata = e.message; }
    finally { durum.yukleniyor = false; }
    if (!hazirModel || durum.veriHata) ciz();
    if (!hazirModel && !durum.veriHata && aktifPencere()?.ornekTablo) window.scrollTo(0, 0);
  }
  function dosyaGonder(d) {
    if (d.size > 10 * 1024 * 1024) { durum.veriHata = 'Dosya çok büyük. En fazla 10 MB yükleyebilirsin.'; return ciz(); }
    if (!/\.(xlsx|xlsm|csv)$/i.test(d.name)) {
      durum.veriHata = /\.wf1$/i.test(d.name)
        ? 'Bu EViews çalışma dosyası doğrudan açılamaz. EViews’te File → Save As ile serileri .xlsx olarak dışa aktar. Aşağıdaki bağlantıda adımları görebilirsin.'
        : 'Yalnız .xlsx, .xlsm ve .csv dosyaları açılır. Dosyanı bu biçimlerden birinde farklı kaydet. Sadece uzantıyı değiştirmek yetmez.';
      return ciz();
    }
    veriYukle('/api/veri', { method: 'POST', body: d, headers: { 'X-Dosya-Adi': encodeURIComponent(d.name) } });
  }
  const yontemAlanlari = (p) => (p.yontem === 'tsls' ? { yontem: 'tsls', araclar: p.araclar, arac_sabit: p.aracSabit !== false }
    : p.yontem === 'binary' ? { yontem: 'binary', binary_tur: p.ikiliTur || 'probit' }
    : p.yontem === 'arch' ? { yontem: 'arch', arch_q: p.archQ || 1, garch_p: p.garchP === undefined ? 1 : p.garchP } : { yontem: 'ls' });
  async function denklemCalistir(p) {
    const g = { veri_id: durum.veri.veri_id, spec: p.spec, kovaryans: p.kov, orneklem: p.orneklem || '', bg_gecikme: p.ayar.bg, arch_gecikme: p.ayar.arch, reset_terim: p.ayar.reset, ...yontemAlanlari(p) };
    if (p.chow !== null) g.chow_nokta = p.chow;
    const s = await yolla('/api/denklem', g);
    if (g.veri_id !== durum.veri?.veri_id) throw new Error('Veri değişti, önceki tahmin kapatıldı.');
    veriyiTazele(s.veri); delete s.veri;
    p.raporlar = {};
    if (!gorunumListesi(s).some(x => x.k === p.gorunum)) p.gorunum = 'cikti';
    p.sonuc = s; p.orneklem = s.orneklem_metin; p.hata = null;
    if (s.chow_not) p.chow = null;
    if (s.veri_turu === 'kesit' && p.het === 'arch') p.het = 'bpg';
    if (p.wald.metin && p.wald.sonuc) await waldCalistir(p, true);
  }
  async function yenidenTahmin(p, degis) {
    const eski = { kov: p.kov, ayar: { ...p.ayar }, chow: p.chow };
    if (degis) degis();
    p.bekle = true; ciz();
    try { await denklemCalistir(p); } catch (e) { Object.assign(p, eski); p.hata = e.message; }
    p.bekle = false; ciz();
  }
  async function waldCalistir(p, sessiz) {
    try {
      p.wald.sonuc = await yolla('/api/wald', { veri_id: durum.veri.veri_id, spec: p.spec, kovaryans: p.kov, orneklem: p.orneklem, kisit: p.wald.metin, ...yontemAlanlari(p) });
      p.wald.hata = null;
    } catch (e) { p.wald.sonuc = null; if (!sessiz) p.wald.hata = e.message; }
  }
  function denklemDiyalogu(p) {
    const sec = durum.secim;
    const spec = p ? p.spec : sec.length ? [...sec, 'c'].join(' ') : '';  // EViews Open as Equation: c sonda
    durum.diyalog = { tur: 'denklem', pencere: p ? p.id : null, spec, orneklem: p ? p.orneklem : durum.veri.orneklem_metin, kov: p ? p.kov : 'ols',
      yontem: p ? p.yontem : 'ls', araclar: p ? p.araclar : '', aracSabit: p ? p.aracSabit : true, ikiliTur: p ? p.ikiliTur : 'probit', archQ: p ? p.archQ : 1, garchP: p ? p.garchP : 1, hata: null };
    diyalogCiz();
  }
  async function denklemAc(o, komuttan) {
    const p = yeniPencere('denklem', o);
    await denklemCalistir(p);
    pencereEkle(p);
    ileti(`${komuttan ? 'Tahmin edildi' : 'Denklem açıldı'}: ${p.sonuc.komut}`);
    return p;
  }
  function seriAc(adlar) {
    const tur = adlar.length === 1 ? 'seri' : 'grup';
    const var_ = durum.pencereler.find((q) => q.tur === tur && q.adlar.join('|') === adlar.join('|'));
    if (var_) {
      durum.aktif = var_.id;
      var_.gorunum = 'tablo';
      if (var_.veri?.hata) var_.veri = null;
    } else pencereEkle(yeniPencere(tur, { adlar }));
    ciz();
    pencereyeGit();
  }
  async function seriUret(ad, metin) {
    durum.veri = await yolla('/api/seri-ifade', { veri_id: durum.veri.veri_id, ad, ifade: metin });
    veriyiTazele(durum.veri);
    ileti(`${ad} serisi üretildi: ${ad} = ${metin}`);
  }
  async function orneklemAyarla(metin) {
    const v = await yolla('/api/orneklem', { veri_id: durum.veri.veri_id, metin });
    veriyiTazele(v);
    ileti(`Sample: ${v.orneklem_metin} (${v.secili} gözlem). Açık denklemler kendi örneklemlerini korur; yeni denklemler bunu kullanır.`);
  }

  // ---------------------------------------------------------------- komut satırı
  const KOMUTLAR = 'Desteklenen komutlar: ls, tsls (… @ araçlar), logit, probit, binary(d=l), arch(1,1), ardl(1,1), equation ad.ls, testadd, testdrop, forecast, series / genr, smpl, show, delete.';
  async function komutCalistir(ham) {
    const m = ham.trim();
    if (!m) return;
    const g = durum.komut.gecmis;
    if (g[g.length - 1] !== m) g.push(m);
    durum.komut.konum = -1;
    if (!durum.veri) { ileti('Önce bir örnek seç ya da dosya yükle.', true); return ciz(); }
    let r;
    try {
      if ((r = m.match(/^(?:(\w+)\.)?(testadd|testdrop|forecast)(?:\s+(.+))?$/i))) {
        const p = r[1] ? [...durum.pencereler].reverse().find(q => q.tur === 'denklem' && q.ad === evAd(r[1])) : aktifPencere();
        const k = r[2].toLowerCase();
        if (!p || p.tur !== 'denklem' || !gorunumListesi(p.sonuc).some(x => x.k === k)) throw new Error('Önce bir LS denklemi aç.');
        durum.aktif = p.id;
        p.gorunum = k;
        if (r[3]) {
          const [ad, ...aralik] = r[3].trim().split(/\s+/);
          await analizCalistir(p, k === 'forecast' ? { ad, aralik: aralik.join(' ') || p.orneklem, dinamik: '0' } : { terimler: r[3] });
        }
      }
      else if ((r = m.match(/^ardl(?:\s*\(\s*(\d+)\s*,\s*(\d+(?:\s*,\s*\d+)*)\s*\))?\s+(.+)$/i))) {
        const p = Number(r[1] ?? 1);
        if (p < 1 || p > 12) throw new Error('p için 1–12 arasında bir tam sayı seç.');
        await analizCalistir(ardlAc(r[3]), { spec: r[3], p, q: r[2] ?? '1', case: 3, secim: 'sabit', orneklem: '' });
      }
      else if ((r = m.match(/^ls\s+(.+)$/i))) await denklemAc({ spec: r[1] }, true);
      else if ((r = m.match(/^equation\s+([A-Za-z_]\w{0,23})\s*\.\s*ls\s+(.+)$/i))) await denklemAc({ ad: evAd(r[1]), spec: r[2] }, true);
      else if ((r = m.match(/^(?:equation\s+([A-Za-z_]\w{0,23})\s*\.\s*)?(logit|probit|binary(?:\s*\(\s*d\s*=\s*([lnx])\s*\))?)\s+(.+)$/i))) {
        const k = r[2].toLowerCase(), d_ = (r[3] || '').toLowerCase();
        if (d_ === 'x') throw new Error('Extreme value (d=x) henüz yok; Logit (d=l) ya da Probit (d=n) kullan.');
        const tur = k === 'logit' || d_ === 'l' ? 'logit' : 'probit';
        await denklemAc({ ad: r[1] ? evAd(r[1]) : undefined, spec: r[4].trim(), yontem: 'binary', ikiliTur: tur }, true);
      } else if ((r = m.match(/^(?:equation\s+([A-Za-z_]\w{0,23})\s*\.\s*)?arch(?:\s*\(\s*(\d)\s*(?:,\s*(\d)\s*)?\))?\s+(.+)$/i))) {
        // EViews: arch(p,q) = p ARCH terimi, q GARCH terimi; verilmezse 1
        await denklemAc({ ad: r[1] ? evAd(r[1]) : undefined, spec: r[4].trim(), yontem: 'arch', archQ: Number(r[2] || 1), garchP: r[3] === undefined ? 1 : Number(r[3]) }, true);
      } else if ((r = m.match(/^(?:equation\s+([A-Za-z_]\w{0,23})\s*\.\s*)?tsls\s+(.+)$/i))) {
        const [sp, ar] = r[2].split('@');
        if (ar === undefined || !ar.trim()) throw new Error('TSLS için araç listesi @ işaretinden sonra yazılır. Örnek: tsls log(wage) c educ exper @ exper mothereduc fathereduc');
        await denklemAc({ ad: r[1] ? evAd(r[1]) : undefined, spec: sp.trim(), yontem: 'tsls', araclar: ar.trim() }, true);
      }
      else if ((r = m.match(/^(?:series|genr)\s+([^=\s]+)\s*=\s*(.+)$/i))) await seriUret(r[1], r[2]);
      else if ((r = m.match(/^smpl(?:\s+(.*))?$/i))) await orneklemAyarla((r[1] || '@all').trim());
      else if ((r = m.match(/^show\s+(.+)$/i))) {
        const adlar = r[1].trim().split(/\s+/).map((a) => { const c = sayisalSutunlar().find((x) => x.ad.toLowerCase() === a.toLowerCase()); if (!c) throw new Error(`${evAd(a)} adında seri yok.`); return c.ad; });
        seriAc(adlar); ileti(`Açıldı: ${adlar.map(evAd).join(' ')}`);
      } else if ((r = m.match(/^delete\s+(\S+)$/i))) {
        const c = sayisalSutunlar().find((x) => x.ad.toLowerCase() === r[1].toLowerCase());
        if (!c) throw new Error(`${evAd(r[1])} adında seri yok.`);
        veriyiTazele(await yolla('/api/seri-sil', { veri_id: durum.veri.veri_id, ad: c.ad }));
        ileti(`${c.ad} silindi.`);
      } else throw new Error(`Komut tanınmadı: ${m.split(/\s+/)[0]}. ${KOMUTLAR}`);
      $('komut').value = '';
    } catch (e) { ileti(e.message, true); }
    ciz();
  }

  // ================================================================ olaylar (tek yerden)
  function dersPenceresiAc(tur, ornek) {
    const sablon = ornek?.modeller?.[tur];
    if (tur === 'vecm' ? !sablon?.raporlar?.johansen || !sablon.raporlar.vecm : !sablon?.sonuc || !sablon.veri) return false;
    // Formlar ve sonuçlar bu pencereye ait. Paket sonraki açılışta aynı kalır.
    const model = JSON.parse(JSON.stringify(sablon));
    let p;
    if (tur === 'vecm') {
      p = yeniPencere('grup', { adlar: model.adlar, gorunum: 'vecm', alanlar: model.alanlar });
      p.raporlar = model.raporlar;
      p.veri = ornek.tablo;
    } else {
      const { ayar, sonuc, veri } = model;
      durum.veri = { ...veri, veri_id: ornekOturumu.kimlik };
      if (tur === 'ls' || tur === 'film') {
        ornekOturumu.tahmin = { yol: '/api/denklem', ayar };
        p = yeniPencere('denklem', { spec: ayar.spec, orneklem: sonuc.orneklem_metin, ad: tur === 'film' ? 'OLS1' : 'OLS2' });
        p.sonuc = sonuc;
        durum.komut.gecmis.push('ls ' + ayar.spec);
      } else {
        ornekOturumu.tahmin = { yol: '/api/ardl', ayar: { ...ayar, islem: 'ardl' } };
        p = yeniPencere('ardl', { ad: 'ARDL', gorunum: 'ardl', spec: ayar.spec });
        p.alanlar.ardl = { ...ayar, q: String(ayar.q) };
        p.raporlar.ardl = sonuc;
        durum.komut.gecmis.push(`ardl(${ayar.p},${ayar.q}) ${ayar.spec}`);
      }
    }
    pencereEkle(p);
    ornekOturumu.hazirPencere = p;
    ileti(`Ders örneği · ${tur === 'film' ? 'Tek değişkenli OLS' : tur === 'ls' ? 'OLS' : tur.toUpperCase()} sonucu önceden hesaplandı.`);
    return true;
  }
  async function dersOrnegi(tur, el) {
    if (durum.yukleniyor || durum.veri) return;
    if (el) {
      el.disabled = true;
      el.setAttribute('aria-busy', 'true');
      el.setAttribute('aria-label', 'Hesaplanıyor');
    }
    const yol = tur === 'vecm' ? '/api/ornek/pwt' : '/api/ornek/tuketim';
    await veriYukle(yol, undefined, true);
    if (!durum.veri || durum.veriHata) return;
    if (el) el.closest('.giris').inert = true;
    if (dersPenceresiAc(tur, ornekTablolari?.[yol])) {
      ciz();
    } else if (tur === 'vecm') {
      const p = yeniPencere('grup', { adlar: ['GSYH', 'SERMAYE', 'ISGUCU'], gorunum: 'johansen' });
      pencereEkle(p);
      await Promise.all([seriVerisiAl(p, true), analizCalistir(p, { gecikme: 2 }, true)]);
      if (aktifPencere() !== p) return;
      const j = p.raporlar.johansen;
      if (j?.iz_rank === 1 && j.maks_rank === 1) {
        p.gorunum = 'vecm';
        await analizCalistir(p, { gecikme: 2, rank: 1 }, true);
      }
      if (aktifPencere() !== p) return;
      ciz();
    } else {
      await komutCalistir(tur === 'ardl' ? 'ardl(1,1) tuketim c gelir' : tur === 'film' ? 'equation OLS1.ls tuketim c gelir' : 'ls tuketim c gelir faiz');
    }
    pencereyeGit();
  }
  const eylemler = {
    'wf-ac': el => {
      const kapali = $('wf').classList.toggle('wf-kapali');
      el.setAttribute('aria-expanded', String(!kapali));
    },
    'ana-sayfa': (el, e) => {
      e.preventDefault();
      if (durum.veri && (!ornekOturumu || calismaVar()) && !window.confirm('Ana sayfaya dönersen açık veri ve pencereler kapanır. Devam edilsin mi?')) return;
      Object.assign(durum, { veri: null, secim: [], pencereler: [], aktif: null, diyalog: null, veriHata: null });
      ornekOturumu = null;
      if (['#ols', '#film', '#ardl', '#vecm', '#turkiye'].includes(location.hash)) history.replaceState(null, '', location.href.split('#')[0]);
      ileti(null);
      $('komut').value = '';
      durum.komut.gecmis = [];
      durum.komut.konum = -1;
      try { sessionStorage.removeItem('ekonometri8'); } catch (er) { /* yok say */ }
      ciz(); window.scrollTo(0, 0);
    },
    'dy-veri': () => { durum.veriHata = null; durum.diyalog = { tur: 'veri' }; diyalogCiz(); },
    'ilk-film': el => dersOrnegi('film', el),
    'ilk-model': el => dersOrnegi('ls', el),
    'ilk-ardl': el => dersOrnegi('ardl', el),
    'ilk-vecm': el => dersOrnegi('vecm', el),
    'ardl-ac': () => { ardlAc(); pencereyeGit(); },
    'panel-ac': panelAc,
    excel: async (el) => {
      el.disabled = true;
      el.textContent = 'Hazırlanıyor…';
      try {
        const { xlsx } = await yolla('/api/excel', { veri_id: durum.veri.veri_id });
        const bayt = Uint8Array.from(atob(xlsx), c => c.charCodeAt(0));
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([bayt], {type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));
        a.download = 'Ekonometri-veri.xlsx';
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 30000);
        ileti('Geçerli sayfanın tüm satırları ve üretilmiş seriler Excel dosyasına aktarıldı.');
      } catch (e) { ileti(e.message, true); }
      ciz();
    },
    'dy-denklem': () => denklemDiyalogu(null),
    'faiz-ekle': async el => {
      const p = aktifPencere(), kimlik = durum.veri.veri_id;
      if (!p || p.karsilastiriliyor || dersCifti(p)) return;
      p.karsilastiriliyor = true;
      el.disabled = true;
      el.textContent = 'Hesaplanıyor…';
      const spec = 'tuketim c gelir faiz';
      try {
        // İlk indirmeyi bekletme. Sadece dokunulmamış web örneğinde aynı motorla
        // hazırlanmış tabloyu kullan. Sonraki gerçek istek OLS2'nin RESID'ini kurar.
        const ot = ornekOturumu;
        const hazir = !isciHazir && ot?.hazirPencere === p && !ot.degisti && !ot.kayit
          && ornekTablolari[ot.yol]?.modeller?.ls;
        let q;
        if (hazir && hazir.ayar.spec === spec && hazir.sonuc.orneklem_metin === p.orneklem) {
          const { ayar, sonuc, veri } = JSON.parse(JSON.stringify(hazir));
          ot.tahmin = { yol: '/api/denklem', ayar };
          veriyiTazele({ ...veri, veri_id: kimlik });
          q = yeniPencere('denklem', { ad: 'OLS2', spec, orneklem: p.orneklem });
          q.sonuc = sonuc;
          ot.ikinciPencere = q;
          pencereEkle(q);
          ileti('Ders örneği · Her iki OLS sonucu önceden hesaplandı. Estimate ile yeniden hesaplayabilirsin.');
        } else {
          q = await denklemAc({ ad: 'OLS2', spec, orneklem: p.orneklem, kov: p.kov }, true);
        }
        durum.komut.gecmis.push('equation OLS2.ls ' + spec);
        const a = p.sonuc, b = q.sonuc;
        if (a.gozlem === b.gozlem && a.orneklem_metin === b.orneklem_metin &&
            a.seri.etiket.every((v,i) => v === b.seri.etiket[i])) {
          p.karsilastirma = q.karsilastirma = { ilk: a, son: b };
        }
      } catch (e) { if (kimlik === durum.veri?.veri_id) ileti(e.message, true); }
      finally { delete p.karsilastiriliyor; }
      if (kimlik === durum.veri?.veri_id) { ciz(); pencereyeGit(); }
    },
    'dy-estimate': () => denklemDiyalogu(aktifPencere()),
    'dy-genr': () => { durum.diyalog = { tur: 'genr', metin: '', hata: null }; diyalogCiz(); },
    'dy-sample': () => {
      const m = durum.veri.orneklem_metin || '', i = m.toLowerCase().indexOf(' if ');
      durum.diyalog = { tur: 'sample', aralik: i >= 0 ? m.slice(0, i) : m, kosul: i >= 0 ? m.slice(i + 4) : '', hata: null }; diyalogCiz();
    },
    'dy-kapat': diyalogKapat,
    perde: (el, e) => { if (e.target === el) diyalogKapat(); },
    ornek: (el) => veriYukle('/api/ornek/' + el.dataset.ornek),
    sec: (el, e) => {
      if (e.detail === 2) return; // İkinci tıklamayı dblclick işleyecek.
      const ad = el.dataset.ad, i = durum.secim.indexOf(ad);
      if (i >= 0) durum.secim.splice(i, 1); else durum.secim.push(ad);
      secimiGuncelle();
    },
    'secim-temizle': () => {
      const ad = durum.secim[0];
      durum.secim = [];
      secimiGuncelle();
      $('wf').querySelector(`.wf-oge[data-ad="${CSS.escape(ad)}"]`)?.focus({ preventScroll: true });
    },
    'ac-seri': () => { if (durum.secim.length === 1) seriAc([durum.secim[0]]); },
    'ac-grup': () => { if (durum.secim.length) seriAc([...durum.secim]); },
    'ac-c': () => { const v = durum.pencereler.find((q) => q.tur === 'katsayi'); if (v) durum.aktif = v.id; else pencereEkle(yeniPencere('katsayi', {})); ciz(); },
    'grup-denklem': () => { durum.secim = [...aktifPencere().adlar]; secimiGuncelle(); denklemDiyalogu(null); },
    'pen-sec': (el) => { durum.aktif = el.dataset.id; ciz(); },
    'pen-kapat': (el) => {
      const i = durum.pencereler.findIndex((q) => q.id === el.dataset.id);
      durum.pencereler.splice(i, 1);
      if (durum.aktif === el.dataset.id) durum.aktif = (durum.pencereler[Math.min(i, durum.pencereler.length - 1)] || {}).id || null;
      ciz();
    },
    'gor-kaydir': el => {
      const alan = el.closest('nav').querySelector('ul');
      alan.scrollBy({ left: Number(el.dataset.yon) * alan.clientWidth * .8,
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    },
    gor: (el) => {
      const p = aktifPencere();
      p.gorunum = el.dataset.k;
      ciz();
      const etkin = document.querySelector('.gor.etkin');
      etkin?.focus({ preventScroll: true });
      const hedef = document.querySelector('.gor-icerik');
      if (hedef && hedef.getBoundingClientRect().top < document.querySelector('.ust').getBoundingClientRect().bottom) {
        hedef.scrollIntoView({ block: 'start' });
      }
    },
    evkopya: (el) => panoyaKopyala(evMetinler[Number(el.dataset.no)], el),
    yazdir: () => window.print(),
    halka: halkaSec,
    'test-git': (el) => { const p = aktifPencere(), g = TEST_GORUNUM[el.dataset.kod]; if (!g) return; p.gorunum = g[0]; if (g[1]) p.het = g[1]; ciz(); const i = document.querySelector('.gor-icerik'); if (i && window.innerWidth < 1600) i.scrollIntoView({ block: 'start' }); },
    oneri: (el) => {
      const p = aktifPencere(), e = el.dataset.eylem;
      if (e === 'nw' || e === 'white') yenidenTahmin(p, () => { p.kov = e; });
      else if (e === 'estimate') denklemDiyalogu(p);
      else { durum.diyalog = { tur: 'genr', metin: '', hata: null }; diyalogCiz(); }
    },
  };
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-e]');
    if (!el || el.disabled) return;
    const fn = eylemler[el.dataset.e];
    if (!durum.diyalog && (el.dataset.e.startsWith('dy-') || ['grup-denklem', 'oneri'].includes(el.dataset.e))) geriOdak = el;
    if (fn) fn(el, e);
  });
  document.addEventListener('dblclick', (e) => {
    const el = e.target.closest('.wf-oge[data-ad]');
    if (!el) return;
    if (!durum.secim.includes(el.dataset.ad)) durum.secim.push(el.dataset.ad);
    seriAc([el.dataset.ad]);
  });
  document.addEventListener('keydown', (e) => {
    if (durum.diyalog && e.key === 'Escape') { e.preventDefault(); diyalogKapat(); return; }
    if (durum.diyalog && e.key === 'Tab') {
      const kutu = document.querySelector('.diyalog');
      const alanlar = [...kutu.querySelectorAll('input, textarea, select, button, a[href]')]
        .filter(el => !el.matches(':disabled') && el.getClientRects().length && el.tabIndex >= 0
          && (el.type !== 'radio' || el.checked || !kutu.querySelector(`input[name="${el.name}"]:checked`)));
      if (!alanlar.length) { e.preventDefault(); return; }
      const i = alanlar.indexOf(document.activeElement);
      if (i < 0 || (e.shiftKey ? i === 0 : i === alanlar.length - 1)) {
        e.preventDefault();
        alanlar[e.shiftKey ? alanlar.length - 1 : 0].focus();
      }
      return;
    }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('circle[data-e]')) { e.preventDefault(); if (!e.repeat) halkaSec(e.target); return; }
    if (e.target.id === 'dy-spec' && e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); e.target.form.requestSubmit(); return; }
    if (e.target.id === 'komut' && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
      const k = durum.komut, g = k.gecmis;
      if (!g.length) return;
      e.preventDefault();
      if (e.key === 'ArrowUp') k.konum = k.konum < 0 ? g.length - 1 : Math.max(0, k.konum - 1);
      else k.konum = k.konum < 0 ? -1 : k.konum + 1 >= g.length ? -1 : k.konum + 1;
      e.target.value = k.konum < 0 ? '' : g[k.konum];
      return;
    }
    if (e.target.classList && e.target.classList.contains('wf-oge') && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      e.preventDefault();
      const hepsi = [...document.querySelectorAll('.wf-oge')], i = hepsi.indexOf(e.target);
      const s = hepsi[i + (e.key === 'ArrowDown' ? 1 : -1)]; if (s) s.focus();
    }
  });
  document.addEventListener('input', (e) => {
    const form = e.target.form, p = aktifPencere();
    if (ornekOturumu && form?.dataset.f) ornekOturumu.degisti = true;
    if (form?.dataset.f !== 'analiz' || !p) return;
    const alanlar = Object.fromEntries(new FormData(form));
    if (durum.komut.hata) {
      ileti(null);
      $('komut-ileti').textContent = '';
      $('komut-ileti').classList.remove('hata-ileti');
    }
    if (p.tur === 'panel') {
      for (const g of PANEL_ANALIZ) p.alanlar[g.k] = alanlar;
    } else p.alanlar[p.gorunum] = alanlar;
    if (p.tur === 'panel') p.raporlar = {};
    else delete p.raporlar[p.gorunum];
    // Johansen gecikmesi değiştiğinde eski rank ve VECM sonucu artık geçerli olmayabilir.
    if (p.gorunum === 'johansen') {
      delete p.alanlar.vecm;
      delete p.raporlar.vecm;
    }
    form.parentElement.querySelectorAll('.ev-kart,.hata,.ders-ozet').forEach(el => el.remove());
    kaydet();
  });
  document.addEventListener('change', async (e) => {
    const el = e.target;
    if (el.id === 'dosya' && el.files[0]) return dosyaGonder(el.files[0]);
    const d = el.dataset && el.dataset.d;
    if (!d) return;
    const p = aktifPencere();
    if (d === 'ayar') yenidenTahmin(p, () => { p.ayar[el.dataset.k] = Number(el.value); });
    else if (d === 'chow') yenidenTahmin(p, () => { p.chow = Number(el.value); });
    else if (d === 'het') { p.het = el.value; ciz(); }
    else if (d === 'dy-yontem') {  // Equation Estimation: yöntem değişince yazılanları koru, alanları yeniden çiz
      const dy = durum.diyalog;
      dy.spec = $('dy-spec').value; dy.orneklem = $('dy-orneklem').value; dy.yontem = el.value;
      dy.kov = (document.querySelector('input[name=dy-kov]:checked') || {}).value || dy.kov;
      if ($('dy-arac')) { dy.araclar = $('dy-arac').value; dy.aracSabit = $('dy-arac-sabit').checked; }
      const ikili = el.form.querySelector('input[name=dy-ikili]:checked');
      if (ikili) dy.ikiliTur = ikili.value;
      if ($('dy-arch')) { dy.archQ = Number($('dy-arch').value); dy.garchP = Number($('dy-garch').value); }
      dy.hata = null;
      diyalogCiz();
    }
    else if (d === 'kok') { p.kok[el.dataset.k] = el.dataset.k === 'derece' ? Number(el.value) : el.value; if (p.kok.test === 'kpss' && p.kok.reg === 'n') p.kok.reg = 'c'; p.kok.sonuc = null; ciz(); }
    else if (d === 'sayfa') {
      if ((durum.pencereler.length || durum.veri.sutunlar.some(c => c.turetilmis)) && !window.confirm('Sayfayı değiştirirsen açık pencereler ve ürettiğin seriler kapanır. Devam?')) { el.value = durum.veri.sayfa; return; }
      try { durum.veri = await yolla('/api/sayfa', { veri_id: durum.veri.veri_id, sayfa: el.value }); Object.assign(durum, { secim: [], pencereler: [], aktif: null }); ileti(`Sayfa: ${el.value}`); } catch (er) { ileti(er.message, true); }
      ciz();
    } else if (d === 'ayirici') {
      if ((durum.pencereler.length || durum.veri.sutunlar.some(c => c.turetilmis)) && !window.confirm('Ayırıcıyı değiştirmek açık analizleri ve üretilmiş serileri sıfırlar. Devam edilsin mi?')) { ciz(); return; }
      try { durum.veri = await yolla('/api/ayirici', { veri_id: durum.veri.veri_id, sutun: el.dataset.sutun, mod: el.value }); Object.assign(durum, { secim: [], pencereler: [], aktif: null }); } catch (er) { ileti(er.message, true); }
      ciz();
    }
  });
  document.addEventListener('submit', async (e) => {
    const form = e.target, t = form.dataset.f;
    if (!t) return;
    e.preventDefault();
    if (t === 'komut') {
      if (durum.yukleniyor) return;
      const komut = $('komut');
      if (komut.readOnly) return;
      komut.readOnly = true;
      const eski = durum.aktif;
      try {
        await komutCalistir(komut.value);
        if (eski !== durum.aktif && durum.aktif && !durum.komut.hata) pencereyeGit();
      }
      finally { komut.readOnly = false; }
      return;
    }
    const d = durum.diyalog, p = aktifPencere();
    if (t === 'analiz') return analizCalistir(p, Object.fromEntries(new FormData(form)));
    if (t === 'denklem') {
      if (d.bekle) return;
      d.spec = $('dy-spec').value; d.orneklem = $('dy-orneklem').value; d.yontem = $('dy-yontem').value;
      if ($('dy-arac')) { d.araclar = $('dy-arac').value; d.aracSabit = $('dy-arac-sabit').checked; }
      const ik = form.querySelector('input[name=dy-ikili]:checked'); if (ik) d.ikiliTur = ik.value;
      if ($('dy-arch')) { d.archQ = Number($('dy-arch').value); d.garchP = Number($('dy-garch').value); }
      d.kov = (form.querySelector('input[name=dy-kov]:checked') || {}).value || 'ols';
      const ek = { yontem: d.yontem, araclar: d.araclar || '', aracSabit: d.aracSabit !== false, ikiliTur: d.ikiliTur || 'probit', archQ: d.archQ || 1, garchP: d.garchP === undefined ? 1 : d.garchP };
      d.bekle = true; d.hata = null; diyalogCiz();
      try {
        if (d.pencere) {
          const q = durum.pencereler.find((x) => x.id === d.pencere);
          const yeni = Object.assign(yeniPencere('denklem', { ad: q.ad, spec: d.spec, kov: d.kov, orneklem: d.orneklem, ayar: q.ayar, het: q.het, gorunum: q.gorunum, ...ek }), { id: q.id });
          await denklemCalistir(yeni);
          durum.pencereler[durum.pencereler.indexOf(q)] = yeni; durum.aktif = yeni.id;
          ileti(`Yeniden tahmin edildi: ${yeni.sonuc.komut}`);
        } else await denklemAc({ spec: d.spec, kov: d.kov, orneklem: d.orneklem, ...ek });
        durum.diyalog = null;
      } catch (er) { d.hata = er.message; d.bekle = false; return diyalogCiz(); }
      ciz();
      pencereyeGit();
      return;
    }
    if (t === 'genr') {
      d.metin = $('dy-genr').value;
      const r = d.metin.match(/^\s*([^=\s]+)\s*=\s*(.+)$/);
      if (!r) { d.hata = 'Biçim: ad = ifade. Örnek: lw = log(wage)'; return ciz(); }
      try { await seriUret(r[1], r[2]); durum.diyalog = null; } catch (er) { d.hata = er.message; }
      return ciz();
    }
    if (t === 'sample') {
      d.aralik = $('dy-aralik').value; d.kosul = $('dy-kosul').value;
      try { await orneklemAyarla((d.aralik.trim() || '@all') + (d.kosul.trim() ? ' if ' + d.kosul.trim() : '')); durum.diyalog = null; } catch (er) { d.hata = er.message; }
      return ciz();
    }
    if (t === 'wald') {
      p.wald.metin = $('wald-kisit').value;
      await waldCalistir(p, false); ciz();
      const el = $('wald-kisit'); if (el) el.focus();
      return;
    }
    if (t === 'kok') {
      const k = p.kok;
      try { k.sonuc = await yolla('/api/birimkok', { veri_id: durum.veri.veri_id, seri: p.adlar[0], test: k.test, derece: k.derece, regresyon: k.reg }); k.hata = null; }
      catch (er) { k.sonuc = null; k.hata = er.message; }
      ciz();
    }
  });
  ['dragenter', 'dragover'].forEach((o) => document.addEventListener(o, (e) => { const k = e.target.closest && e.target.closest('#birak'); if (k) { e.preventDefault(); k.classList.add('uzerinde'); } }));
  ['dragleave', 'drop'].forEach((o) => document.addEventListener(o, (e) => { const k = e.target.closest && e.target.closest('#birak'); if (k) { e.preventDefault(); k.classList.remove('uzerinde'); } }));
  document.addEventListener('drop', (e) => { if (e.target.closest && e.target.closest('#birak') && e.dataTransfer.files[0]) dosyaGonder(e.dataTransfer.files[0]); });

  async function panoyaKopyala(metin, dugme) {
    const eski = dugme.textContent;
    try { await navigator.clipboard.writeText(metin); dugme.textContent = 'Kopyalandı'; }
    catch (e) {
      const t = document.createElement('textarea'); t.value = metin; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); dugme.textContent = 'Kopyalandı'; } catch (e2) { dugme.textContent = 'Kopyalanamadı'; }
      t.remove();
    }
    setTimeout(() => { dugme.textContent = eski; }, 1600);
  }

  // ---------------------------------------------------------------- başlat
  geriYukle().then(() => {
    if (!durum.veri && location.hash === '#turkiye') {
      return veriYukle('/api/ornek/pwt');
    }
    const tur = new Map([['#film', 'film'], ['#ols', 'ls'], ['#ardl', 'ardl'], ['#vecm', 'vecm']]).get(location.hash);
    if (!durum.veri && tur) return dersOrnegi(tur);
    ciz();
  }, ciz);
  if (!TARAYICI) istek('/api/surum').catch(() => {
    $('isci-durum').textContent = 'Eski sunucu açık. Yeni işlemler için Ekonometri-Demo klasöründeki Ekonometri Aç.command dosyasını başlat.';
    $('isci-durum').hidden = false;
  });
})();
