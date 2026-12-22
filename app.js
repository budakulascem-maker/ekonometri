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
var Studio=(()=>{var Xo=Object.defineProperty;var hd=Object.getOwnPropertyDescriptor;var ud=Object.getOwnPropertyNames;var dd=Object.prototype.hasOwnProperty;var fd=(i,e)=>{for(var t in e)Xo(i,t,{get:e[t],enumerable:!0})},pd=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of ud(e))!dd.call(i,s)&&s!==t&&Xo(i,s,{get:()=>e[s],enumerable:!(n=hd(e,s))||n.enumerable});return i};var md=i=>pd(Xo({},"__esModule",{value:!0}),i);var b_={};fd(b_,{markup:()=>M_,mount:()=>S_});var $i=(i,e,t)=>t>e?e:t<i?i:t;var qo=()=>{};var yi=i=>i*1e3,Kn=i=>i/1e3;var Yo=(i,e)=>e?i*(1e3/e):0;var Cc=(i,e,t=10)=>{let n="",s=Math.max(Math.round(e/t),2);for(let r=0;r<s;r++)n+=Math.round(i(r/(s-1))*1e4)/1e4+", ";return`linear(${n.substring(0,n.length-2)})`};var Ji=2e4;function Nr(i){let e=0,t=50,n=i.next(e);for(;!n.done&&e<Ji;)e+=t,n=i.next(e);return e>=Ji?1/0:e}function Rc(i,e=100,t){let n=t({...i,keyframes:[0,e]}),s=Math.min(Nr(n),Ji);return{type:"keyframes",ease:r=>n.next(s*r).value/e,duration:Kn(s)}}var gd=5;function Ic(i,e,t){let n=Math.max(e-gd,0);return Yo(t-i(n),e-n)}var ct={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1};var Zo=.001;function Pc({duration:i=ct.duration,bounce:e=ct.bounce,velocity:t=ct.velocity,mass:n=ct.mass}){let s,r;qo(i<=yi(ct.maxDuration),"Spring duration must be 10 seconds or less","spring-duration-limit");let a=1-e;a=$i(ct.minDamping,ct.maxDamping,a),i=$i(ct.minDuration,ct.maxDuration,Kn(i)),a<1?(s=l=>{let u=l*a,d=u*i,p=u-t,f=Fr(l,a),g=Math.exp(-d);return Zo-p/f*g},r=l=>{let d=l*a*i,p=d*t+t,f=Math.pow(a,2)*Math.pow(l,2)*i,g=Math.exp(-d),_=Fr(Math.pow(l,2),a);return(-s(l)+Zo>0?-1:1)*((p-f)*g)/_}):(s=l=>{let u=Math.exp(-l*i),d=(l-t)*i+1;return-Zo+u*d},r=l=>{let u=Math.exp(-l*i),d=(t-l)*(i*i);return u*d});let o=5/i,c=xd(s,r,o);if(i=yi(i),isNaN(c))return{stiffness:ct.stiffness,damping:ct.damping,duration:i};{let l=Math.pow(c,2)*n;return{stiffness:l,damping:a*2*Math.sqrt(n*l),duration:i}}}var _d=12;function xd(i,e,t){let n=t;for(let s=1;s<_d;s++)n=n-i(n)/e(n);return n}function Fr(i,e){return i*Math.sqrt(1-e*e)}var vd=["duration","bounce"],yd=["stiffness","damping","mass"];function Dc(i,e){return e.some(t=>i[t]!==void 0)}function Md(i){let e={velocity:ct.velocity,stiffness:ct.stiffness,damping:ct.damping,mass:ct.mass,isResolvedFromDuration:!1,...i};if(!Dc(i,yd)&&Dc(i,vd))if(i.visualDuration){let t=i.visualDuration,n=2*Math.PI/(t*1.2),s=n*n,r=2*$i(.05,1,1-(i.bounce||0))*Math.sqrt(s);e={...e,mass:ct.mass,stiffness:s,damping:r}}else{let t=Pc(i);e={...e,...t,mass:ct.mass},e.isResolvedFromDuration=!0}return e}function Or(i=ct.visualDuration,e=ct.bounce){let t=typeof i!="object"?{visualDuration:i,keyframes:[0,1],bounce:e}:i,{restSpeed:n,restDelta:s}=t,r=t.keyframes[0],a=t.keyframes[t.keyframes.length-1],o={done:!1,value:r},{stiffness:c,damping:l,mass:u,duration:d,velocity:p,isResolvedFromDuration:f}=Md({...t,velocity:-Kn(t.velocity||0)}),g=p||0,_=l/(2*Math.sqrt(c*u)),m=a-r,h=Kn(Math.sqrt(c/u)),w=Math.abs(m)<5;n||(n=w?ct.restSpeed.granular:ct.restSpeed.default),s||(s=w?ct.restDelta.granular:ct.restDelta.default);let y;if(_<1){let A=Fr(h,_);y=C=>{let R=Math.exp(-_*h*C);return a-R*((g+_*h*m)/A*Math.sin(A*C)+m*Math.cos(A*C))}}else if(_===1)y=A=>a-Math.exp(-h*A)*(m+(g+h*m)*A);else{let A=h*Math.sqrt(_*_-1);y=C=>{let R=Math.exp(-_*h*C),I=Math.min(A*C,300);return a-R*((g+_*h*m)*Math.sinh(I)+A*m*Math.cosh(I))/A}}let v={calculatedDuration:f&&d||null,next:A=>{let C=y(A);if(f)o.done=A>=d;else{let R=A===0?g:0;_<1&&(R=A===0?yi(g):Ic(y,A,C));let I=Math.abs(R)<=n,M=Math.abs(a-C)<=s;o.done=I&&M}return o.value=o.done?a:C,o},toString:()=>{let A=Math.min(Nr(v),Ji),C=Cc(R=>v.next(A*R).value,A,30);return A+"ms "+C},toTransition:()=>{}};return v}Or.applyToOptions=i=>{let e=Rc(i,100,Or);return i.ease=e.ease,i.duration=yi(e.duration),i.type="keyframes",i};var Br=438,$o=24,Sd=Or({keyframes:[0,1],duration:Br,bounce:.18}),Lc=Array.from({length:$o+1},(i,e)=>e===$o?1:Sd.next(Br*e/$o).value),Jo=i=>[i.left+i.width*.5,i.top+i.height*.5],bd=(i,e,t,n,s)=>"translate3d("+i*(1-s)+"px,"+e*(1-s)+"px,0) scale("+(t+(1-t)*s)+","+(n+(1-n)*s)+")";function Uc(i,e,t){let n=i.getBoundingClientRect(),[s,r]=Jo(n),a=e[0]-s,o=e[1]-r;return c=>bd(a,o,t[0],t[1],c)}function Nc(i,e,t,n,s){if(n.matches||!Element.prototype.animate)return null;let r=i.querySelector(s?".box":".sheet"),a=e.querySelector(".pocket"),o=(a||e).getBoundingClientRect(),c=e.matches(".object")&&t.detail?[t.clientX,t.clientY]:Jo(o),l=r.getBoundingClientRect(),u=a?[o.width,o.height]:[Math.min(83,o.width),38],d=s?[]:[...i.querySelectorAll(".emblem")],p=s?[]:i.querySelectorAll("header,.caption,.note:not(:empty)"),f=!s&&a?[...a.querySelectorAll(".gem")].map(R=>R.getBoundingClientRect()):[],g=u[0]/l.width,_=Uc(r,c,[g,s?g:u[1]/l.height]),m=d.map((R,I)=>{let M=f[I],T=M?Jo(M):[c[0]+(I%3-1)*20,c[1]+(d.length>3?I<3?-8:8:0)],S=(M?M.width:16)/R.offsetWidth;return Uc(R,T,[S,S])}),h=[];function w(R,I,M,T=0,S="linear"){let O=R.animate(I,{duration:M,delay:T,easing:S,fill:"both"});return h.push(O),O}let y=(R,I,M=0)=>w(R,Lc.map(T=>({transform:I(T)})),Br,M),v=w(r,Lc.map((R,I)=>({transform:_(R),opacity:Math.min(1,.25+I*.18)})),Br);d.forEach((R,I)=>{y(R,m[I],I*9),a||w(R,[{opacity:0},{opacity:1}],80)});for(let R of p)w(R,[{opacity:0,transform:"translateY(6px)"},{opacity:1,transform:"none"}],169,140,"ease-out");let A=!1;function C(){for(let R of h)R.cancel();h.length=0}return Promise.allSettled(h.map(R=>R.finished)).then(()=>{A||C()}),{async close(){if(A=!0,n.matches)return;if(h.length&&v.currentTime!=null&&v.currentTime<200){let I=[];for(let M of h)M.currentTime>0?(M.playbackRate=-1.3,M.play(),I.push(M.finished)):M.cancel();await Promise.allSettled(I);return}C();let R=(I,M)=>w(I,[{transform:M(1)},{transform:M(0)}],285,0,"cubic-bezier(.38,.01,.32,1)");R(r,_),d.forEach((I,M)=>{R(I,m[M]),a||w(I,[{opacity:1},{opacity:0}],88,196)});for(let I of p)w(I,[{opacity:1},{opacity:0}],107);w(r,[{opacity:1},{opacity:0}],110,175),await Promise.allSettled(h.map(I=>I.finished))},dispose(){A=!0,C()}}}var zr=globalThis.AudioContext||globalThis.webkitAudioContext,Fc="ekonometri.ses",Qi=!0,Et;try{Qi=localStorage.getItem(Fc)!=="off"}catch{}var Fs=new Map,Ki=new Set,Qn=24e3,Td=2*Math.PI,Oc={scene:.3,open:.34,press:.09,close:.21,select:.14,paper:.27,toggle:.185};function Bc(i){let e=Math.ceil(Qn*Oc[i]),t=Et?Et.createBuffer(1,e,Qn):new AudioBuffer({numberOfChannels:1,length:e,sampleRate:Qn}),n=t.getChannelData(0),s=4129;function r(c,l,u,d,p,f,g=.002){let _=0;for(let m=Math.round(c*Qn),h=0;m<n.length;m++,h++){let w=h/Qn;_+=Td/Qn*(d+(u-d)*Math.exp(-w/f)),n[m]+=l*Math.sin(_)*(1-Math.exp(-w/g))*Math.exp(-w/p)}}function a(c,l,u,d,p,f=.44){let g=Math.round(Qn*l),_=Math.round(Qn*c),m=0,h=0,w=0;for(let y=0;y<g&&_+y<n.length;y++){let v=y/g,A=Math.sin(Math.PI*.5*(v<f?v/f:(1-v)/(1-f)))**2;s=Math.imul(s,1664525)+1013904223>>>0;let C=s/2147483648-1;m+=d*(C-m),h+=p*(.52+.48*A)*(C-h),w+=.38*(h-m-w),n[_+y]+=u*w*A}}function o(c,l){a(c,.021,.21*l,.15,.85,.08),r(c,.14*l,840,287,.011,.002,6e-4),r(c,.055*l,1850,1120,.006,.001,4e-4),r(c+.007,.064*l,296,167,.019,.004)}i==="scene"?(a(0,.26,.29,.015,.108,.22),a(.015,.21,.061,.12,.52,.3),r(.02,.058,152,63,.05,.045,.012)):i==="press"?o(0,1):i==="open"?(a(0,.215,.115,.017,.22,.29),r(0,.114,158,392,.055,.019),r(.054,.06,492,587,.063,.012,.006),r(.057,.023,1120,1175,.046,.011)):i==="close"?(a(0,.18,.115,.022,.18),r(0,.074,465,202,.042,.031),o(.089,.46)):i==="paper"?(a(0,.22,.14,.072,.45,.32),a(.071,.19,.085,.042,.62,.41),a(.153,.07,.21,.02,.17,.16)):i==="toggle"?(o(0,.39),r(.011,.065,480,740,.039,.016)):(o(0,.74),r(.01,.061,403,523,.029,.009));for(let c=0;c<320;c++)n[n.length-1-c]*=c/320;return t}function cn(){return!!(Qi&&zr)}if(cn()){let i=globalThis.requestIdleCallback||(t=>setTimeout(t,80)),e=["open","scene","press","close","select","paper","toggle"];setTimeout(()=>i(function t(){if(!(!Qi||document.hidden)){try{if(!Et)Et=new zr;else{let n=e.shift();Fs.has(n)||Fs.set(n,Bc(n))}}catch{return}e.length&&i(t)}}),900)}function zc(){if(cn())try{(!Et||Et.state==="closed")&&(Et=new zr),Et.state!=="running"&&Et.resume().catch(()=>{})}catch{}}function kc(i){let e=Et.currentTime;i.gain.gain.setTargetAtTime(0,e,.003),i.source.stop(e+.018),Ki.delete(i)}function Vc(i){Qi=!!i;try{localStorage.setItem(Fc,Qi?"on":"off")}catch{}if(!Qi)for(let e of Ki)kc(e)}function An(i){if(!(!cn()||!Object.prototype.hasOwnProperty.call(Oc,i)||document.hidden))try{(!Et||Et.state==="closed")&&(Et=new zr),Et.state!=="running"&&Et.resume().catch(()=>{}),Fs.has(i)||Fs.set(i,Bc(i));let e=Et.createBufferSource(),t=Et.createGain();e.buffer=Fs.get(i),e.connect(t),t.connect(Et.destination);for(let s of Ki)(s.name===i||Ki.size>=3)&&kc(s);let n={name:i,source:e,gain:t};e.onended=()=>{Ki.delete(n),e.disconnect(),t.disconnect()},e.start(),Ki.add(n)}catch{}}var Ct=[0,5.4,10.4,15.2,19.6],jn=24.2,kr=[[3.6,4.5],[2,3.7],[2.2,3.8],[1.9,3.1],[2.7,3.1]],Vr=i=>(i%jn+jn)%jn,Os=i=>{let e=4;for(;i<Ct[e];)e--;return e},Rt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),je=(i,e,t)=>i+(e-i)*t,Le=(i,e,t)=>Rt((i-e)/(t-e)),hn=i=>i*i*i,Ft=i=>1-(1-i)**3,yt=i=>i<.5?4*i**3:1-(2-2*i)**3/2,xn=i=>Math.sin(Math.PI*Rt(i));function Cn(i,e=1.6,t=.6){if(i<=0)return 0;let n=2*Math.PI*e,s=n*Math.sqrt(1-t*t);return 1-Math.exp(-t*n*i)*(Math.cos(s*i)+t*n/s*Math.sin(s*i))}function ei(i){let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)}var mh=0,Fl=1,gh=2;var Ol=1,_h=2,Ln=3,Hn=0,Bt=1,fn=2,qn=0,Ai=1,Bl=2,zl=3,kl=4,Oa=5,ci=100,xh=101,vh=102,yh=103,Mh=104,Sh=200,Ba=201,bh=202,Th=203,fs=204,Ci=205,wh=206,Eh=207,Ah=208,Ch=209,Rh=210,Ih=211,Ph=212,Dh=213,Lh=214,za=0,ka=1,Va=2,Ri=3,Ha=4,Ga=5,Wa=6,Xa=7,Vl=0,Uh=1,Nh=2,Yn=0,Fh=1,Oh=2,Bh=3,zh=4,kh=5,Vh=6,Hh=7;var Hl=300,Fi=301,Oi=302,Ts=303,qa=304,wr=306,ua=1e3,li=1001,da=1002,Ht=1003,Gh=1004;var Er=1005;var Qt=1006,Ya=1007;var mi=1008;var wn=1009,Gl=1010,Wl=1011,ws=1012,Za=1013,gi=1014,En=1015,Es=1016,$a=1017,Ja=1018,As=1020,Xl=35902,ql=1021,Yl=1022,pn=1023,ps=1026,Cs=1027,Ka=1028,Qa=1029,Zl=1030,ja=1031;var eo=1033,Ar=33776,Cr=33777,Rr=33778,Ir=33779,to=35840,no=35841,io=35842,so=35843,ro=36196,ao=37492,oo=37496,lo=37808,co=37809,ho=37810,uo=37811,fo=37812,po=37813,mo=37814,go=37815,_o=37816,xo=37817,vo=37818,yo=37819,Mo=37820,So=37821,Pr=36492,bo=36494,To=36495,$l=36283,wo=36284,Eo=36285,Ao=36286;var Zs=2300,fa=2301,ha=2302,Tl=2400,wl=2401,El=2402;var Wh=3200,Xh=3201;var Jl=0,qh=1,Zn="",Mt="srgb",Ii="srgb-linear",$s="linear",it="srgb";var wi=7680;var Al=519,Yh=512,Zh=513,$h=514,Kl=515,Jh=516,Kh=517,Qh=518,jh=519,Cl=35044;var Ql="300 es",Sn=2e3,Js=2001;var Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ko=Math.PI/180,pa=180/Math.PI;function Rs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(It[i&255]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]+"-"+It[e&255]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[t&63|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[n&255]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function wd(i,e){return(i%e+e)%e}function Qo(i,e,t){return(1-t)*i+t*e}function Bs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function kt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Se=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],p=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=p,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(d!==_||c!==p||l!==f||u!==g){let m=1-o,h=c*p+l*f+u*g+d*_,w=h>=0?1:-1,y=1-h*h;if(y>Number.EPSILON){let A=Math.sqrt(y),C=Math.atan2(A,h*w);m=Math.sin(m*C)/A,o=Math.sin(o*C)/A}let v=o*w;if(c=c*m+p*v,l=l*m+f*v,u=u*m+g*v,d=d*m+_*v,m===1-o){let A=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=A,l*=A,u*=A,d*=A}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[a],p=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*d+c*f-l*p,e[t+1]=c*g+u*p+l*d-o*f,e[t+2]=l*g+u*f+o*p-c*d,e[t+3]=u*g-o*d-c*p-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),d=o(r/2),p=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=p*u*d+l*f*g,this._y=l*f*d-p*u*g,this._z=l*u*g+p*f*d,this._w=l*u*d-p*f*g;break;case"YXZ":this._x=p*u*d+l*f*g,this._y=l*f*d-p*u*g,this._z=l*u*g-p*f*d,this._w=l*u*d+p*f*g;break;case"ZXY":this._x=p*u*d-l*f*g,this._y=l*f*d+p*u*g,this._z=l*u*g+p*f*d,this._w=l*u*d-p*f*g;break;case"ZYX":this._x=p*u*d-l*f*g,this._y=l*f*d+p*u*g,this._z=l*u*g-p*f*d,this._w=l*u*d+p*f*g;break;case"YZX":this._x=p*u*d+l*f*g,this._y=l*f*d+p*u*g,this._z=l*u*g-p*f*d,this._w=l*u*d-p*f*g;break;case"XZY":this._x=p*u*d-l*f*g,this._y=l*f*d-p*u*g,this._z=l*u*g+p*f*d,this._w=l*u*d+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],p=n+o+d;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),d=Math.sin((1-t)*u)/l,p=Math.sin(t*u)/l;return this._w=a*d+this._w*p,this._x=n*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*u,this.y=n+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jo.copy(this).projectOnVector(e),this.sub(jo)}reflect(e){return this.sub(jo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jo=new U,Hc=new bn,We=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],p=n[2],f=n[5],g=n[8],_=s[0],m=s[3],h=s[6],w=s[1],y=s[4],v=s[7],A=s[2],C=s[5],R=s[8];return r[0]=a*_+o*w+c*A,r[3]=a*m+o*y+c*C,r[6]=a*h+o*v+c*R,r[1]=l*_+u*w+d*A,r[4]=l*m+u*y+d*C,r[7]=l*h+u*v+d*R,r[2]=p*_+f*w+g*A,r[5]=p*m+f*y+g*C,r[8]=p*h+f*v+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,p=o*c-u*r,f=l*r-a*c,g=t*d+n*p+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(s*l-u*n)*_,e[2]=(o*n-s*a)*_,e[3]=p*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(el.makeScale(e,t)),this}rotate(e){return this.premultiply(el.makeRotation(-e)),this}translate(e,t){return this.premultiply(el.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},el=new We;function jl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function eu(){let i=Ks("canvas");return i.style.display="block",i}var Gc={};function Pi(i){i in Gc||(Gc[i]=!0,console.warn(i))}function tu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Wc=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xc=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ed(){let i={enabled:!0,workingColorSpace:Ii,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===it&&(s.r=Vn(s.r),s.g=Vn(s.g),s.b=Vn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===it&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zn?$s:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Pi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Pi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ii]:{primaries:e,whitePoint:n,transfer:$s,toXYZ:Wc,fromXYZ:Xc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:e,whitePoint:n,transfer:it,toXYZ:Wc,fromXYZ:Xc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}}),i}var Ke=Ed();function Vn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ji,ma=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ji===void 0&&(ji=Ks("canvas")),ji.width=e.width,ji.height=e.height;let s=ji.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ji}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ks("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vn(t[n]/255)*255):t[n]=Vn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ad=0,ms=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Rs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(tl(s[a].image)):r.push(tl(s[a]))}else r=tl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function tl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ma.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cd=0,nl=new U,Ot=class i extends Gn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=li,s=li,r=Qt,a=mi,o=pn,c=wn,l=i.DEFAULT_ANISOTROPY,u=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Rs(),this.name="",this.source=new ms(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(nl).x}get height(){return this.source.getSize(nl).y}get depth(){return this.source.getSize(nl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ua:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ua:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=Hl;Ot.DEFAULT_ANISOTROPY=1;var mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],d=c[8],p=c[1],f=c[5],g=c[9],_=c[2],m=c[6],h=c[10];if(Math.abs(u-p)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(f+1)/2,A=(h+1)/2,C=(u+p)/4,R=(d+_)/4,I=(g+m)/4;return y>v&&y>A?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=C/n,r=R/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=C/s,r=I/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=R/r,s=I/r),this.set(n,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(p-u)*(p-u));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(d-_)/w,this.z=(p-u)/w,this.w=Math.acos((l+f+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ga=class extends Gn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Ot(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ms(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends ga{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qs=class extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _a=class extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hr.copy(n.boundingBox)),Hr.applyMatrix4(e.matrixWorld),this.union(Hr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zs),Gr.subVectors(this.max,zs),es.subVectors(e.a,zs),ts.subVectors(e.b,zs),ns.subVectors(e.c,zs),ti.subVectors(ts,es),ni.subVectors(ns,ts),Mi.subVectors(es,ns);let t=[0,-ti.z,ti.y,0,-ni.z,ni.y,0,-Mi.z,Mi.y,ti.z,0,-ti.x,ni.z,0,-ni.x,Mi.z,0,-Mi.x,-ti.y,ti.x,0,-ni.y,ni.x,0,-Mi.y,Mi.x,0];return!il(t,es,ts,ns,Gr)||(t=[1,0,0,0,1,0,0,0,1],!il(t,es,ts,ns,Gr))?!1:(Wr.crossVectors(ti,ni),t=[Wr.x,Wr.y,Wr.z],il(t,es,ts,ns,Gr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fn=[new U,new U,new U,new U,new U,new U,new U,new U],vn=new U,Hr=new dn,es=new U,ts=new U,ns=new U,ti=new U,ni=new U,Mi=new U,zs=new U,Gr=new U,Wr=new U,Si=new U;function il(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Si.fromArray(i,r);let o=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),c=e.dot(Si),l=t.dot(Si),u=n.dot(Si);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Rd=new dn,ks=new U,sl=new U,hi=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Rd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ks.subVectors(e,this.center);let t=ks.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ks,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ks.copy(e.center).add(sl)),this.expandByPoint(ks.copy(e.center).sub(sl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},On=new U,rl=new U,Xr=new U,ii=new U,al=new U,qr=new U,ol=new U,js=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,On)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=On.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(On.copy(this.origin).addScaledVector(this.direction,t),On.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){rl.copy(e).add(t).multiplyScalar(.5),Xr.copy(t).sub(e).normalize(),ii.copy(this.origin).sub(rl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Xr),o=ii.dot(this.direction),c=-ii.dot(Xr),l=ii.lengthSq(),u=Math.abs(1-a*a),d,p,f,g;if(u>0)if(d=a*c-o,p=a*o-c,g=r*u,d>=0)if(p>=-g)if(p<=g){let _=1/u;d*=_,p*=_,f=d*(d+a*p+2*o)+p*(a*d+p+2*c)+l}else p=r,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*c)+l;else p=-r,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*c)+l;else p<=-g?(d=Math.max(0,-(-a*r+o)),p=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+p*(p+2*c)+l):p<=g?(d=0,p=Math.min(Math.max(-r,-c),r),f=p*(p+2*c)+l):(d=Math.max(0,-(a*r+o)),p=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+p*(p+2*c)+l);else p=a>0?-r:r,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(rl).addScaledVector(Xr,p),f}intersectSphere(e,t){On.subVectors(e.center,this.origin);let n=On.dot(this.direction),s=On.dot(On)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,s=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,s=(e.min.x-p.x)*l),u>=0?(r=(e.min.y-p.y)*u,a=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,a=(e.min.y-p.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-p.z)*d,c=(e.max.z-p.z)*d):(o=(e.max.z-p.z)*d,c=(e.min.z-p.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,On)!==null}intersectTriangle(e,t,n,s,r){al.subVectors(t,e),qr.subVectors(n,e),ol.crossVectors(al,qr);let a=this.direction.dot(ol),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ii.subVectors(this.origin,e);let c=o*this.direction.dot(qr.crossVectors(ii,qr));if(c<0)return null;let l=o*this.direction.dot(al.cross(ii));if(l<0||c+l>a)return null;let u=-o*ii.dot(ol);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},et=class i{constructor(e,t,n,s,r,a,o,c,l,u,d,p,f,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,d,p,f,g,_,m)}set(e,t,n,s,r,a,o,c,l,u,d,p,f,g,_,m){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=u,h[10]=d,h[14]=p,h[3]=f,h[7]=g,h[11]=_,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/is.setFromMatrixColumn(e,0).length(),r=1/is.setFromMatrixColumn(e,1).length(),a=1/is.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let p=a*u,f=a*d,g=o*u,_=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=p-_*l,t[9]=-o*c,t[2]=_-p*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let p=c*u,f=c*d,g=l*u,_=l*d;t[0]=p+_*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=_+p*o,t[10]=a*c}else if(e.order==="ZXY"){let p=c*u,f=c*d,g=l*u,_=l*d;t[0]=p-_*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=_-p*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let p=a*u,f=a*d,g=o*u,_=o*d;t[0]=c*u,t[4]=g*l-f,t[8]=p*l+_,t[1]=c*d,t[5]=_*l+p,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let p=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*u,t[4]=_-p*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*d+g,t[10]=p-_*d}else if(e.order==="XZY"){let p=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=p*d+_,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=_*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Id,e,Pd)}lookAt(e,t,n){let s=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),si.crossVectors(n,Jt),si.lengthSq()===0&&(Math.abs(n.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),si.crossVectors(n,Jt)),si.normalize(),Yr.crossVectors(Jt,si),s[0]=si.x,s[4]=Yr.x,s[8]=Jt.x,s[1]=si.y,s[5]=Yr.y,s[9]=Jt.y,s[2]=si.z,s[6]=Yr.z,s[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],p=n[9],f=n[13],g=n[2],_=n[6],m=n[10],h=n[14],w=n[3],y=n[7],v=n[11],A=n[15],C=s[0],R=s[4],I=s[8],M=s[12],T=s[1],S=s[5],O=s[9],z=s[13],V=s[2],$=s[6],q=s[10],ce=s[14],W=s[3],ge=s[7],_e=s[11],Me=s[15];return r[0]=a*C+o*T+c*V+l*W,r[4]=a*R+o*S+c*$+l*ge,r[8]=a*I+o*O+c*q+l*_e,r[12]=a*M+o*z+c*ce+l*Me,r[1]=u*C+d*T+p*V+f*W,r[5]=u*R+d*S+p*$+f*ge,r[9]=u*I+d*O+p*q+f*_e,r[13]=u*M+d*z+p*ce+f*Me,r[2]=g*C+_*T+m*V+h*W,r[6]=g*R+_*S+m*$+h*ge,r[10]=g*I+_*O+m*q+h*_e,r[14]=g*M+_*z+m*ce+h*Me,r[3]=w*C+y*T+v*V+A*W,r[7]=w*R+y*S+v*$+A*ge,r[11]=w*I+y*O+v*q+A*_e,r[15]=w*M+y*z+v*ce+A*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],p=e[10],f=e[14],g=e[3],_=e[7],m=e[11],h=e[15];return g*(+r*c*d-s*l*d-r*o*p+n*l*p+s*o*f-n*c*f)+_*(+t*c*f-t*l*p+r*a*p-s*a*f+s*l*u-r*c*u)+m*(+t*l*d-t*o*f-r*a*d+n*a*f+r*o*u-n*l*u)+h*(-s*o*u-t*c*d+t*o*p+s*a*d-n*a*p+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],p=e[10],f=e[11],g=e[12],_=e[13],m=e[14],h=e[15],w=d*m*l-_*p*l+_*c*f-o*m*f-d*c*h+o*p*h,y=g*p*l-u*m*l-g*c*f+a*m*f+u*c*h-a*p*h,v=u*_*l-g*d*l+g*o*f-a*_*f-u*o*h+a*d*h,A=g*d*c-u*_*c-g*o*p+a*_*p+u*o*m-a*d*m,C=t*w+n*y+s*v+r*A;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return e[0]=w*R,e[1]=(_*p*r-d*m*r-_*s*f+n*m*f+d*s*h-n*p*h)*R,e[2]=(o*m*r-_*c*r+_*s*l-n*m*l-o*s*h+n*c*h)*R,e[3]=(d*c*r-o*p*r-d*s*l+n*p*l+o*s*f-n*c*f)*R,e[4]=y*R,e[5]=(u*m*r-g*p*r+g*s*f-t*m*f-u*s*h+t*p*h)*R,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*h-t*c*h)*R,e[7]=(a*p*r-u*c*r+u*s*l-t*p*l-a*s*f+t*c*f)*R,e[8]=v*R,e[9]=(g*d*r-u*_*r-g*n*f+t*_*f+u*n*h-t*d*h)*R,e[10]=(a*_*r-g*o*r+g*n*l-t*_*l-a*n*h+t*o*h)*R,e[11]=(u*o*r-a*d*r-u*n*l+t*d*l+a*n*f-t*o*f)*R,e[12]=A*R,e[13]=(u*_*s-g*d*s+g*n*p-t*_*p-u*n*m+t*d*m)*R,e[14]=(g*o*s-a*_*s-g*n*c+t*_*c+a*n*m-t*o*m)*R,e[15]=(a*d*s-u*o*s+u*n*c-t*d*c-a*n*p+t*o*p)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,d=o+o,p=r*l,f=r*u,g=r*d,_=a*u,m=a*d,h=o*d,w=c*l,y=c*u,v=c*d,A=n.x,C=n.y,R=n.z;return s[0]=(1-(_+h))*A,s[1]=(f+v)*A,s[2]=(g-y)*A,s[3]=0,s[4]=(f-v)*C,s[5]=(1-(p+h))*C,s[6]=(m+w)*C,s[7]=0,s[8]=(g+y)*R,s[9]=(m-w)*R,s[10]=(1-(p+_))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=is.set(s[0],s[1],s[2]).length(),a=is.set(s[4],s[5],s[6]).length(),o=is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],yn.copy(this);let l=1/r,u=1/a,d=1/o;return yn.elements[0]*=l,yn.elements[1]*=l,yn.elements[2]*=l,yn.elements[4]*=u,yn.elements[5]*=u,yn.elements[6]*=u,yn.elements[8]*=d,yn.elements[9]*=d,yn.elements[10]*=d,t.setFromRotationMatrix(yn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Sn,c=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(n-s),p=(t+e)/(t-e),f=(n+s)/(n-s),g,_;if(c)g=r/(a-r),_=a*r/(a-r);else if(o===Sn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Js)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Sn,c=!1){let l=this.elements,u=2/(t-e),d=2/(n-s),p=-(t+e)/(t-e),f=-(n+s)/(n-s),g,_;if(c)g=1/(a-r),_=a/(a-r);else if(o===Sn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Js)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},is=new U,yn=new et,Id=new U(0,0,0),Pd=new U(1,1,1),si=new U,Yr=new U,Jt=new U,qc=new et,Yc=new bn,jt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],p=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yc.setFromEuler(this),this.setFromQuaternion(Yc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jt.DEFAULT_ORDER="XYZ";var gs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Dd=0,Zc=new U,ss=new bn,Bn=new et,Zr=new U,Vs=new U,Ld=new U,Ud=new bn,$c=new U(1,0,0),Jc=new U(0,1,0),Kc=new U(0,0,1),Qc={type:"added"},Nd={type:"removed"},rs={type:"childadded",child:null},ll={type:"childremoved",child:null},Lt=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new jt,n=new bn,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new We}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.multiply(ss),this}rotateOnWorldAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.premultiply(ss),this}rotateX(e){return this.rotateOnAxis($c,e)}rotateY(e){return this.rotateOnAxis(Jc,e)}rotateZ(e){return this.rotateOnAxis(Kc,e)}translateOnAxis(e,t){return Zc.copy(e).applyQuaternion(this.quaternion),this.position.add(Zc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($c,e)}translateY(e){return this.translateOnAxis(Jc,e)}translateZ(e){return this.translateOnAxis(Kc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zr.copy(e):Zr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(Vs,Zr,this.up):Bn.lookAt(Zr,Vs,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(Bn),this.quaternion.premultiply(ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qc),rs.child=e,this.dispatchEvent(rs),rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nd),ll.child=e,this.dispatchEvent(ll),ll.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qc),rs.child=e,this.dispatchEvent(rs),rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,e,Ld),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,Ud,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),p=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Lt.DEFAULT_UP=new U(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=new U,zn=new U,cl=new U,kn=new U,as=new U,os=new U,jc=new U,hl=new U,ul=new U,dl=new U,fl=new mt,pl=new mt,ml=new mt,oi=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mn.subVectors(e,t),s.cross(Mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Mn.subVectors(s,t),zn.subVectors(n,t),cl.subVectors(e,t);let a=Mn.dot(Mn),o=Mn.dot(zn),c=Mn.dot(cl),l=zn.dot(zn),u=zn.dot(cl),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let p=1/d,f=(l*c-o*u)*p,g=(a*u-o*c)*p;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,kn.x),c.addScaledVector(a,kn.y),c.addScaledVector(o,kn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return fl.setScalar(0),pl.setScalar(0),ml.setScalar(0),fl.fromBufferAttribute(e,t),pl.fromBufferAttribute(e,n),ml.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(fl,r.x),a.addScaledVector(pl,r.y),a.addScaledVector(ml,r.z),a}static isFrontFacing(e,t,n,s){return Mn.subVectors(n,t),zn.subVectors(e,t),Mn.cross(zn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),Mn.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;as.subVectors(s,n),os.subVectors(r,n),hl.subVectors(e,n);let c=as.dot(hl),l=os.dot(hl);if(c<=0&&l<=0)return t.copy(n);ul.subVectors(e,s);let u=as.dot(ul),d=os.dot(ul);if(u>=0&&d<=u)return t.copy(s);let p=c*d-u*l;if(p<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(as,a);dl.subVectors(e,r);let f=as.dot(dl),g=os.dot(dl);if(g>=0&&f<=g)return t.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(os,o);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return jc.subVectors(r,s),o=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(jc,o);let h=1/(m+_+p);return a=_*h,o=p*h,t.copy(n).addScaledVector(as,a).addScaledVector(os,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},nu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},$r={h:0,s:0,l:0};function gl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ke.workingColorSpace){if(e=wd(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=gl(a,r,e+1/3),this.g=gl(a,r,e),this.b=gl(a,r,e-1/3)}return Ke.colorSpaceToWorking(this,s),this}setStyle(e,t=Mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let n=nu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vn(e.r),this.g=Vn(e.g),this.b=Vn(e.b),this}copyLinearToSRGB(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return Ke.workingToColorSpace(Pt.copy(this),e),Math.round(Ze(Pt.r*255,0,255))*65536+Math.round(Ze(Pt.g*255,0,255))*256+Math.round(Ze(Pt.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Pt.copy(this),t);let n=Pt.r,s=Pt.g,r=Pt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e=Mt){Ke.workingToColorSpace(Pt.copy(this),e);let t=Pt.r,n=Pt.g,s=Pt.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL($r);let n=Qo(ri.h,$r.h,t),s=Qo(ri.s,$r.s,t),r=Qo(ri.l,$r.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pt=new qe;qe.NAMES=nu;var Fd=0,ui=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=Ai,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fs,this.blendDst=Ci,this.blendEquation=ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ri,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Al,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wi,this.stencilZFail=wi,this.stencilZPass=wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ai&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fs&&(n.blendSrc=this.blendSrc),this.blendDst!==Ci&&(n.blendDst=this.blendDst),this.blendEquation!==ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ri&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Al&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Pn=class extends ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.combine=Vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var vt=new U,Jr=new Se,Od=0,Vt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Od++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Cl,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Jr.fromBufferAttribute(this,t),Jr.applyMatrix3(e),this.setXY(t,Jr.x,Jr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Bs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=kt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bs(t,this.array)),t}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bs(t,this.array)),t}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bs(t,this.array)),t}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array),s=kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),n=kt(n,this.array),s=kt(s,this.array),r=kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Cl&&(e.usage=this.usage),e}};var er=class extends Vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var tr=class extends Vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends Vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Bd=0,un=new et,_l=new Lt,ls=new U,Kt=new dn,Hs=new dn,At=new U,Gt=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jl(e)?tr:er)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return _l.lookAt(e),_l.updateMatrix(),this.applyMatrix4(_l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Kt.setFromBufferAttribute(r),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Hs.setFromBufferAttribute(o),this.morphTargetsRelative?(At.addVectors(Kt.min,Hs.min),Kt.expandByPoint(At),At.addVectors(Kt.max,Hs.max),Kt.expandByPoint(At)):(Kt.expandByPoint(Hs.min),Kt.expandByPoint(Hs.max))}Kt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)At.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(At));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)At.fromBufferAttribute(o,l),c&&(ls.fromBufferAttribute(e,l),At.add(ls)),s=Math.max(s,n.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let I=0;I<n.count;I++)o[I]=new U,c[I]=new U;let l=new U,u=new U,d=new U,p=new Se,f=new Se,g=new Se,_=new U,m=new U;function h(I,M,T){l.fromBufferAttribute(n,I),u.fromBufferAttribute(n,M),d.fromBufferAttribute(n,T),p.fromBufferAttribute(r,I),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,T),u.sub(l),d.sub(l),f.sub(p),g.sub(p);let S=1/(f.x*g.y-g.x*f.y);isFinite(S)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(S),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(S),o[I].add(_),o[M].add(_),o[T].add(_),c[I].add(m),c[M].add(m),c[T].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let I=0,M=w.length;I<M;++I){let T=w[I],S=T.start,O=T.count;for(let z=S,V=S+O;z<V;z+=3)h(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let y=new U,v=new U,A=new U,C=new U;function R(I){A.fromBufferAttribute(s,I),C.copy(A);let M=o[I];y.copy(M),y.sub(A.multiplyScalar(A.dot(M))).normalize(),v.crossVectors(C,M);let S=v.dot(c[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,S)}for(let I=0,M=w.length;I<M;++I){let T=w[I],S=T.start,O=T.count;for(let z=S,V=S+O;z<V;z+=3)R(e.getX(z+0)),R(e.getX(z+1)),R(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,u=new U,d=new U;if(e)for(let p=0,f=e.count;p<f;p+=3){let g=e.getX(p+0),_=e.getX(p+1),m=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,f=t.count;p<f;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,d=o.normalized,p=new l.constructor(c.length*u),f=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*u;for(let h=0;h<u;h++)p[g++]=l[f++]}return new Vt(p,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let p=l[u],f=e(p,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,p=l.length;d<p;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let p=0,f=d.length;p<f;p++)u.push(d[p].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},eh=new et,bi=new js,Kr=new hi,th=new U,Qr=new U,jr=new U,ea=new U,xl=new U,ta=new U,nh=new U,na=new U,_t=class extends Lt{constructor(e=new Gt,t=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ta.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],d=r[c];u!==0&&(xl.fromBufferAttribute(d,e),a?ta.addScaledVector(xl,u):ta.addScaledVector(xl.sub(t),u))}t.add(ta)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(r),bi.copy(e.ray).recast(e.near),!(Kr.containsPoint(bi.origin)===!1&&(bi.intersectSphere(Kr,th)===null||bi.origin.distanceToSquared(th)>(e.far-e.near)**2))&&(eh.copy(r).invert(),bi.copy(e.ray).applyMatrix4(eh),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,bi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){let m=p[g],h=a[m.materialIndex],w=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=w,A=y;v<A;v+=3){let C=o.getX(v),R=o.getX(v+1),I=o.getX(v+2);s=ia(this,h,e,n,l,u,d,C,R,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,h=_;m<h;m+=3){let w=o.getX(m),y=o.getX(m+1),v=o.getX(m+2);s=ia(this,a,e,n,l,u,d,w,y,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){let m=p[g],h=a[m.materialIndex],w=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=w,A=y;v<A;v+=3){let C=v,R=v+1,I=v+2;s=ia(this,h,e,n,l,u,d,C,R,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,h=_;m<h;m+=3){let w=m,y=m+1,v=m+2;s=ia(this,a,e,n,l,u,d,w,y,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function zd(i,e,t,n,s,r,a,o){let c;if(e.side===Bt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Hn,o),c===null)return null;na.copy(o),na.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(na);return l<t.near||l>t.far?null:{distance:l,point:na.clone(),object:i}}function ia(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Qr),i.getVertexPosition(c,jr),i.getVertexPosition(l,ea);let u=zd(i,e,t,n,Qr,jr,ea,nh);if(u){let d=new U;oi.getBarycoord(nh,Qr,jr,ea,d),s&&(u.uv=oi.getInterpolatedAttribute(s,o,c,l,d,new Se)),r&&(u.uv1=oi.getInterpolatedAttribute(r,o,c,l,d,new Se)),a&&(u.normal=oi.getInterpolatedAttribute(a,o,c,l,d,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a:o,b:c,c:l,normal:new U,materialIndex:0};oi.getNormal(Qr,jr,ea,p.normal),u.face=p,u.barycoord=d}return u}var en=class i extends Gt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],p=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(d,2));function g(_,m,h,w,y,v,A,C,R,I,M){let T=v/R,S=A/I,O=v/2,z=A/2,V=C/2,$=R+1,q=I+1,ce=0,W=0,ge=new U;for(let _e=0;_e<q;_e++){let Me=_e*S-z;for(let Ue=0;Ue<$;Ue++){let He=Ue*T-O;ge[_]=He*w,ge[m]=Me*y,ge[h]=V,l.push(ge.x,ge.y,ge.z),ge[_]=0,ge[m]=0,ge[h]=C>0?1:-1,u.push(ge.x,ge.y,ge.z),d.push(Ue/R),d.push(1-_e/I),ce+=1}}for(let _e=0;_e<I;_e++)for(let Me=0;Me<R;Me++){let Ue=p+Me+$*_e,He=p+Me+$*(_e+1),Xe=p+(Me+1)+$*(_e+1),J=p+(Me+1)+$*_e;c.push(Ue,He,J),c.push(He,Xe,J),W+=6}o.addGroup(f,W,M),f+=W,p+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Bi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ut(i){let e={};for(let t=0;t<i.length;t++){let n=Bi(i[t]);for(let s in n)e[s]=n[s]}return e}function kd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ec(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var iu={clone:Bi,merge:Ut},Vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vd,this.fragmentShader=Hd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bi(e.uniforms),this.uniformsGroups=kd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},nr=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ai=new U,ih=new Se,sh=new Se,Dt=class extends nr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ko*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pa*2*Math.atan(Math.tan(Ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ai.x,ai.y).multiplyScalar(-e/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-e/ai.z)}getViewSize(e,t){return this.getViewBounds(e,ih,sh),t.subVectors(sh,ih)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ko*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},cs=-90,hs=1,xa=class extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dt(cs,hs,e,t);s.layers=this.layers,this.add(s);let r=new Dt(cs,hs,e,t);r.layers=this.layers,this.add(r);let a=new Dt(cs,hs,e,t);a.layers=this.layers,this.add(a);let o=new Dt(cs,hs,e,t);o.layers=this.layers,this.add(o);let c=new Dt(cs,hs,e,t);c.layers=this.layers,this.add(c);let l=new Dt(cs,hs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(d,p,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ir=class extends Ot{constructor(e=[],t=Fi,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},va=class extends In{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ir(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new en(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:Bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bt,blending:qn});r.uniforms.tEquirect.value=t;let a=new _t(s,r),o=t.minFilter;return t.minFilter===mi&&(t.minFilter=Qt),new xa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ut=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gd={type:"move"},_s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),h=this._getHandJoint(l,_);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&p>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var sr=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jt,this.environmentIntensity=1,this.environmentRotation=new jt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ya=class extends Ot{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Ht,u=Ht,d,p){super(null,a,o,c,l,u,s,r,d,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rr=class extends Vt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},us=new et,rh=new et,sa=[],ah=new dn,Wd=new et,Gs=new _t,Ws=new hi,Wn=class extends _t{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),ah.copy(e.boundingBox).applyMatrix4(us),this.boundingBox.union(ah)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),Ws.copy(e.boundingSphere).applyMatrix4(us),this.boundingSphere.union(Ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ws.copy(this.boundingSphere),Ws.applyMatrix4(n),e.ray.intersectsSphere(Ws)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,us),rh.multiplyMatrices(n,us),Gs.matrixWorld=rh,Gs.raycast(e,sa);for(let a=0,o=sa.length;a<o;a++){let c=sa[a];c.instanceId=r,c.object=this,t.push(c)}sa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ya(new Float32Array(s*this.count),s,this.count,Ka,En));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},vl=new U,Xd=new U,qd=new We,Rn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=vl.subVectors(n,t).cross(Xd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(vl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||qd.getNormalMatrix(e),s=this.coplanarPoint(vl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ti=new hi,Yd=new Se(.5,.5),ra=new U,xs=class{constructor(e=new Rn,t=new Rn,n=new Rn,s=new Rn,r=new Rn,a=new Rn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Sn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],p=r[6],f=r[7],g=r[8],_=r[9],m=r[10],h=r[11],w=r[12],y=r[13],v=r[14],A=r[15];if(s[0].setComponents(l-a,f-u,h-g,A-w).normalize(),s[1].setComponents(l+a,f+u,h+g,A+w).normalize(),s[2].setComponents(l+o,f+d,h+_,A+y).normalize(),s[3].setComponents(l-o,f-d,h-_,A-y).normalize(),n)s[4].setComponents(c,p,m,v).normalize(),s[5].setComponents(l-c,f-p,h-m,A-v).normalize();else if(s[4].setComponents(l-c,f-p,h-m,A-v).normalize(),t===Sn)s[5].setComponents(l+c,f+p,h+m,A+v).normalize();else if(t===Js)s[5].setComponents(c,p,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(e){Ti.center.set(0,0,0);let t=Yd.distanceTo(e.center);return Ti.radius=.7071067811865476+t,Ti.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ra.x=s.normal.x>0?e.max.x:e.min.x,ra.y=s.normal.y>0?e.max.y:e.min.y,ra.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Xn=class extends Ot{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ar=class extends Ot{constructor(e,t,n=gi,s,r,a,o=Ht,c=Ht,l,u=ps,d=1){if(u!==ps&&u!==Cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:d};super(p,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ms(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var or=class i extends Gt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new U,u=new Se;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,p=3;d<=t;d++,p+=3){let f=n+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[p]/e+1)/2,u.y=(a[p+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(o,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},vs=class i extends Gt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],p=[],f=[],g=0,_=[],m=n/2,h=0;w(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ot(d,3)),this.setAttribute("normal",new ot(p,3)),this.setAttribute("uv",new ot(f,2));function w(){let v=new U,A=new U,C=0,R=(t-e)/n;for(let I=0;I<=r;I++){let M=[],T=I/r,S=T*(t-e)+e;for(let O=0;O<=s;O++){let z=O/s,V=z*c+o,$=Math.sin(V),q=Math.cos(V);A.x=S*$,A.y=-T*n+m,A.z=S*q,d.push(A.x,A.y,A.z),v.set($,R,q).normalize(),p.push(v.x,v.y,v.z),f.push(z,1-T),M.push(g++)}_.push(M)}for(let I=0;I<s;I++)for(let M=0;M<r;M++){let T=_[M][I],S=_[M+1][I],O=_[M+1][I+1],z=_[M][I+1];(e>0||M!==0)&&(u.push(T,S,z),C+=3),(t>0||M!==r-1)&&(u.push(S,O,z),C+=3)}l.addGroup(h,C,0),h+=C}function y(v){let A=g,C=new Se,R=new U,I=0,M=v===!0?e:t,T=v===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,m*T,0),p.push(0,T,0),f.push(.5,.5),g++;let S=g;for(let O=0;O<=s;O++){let V=O/s*c+o,$=Math.cos(V),q=Math.sin(V);R.x=M*q,R.y=m*T,R.z=M*$,d.push(R.x,R.y,R.z),p.push(0,T,0),C.x=$*.5+.5,C.y=q*.5*T+.5,f.push(C.x,C.y),g++}for(let O=0;O<s;O++){let z=A+O,V=S+O;v===!0?u.push(V,V+1,z):u.push(V+1,V,z),I+=3}l.addGroup(h,I,v===!0?1:2),h+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],p=n[s+1]-u,f=(a-u)/p;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Se:new U);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],a=[],o=new U,c=new et;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),p<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ze(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ze(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ys=class extends nn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=c-this.aX,f=l-this.aY;c=p*u-f*d+this.aX,l=p*d+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ma=class extends ys{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function tc(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,d){let p=(a-r)/l-(o-r)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+d)+(c-o)/d;p*=u,f*=u,s(a,o,p,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var aa=new U,yl=new tc,Ml=new tc,Sl=new tc,Sa=class extends nn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(aa.subVectors(s[0],s[1]).add(s[0]),l=aa);let d=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(aa.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=aa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),yl.initNonuniformCatmullRom(l.x,d.x,p.x,u.x,g,_,m),Ml.initNonuniformCatmullRom(l.y,d.y,p.y,u.y,g,_,m),Sl.initNonuniformCatmullRom(l.z,d.z,p.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(yl.initCatmullRom(l.x,d.x,p.x,u.x,this.tension),Ml.initCatmullRom(l.y,d.y,p.y,u.y,this.tension),Sl.initCatmullRom(l.z,d.z,p.z,u.z,this.tension));return n.set(yl.calc(c),Ml.calc(c),Sl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function oh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Zd(i,e){let t=1-i;return t*t*e}function $d(i,e){return 2*(1-i)*i*e}function Jd(i,e){return i*i*e}function qs(i,e,t,n){return Zd(i,e)+$d(i,t)+Jd(i,n)}function Kd(i,e){let t=1-i;return t*t*t*e}function Qd(i,e){let t=1-i;return 3*t*t*i*e}function jd(i,e){return 3*(1-i)*i*i*e}function ef(i,e){return i*i*i*e}function Ys(i,e,t,n,s){return Kd(i,e)+Qd(i,t)+jd(i,n)+ef(i,s)}var lr=class extends nn{constructor(e=new Se,t=new Se,n=new Se,s=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ys(e,s.x,r.x,a.x,o.x),Ys(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ba=class extends nn{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ys(e,s.x,r.x,a.x,o.x),Ys(e,s.y,r.y,a.y,o.y),Ys(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cr=class extends nn{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ms=class extends nn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hr=class extends nn{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(qs(e,s.x,r.x,a.x),qs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Di=class extends nn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(qs(e,s.x,r.x,a.x),qs(e,s.y,r.y,a.y),qs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ur=class extends nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(oh(o,c.x,l.x,u.x,d.x),oh(o,c.y,l.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Se().fromArray(s))}return this}},Ta=Object.freeze({__proto__:null,ArcCurve:Ma,CatmullRomCurve3:Sa,CubicBezierCurve:lr,CubicBezierCurve3:ba,EllipseCurve:ys,LineCurve:cr,LineCurve3:Ms,QuadraticBezierCurve:hr,QuadraticBezierCurve3:Di,SplineCurve:ur}),Ss=class extends nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ta[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ta[s.type]().fromJSON(s))}return this}},dr=class extends Ss{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new cr(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new hr(this.currentPoint.clone(),new Se(e,t),new Se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new lr(this.currentPoint.clone(),new Se(e,t),new Se(n,s),new Se(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ur(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new ys(e,t,n,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},di=class extends dr{constructor(e){super(e),this.uuid=Rs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new dr().fromJSON(s))}return this}};function tf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=su(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=of(i,e,r,t)),i.length>80*t){o=1/0,c=1/0;let u=-1/0,d=-1/0;for(let p=t;p<s;p+=t){let f=i[p],g=i[p+1];f<o&&(o=f),g<c&&(c=g),f>u&&(u=f),g>d&&(d=g)}l=Math.max(u-o,d-c),l=l!==0?32767/l:0}return fr(r,a,t,o,c,l,0),a}function su(i,e,t,n,s){let r;if(s===xf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=lh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=lh(a/n|0,i[a],i[a+1],r);return r&&bs(r,r.next)&&(mr(r),r=r.next),r}function Li(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(bs(t,t.next)||pt(t.prev,t,t.next)===0)){if(mr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function fr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&df(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?sf(i,n,s,r):nf(i)){e.push(c.i,i.i,l.i),mr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=rf(Li(i),e),fr(i,e,t,n,s,r,2)):a===2&&af(i,e,t,n,s,r):fr(Li(i),e,t,n,s,r,1);break}}}function nf(i){let e=i.prev,t=i,n=i.next;if(pt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=Math.min(s,r,a),d=Math.min(o,c,l),p=Math.max(s,r,a),f=Math.max(o,c,l),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=p&&g.y>=d&&g.y<=f&&Xs(s,o,r,c,a,l,g.x,g.y)&&pt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function sf(i,e,t,n){let s=i.prev,r=i,a=i.next;if(pt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,d=r.y,p=a.y,f=Math.min(o,c,l),g=Math.min(u,d,p),_=Math.max(o,c,l),m=Math.max(u,d,p),h=Rl(f,g,e,t,n),w=Rl(_,m,e,t,n),y=i.prevZ,v=i.nextZ;for(;y&&y.z>=h&&v&&v.z<=w;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Xs(o,u,c,d,l,p,y.x,y.y)&&pt(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Xs(o,u,c,d,l,p,v.x,v.y)&&pt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=h;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Xs(o,u,c,d,l,p,y.x,y.y)&&pt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=w;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Xs(o,u,c,d,l,p,v.x,v.y)&&pt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function rf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!bs(n,s)&&au(n,t,t.next,s)&&pr(n,s)&&pr(s,n)&&(e.push(n.i,t.i,s.i),mr(t),mr(t.next),t=i=s),t=t.next}while(t!==i);return Li(t)}function af(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&mf(a,o)){let c=ou(a,o);a=Li(a,a.next),c=Li(c,c.next),fr(a,e,t,n,s,r,0),fr(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function of(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=su(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(pf(l))}s.sort(lf);for(let r=0;r<s.length;r++)t=cf(s[r],t);return t}function lf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function cf(i,e){let t=hf(i,e);if(!t)return e;let n=ou(t,i);return Li(n,n.next),Li(t,t.next)}function hf(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(bs(i,t))return t;do{if(bs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&ru(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);pr(t,i)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&uf(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function uf(i,e){return pt(i.prev,i,e.prev)<0&&pt(e.next,i,i.next)<0}function df(i,e,t,n){let s=i;do s.z===0&&(s.z=Rl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ff(s)}function ff(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Rl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function pf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ru(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Xs(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&ru(i,e,t,n,s,r,a,o)}function mf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!gf(i,e)&&(pr(i,e)&&pr(e,i)&&_f(i,e)&&(pt(i.prev,i,e.prev)||pt(i,e.prev,e))||bs(i,e)&&pt(i.prev,i,i.next)>0&&pt(e.prev,e,e.next)>0)}function pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function bs(i,e){return i.x===e.x&&i.y===e.y}function au(i,e,t,n){let s=la(pt(i,e,t)),r=la(pt(i,e,n)),a=la(pt(t,n,i)),o=la(pt(t,n,e));return!!(s!==r&&a!==o||s===0&&oa(i,t,e)||r===0&&oa(i,n,e)||a===0&&oa(t,i,n)||o===0&&oa(t,e,n))}function oa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function la(i){return i>0?1:i<0?-1:0}function gf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&au(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function pr(i,e){return pt(i.prev,i,i.next)<0?pt(i,e,i.next)>=0&&pt(i,i.prev,e)>=0:pt(i,e,i.prev)<0||pt(i,i.next,e)<0}function _f(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ou(i,e){let t=Il(i.i,i.x,i.y),n=Il(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function lh(i,e,t,n){let s=Il(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function mr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Il(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Pl=class{static triangulate(e,t,n=2){return tf(e,t,n)}},Ei=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];ch(e),hh(n,e);let a=e.length;t.forEach(ch);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,hh(n,t[c]);let o=Pl.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function ch(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function hh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ui=class i extends Gt{constructor(e=new di([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new ot(s,3)),this.setAttribute("uv",new ot(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,h=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:vf,y,v=!1,A,C,R,I;h&&(y=h.getSpacedPoints(u),v=!0,p=!1,A=h.computeFrenetFrames(u,!1),C=new U,R=new U,I=new U),p||(m=0,f=0,g=0,_=0);let M=o.extractPoints(l),T=M.shape,S=M.holes;if(!Ei.isClockWise(T)){T=T.reverse();for(let se=0,Q=S.length;se<Q;se++){let ae=S[se];Ei.isClockWise(ae)&&(S[se]=ae.reverse())}}function z(se){let ae=10000000000000001e-36,j=se[0];for(let xe=1;xe<=se.length;xe++){let le=xe%se.length,ve=se[le],ie=ve.x-j.x,ue=ve.y-j.y,E=ie*ie+ue*ue,x=Math.max(Math.abs(ve.x),Math.abs(ve.y),Math.abs(j.x),Math.abs(j.y)),N=ae*x*x;if(E<=N){se.splice(le,1),xe--;continue}j=ve}}z(T),S.forEach(z);let V=S.length,$=T;for(let se=0;se<V;se++){let Q=S[se];T=T.concat(Q)}function q(se,Q,ae){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(Q,ae)}let ce=T.length;function W(se,Q,ae){let j,xe,le,ve=se.x-Q.x,ie=se.y-Q.y,ue=ae.x-se.x,E=ae.y-se.y,x=ve*ve+ie*ie,N=ve*E-ie*ue;if(Math.abs(N)>Number.EPSILON){let H=Math.sqrt(x),te=Math.sqrt(ue*ue+E*E),Z=Q.x-ie/H,Ee=Q.y+ve/H,fe=ae.x-E/te,Ce=ae.y+ue/te,P=((fe-Z)*E-(Ce-Ee)*ue)/(ve*E-ie*ue);j=Z+ve*P-se.x,xe=Ee+ie*P-se.y;let F=j*j+xe*xe;if(F<=2)return new Se(j,xe);le=Math.sqrt(F/2)}else{let H=!1;ve>Number.EPSILON?ue>Number.EPSILON&&(H=!0):ve<-Number.EPSILON?ue<-Number.EPSILON&&(H=!0):Math.sign(ie)===Math.sign(E)&&(H=!0),H?(j=-ie,xe=ve,le=Math.sqrt(x)):(j=ve,xe=ie,le=Math.sqrt(x/2))}return new Se(j/le,xe/le)}let ge=[];for(let se=0,Q=$.length,ae=Q-1,j=se+1;se<Q;se++,ae++,j++)ae===Q&&(ae=0),j===Q&&(j=0),ge[se]=W($[se],$[ae],$[j]);let _e=[],Me,Ue=ge.concat();for(let se=0,Q=V;se<Q;se++){let ae=S[se];Me=[];for(let j=0,xe=ae.length,le=xe-1,ve=j+1;j<xe;j++,le++,ve++)le===xe&&(le=0),ve===xe&&(ve=0),Me[j]=W(ae[j],ae[le],ae[ve]);_e.push(Me),Ue=Ue.concat(Me)}let He;if(m===0)He=Ei.triangulateShape($,S);else{let se=[],Q=[];for(let ae=0;ae<m;ae++){let j=ae/m,xe=f*Math.cos(j*Math.PI/2),le=g*Math.sin(j*Math.PI/2)+_;for(let ve=0,ie=$.length;ve<ie;ve++){let ue=q($[ve],ge[ve],le);Pe(ue.x,ue.y,-xe),j===0&&se.push(ue)}for(let ve=0,ie=V;ve<ie;ve++){let ue=S[ve];Me=_e[ve];let E=[];for(let x=0,N=ue.length;x<N;x++){let H=q(ue[x],Me[x],le);Pe(H.x,H.y,-xe),j===0&&E.push(H)}j===0&&Q.push(E)}}He=Ei.triangulateShape(se,Q)}let Xe=He.length,J=g+_;for(let se=0;se<ce;se++){let Q=p?q(T[se],Ue[se],J):T[se];v?(R.copy(A.normals[0]).multiplyScalar(Q.x),C.copy(A.binormals[0]).multiplyScalar(Q.y),I.copy(y[0]).add(R).add(C),Pe(I.x,I.y,I.z)):Pe(Q.x,Q.y,0)}for(let se=1;se<=u;se++)for(let Q=0;Q<ce;Q++){let ae=p?q(T[Q],Ue[Q],J):T[Q];v?(R.copy(A.normals[se]).multiplyScalar(ae.x),C.copy(A.binormals[se]).multiplyScalar(ae.y),I.copy(y[se]).add(R).add(C),Pe(I.x,I.y,I.z)):Pe(ae.x,ae.y,d/u*se)}for(let se=m-1;se>=0;se--){let Q=se/m,ae=f*Math.cos(Q*Math.PI/2),j=g*Math.sin(Q*Math.PI/2)+_;for(let xe=0,le=$.length;xe<le;xe++){let ve=q($[xe],ge[xe],j);Pe(ve.x,ve.y,d+ae)}for(let xe=0,le=S.length;xe<le;xe++){let ve=S[xe];Me=_e[xe];for(let ie=0,ue=ve.length;ie<ue;ie++){let E=q(ve[ie],Me[ie],j);v?Pe(E.x,E.y+y[u-1].y,y[u-1].x+ae):Pe(E.x,E.y,d+ae)}}}ye(),pe();function ye(){let se=s.length/3;if(p){let Q=0,ae=ce*Q;for(let j=0;j<Xe;j++){let xe=He[j];Fe(xe[2]+ae,xe[1]+ae,xe[0]+ae)}Q=u+m*2,ae=ce*Q;for(let j=0;j<Xe;j++){let xe=He[j];Fe(xe[0]+ae,xe[1]+ae,xe[2]+ae)}}else{for(let Q=0;Q<Xe;Q++){let ae=He[Q];Fe(ae[2],ae[1],ae[0])}for(let Q=0;Q<Xe;Q++){let ae=He[Q];Fe(ae[0]+ce*u,ae[1]+ce*u,ae[2]+ce*u)}}n.addGroup(se,s.length/3-se,0)}function pe(){let se=s.length/3,Q=0;Ne($,Q),Q+=$.length;for(let ae=0,j=S.length;ae<j;ae++){let xe=S[ae];Ne(xe,Q),Q+=xe.length}n.addGroup(se,s.length/3-se,1)}function Ne(se,Q){let ae=se.length;for(;--ae>=0;){let j=ae,xe=ae-1;xe<0&&(xe=se.length-1);for(let le=0,ve=u+m*2;le<ve;le++){let ie=ce*le,ue=ce*(le+1),E=Q+j+ie,x=Q+xe+ie,N=Q+xe+ue,H=Q+j+ue;tt(E,x,N,H)}}}function Pe(se,Q,ae){c.push(se),c.push(Q),c.push(ae)}function Fe(se,Q,ae){ke(se),ke(Q),ke(ae);let j=s.length/3,xe=w.generateTopUV(n,s,j-3,j-2,j-1);D(xe[0]),D(xe[1]),D(xe[2])}function tt(se,Q,ae,j){ke(se),ke(Q),ke(j),ke(Q),ke(ae),ke(j);let xe=s.length/3,le=w.generateSideWallUV(n,s,xe-6,xe-3,xe-2,xe-1);D(le[0]),D(le[1]),D(le[3]),D(le[1]),D(le[2]),D(le[3])}function ke(se){s.push(c[se*3+0]),s.push(c[se*3+1]),s.push(c[se*3+2])}function D(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return yf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ta[s.type]().fromJSON(s)),new i(n,e.options)}},vf={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new Se(r,a),new Se(o,c),new Se(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],d=e[n*3+2],p=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],h=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new Se(a,1-c),new Se(l,1-d),new Se(p,1-g),new Se(_,1-h)]:[new Se(o,1-c),new Se(u,1-d),new Se(f,1-g),new Se(m,1-h)]}};function yf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Tn=class i extends Gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,d=e/o,p=t/c,f=[],g=[],_=[],m=[];for(let h=0;h<u;h++){let w=h*p-a;for(let y=0;y<l;y++){let v=y*d-r;g.push(v,-w,0),_.push(0,0,1),m.push(y/o),m.push(1-h/c)}}for(let h=0;h<c;h++)for(let w=0;w<o;w++){let y=w+l*h,v=w+l*(h+1),A=w+1+l*(h+1),C=w+1+l*h;f.push(y,v,C),f.push(v,A,C)}this.setIndex(f),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(_,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var gr=class i extends Gt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new U,p=new U,f=[],g=[],_=[],m=[];for(let h=0;h<=n;h++){let w=[],y=h/n,v=0;h===0&&a===0?v=.5/t:h===n&&c===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){let C=A/t;d.x=-e*Math.cos(s+C*r)*Math.sin(a+y*o),d.y=e*Math.cos(a+y*o),d.z=e*Math.sin(s+C*r)*Math.sin(a+y*o),g.push(d.x,d.y,d.z),p.copy(d).normalize(),_.push(p.x,p.y,p.z),m.push(C+v,1-y),w.push(l++)}u.push(w)}for(let h=0;h<n;h++)for(let w=0;w<t;w++){let y=u[h][w+1],v=u[h][w],A=u[h+1][w],C=u[h+1][w+1];(h!==0||a>0)&&f.push(y,v,C),(h!==n-1||c<Math.PI)&&f.push(v,A,C)}this.setIndex(f),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(_,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var _r=class i extends Gt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],u=new U,d=new U,p=new U;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let _=g/s*r,m=f/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),p.subVectors(d,u).normalize(),c.push(p.x,p.y,p.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,h=(s+1)*(f-1)+g,w=(s+1)*f+g;a.push(_,m,w),a.push(m,h,w)}this.setIndex(a),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var xr=class i extends Gt{constructor(e=new Di(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,c=new U,l=new Se,u=new U,d=[],p=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ot(d,3)),this.setAttribute("normal",new ot(p,3)),this.setAttribute("uv",new ot(f,2));function _(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),w(),h()}function m(y){u=e.getPointAt(y/t,u);let v=a.normals[y],A=a.binormals[y];for(let C=0;C<=s;C++){let R=C/s*Math.PI*2,I=Math.sin(R),M=-Math.cos(R);c.x=M*v.x+I*A.x,c.y=M*v.y+I*A.y,c.z=M*v.z+I*A.z,c.normalize(),p.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,d.push(o.x,o.y,o.z)}}function h(){for(let y=1;y<=t;y++)for(let v=1;v<=s;v++){let A=(s+1)*(y-1)+(v-1),C=(s+1)*y+(v-1),R=(s+1)*y+v,I=(s+1)*(y-1)+v;g.push(A,C,I),g.push(C,R,I)}}function w(){for(let y=0;y<=t;y++)for(let v=0;v<=s;v++)l.x=y/t,l.y=v/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ta[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Dn=class extends ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var wa=class extends ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ea=class extends ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ca(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Mf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ni=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Aa=class extends Ni{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tl,endingEnd:Tl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case wl:r=e,o=2*t-n;break;case El:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case wl:a=e,c=2*n-t;break;case El:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,h=-p*m+2*p*_-p*g,w=(1+p)*m+(-1.5-2*p)*_+(-.5+p)*g+1,y=(-1-f)*m+(1.5+f)*_+.5*g,v=f*m-f*_;for(let A=0;A!==o;++A)r[A]=h*a[u+A]+w*a[l+A]+y*a[c+A]+v*a[d+A];return r}},Ca=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),d=1-u;for(let p=0;p!==o;++p)r[p]=a[l+p]*d+a[c+p]*u;return r}},Ra=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ca(t,this.TimeBufferType),this.values=ca(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ca(e.times,Array),values:ca(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Aa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Zs:t=this.InterpolantFactoryMethodDiscrete;break;case fa:t=this.InterpolantFactoryMethodLinear;break;case ha:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zs;case this.InterpolantFactoryMethodLinear:return fa;case this.InterpolantFactoryMethodSmooth:return ha}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Mf(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ha,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*n,p=d-n,f=d+n;for(let g=0;g!==n;++g){let _=t[d+g];if(_!==t[p+g]||_!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,p=a*n;for(let f=0;f!==n;++f)t[p+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};sn.prototype.ValueTypeName="";sn.prototype.TimeBufferType=Float32Array;sn.prototype.ValueBufferType=Float32Array;sn.prototype.DefaultInterpolation=fa;var fi=class extends sn{constructor(e,t,n){super(e,t,n)}};fi.prototype.ValueTypeName="bool";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=Zs;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};Ia.prototype.ValueTypeName="color";var Pa=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};Pa.prototype.ValueTypeName="number";var Da=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)bn.slerpFlat(r,0,a,l-o,a,l,c);return r}},vr=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Da(this.times,this.values,this.getValueSize(),e)}};vr.prototype.ValueTypeName="quaternion";vr.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends sn{constructor(e,t,n){super(e,t,n)}};pi.prototype.ValueTypeName="string";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=Zs;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};La.prototype.ValueTypeName="vector";var Ua=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,p=l.length;d<p;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},lu=new Ua,Na=class{constructor(e){this.manager=e!==void 0?e:lu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Na.DEFAULT_MATERIAL_NAME="__DEFAULT";var yr=class extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Mr=class extends yr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},bl=new et,uh=new U,dh=new U,Dl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xs,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;uh.setFromMatrixPosition(e.matrixWorld),t.position.copy(uh),dh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dh),t.updateMatrixWorld(),bl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(bl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Sr=class extends nr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ll=class extends Dl{constructor(){super(new Sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},br=class extends yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Ll}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Fa=class extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var nc="\\[\\]\\.:\\/",Sf=new RegExp("["+nc+"]","g"),ic="[^"+nc+"]",bf="[^"+nc.replace("\\.","")+"]",Tf=/((?:WC+[\/:])*)/.source.replace("WC",ic),wf=/(WCOD+)?/.source.replace("WCOD",bf),Ef=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ic),Af=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ic),Cf=new RegExp("^"+Tf+wf+Ef+Af+"$"),Rf=["material","materials","bones","map"],Ul=class{constructor(e,t,n){let s=n||ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sf,"")}static parseTrackName(e){let t=Cf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ht.Composite=Ul;ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray];ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sx=new Float32Array(1);var fh=new et,Tr=class{constructor(e,t,n=0,s=1/0){this.ray=new js(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new gs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return fh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fh),this}intersectObject(e,t=!0,n=[]){return Nl(e,this,n,t),n.sort(ph),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Nl(e[s],this,n,t);return n.sort(ph),n}};function ph(i,e){return i.distance-e.distance}function Nl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Nl(r[a],e,t,!0)}}function sc(i,e,t,n){let s=If(n);switch(t){case ql:return i*e;case Ka:return i*e/s.components*s.byteLength;case Qa:return i*e/s.components*s.byteLength;case Zl:return i*e*2/s.components*s.byteLength;case ja:return i*e*2/s.components*s.byteLength;case Yl:return i*e*3/s.components*s.byteLength;case pn:return i*e*4/s.components*s.byteLength;case eo:return i*e*4/s.components*s.byteLength;case Ar:case Cr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rr:case Ir:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case no:case so:return Math.max(i,16)*Math.max(e,8)/4;case to:case io:return Math.max(i,8)*Math.max(e,8)/2;case ro:case ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case co:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ho:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case uo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case po:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case mo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case go:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case _o:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case xo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case vo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case yo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Mo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case So:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Pr:case bo:case To:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $l:case wo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Eo:case Ao:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function If(i){switch(i){case wn:case Gl:return{byteLength:1,components:1};case ws:case Wl:case Es:return{byteLength:2,components:1};case $a:case Ja:return{byteLength:2,components:4};case gi:case Za:case En:return{byteLength:4,components:1};case Xl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"179"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="179");function Du(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Df(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,d=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<d.length;f++){let g=d[p],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,d[p]=_)}d.length=p+1;for(let f=0,g=d.length;f<g;f++){let _=d[f];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Lf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Uf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Nf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ff=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Of=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Hf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,qf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Yf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,np=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ip=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,sp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,rp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ap=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,op=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cp="gl_FragColor = linearToOutputTexel( gl_FragColor );",hp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,up=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,dp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,pp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,gp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_p=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Mp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,wp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ep=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ap=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ip=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Pp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Dp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Up=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Np=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Op=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Hp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,$p=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Kp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,em=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,nm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,im=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,am=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,om=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,lm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSEDEPTHBUF
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSEDEPTHBUF
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare , distribution.x );
		#endif
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,mm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,gm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,_m=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,xm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ym=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Sm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Em=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Am=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Om=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,zm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSEDEPTHBUF
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,km=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Vm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Xm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,qm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ym=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$m=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Km=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,jm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,eg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ng=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ig=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ag=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,og=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,lg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,hg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ug=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ye={alphahash_fragment:Lf,alphahash_pars_fragment:Uf,alphamap_fragment:Nf,alphamap_pars_fragment:Ff,alphatest_fragment:Of,alphatest_pars_fragment:Bf,aomap_fragment:zf,aomap_pars_fragment:kf,batching_pars_vertex:Vf,batching_vertex:Hf,begin_vertex:Gf,beginnormal_vertex:Wf,bsdfs:Xf,iridescence_fragment:qf,bumpmap_pars_fragment:Yf,clipping_planes_fragment:Zf,clipping_planes_pars_fragment:$f,clipping_planes_pars_vertex:Jf,clipping_planes_vertex:Kf,color_fragment:Qf,color_pars_fragment:jf,color_pars_vertex:ep,color_vertex:tp,common:np,cube_uv_reflection_fragment:ip,defaultnormal_vertex:sp,displacementmap_pars_vertex:rp,displacementmap_vertex:ap,emissivemap_fragment:op,emissivemap_pars_fragment:lp,colorspace_fragment:cp,colorspace_pars_fragment:hp,envmap_fragment:up,envmap_common_pars_fragment:dp,envmap_pars_fragment:fp,envmap_pars_vertex:pp,envmap_physical_pars_fragment:wp,envmap_vertex:mp,fog_vertex:gp,fog_pars_vertex:_p,fog_fragment:xp,fog_pars_fragment:vp,gradientmap_pars_fragment:yp,lightmap_pars_fragment:Mp,lights_lambert_fragment:Sp,lights_lambert_pars_fragment:bp,lights_pars_begin:Tp,lights_toon_fragment:Ep,lights_toon_pars_fragment:Ap,lights_phong_fragment:Cp,lights_phong_pars_fragment:Rp,lights_physical_fragment:Ip,lights_physical_pars_fragment:Pp,lights_fragment_begin:Dp,lights_fragment_maps:Lp,lights_fragment_end:Up,logdepthbuf_fragment:Np,logdepthbuf_pars_fragment:Fp,logdepthbuf_pars_vertex:Op,logdepthbuf_vertex:Bp,map_fragment:zp,map_pars_fragment:kp,map_particle_fragment:Vp,map_particle_pars_fragment:Hp,metalnessmap_fragment:Gp,metalnessmap_pars_fragment:Wp,morphinstance_vertex:Xp,morphcolor_vertex:qp,morphnormal_vertex:Yp,morphtarget_pars_vertex:Zp,morphtarget_vertex:$p,normal_fragment_begin:Jp,normal_fragment_maps:Kp,normal_pars_fragment:Qp,normal_pars_vertex:jp,normal_vertex:em,normalmap_pars_fragment:tm,clearcoat_normal_fragment_begin:nm,clearcoat_normal_fragment_maps:im,clearcoat_pars_fragment:sm,iridescence_pars_fragment:rm,opaque_fragment:am,packing:om,premultiplied_alpha_fragment:lm,project_vertex:cm,dithering_fragment:hm,dithering_pars_fragment:um,roughnessmap_fragment:dm,roughnessmap_pars_fragment:fm,shadowmap_pars_fragment:pm,shadowmap_pars_vertex:mm,shadowmap_vertex:gm,shadowmask_pars_fragment:_m,skinbase_vertex:xm,skinning_pars_vertex:vm,skinning_vertex:ym,skinnormal_vertex:Mm,specularmap_fragment:Sm,specularmap_pars_fragment:bm,tonemapping_fragment:Tm,tonemapping_pars_fragment:wm,transmission_fragment:Em,transmission_pars_fragment:Am,uv_pars_fragment:Cm,uv_pars_vertex:Rm,uv_vertex:Im,worldpos_vertex:Pm,background_vert:Dm,background_frag:Lm,backgroundCube_vert:Um,backgroundCube_frag:Nm,cube_vert:Fm,cube_frag:Om,depth_vert:Bm,depth_frag:zm,distanceRGBA_vert:km,distanceRGBA_frag:Vm,equirect_vert:Hm,equirect_frag:Gm,linedashed_vert:Wm,linedashed_frag:Xm,meshbasic_vert:qm,meshbasic_frag:Ym,meshlambert_vert:Zm,meshlambert_frag:$m,meshmatcap_vert:Jm,meshmatcap_frag:Km,meshnormal_vert:Qm,meshnormal_frag:jm,meshphong_vert:eg,meshphong_frag:tg,meshphysical_vert:ng,meshphysical_frag:ig,meshtoon_vert:sg,meshtoon_frag:rg,points_vert:ag,points_frag:og,shadow_vert:lg,shadow_frag:cg,sprite_vert:hg,sprite_frag:ug},Te={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Un={basic:{uniforms:Ut([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Ut([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new qe(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Ut([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Ut([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Ut([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new qe(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Ut([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Ut([Te.points,Te.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Ut([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Ut([Te.common,Te.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Ut([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Ut([Te.sprite,Te.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Ut([Te.common,Te.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Ut([Te.lights,Te.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Un.physical={uniforms:Ut([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Co={r:0,b:0,g:0},zi=new jt,dg=new et;function fg(i,e,t,n,s,r,a){let o=new qe(0),c=r===!0?0:1,l,u,d=null,p=0,f=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function _(y){let v=!1,A=g(y);A===null?h(o,c):A&&A.isColor&&(h(A,1),v=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,v){let A=g(v);A&&(A.isCubeTexture||A.mapping===wr)?(u===void 0&&(u=new _t(new en(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Bi(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),zi.copy(v.backgroundRotation),zi.x*=-1,zi.y*=-1,zi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(dg.makeRotationFromEuler(zi)),u.material.toneMapped=Ke.getTransfer(A.colorSpace)!==it,(d!==A||p!==A.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,d=A,p=A.version,f=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new _t(new Tn(2,2),new tn({name:"BackgroundMaterial",uniforms:Bi(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(A.colorSpace)!==it,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||p!==A.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=A,p=A.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function h(y,v){y.getRGB(Co,ec(i)),n.buffers.color.setClear(Co.r,Co.g,Co.b,v,a)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),c=v,h(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,h(o,c)},render:_,addToRenderList:m,dispose:w}}function pg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(T,S,O,z,V){let $=!1,q=d(z,O,S);r!==q&&(r=q,l(r.object)),$=f(T,z,O,V),$&&g(T,z,O,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,v(T,S,O,z),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return i.createVertexArray()}function l(T){return i.bindVertexArray(T)}function u(T){return i.deleteVertexArray(T)}function d(T,S,O){let z=O.wireframe===!0,V=n[T.id];V===void 0&&(V={},n[T.id]=V);let $=V[S.id];$===void 0&&($={},V[S.id]=$);let q=$[z];return q===void 0&&(q=p(c()),$[z]=q),q}function p(T){let S=[],O=[],z=[];for(let V=0;V<t;V++)S[V]=0,O[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:O,attributeDivisors:z,object:T,attributes:{},index:null}}function f(T,S,O,z){let V=r.attributes,$=S.attributes,q=0,ce=O.getAttributes();for(let W in ce)if(ce[W].location>=0){let _e=V[W],Me=$[W];if(Me===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(Me=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(Me=T.instanceColor)),_e===void 0||_e.attribute!==Me||Me&&_e.data!==Me.data)return!0;q++}return r.attributesNum!==q||r.index!==z}function g(T,S,O,z){let V={},$=S.attributes,q=0,ce=O.getAttributes();for(let W in ce)if(ce[W].location>=0){let _e=$[W];_e===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(_e=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(_e=T.instanceColor));let Me={};Me.attribute=_e,_e&&_e.data&&(Me.data=_e.data),V[W]=Me,q++}r.attributes=V,r.attributesNum=q,r.index=z}function _(){let T=r.newAttributes;for(let S=0,O=T.length;S<O;S++)T[S]=0}function m(T){h(T,0)}function h(T,S){let O=r.newAttributes,z=r.enabledAttributes,V=r.attributeDivisors;O[T]=1,z[T]===0&&(i.enableVertexAttribArray(T),z[T]=1),V[T]!==S&&(i.vertexAttribDivisor(T,S),V[T]=S)}function w(){let T=r.newAttributes,S=r.enabledAttributes;for(let O=0,z=S.length;O<z;O++)S[O]!==T[O]&&(i.disableVertexAttribArray(O),S[O]=0)}function y(T,S,O,z,V,$,q){q===!0?i.vertexAttribIPointer(T,S,O,V,$):i.vertexAttribPointer(T,S,O,z,V,$)}function v(T,S,O,z){_();let V=z.attributes,$=O.getAttributes(),q=S.defaultAttributeValues;for(let ce in $){let W=$[ce];if(W.location>=0){let ge=V[ce];if(ge===void 0&&(ce==="instanceMatrix"&&T.instanceMatrix&&(ge=T.instanceMatrix),ce==="instanceColor"&&T.instanceColor&&(ge=T.instanceColor)),ge!==void 0){let _e=ge.normalized,Me=ge.itemSize,Ue=e.get(ge);if(Ue===void 0)continue;let He=Ue.buffer,Xe=Ue.type,J=Ue.bytesPerElement,ye=Xe===i.INT||Xe===i.UNSIGNED_INT||ge.gpuType===Za;if(ge.isInterleavedBufferAttribute){let pe=ge.data,Ne=pe.stride,Pe=ge.offset;if(pe.isInstancedInterleavedBuffer){for(let Fe=0;Fe<W.locationSize;Fe++)h(W.location+Fe,pe.meshPerAttribute);T.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Fe=0;Fe<W.locationSize;Fe++)m(W.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,He);for(let Fe=0;Fe<W.locationSize;Fe++)y(W.location+Fe,Me/W.locationSize,Xe,_e,Ne*J,(Pe+Me/W.locationSize*Fe)*J,ye)}else{if(ge.isInstancedBufferAttribute){for(let pe=0;pe<W.locationSize;pe++)h(W.location+pe,ge.meshPerAttribute);T.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let pe=0;pe<W.locationSize;pe++)m(W.location+pe);i.bindBuffer(i.ARRAY_BUFFER,He);for(let pe=0;pe<W.locationSize;pe++)y(W.location+pe,Me/W.locationSize,Xe,_e,Me*J,Me/W.locationSize*pe*J,ye)}}else if(q!==void 0){let _e=q[ce];if(_e!==void 0)switch(_e.length){case 2:i.vertexAttrib2fv(W.location,_e);break;case 3:i.vertexAttrib3fv(W.location,_e);break;case 4:i.vertexAttrib4fv(W.location,_e);break;default:i.vertexAttrib1fv(W.location,_e)}}}}w()}function A(){I();for(let T in n){let S=n[T];for(let O in S){let z=S[O];for(let V in z)u(z[V].object),delete z[V];delete S[O]}delete n[T]}}function C(T){if(n[T.id]===void 0)return;let S=n[T.id];for(let O in S){let z=S[O];for(let V in z)u(z[V].object),delete z[V];delete S[O]}delete n[T.id]}function R(T){for(let S in n){let O=n[S];if(O[T.id]===void 0)continue;let z=O[T.id];for(let V in z)u(z[V].object),delete z[V];delete O[T.id]}}function I(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function mg(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),t.update(u,n,d))}function o(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let f=0;for(let g=0;g<d;g++)f+=u[g];t.update(f,n,1)}function c(l,u,d,p){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],u[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,p,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_]*p[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function gg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==pn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let I=R===Es&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==wn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==En&&!I)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:w,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:A,maxSamples:C}}function _g(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Rn,o=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let f=d.length!==0||p||n!==0||s;return s=p,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){t=u(d,p,0)},this.setState=function(d,p,f){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,h=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let w=r?0:n,y=w*4,v=h.clippingState||null;c.value=v,v=u(g,p,y,f);for(let A=0;A!==y;++A)v[A]=t[A];h.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,p,f,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let h=f+_*4,w=p.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<h)&&(m=new Float32Array(h));for(let y=0,v=f;y!==_;++y,v+=4)a.copy(d[y]).applyMatrix4(w,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function xg(i){let e=new WeakMap;function t(a,o){return o===Ts?a.mapping=Fi:o===qa&&(a.mapping=Oi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ts||o===qa)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new va(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ps=4,cu=[.125,.215,.35,.446,.526,.582],Hi=20,rc=new Sr,hu=new qe,ac=null,oc=0,lc=0,cc=!1,Vi=(1+Math.sqrt(5))/2,Is=1/Vi,uu=[new U(-Vi,Is,0),new U(Vi,Is,0),new U(-Is,0,Vi),new U(Is,0,Vi),new U(0,Vi,-Is),new U(0,Vi,Is),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],vg=new U,Po=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=vg}=r;ac=this._renderer.getRenderTarget(),oc=this._renderer.getActiveCubeFace(),lc=this._renderer.getActiveMipmapLevel(),cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ac,oc,lc),this._renderer.xr.enabled=cc,e.scissorTest=!1,Ro(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fi||e.mapping===Oi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ac=this._renderer.getRenderTarget(),oc=this._renderer.getActiveCubeFace(),lc=this._renderer.getActiveMipmapLevel(),cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:Es,format:pn,colorSpace:Ii,depthBuffer:!1},s=du(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=du(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yg(r)),this._blurMaterial=Mg(r,e,t)}return s}_compileMaterial(e){let t=new _t(this._lodPlanes[0],e);this._renderer.compile(t,rc)}_sceneToCubeUV(e,t,n,s,r){let c=new Dt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,f=d.toneMapping;d.getClearColor(hu),d.toneMapping=Yn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let _=new Pn({name:"PMREM.Background",side:Bt,depthWrite:!1,depthTest:!1}),m=new _t(new en,_),h=!1,w=e.background;w?w.isColor&&(_.color.copy(w),e.background=null,h=!0):(_.color.copy(hu),h=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));let A=this._cubeSize;Ro(s,v*A,y>2?A:0,A,A),d.setRenderTarget(s),h&&d.render(m,c),d.render(e,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=p,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Fi||e.mapping===Oi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=pu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new _t(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Ro(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,rc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=uu[(s-r-1)%uu.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new _t(this._lodPlanes[s],l),p=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Hi-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):Hi;m>Hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hi}`);let h=[],w=0;for(let R=0;R<Hi;++R){let I=R/_,M=Math.exp(-I*I/2);h.push(M),R===0?w+=M:R<m&&(w+=2*M)}for(let R=0;R<h.length;R++)h[R]=h[R]/w;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=h,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:y}=this;p.dTheta.value=g,p.mipInt.value=y-n;let v=this._sizeLods[s],A=3*v*(s>y-Ps?s-y+Ps:0),C=4*(this._cubeSize-v);Ro(t,A,C,3*v,2*v),c.setRenderTarget(t),c.render(d,rc)}};function yg(i){let e=[],t=[],n=[],s=i,r=i-Ps+1+cu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Ps?c=cu[a-i+Ps-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,d=1+l,p=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,_=3,m=2,h=1,w=new Float32Array(_*g*f),y=new Float32Array(m*g*f),v=new Float32Array(h*g*f);for(let C=0;C<f;C++){let R=C%3*2/3-1,I=C>2?0:-1,M=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];w.set(M,_*g*C),y.set(p,m*g*C);let T=[C,C,C,C,C,C];v.set(T,h*g*C)}let A=new Gt;A.setAttribute("position",new Vt(w,_)),A.setAttribute("uv",new Vt(y,m)),A.setAttribute("faceIndex",new Vt(v,h)),e.push(A),s>Ps&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function du(i,e,t){let n=new In(i,e,t);return n.texture.mapping=wr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ro(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Mg(i,e,t){let n=new Float32Array(Hi),s=new U(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function fu(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function pu(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function vc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Sg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Ts||c===qa,u=c===Fi||c===Oi;if(l||u){let d=e.get(o),p=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new Po(i)),d=l?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let f=o.image;return l&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new Po(i)),d=l?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function bg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Pi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Tg(i,e,t,n){let s={},r=new WeakMap;function a(d){let p=d.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id];let f=r.get(p);f&&(e.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(d,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,t.memory.geometries++),p}function c(d){let p=d.attributes;for(let f in p)e.update(p[f],i.ARRAY_BUFFER)}function l(d){let p=[],f=d.index,g=d.attributes.position,_=0;if(f!==null){let w=f.array;_=f.version;for(let y=0,v=w.length;y<v;y+=3){let A=w[y+0],C=w[y+1],R=w[y+2];p.push(A,C,C,R,R,A)}}else if(g!==void 0){let w=g.array;_=g.version;for(let y=0,v=w.length/3-1;y<v;y+=3){let A=y+0,C=y+1,R=y+2;p.push(A,C,C,R,R,A)}}else return;let m=new(jl(p)?tr:er)(p,1);m.version=_;let h=r.get(d);h&&e.remove(h),r.set(d,m)}function u(d){let p=r.get(d);if(p){let f=d.index;f!==null&&p.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function wg(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,f){i.drawElements(n,f,r,p*a),t.update(f,n,1)}function l(p,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,p*a,g),t.update(f,n,g))}function u(p,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,g);let m=0;for(let h=0;h<g;h++)m+=f[h];t.update(m,n,1)}function d(p,f,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<p.length;h++)l(p[h]/a,f[h],_[h]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,p,0,_,0,g);let h=0;for(let w=0;w<g;w++)h+=f[w]*_[w];t.update(h,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Eg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ag(i,e,t){let n=new WeakMap,s=new mt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,p=n.get(o);if(p===void 0||p.count!==d){let M=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",M)};p!==void 0&&p.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let v=o.attributes.position.count*y,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let C=new Float32Array(v*A*4*d),R=new Qs(C,v,A,d);R.type=En,R.needsUpdate=!0;let I=y*4;for(let T=0;T<d;T++){let S=m[T],O=h[T],z=w[T],V=v*A*4*T;for(let $=0;$<S.count;$++){let q=$*I;f===!0&&(s.fromBufferAttribute(S,$),C[V+q+0]=s.x,C[V+q+1]=s.y,C[V+q+2]=s.z,C[V+q+3]=0),g===!0&&(s.fromBufferAttribute(O,$),C[V+q+4]=s.x,C[V+q+5]=s.y,C[V+q+6]=s.z,C[V+q+7]=0),_===!0&&(s.fromBufferAttribute(z,$),C[V+q+8]=s.x,C[V+q+9]=s.y,C[V+q+10]=s.z,C[V+q+11]=z.itemSize===4?s.w:1)}}p={count:d,texture:R,size:new Se(v,A)},n.set(o,p),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Cg(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Lu=new Ot,mu=new ar(1,1),Uu=new Qs,Nu=new _a,Fu=new ir,gu=[],_u=[],xu=new Float32Array(16),vu=new Float32Array(9),yu=new Float32Array(4);function Ls(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=gu[s];if(r===void 0&&(r=new Float32Array(s),gu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function St(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Uo(i,e){let t=_u[e];t===void 0&&(t=new Int32Array(e),_u[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Rg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2fv(this.addr,e),bt(t,e)}}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;i.uniform3fv(this.addr,e),bt(t,e)}}function Dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4fv(this.addr,e),bt(t,e)}}function Lg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(St(t,n))return;yu.set(n),i.uniformMatrix2fv(this.addr,!1,yu),bt(t,n)}}function Ug(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(St(t,n))return;vu.set(n),i.uniformMatrix3fv(this.addr,!1,vu),bt(t,n)}}function Ng(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(St(t,n))return;xu.set(n),i.uniformMatrix4fv(this.addr,!1,xu),bt(t,n)}}function Fg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2iv(this.addr,e),bt(t,e)}}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;i.uniform3iv(this.addr,e),bt(t,e)}}function zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4iv(this.addr,e),bt(t,e)}}function kg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2uiv(this.addr,e),bt(t,e)}}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;i.uniform3uiv(this.addr,e),bt(t,e)}}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4uiv(this.addr,e),bt(t,e)}}function Wg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(mu.compareFunction=Kl,r=mu):r=Lu,t.setTexture2D(e||r,s)}function Xg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Nu,s)}function qg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Fu,s)}function Yg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Uu,s)}function Zg(i){switch(i){case 5126:return Rg;case 35664:return Ig;case 35665:return Pg;case 35666:return Dg;case 35674:return Lg;case 35675:return Ug;case 35676:return Ng;case 5124:case 35670:return Fg;case 35667:case 35671:return Og;case 35668:case 35672:return Bg;case 35669:case 35673:return zg;case 5125:return kg;case 36294:return Vg;case 36295:return Hg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Yg}}function $g(i,e){i.uniform1fv(this.addr,e)}function Jg(i,e){let t=Ls(e,this.size,2);i.uniform2fv(this.addr,t)}function Kg(i,e){let t=Ls(e,this.size,3);i.uniform3fv(this.addr,t)}function Qg(i,e){let t=Ls(e,this.size,4);i.uniform4fv(this.addr,t)}function jg(i,e){let t=Ls(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function e0(i,e){let t=Ls(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function t0(i,e){let t=Ls(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function n0(i,e){i.uniform1iv(this.addr,e)}function i0(i,e){i.uniform2iv(this.addr,e)}function s0(i,e){i.uniform3iv(this.addr,e)}function r0(i,e){i.uniform4iv(this.addr,e)}function a0(i,e){i.uniform1uiv(this.addr,e)}function o0(i,e){i.uniform2uiv(this.addr,e)}function l0(i,e){i.uniform3uiv(this.addr,e)}function c0(i,e){i.uniform4uiv(this.addr,e)}function h0(i,e,t){let n=this.cache,s=e.length,r=Uo(t,s);St(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Lu,r[a])}function u0(i,e,t){let n=this.cache,s=e.length,r=Uo(t,s);St(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Nu,r[a])}function d0(i,e,t){let n=this.cache,s=e.length,r=Uo(t,s);St(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Fu,r[a])}function f0(i,e,t){let n=this.cache,s=e.length,r=Uo(t,s);St(n,r)||(i.uniform1iv(this.addr,r),bt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Uu,r[a])}function p0(i){switch(i){case 5126:return $g;case 35664:return Jg;case 35665:return Kg;case 35666:return Qg;case 35674:return jg;case 35675:return e0;case 35676:return t0;case 5124:case 35670:return n0;case 35667:case 35671:return i0;case 35668:case 35672:return s0;case 35669:case 35673:return r0;case 5125:return a0;case 36294:return o0;case 36295:return l0;case 36296:return c0;case 35678:case 36198:case 36298:case 36306:case 35682:return h0;case 35679:case 36299:case 36307:return u0;case 35680:case 36300:case 36308:case 36293:return d0;case 36289:case 36303:case 36311:case 36292:return f0}}var uc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Zg(t.type)}},dc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=p0(t.type)}},fc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},hc=/(\w+)(\])?(\[|\.)?/g;function Mu(i,e){i.seq.push(e),i.map[e.id]=e}function m0(i,e,t){let n=i.name,s=n.length;for(hc.lastIndex=0;;){let r=hc.exec(n),a=hc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Mu(t,l===void 0?new uc(o,i,e):new dc(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new fc(o),Mu(t,d)),t=d}}}var Ds=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);m0(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Su(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var g0=37297,_0=0;function x0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var bu=new We;function v0(i){Ke._getMatrix(bu,Ke.workingColorSpace,i);let e=`mat3( ${bu.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(i)){case $s:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Tu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+x0(i.getShaderSource(e),o)}else return r}function y0(i,e){let t=v0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function M0(i,e){let t;switch(e){case Fh:t="Linear";break;case Oh:t="Reinhard";break;case Bh:t="Cineon";break;case zh:t="ACESFilmic";break;case Vh:t="AgX";break;case Hh:t="Neutral";break;case kh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Io=new U;function S0(){Ke.getLuminanceCoefficients(Io);let i=Io.x.toFixed(4),e=Io.y.toFixed(4),t=Io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function T0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function w0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Dr(i){return i!==""}function wu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Eu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var E0=/^[ \t]*#include +<([\w\d./]+)>/gm;function pc(i){return i.replace(E0,C0)}var A0=new Map;function C0(i,e){let t=Ye[e];if(t===void 0){let n=A0.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return pc(t)}var R0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Au(i){return i.replace(R0,I0)}function I0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cu(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function P0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ol?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===_h?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ln&&(e="SHADOWMAP_TYPE_VSM"),e}function D0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Fi:case Oi:e="ENVMAP_TYPE_CUBE";break;case wr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function L0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Oi:e="ENVMAP_MODE_REFRACTION";break}return e}function U0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vl:e="ENVMAP_BLENDING_MULTIPLY";break;case Uh:e="ENVMAP_BLENDING_MIX";break;case Nh:e="ENVMAP_BLENDING_ADD";break}return e}function N0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function F0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=P0(t),l=D0(t),u=L0(t),d=U0(t),p=N0(t),f=b0(t),g=T0(r),_=s.createProgram(),m,h,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Dr).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Dr).join(`
`),h.length>0&&(h+=`
`)):(m=[Cu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),h=[Cu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yn?"#define TONE_MAPPING":"",t.toneMapping!==Yn?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Yn?M0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,y0("linearToOutputTexel",t.outputColorSpace),S0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Dr).join(`
`)),a=pc(a),a=wu(a,t),a=Eu(a,t),o=pc(o),o=wu(o,t),o=Eu(o,t),a=Au(a),o=Au(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===Ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let y=w+m+a,v=w+h+o,A=Su(s,s.VERTEX_SHADER,y),C=Su(s,s.FRAGMENT_SHADER,v);s.attachShader(_,A),s.attachShader(_,C),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(S){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(_)||"",z=s.getShaderInfoLog(A)||"",V=s.getShaderInfoLog(C)||"",$=O.trim(),q=z.trim(),ce=V.trim(),W=!0,ge=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,C);else{let _e=Tu(s,A,"vertex"),Me=Tu(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+$+`
`+_e+`
`+Me)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(q===""||ce==="")&&(ge=!1);ge&&(S.diagnostics={runnable:W,programLog:$,vertexShader:{log:q,prefix:m},fragmentShader:{log:ce,prefix:h}})}s.deleteShader(A),s.deleteShader(C),I=new Ds(s,_),M=w0(s,_)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(_,g0)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=C,this}var O0=0,mc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gc(e),t.set(e,n)),n}},gc=class{constructor(e){this.id=O0++,this.code=e,this.usedTimes=0}};function B0(i,e,t,n,s,r,a){let o=new gs,c=new mc,l=new Set,u=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,T,S,O,z){let V=O.fog,$=z.geometry,q=M.isMeshStandardMaterial?O.environment:null,ce=(M.isMeshStandardMaterial?t:e).get(M.envMap||q),W=ce&&ce.mapping===wr?ce.image.height:null,ge=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let _e=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Me=_e!==void 0?_e.length:0,Ue=0;$.morphAttributes.position!==void 0&&(Ue=1),$.morphAttributes.normal!==void 0&&(Ue=2),$.morphAttributes.color!==void 0&&(Ue=3);let He,Xe,J,ye;if(ge){let Je=Un[ge];He=Je.vertexShader,Xe=Je.fragmentShader}else He=M.vertexShader,Xe=M.fragmentShader,c.update(M),J=c.getVertexShaderID(M),ye=c.getFragmentShaderID(M);let pe=i.getRenderTarget(),Ne=i.state.buffers.depth.getReversed(),Pe=z.isInstancedMesh===!0,Fe=z.isBatchedMesh===!0,tt=!!M.map,ke=!!M.matcap,D=!!ce,se=!!M.aoMap,Q=!!M.lightMap,ae=!!M.bumpMap,j=!!M.normalMap,xe=!!M.displacementMap,le=!!M.emissiveMap,ve=!!M.metalnessMap,ie=!!M.roughnessMap,ue=M.anisotropy>0,E=M.clearcoat>0,x=M.dispersion>0,N=M.iridescence>0,H=M.sheen>0,te=M.transmission>0,Z=ue&&!!M.anisotropyMap,Ee=E&&!!M.clearcoatMap,fe=E&&!!M.clearcoatNormalMap,Ce=E&&!!M.clearcoatRoughnessMap,P=N&&!!M.iridescenceMap,F=N&&!!M.iridescenceThicknessMap,G=H&&!!M.sheenColorMap,ee=H&&!!M.sheenRoughnessMap,de=!!M.specularMap,re=!!M.specularColorMap,we=!!M.specularIntensityMap,L=te&&!!M.transmissionMap,ne=te&&!!M.thicknessMap,he=!!M.gradientMap,be=!!M.alphaMap,oe=M.alphaTest>0,K=!!M.alphaHash,Ie=!!M.extensions,Ge=Yn;M.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(Ge=i.toneMapping);let nt={shaderID:ge,shaderType:M.type,shaderName:M.name,vertexShader:He,fragmentShader:Xe,defines:M.defines,customVertexShaderID:J,customFragmentShaderID:ye,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Fe,batchingColor:Fe&&z._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&z.instanceColor!==null,instancingMorph:Pe&&z.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:pe===null?i.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:Ii,alphaToCoverage:!!M.alphaToCoverage,map:tt,matcap:ke,envMap:D,envMapMode:D&&ce.mapping,envMapCubeUVHeight:W,aoMap:se,lightMap:Q,bumpMap:ae,normalMap:j,displacementMap:p&&xe,emissiveMap:le,normalMapObjectSpace:j&&M.normalMapType===qh,normalMapTangentSpace:j&&M.normalMapType===Jl,metalnessMap:ve,roughnessMap:ie,anisotropy:ue,anisotropyMap:Z,clearcoat:E,clearcoatMap:Ee,clearcoatNormalMap:fe,clearcoatRoughnessMap:Ce,dispersion:x,iridescence:N,iridescenceMap:P,iridescenceThicknessMap:F,sheen:H,sheenColorMap:G,sheenRoughnessMap:ee,specularMap:de,specularColorMap:re,specularIntensityMap:we,transmission:te,transmissionMap:L,thicknessMap:ne,gradientMap:he,opaque:M.transparent===!1&&M.blending===Ai&&M.alphaToCoverage===!1,alphaMap:be,alphaTest:oe,alphaHash:K,combine:M.combine,mapUv:tt&&_(M.map.channel),aoMapUv:se&&_(M.aoMap.channel),lightMapUv:Q&&_(M.lightMap.channel),bumpMapUv:ae&&_(M.bumpMap.channel),normalMapUv:j&&_(M.normalMap.channel),displacementMapUv:xe&&_(M.displacementMap.channel),emissiveMapUv:le&&_(M.emissiveMap.channel),metalnessMapUv:ve&&_(M.metalnessMap.channel),roughnessMapUv:ie&&_(M.roughnessMap.channel),anisotropyMapUv:Z&&_(M.anisotropyMap.channel),clearcoatMapUv:Ee&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:fe&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:P&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:F&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:G&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:ee&&_(M.sheenRoughnessMap.channel),specularMapUv:de&&_(M.specularMap.channel),specularColorMapUv:re&&_(M.specularColorMap.channel),specularIntensityMapUv:we&&_(M.specularIntensityMap.channel),transmissionMapUv:L&&_(M.transmissionMap.channel),thicknessMapUv:ne&&_(M.thicknessMap.channel),alphaMapUv:be&&_(M.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(j||ue),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!$.attributes.uv&&(tt||be),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ne,skinning:z.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:Ue,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ge,decodeVideoTexture:tt&&M.map.isVideoTexture===!0&&Ke.getTransfer(M.map.colorSpace)===it,decodeVideoTextureEmissive:le&&M.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(M.emissiveMap.colorSpace)===it,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===fn,flipSided:M.side===Bt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ie&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&M.extensions.multiDraw===!0||Fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt}function h(M){let T=[];if(M.shaderID?T.push(M.shaderID):(T.push(M.customVertexShaderID),T.push(M.customFragmentShaderID)),M.defines!==void 0)for(let S in M.defines)T.push(S),T.push(M.defines[S]);return M.isRawShaderMaterial===!1&&(w(T,M),y(T,M),T.push(i.outputColorSpace)),T.push(M.customProgramCacheKey),T.join()}function w(M,T){M.push(T.precision),M.push(T.outputColorSpace),M.push(T.envMapMode),M.push(T.envMapCubeUVHeight),M.push(T.mapUv),M.push(T.alphaMapUv),M.push(T.lightMapUv),M.push(T.aoMapUv),M.push(T.bumpMapUv),M.push(T.normalMapUv),M.push(T.displacementMapUv),M.push(T.emissiveMapUv),M.push(T.metalnessMapUv),M.push(T.roughnessMapUv),M.push(T.anisotropyMapUv),M.push(T.clearcoatMapUv),M.push(T.clearcoatNormalMapUv),M.push(T.clearcoatRoughnessMapUv),M.push(T.iridescenceMapUv),M.push(T.iridescenceThicknessMapUv),M.push(T.sheenColorMapUv),M.push(T.sheenRoughnessMapUv),M.push(T.specularMapUv),M.push(T.specularColorMapUv),M.push(T.specularIntensityMapUv),M.push(T.transmissionMapUv),M.push(T.thicknessMapUv),M.push(T.combine),M.push(T.fogExp2),M.push(T.sizeAttenuation),M.push(T.morphTargetsCount),M.push(T.morphAttributeCount),M.push(T.numDirLights),M.push(T.numPointLights),M.push(T.numSpotLights),M.push(T.numSpotLightMaps),M.push(T.numHemiLights),M.push(T.numRectAreaLights),M.push(T.numDirLightShadows),M.push(T.numPointLightShadows),M.push(T.numSpotLightShadows),M.push(T.numSpotLightShadowsWithMaps),M.push(T.numLightProbes),M.push(T.shadowMapType),M.push(T.toneMapping),M.push(T.numClippingPlanes),M.push(T.numClipIntersection),M.push(T.depthPacking)}function y(M,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),T.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){let T=g[M.type],S;if(T){let O=Un[T];S=iu.clone(O.uniforms)}else S=M.uniforms;return S}function A(M,T){let S;for(let O=0,z=u.length;O<z;O++){let V=u[O];if(V.cacheKey===T){S=V,++S.usedTimes;break}}return S===void 0&&(S=new F0(i,T,M,r),u.push(S)),S}function C(M){if(--M.usedTimes===0){let T=u.indexOf(M);u[T]=u[u.length-1],u.pop(),M.destroy()}}function R(M){c.remove(M)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:A,releaseProgram:C,releaseShaderCache:R,programs:u,dispose:I}}function z0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function k0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ru(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Iu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,p,f,g,_,m){let h=i[e];return h===void 0?(h={id:d.id,object:d,geometry:p,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},i[e]=h):(h.id=d.id,h.object=d,h.geometry=p,h.material=f,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=_,h.group=m),e++,h}function o(d,p,f,g,_,m){let h=a(d,p,f,g,_,m);f.transmission>0?n.push(h):f.transparent===!0?s.push(h):t.push(h)}function c(d,p,f,g,_,m){let h=a(d,p,f,g,_,m);f.transmission>0?n.unshift(h):f.transparent===!0?s.unshift(h):t.unshift(h)}function l(d,p){t.length>1&&t.sort(d||k0),n.length>1&&n.sort(p||Ru),s.length>1&&s.sort(p||Ru)}function u(){for(let d=e,p=i.length;d<p;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function V0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Iu,i.set(n,[a])):s>=r.length?(a=new Iu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function H0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new qe};break;case"SpotLight":t={position:new U,direction:new U,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function G0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var W0=0;function X0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function q0(i){let e=new H0,t=G0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,r=new et,a=new et;function o(l){let u=0,d=0,p=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,_=0,m=0,h=0,w=0,y=0,v=0,A=0,C=0,R=0;l.sort(X0);for(let M=0,T=l.length;M<T;M++){let S=l[M],O=S.color,z=S.intensity,V=S.distance,$=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)u+=O.r*z,d+=O.g*z,p+=O.b*z;else if(S.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(S.sh.coefficients[q],z);R++}else if(S.isDirectionalLight){let q=e.get(S);if(q.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let ce=S.shadow,W=t.get(S);W.shadowIntensity=ce.intensity,W.shadowBias=ce.bias,W.shadowNormalBias=ce.normalBias,W.shadowRadius=ce.radius,W.shadowMapSize=ce.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=S.shadow.matrix,w++}n.directional[f]=q,f++}else if(S.isSpotLight){let q=e.get(S);q.position.setFromMatrixPosition(S.matrixWorld),q.color.copy(O).multiplyScalar(z),q.distance=V,q.coneCos=Math.cos(S.angle),q.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),q.decay=S.decay,n.spot[_]=q;let ce=S.shadow;if(S.map&&(n.spotLightMap[A]=S.map,A++,ce.updateMatrices(S),S.castShadow&&C++),n.spotLightMatrix[_]=ce.matrix,S.castShadow){let W=t.get(S);W.shadowIntensity=ce.intensity,W.shadowBias=ce.bias,W.shadowNormalBias=ce.normalBias,W.shadowRadius=ce.radius,W.shadowMapSize=ce.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=$,v++}_++}else if(S.isRectAreaLight){let q=e.get(S);q.color.copy(O).multiplyScalar(z),q.halfWidth.set(S.width*.5,0,0),q.halfHeight.set(0,S.height*.5,0),n.rectArea[m]=q,m++}else if(S.isPointLight){let q=e.get(S);if(q.color.copy(S.color).multiplyScalar(S.intensity),q.distance=S.distance,q.decay=S.decay,S.castShadow){let ce=S.shadow,W=t.get(S);W.shadowIntensity=ce.intensity,W.shadowBias=ce.bias,W.shadowNormalBias=ce.normalBias,W.shadowRadius=ce.radius,W.shadowMapSize=ce.mapSize,W.shadowCameraNear=ce.camera.near,W.shadowCameraFar=ce.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=S.shadow.matrix,y++}n.point[g]=q,g++}else if(S.isHemisphereLight){let q=e.get(S);q.skyColor.copy(S.color).multiplyScalar(z),q.groundColor.copy(S.groundColor).multiplyScalar(z),n.hemi[h]=q,h++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=p;let I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==h||I.numDirectionalShadows!==w||I.numPointShadows!==y||I.numSpotShadows!==v||I.numSpotMaps!==A||I.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+A-C,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,I.directionalLength=f,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=h,I.numDirectionalShadows=w,I.numPointShadows=y,I.numSpotShadows=v,I.numSpotMaps=A,I.numLightProbes=R,n.version=W0++)}function c(l,u){let d=0,p=0,f=0,g=0,_=0,m=u.matrixWorldInverse;for(let h=0,w=l.length;h<w;h++){let y=l[h];if(y.isDirectionalLight){let v=n.directional[d];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(y.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let v=n.point[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:n}}function Pu(i){let e=new q0(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Y0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Pu(i),e.set(s,[o])):r>=a.length?(o=new Pu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Z0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function J0(i,e,t){let n=new xs,s=new Se,r=new Se,a=new mt,o=new wa({depthPacking:Xh}),c=new Ea,l={},u=t.maxTextureSize,d={[Hn]:Bt,[Bt]:Hn,[fn]:fn},p=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:Z0,fragmentShader:$0}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let g=new Gt;g.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new _t(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ol;let h=this.type;this.render=function(C,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let M=i.getRenderTarget(),T=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),O=i.state;O.setBlending(qn),O.buffers.depth.getReversed()?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let z=h!==Ln&&this.type===Ln,V=h===Ln&&this.type!==Ln;for(let $=0,q=C.length;$<q;$++){let ce=C[$],W=ce.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ge=W.getFrameExtents();if(s.multiply(ge),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ge.x),s.x=r.x*ge.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ge.y),s.y=r.y*ge.y,W.mapSize.y=r.y)),W.map===null||z===!0||V===!0){let Me=this.type!==Ln?{minFilter:Ht,magFilter:Ht}:{};W.map!==null&&W.map.dispose(),W.map=new In(s.x,s.y,Me),W.map.texture.name=ce.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let _e=W.getViewportCount();for(let Me=0;Me<_e;Me++){let Ue=W.getViewport(Me);a.set(r.x*Ue.x,r.y*Ue.y,r.x*Ue.z,r.y*Ue.w),O.viewport(a),W.updateMatrices(ce,Me),n=W.getFrustum(),v(R,I,W.camera,ce,this.type)}W.isPointLightShadow!==!0&&this.type===Ln&&w(W,I),W.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(M,T,S)};function w(C,R){let I=e.update(_);p.defines.VSM_SAMPLES!==C.blurSamples&&(p.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new In(s.x,s.y)),p.uniforms.shadow_pass.value=C.map.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(R,null,I,p,_,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(R,null,I,f,_,null)}function y(C,R,I,M){let T=null,S=I.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(S!==void 0)T=S;else if(T=I.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let O=T.uuid,z=R.uuid,V=l[O];V===void 0&&(V={},l[O]=V);let $=V[z];$===void 0&&($=T.clone(),V[z]=$,R.addEventListener("dispose",A)),T=$}if(T.visible=R.visible,T.wireframe=R.wireframe,M===Ln?T.side=R.shadowSide!==null?R.shadowSide:R.side:T.side=R.shadowSide!==null?R.shadowSide:d[R.side],T.alphaMap=R.alphaMap,T.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,T.map=R.map,T.clipShadows=R.clipShadows,T.clippingPlanes=R.clippingPlanes,T.clipIntersection=R.clipIntersection,T.displacementMap=R.displacementMap,T.displacementScale=R.displacementScale,T.displacementBias=R.displacementBias,T.wireframeLinewidth=R.wireframeLinewidth,T.linewidth=R.linewidth,I.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let O=i.properties.get(T);O.light=I}return T}function v(C,R,I,M,T){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&T===Ln)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,C.matrixWorld);let z=e.update(C),V=C.material;if(Array.isArray(V)){let $=z.groups;for(let q=0,ce=$.length;q<ce;q++){let W=$[q],ge=V[W.materialIndex];if(ge&&ge.visible){let _e=y(C,ge,M,T);C.onBeforeShadow(i,C,R,I,z,_e,W),i.renderBufferDirect(I,null,z,_e,C,W),C.onAfterShadow(i,C,R,I,z,_e,W)}}}else if(V.visible){let $=y(C,V,M,T);C.onBeforeShadow(i,C,R,I,z,$,null),i.renderBufferDirect(I,null,z,$,C,null),C.onAfterShadow(i,C,R,I,z,$,null)}}let O=C.children;for(let z=0,V=O.length;z<V;z++)v(O[z],R,I,M,T)}function A(C){C.target.removeEventListener("dispose",A);for(let I in l){let M=l[I],T=C.target.uuid;T in M&&(M[T].dispose(),delete M[T])}}}var K0={[za]:ka,[Va]:Wa,[Ha]:Xa,[Ri]:Ga,[ka]:za,[Wa]:Va,[Xa]:Ha,[Ga]:Ri};function Q0(i,e){function t(){let L=!1,ne=new mt,he=null,be=new mt(0,0,0,0);return{setMask:function(oe){he!==oe&&!L&&(i.colorMask(oe,oe,oe,oe),he=oe)},setLocked:function(oe){L=oe},setClear:function(oe,K,Ie,Ge,nt){nt===!0&&(oe*=Ge,K*=Ge,Ie*=Ge),ne.set(oe,K,Ie,Ge),be.equals(ne)===!1&&(i.clearColor(oe,K,Ie,Ge),be.copy(ne))},reset:function(){L=!1,he=null,be.set(-1,0,0,0)}}}function n(){let L=!1,ne=!1,he=null,be=null,oe=null;return{setReversed:function(K){if(ne!==K){let Ie=e.get("EXT_clip_control");K?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),ne=K;let Ge=oe;oe=null,this.setClear(Ge)}},getReversed:function(){return ne},setTest:function(K){K?pe(i.DEPTH_TEST):Ne(i.DEPTH_TEST)},setMask:function(K){he!==K&&!L&&(i.depthMask(K),he=K)},setFunc:function(K){if(ne&&(K=K0[K]),be!==K){switch(K){case za:i.depthFunc(i.NEVER);break;case ka:i.depthFunc(i.ALWAYS);break;case Va:i.depthFunc(i.LESS);break;case Ri:i.depthFunc(i.LEQUAL);break;case Ha:i.depthFunc(i.EQUAL);break;case Ga:i.depthFunc(i.GEQUAL);break;case Wa:i.depthFunc(i.GREATER);break;case Xa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=K}},setLocked:function(K){L=K},setClear:function(K){oe!==K&&(ne&&(K=1-K),i.clearDepth(K),oe=K)},reset:function(){L=!1,he=null,be=null,oe=null,ne=!1}}}function s(){let L=!1,ne=null,he=null,be=null,oe=null,K=null,Ie=null,Ge=null,nt=null;return{setTest:function(Je){L||(Je?pe(i.STENCIL_TEST):Ne(i.STENCIL_TEST))},setMask:function(Je){ne!==Je&&!L&&(i.stencilMask(Je),ne=Je)},setFunc:function(Je,rn,st){(he!==Je||be!==rn||oe!==st)&&(i.stencilFunc(Je,rn,st),he=Je,be=rn,oe=st)},setOp:function(Je,rn,st){(K!==Je||Ie!==rn||Ge!==st)&&(i.stencilOp(Je,rn,st),K=Je,Ie=rn,Ge=st)},setLocked:function(Je){L=Je},setClear:function(Je){nt!==Je&&(i.clearStencil(Je),nt=Je)},reset:function(){L=!1,ne=null,he=null,be=null,oe=null,K=null,Ie=null,Ge=null,nt=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,u={},d={},p=new WeakMap,f=[],g=null,_=!1,m=null,h=null,w=null,y=null,v=null,A=null,C=null,R=new qe(0,0,0),I=0,M=!1,T=null,S=null,O=null,z=null,V=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ce=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(W)[1]),q=ce>=1):W.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),q=ce>=2);let ge=null,_e={},Me=i.getParameter(i.SCISSOR_BOX),Ue=i.getParameter(i.VIEWPORT),He=new mt().fromArray(Me),Xe=new mt().fromArray(Ue);function J(L,ne,he,be){let oe=new Uint8Array(4),K=i.createTexture();i.bindTexture(L,K),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ie=0;Ie<he;Ie++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,oe):i.texImage2D(ne+Ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,oe);return K}let ye={};ye[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),ye[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ye[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(i.DEPTH_TEST),a.setFunc(Ri),ae(!1),j(Fl),pe(i.CULL_FACE),se(qn);function pe(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function Ne(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function Pe(L,ne){return d[L]!==ne?(i.bindFramebuffer(L,ne),d[L]=ne,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ne),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function Fe(L,ne){let he=f,be=!1;if(L){he=p.get(ne),he===void 0&&(he=[],p.set(ne,he));let oe=L.textures;if(he.length!==oe.length||he[0]!==i.COLOR_ATTACHMENT0){for(let K=0,Ie=oe.length;K<Ie;K++)he[K]=i.COLOR_ATTACHMENT0+K;he.length=oe.length,be=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,be=!0);be&&i.drawBuffers(he)}function tt(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let ke={[ci]:i.FUNC_ADD,[xh]:i.FUNC_SUBTRACT,[vh]:i.FUNC_REVERSE_SUBTRACT};ke[yh]=i.MIN,ke[Mh]=i.MAX;let D={[Sh]:i.ZERO,[Ba]:i.ONE,[bh]:i.SRC_COLOR,[fs]:i.SRC_ALPHA,[Rh]:i.SRC_ALPHA_SATURATE,[Ah]:i.DST_COLOR,[wh]:i.DST_ALPHA,[Th]:i.ONE_MINUS_SRC_COLOR,[Ci]:i.ONE_MINUS_SRC_ALPHA,[Ch]:i.ONE_MINUS_DST_COLOR,[Eh]:i.ONE_MINUS_DST_ALPHA,[Ih]:i.CONSTANT_COLOR,[Ph]:i.ONE_MINUS_CONSTANT_COLOR,[Dh]:i.CONSTANT_ALPHA,[Lh]:i.ONE_MINUS_CONSTANT_ALPHA};function se(L,ne,he,be,oe,K,Ie,Ge,nt,Je){if(L===qn){_===!0&&(Ne(i.BLEND),_=!1);return}if(_===!1&&(pe(i.BLEND),_=!0),L!==Oa){if(L!==m||Je!==M){if((h!==ci||v!==ci)&&(i.blendEquation(i.FUNC_ADD),h=ci,v=ci),Je)switch(L){case Ai:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bl:i.blendFunc(i.ONE,i.ONE);break;case zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Ai:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}w=null,y=null,A=null,C=null,R.set(0,0,0),I=0,m=L,M=Je}return}oe=oe||ne,K=K||he,Ie=Ie||be,(ne!==h||oe!==v)&&(i.blendEquationSeparate(ke[ne],ke[oe]),h=ne,v=oe),(he!==w||be!==y||K!==A||Ie!==C)&&(i.blendFuncSeparate(D[he],D[be],D[K],D[Ie]),w=he,y=be,A=K,C=Ie),(Ge.equals(R)===!1||nt!==I)&&(i.blendColor(Ge.r,Ge.g,Ge.b,nt),R.copy(Ge),I=nt),m=L,M=!1}function Q(L,ne){L.side===fn?Ne(i.CULL_FACE):pe(i.CULL_FACE);let he=L.side===Bt;ne&&(he=!he),ae(he),L.blending===Ai&&L.transparent===!1?se(qn):se(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let be=L.stencilWrite;o.setTest(be),be&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),le(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):Ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(L){T!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),T=L)}function j(L){L!==mh?(pe(i.CULL_FACE),L!==S&&(L===Fl?i.cullFace(i.BACK):L===gh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ne(i.CULL_FACE),S=L}function xe(L){L!==O&&(q&&i.lineWidth(L),O=L)}function le(L,ne,he){L?(pe(i.POLYGON_OFFSET_FILL),(z!==ne||V!==he)&&(i.polygonOffset(ne,he),z=ne,V=he)):Ne(i.POLYGON_OFFSET_FILL)}function ve(L){L?pe(i.SCISSOR_TEST):Ne(i.SCISSOR_TEST)}function ie(L){L===void 0&&(L=i.TEXTURE0+$-1),ge!==L&&(i.activeTexture(L),ge=L)}function ue(L,ne,he){he===void 0&&(ge===null?he=i.TEXTURE0+$-1:he=ge);let be=_e[he];be===void 0&&(be={type:void 0,texture:void 0},_e[he]=be),(be.type!==L||be.texture!==ne)&&(ge!==he&&(i.activeTexture(he),ge=he),i.bindTexture(L,ne||ye[L]),be.type=L,be.texture=ne)}function E(){let L=_e[ge];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function H(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function te(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function fe(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ce(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function P(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function F(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function G(L){He.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),He.copy(L))}function ee(L){Xe.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Xe.copy(L))}function de(L,ne){let he=l.get(ne);he===void 0&&(he=new WeakMap,l.set(ne,he));let be=he.get(L);be===void 0&&(be=i.getUniformBlockIndex(ne,L.name),he.set(L,be))}function re(L,ne){let be=l.get(ne).get(L);c.get(ne)!==be&&(i.uniformBlockBinding(ne,be,L.__bindingPointIndex),c.set(ne,be))}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ge=null,_e={},d={},p=new WeakMap,f=[],g=null,_=!1,m=null,h=null,w=null,y=null,v=null,A=null,C=null,R=new qe(0,0,0),I=0,M=!1,T=null,S=null,O=null,z=null,V=null,He.set(0,0,i.canvas.width,i.canvas.height),Xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pe,disable:Ne,bindFramebuffer:Pe,drawBuffers:Fe,useProgram:tt,setBlending:se,setMaterial:Q,setFlipSided:ae,setCullFace:j,setLineWidth:xe,setPolygonOffset:le,setScissorTest:ve,activeTexture:ie,bindTexture:ue,unbindTexture:E,compressedTexImage2D:x,compressedTexImage3D:N,texImage2D:P,texImage3D:F,updateUBOMapping:de,uniformBlockBinding:re,texStorage2D:fe,texStorage3D:Ce,texSubImage2D:H,texSubImage3D:te,compressedTexSubImage2D:Z,compressedTexSubImage3D:Ee,scissor:G,viewport:ee,reset:we}}function j0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Se,u=new WeakMap,d,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,x){return f?new OffscreenCanvas(E,x):Ks("canvas")}function _(E,x,N){let H=1,te=ue(E);if((te.width>N||te.height>N)&&(H=N/Math.max(te.width,te.height)),H<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Z=Math.floor(H*te.width),Ee=Math.floor(H*te.height);d===void 0&&(d=g(Z,Ee));let fe=x?g(Z,Ee):d;return fe.width=Z,fe.height=Ee,fe.getContext("2d").drawImage(E,0,0,Z,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+Z+"x"+Ee+")."),fe}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),E;return E}function m(E){return E.generateMipmaps}function h(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(E,x,N,H,te=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Z=x;if(x===i.RED&&(N===i.FLOAT&&(Z=i.R32F),N===i.HALF_FLOAT&&(Z=i.R16F),N===i.UNSIGNED_BYTE&&(Z=i.R8)),x===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.R8UI),N===i.UNSIGNED_SHORT&&(Z=i.R16UI),N===i.UNSIGNED_INT&&(Z=i.R32UI),N===i.BYTE&&(Z=i.R8I),N===i.SHORT&&(Z=i.R16I),N===i.INT&&(Z=i.R32I)),x===i.RG&&(N===i.FLOAT&&(Z=i.RG32F),N===i.HALF_FLOAT&&(Z=i.RG16F),N===i.UNSIGNED_BYTE&&(Z=i.RG8)),x===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.RG8UI),N===i.UNSIGNED_SHORT&&(Z=i.RG16UI),N===i.UNSIGNED_INT&&(Z=i.RG32UI),N===i.BYTE&&(Z=i.RG8I),N===i.SHORT&&(Z=i.RG16I),N===i.INT&&(Z=i.RG32I)),x===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),N===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),N===i.UNSIGNED_INT&&(Z=i.RGB32UI),N===i.BYTE&&(Z=i.RGB8I),N===i.SHORT&&(Z=i.RGB16I),N===i.INT&&(Z=i.RGB32I)),x===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),N===i.UNSIGNED_INT&&(Z=i.RGBA32UI),N===i.BYTE&&(Z=i.RGBA8I),N===i.SHORT&&(Z=i.RGBA16I),N===i.INT&&(Z=i.RGBA32I)),x===i.RGB&&N===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),x===i.RGBA){let Ee=te?$s:Ke.getTransfer(H);N===i.FLOAT&&(Z=i.RGBA32F),N===i.HALF_FLOAT&&(Z=i.RGBA16F),N===i.UNSIGNED_BYTE&&(Z=Ee===it?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(E,x){let N;return E?x===null||x===gi||x===As?N=i.DEPTH24_STENCIL8:x===En?N=i.DEPTH32F_STENCIL8:x===ws&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===gi||x===As?N=i.DEPTH_COMPONENT24:x===En?N=i.DEPTH_COMPONENT32F:x===ws&&(N=i.DEPTH_COMPONENT16),N}function A(E,x){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ht&&E.minFilter!==Qt?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function C(E){let x=E.target;x.removeEventListener("dispose",C),I(x),x.isVideoTexture&&u.delete(x)}function R(E){let x=E.target;x.removeEventListener("dispose",R),T(x)}function I(E){let x=n.get(E);if(x.__webglInit===void 0)return;let N=E.source,H=p.get(N);if(H){let te=H[x.__cacheKey];te.usedTimes--,te.usedTimes===0&&M(E),Object.keys(H).length===0&&p.delete(N)}n.remove(E)}function M(E){let x=n.get(E);i.deleteTexture(x.__webglTexture);let N=E.source,H=p.get(N);delete H[x.__cacheKey],a.memory.textures--}function T(E){let x=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(x.__webglFramebuffer[H]))for(let te=0;te<x.__webglFramebuffer[H].length;te++)i.deleteFramebuffer(x.__webglFramebuffer[H][te]);else i.deleteFramebuffer(x.__webglFramebuffer[H]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[H])}else{if(Array.isArray(x.__webglFramebuffer))for(let H=0;H<x.__webglFramebuffer.length;H++)i.deleteFramebuffer(x.__webglFramebuffer[H]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let H=0;H<x.__webglColorRenderbuffer.length;H++)x.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[H]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let N=E.textures;for(let H=0,te=N.length;H<te;H++){let Z=n.get(N[H]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(N[H])}n.remove(E)}let S=0;function O(){S=0}function z(){let E=S;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),S+=1,E}function V(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function $(E,x){let N=n.get(E);if(E.isVideoTexture&&ve(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&N.__version!==E.version){let H=E.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ye(N,E,x);return}}else E.isExternalTexture&&(N.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+x)}function q(E,x){let N=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){ye(N,E,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+x)}function ce(E,x){let N=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){ye(N,E,x);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+x)}function W(E,x){let N=n.get(E);if(E.version>0&&N.__version!==E.version){pe(N,E,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+x)}let ge={[ua]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[da]:i.MIRRORED_REPEAT},_e={[Ht]:i.NEAREST,[Gh]:i.NEAREST_MIPMAP_NEAREST,[Er]:i.NEAREST_MIPMAP_LINEAR,[Qt]:i.LINEAR,[Ya]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},Me={[Yh]:i.NEVER,[jh]:i.ALWAYS,[Zh]:i.LESS,[Kl]:i.LEQUAL,[$h]:i.EQUAL,[Qh]:i.GEQUAL,[Jh]:i.GREATER,[Kh]:i.NOTEQUAL};function Ue(E,x){if(x.type===En&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Qt||x.magFilter===Ya||x.magFilter===Er||x.magFilter===mi||x.minFilter===Qt||x.minFilter===Ya||x.minFilter===Er||x.minFilter===mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,ge[x.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ge[x.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ge[x.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,_e[x.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,_e[x.minFilter]),x.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Me[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ht||x.minFilter!==Er&&x.minFilter!==mi||x.type===En&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function He(E,x){let N=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",C));let H=x.source,te=p.get(H);te===void 0&&(te={},p.set(H,te));let Z=V(x);if(Z!==E.__cacheKey){te[Z]===void 0&&(te[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),te[Z].usedTimes++;let Ee=te[E.__cacheKey];Ee!==void 0&&(te[E.__cacheKey].usedTimes--,Ee.usedTimes===0&&M(x)),E.__cacheKey=Z,E.__webglTexture=te[Z].texture}return N}function Xe(E,x,N){return Math.floor(Math.floor(E/N)/x)}function J(E,x,N,H){let Z=E.updateRanges;if(Z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,N,H,x.data);else{Z.sort((F,G)=>F.start-G.start);let Ee=0;for(let F=1;F<Z.length;F++){let G=Z[Ee],ee=Z[F],de=G.start+G.count,re=Xe(ee.start,x.width,4),we=Xe(G.start,x.width,4);ee.start<=de+1&&re===we&&Xe(ee.start+ee.count-1,x.width,4)===re?G.count=Math.max(G.count,ee.start+ee.count-G.start):(++Ee,Z[Ee]=ee)}Z.length=Ee+1;let fe=i.getParameter(i.UNPACK_ROW_LENGTH),Ce=i.getParameter(i.UNPACK_SKIP_PIXELS),P=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let F=0,G=Z.length;F<G;F++){let ee=Z[F],de=Math.floor(ee.start/4),re=Math.ceil(ee.count/4),we=de%x.width,L=Math.floor(de/x.width),ne=re,he=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,we),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,we,L,ne,he,N,H,x.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,fe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),i.pixelStorei(i.UNPACK_SKIP_ROWS,P)}}function ye(E,x,N){let H=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(H=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(H=i.TEXTURE_3D);let te=He(E,x),Z=x.source;t.bindTexture(H,E.__webglTexture,i.TEXTURE0+N);let Ee=n.get(Z);if(Z.version!==Ee.__version||te===!0){t.activeTexture(i.TEXTURE0+N);let fe=Ke.getPrimaries(Ke.workingColorSpace),Ce=x.colorSpace===Zn?null:Ke.getPrimaries(x.colorSpace),P=x.colorSpace===Zn||fe===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,P);let F=_(x.image,!1,s.maxTextureSize);F=ie(x,F);let G=r.convert(x.format,x.colorSpace),ee=r.convert(x.type),de=y(x.internalFormat,G,ee,x.colorSpace,x.isVideoTexture);Ue(H,x);let re,we=x.mipmaps,L=x.isVideoTexture!==!0,ne=Ee.__version===void 0||te===!0,he=Z.dataReady,be=A(x,F);if(x.isDepthTexture)de=v(x.format===Cs,x.type),ne&&(L?t.texStorage2D(i.TEXTURE_2D,1,de,F.width,F.height):t.texImage2D(i.TEXTURE_2D,0,de,F.width,F.height,0,G,ee,null));else if(x.isDataTexture)if(we.length>0){L&&ne&&t.texStorage2D(i.TEXTURE_2D,be,de,we[0].width,we[0].height);for(let oe=0,K=we.length;oe<K;oe++)re=we[oe],L?he&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,re.width,re.height,G,ee,re.data):t.texImage2D(i.TEXTURE_2D,oe,de,re.width,re.height,0,G,ee,re.data);x.generateMipmaps=!1}else L?(ne&&t.texStorage2D(i.TEXTURE_2D,be,de,F.width,F.height),he&&J(x,F,G,ee)):t.texImage2D(i.TEXTURE_2D,0,de,F.width,F.height,0,G,ee,F.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){L&&ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,de,we[0].width,we[0].height,F.depth);for(let oe=0,K=we.length;oe<K;oe++)if(re=we[oe],x.format!==pn)if(G!==null)if(L){if(he)if(x.layerUpdates.size>0){let Ie=sc(re.width,re.height,x.format,x.type);for(let Ge of x.layerUpdates){let nt=re.data.subarray(Ge*Ie/re.data.BYTES_PER_ELEMENT,(Ge+1)*Ie/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Ge,re.width,re.height,1,G,nt)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,re.width,re.height,F.depth,G,re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,de,re.width,re.height,F.depth,0,re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?he&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,re.width,re.height,F.depth,G,ee,re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,de,re.width,re.height,F.depth,0,G,ee,re.data)}else{L&&ne&&t.texStorage2D(i.TEXTURE_2D,be,de,we[0].width,we[0].height);for(let oe=0,K=we.length;oe<K;oe++)re=we[oe],x.format!==pn?G!==null?L?he&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,re.width,re.height,G,re.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,de,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?he&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,re.width,re.height,G,ee,re.data):t.texImage2D(i.TEXTURE_2D,oe,de,re.width,re.height,0,G,ee,re.data)}else if(x.isDataArrayTexture)if(L){if(ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,de,F.width,F.height,F.depth),he)if(x.layerUpdates.size>0){let oe=sc(F.width,F.height,x.format,x.type);for(let K of x.layerUpdates){let Ie=F.data.subarray(K*oe/F.data.BYTES_PER_ELEMENT,(K+1)*oe/F.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,F.width,F.height,1,G,ee,Ie)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,G,ee,F.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,de,F.width,F.height,F.depth,0,G,ee,F.data);else if(x.isData3DTexture)L?(ne&&t.texStorage3D(i.TEXTURE_3D,be,de,F.width,F.height,F.depth),he&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,G,ee,F.data)):t.texImage3D(i.TEXTURE_3D,0,de,F.width,F.height,F.depth,0,G,ee,F.data);else if(x.isFramebufferTexture){if(ne)if(L)t.texStorage2D(i.TEXTURE_2D,be,de,F.width,F.height);else{let oe=F.width,K=F.height;for(let Ie=0;Ie<be;Ie++)t.texImage2D(i.TEXTURE_2D,Ie,de,oe,K,0,G,ee,null),oe>>=1,K>>=1}}else if(we.length>0){if(L&&ne){let oe=ue(we[0]);t.texStorage2D(i.TEXTURE_2D,be,de,oe.width,oe.height)}for(let oe=0,K=we.length;oe<K;oe++)re=we[oe],L?he&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,G,ee,re):t.texImage2D(i.TEXTURE_2D,oe,de,G,ee,re);x.generateMipmaps=!1}else if(L){if(ne){let oe=ue(F);t.texStorage2D(i.TEXTURE_2D,be,de,oe.width,oe.height)}he&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,G,ee,F)}else t.texImage2D(i.TEXTURE_2D,0,de,G,ee,F);m(x)&&h(H),Ee.__version=Z.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function pe(E,x,N){if(x.image.length!==6)return;let H=He(E,x),te=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+N);let Z=n.get(te);if(te.version!==Z.__version||H===!0){t.activeTexture(i.TEXTURE0+N);let Ee=Ke.getPrimaries(Ke.workingColorSpace),fe=x.colorSpace===Zn?null:Ke.getPrimaries(x.colorSpace),Ce=x.colorSpace===Zn||Ee===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let P=x.isCompressedTexture||x.image[0].isCompressedTexture,F=x.image[0]&&x.image[0].isDataTexture,G=[];for(let K=0;K<6;K++)!P&&!F?G[K]=_(x.image[K],!0,s.maxCubemapSize):G[K]=F?x.image[K].image:x.image[K],G[K]=ie(x,G[K]);let ee=G[0],de=r.convert(x.format,x.colorSpace),re=r.convert(x.type),we=y(x.internalFormat,de,re,x.colorSpace),L=x.isVideoTexture!==!0,ne=Z.__version===void 0||H===!0,he=te.dataReady,be=A(x,ee);Ue(i.TEXTURE_CUBE_MAP,x);let oe;if(P){L&&ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,be,we,ee.width,ee.height);for(let K=0;K<6;K++){oe=G[K].mipmaps;for(let Ie=0;Ie<oe.length;Ie++){let Ge=oe[Ie];x.format!==pn?de!==null?L?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ie,0,0,Ge.width,Ge.height,de,Ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ie,we,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ie,0,0,Ge.width,Ge.height,de,re,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ie,we,Ge.width,Ge.height,0,de,re,Ge.data)}}}else{if(oe=x.mipmaps,L&&ne){oe.length>0&&be++;let K=ue(G[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,be,we,K.width,K.height)}for(let K=0;K<6;K++)if(F){L?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,G[K].width,G[K].height,de,re,G[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,we,G[K].width,G[K].height,0,de,re,G[K].data);for(let Ie=0;Ie<oe.length;Ie++){let nt=oe[Ie].image[K].image;L?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ie+1,0,0,nt.width,nt.height,de,re,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ie+1,we,nt.width,nt.height,0,de,re,nt.data)}}else{L?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,de,re,G[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,we,de,re,G[K]);for(let Ie=0;Ie<oe.length;Ie++){let Ge=oe[Ie];L?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ie+1,0,0,de,re,Ge.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ie+1,we,de,re,Ge.image[K])}}}m(x)&&h(i.TEXTURE_CUBE_MAP),Z.__version=te.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function Ne(E,x,N,H,te,Z){let Ee=r.convert(N.format,N.colorSpace),fe=r.convert(N.type),Ce=y(N.internalFormat,Ee,fe,N.colorSpace),P=n.get(x),F=n.get(N);if(F.__renderTarget=x,!P.__hasExternalTextures){let G=Math.max(1,x.width>>Z),ee=Math.max(1,x.height>>Z);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,Z,Ce,G,ee,x.depth,0,Ee,fe,null):t.texImage2D(te,Z,Ce,G,ee,0,Ee,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),le(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,te,F.__webglTexture,0,xe(x)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,H,te,F.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(E,x,N){if(i.bindRenderbuffer(i.RENDERBUFFER,E),x.depthBuffer){let H=x.depthTexture,te=H&&H.isDepthTexture?H.type:null,Z=v(x.stencilBuffer,te),Ee=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=xe(x);le(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,Z,x.width,x.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,Z,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Z,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,E)}else{let H=x.textures;for(let te=0;te<H.length;te++){let Z=H[te],Ee=r.convert(Z.format,Z.colorSpace),fe=r.convert(Z.type),Ce=y(Z.internalFormat,Ee,fe,Z.colorSpace),P=xe(x);N&&le(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,P,Ce,x.width,x.height):le(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,P,Ce,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Ce,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let H=n.get(x.depthTexture);H.__renderTarget=x,(!H.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),$(x.depthTexture,0);let te=H.__webglTexture,Z=xe(x);if(x.depthTexture.format===ps)le(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(x.depthTexture.format===Cs)le(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function tt(E){let x=n.get(E),N=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let H=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),H){let te=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,H.removeEventListener("dispose",te)};H.addEventListener("dispose",te),x.__depthDisposeCallback=te}x.__boundDepthTexture=H}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");let H=E.texture.mipmaps;H&&H.length>0?Fe(x.__webglFramebuffer[0],E):Fe(x.__webglFramebuffer,E)}else if(N){x.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[H]),x.__webglDepthbuffer[H]===void 0)x.__webglDepthbuffer[H]=i.createRenderbuffer(),Pe(x.__webglDepthbuffer[H],E,!1);else{let te=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=x.__webglDepthbuffer[H];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,Z)}}else{let H=E.texture.mipmaps;if(H&&H.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Pe(x.__webglDepthbuffer,E,!1);else{let te=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,Z)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(E,x,N){let H=n.get(E);x!==void 0&&Ne(H.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&tt(E)}function D(E){let x=E.texture,N=n.get(E),H=n.get(x);E.addEventListener("dispose",R);let te=E.textures,Z=E.isWebGLCubeRenderTarget===!0,Ee=te.length>1;if(Ee||(H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture()),H.__version=x.version,a.memory.textures++),Z){N.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer[fe]=[];for(let Ce=0;Ce<x.mipmaps.length;Ce++)N.__webglFramebuffer[fe][Ce]=i.createFramebuffer()}else N.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer=[];for(let fe=0;fe<x.mipmaps.length;fe++)N.__webglFramebuffer[fe]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let fe=0,Ce=te.length;fe<Ce;fe++){let P=n.get(te[fe]);P.__webglTexture===void 0&&(P.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&le(E)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let fe=0;fe<te.length;fe++){let Ce=te[fe];N.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[fe]);let P=r.convert(Ce.format,Ce.colorSpace),F=r.convert(Ce.type),G=y(Ce.internalFormat,P,F,Ce.colorSpace,E.isXRRenderTarget===!0),ee=xe(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,G,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,N.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),Pe(N.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),Ue(i.TEXTURE_CUBE_MAP,x);for(let fe=0;fe<6;fe++)if(x.mipmaps&&x.mipmaps.length>0)for(let Ce=0;Ce<x.mipmaps.length;Ce++)Ne(N.__webglFramebuffer[fe][Ce],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce);else Ne(N.__webglFramebuffer[fe],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(x)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let fe=0,Ce=te.length;fe<Ce;fe++){let P=te[fe],F=n.get(P),G=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(G=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(G,F.__webglTexture),Ue(G,P),Ne(N.__webglFramebuffer,E,P,i.COLOR_ATTACHMENT0+fe,G,0),m(P)&&h(G)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(fe=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,H.__webglTexture),Ue(fe,x),x.mipmaps&&x.mipmaps.length>0)for(let Ce=0;Ce<x.mipmaps.length;Ce++)Ne(N.__webglFramebuffer[Ce],E,x,i.COLOR_ATTACHMENT0,fe,Ce);else Ne(N.__webglFramebuffer,E,x,i.COLOR_ATTACHMENT0,fe,0);m(x)&&h(fe),t.unbindTexture()}E.depthBuffer&&tt(E)}function se(E){let x=E.textures;for(let N=0,H=x.length;N<H;N++){let te=x[N];if(m(te)){let Z=w(E),Ee=n.get(te).__webglTexture;t.bindTexture(Z,Ee),h(Z),t.unbindTexture()}}}let Q=[],ae=[];function j(E){if(E.samples>0){if(le(E)===!1){let x=E.textures,N=E.width,H=E.height,te=i.COLOR_BUFFER_BIT,Z=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(E),fe=x.length>1;if(fe)for(let P=0;P<x.length;P++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+P,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+P,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let Ce=E.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let P=0;P<x.length;P++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[P]);let F=n.get(x[P]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,N,H,0,0,N,H,te,i.NEAREST),c===!0&&(Q.length=0,ae.length=0,Q.push(i.COLOR_ATTACHMENT0+P),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Q.push(Z),ae.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ae)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let P=0;P<x.length;P++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+P,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[P]);let F=n.get(x[P]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+P,i.TEXTURE_2D,F,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let x=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function xe(E){return Math.min(s.maxSamples,E.samples)}function le(E){let x=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ve(E){let x=a.render.frame;u.get(E)!==x&&(u.set(E,x),E.update())}function ie(E,x){let N=E.colorSpace,H=E.format,te=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||N!==Ii&&N!==Zn&&(Ke.getTransfer(N)===it?(H!==pn||te!==wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),x}function ue(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=O,this.setTexture2D=$,this.setTexture2DArray=q,this.setTexture3D=ce,this.setTextureCube=W,this.rebindTextures=ke,this.setupRenderTarget=D,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=le}function e_(i,e){function t(n,s=Zn){let r,a=Ke.getTransfer(s);if(n===wn)return i.UNSIGNED_BYTE;if(n===$a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gl)return i.BYTE;if(n===Wl)return i.SHORT;if(n===ws)return i.UNSIGNED_SHORT;if(n===Za)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===Es)return i.HALF_FLOAT;if(n===ql)return i.ALPHA;if(n===Yl)return i.RGB;if(n===pn)return i.RGBA;if(n===ps)return i.DEPTH_COMPONENT;if(n===Cs)return i.DEPTH_STENCIL;if(n===Ka)return i.RED;if(n===Qa)return i.RED_INTEGER;if(n===Zl)return i.RG;if(n===ja)return i.RG_INTEGER;if(n===eo)return i.RGBA_INTEGER;if(n===Ar||n===Cr||n===Rr||n===Ir)if(a===it)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===to||n===no||n===io||n===so)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===to)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===no)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===so)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ro||n===ao||n===oo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ro||n===ao)return a===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===_o||n===xo||n===vo||n===yo||n===Mo||n===So)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===co)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ho)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===po)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===go)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_o)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mo)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===So)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pr||n===bo||n===To)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Pr)return a===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===To)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$l||n===wo||n===Eo||n===Ao)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ao)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Do=class extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}},t_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,_c=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Do(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new tn({vertexShader:t_,fragmentShader:n_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xc=class extends Gn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,p=null,f=null,g=null,_=new _c,m={},h=t.getContextAttributes(),w=null,y=null,v=[],A=[],C=new Se,R=null,I=new Dt;I.viewport=new mt;let M=new Dt;M.viewport=new mt;let T=[I,M],S=new Fa,O=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ye=v[J];return ye===void 0&&(ye=new _s,v[J]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(J){let ye=v[J];return ye===void 0&&(ye=new _s,v[J]=ye),ye.getGripSpace()},this.getHand=function(J){let ye=v[J];return ye===void 0&&(ye=new _s,v[J]=ye),ye.getHandSpace()};function V(J){let ye=A.indexOf(J.inputSource);if(ye===-1)return;let pe=v[ye];pe!==void 0&&(pe.update(J.inputSource,J.frame,l||a),pe.dispatchEvent({type:J.type,data:J.inputSource}))}function $(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",q);for(let J=0;J<v.length;J++){let ye=A[J];ye!==null&&(A[J]=null,v[J].disconnect(ye))}O=null,z=null,_.reset();for(let J in m)delete m[J];e.setRenderTarget(w),f=null,p=null,d=null,s=null,y=null,Xe.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",$),s.addEventListener("inputsourceschange",q),h.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(C),typeof XRWebGLBinding<"u"&&(d=new XRWebGLBinding(s,t)),d!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Ne=null,Pe=null;h.depth&&(Pe=h.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=h.stencil?Cs:ps,Ne=h.stencil?As:gi);let Fe={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};p=d.createProjectionLayer(Fe),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new In(p.textureWidth,p.textureHeight,{format:pn,type:wn,depthTexture:new ar(p.textureWidth,p.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:h.stencil,colorSpace:e.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let pe={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new In(f.framebufferWidth,f.framebufferHeight,{format:pn,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:h.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Xe.setContext(s),Xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(J){for(let ye=0;ye<J.removed.length;ye++){let pe=J.removed[ye],Ne=A.indexOf(pe);Ne>=0&&(A[Ne]=null,v[Ne].disconnect(pe))}for(let ye=0;ye<J.added.length;ye++){let pe=J.added[ye],Ne=A.indexOf(pe);if(Ne===-1){for(let Fe=0;Fe<v.length;Fe++)if(Fe>=A.length){A.push(pe),Ne=Fe;break}else if(A[Fe]===null){A[Fe]=pe,Ne=Fe;break}if(Ne===-1)break}let Pe=v[Ne];Pe&&Pe.connect(pe)}}let ce=new U,W=new U;function ge(J,ye,pe){ce.setFromMatrixPosition(ye.matrixWorld),W.setFromMatrixPosition(pe.matrixWorld);let Ne=ce.distanceTo(W),Pe=ye.projectionMatrix.elements,Fe=pe.projectionMatrix.elements,tt=Pe[14]/(Pe[10]-1),ke=Pe[14]/(Pe[10]+1),D=(Pe[9]+1)/Pe[5],se=(Pe[9]-1)/Pe[5],Q=(Pe[8]-1)/Pe[0],ae=(Fe[8]+1)/Fe[0],j=tt*Q,xe=tt*ae,le=Ne/(-Q+ae),ve=le*-Q;if(ye.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(ve),J.translateZ(le),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Pe[10]===-1)J.projectionMatrix.copy(ye.projectionMatrix),J.projectionMatrixInverse.copy(ye.projectionMatrixInverse);else{let ie=tt+le,ue=ke+le,E=j-ve,x=xe+(Ne-ve),N=D*ke/ue*ie,H=se*ke/ue*ie;J.projectionMatrix.makePerspective(E,x,N,H,ie,ue),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function _e(J,ye){ye===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ye.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ye=J.near,pe=J.far;_.texture!==null&&(_.depthNear>0&&(ye=_.depthNear),_.depthFar>0&&(pe=_.depthFar)),S.near=M.near=I.near=ye,S.far=M.far=I.far=pe,(O!==S.near||z!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),O=S.near,z=S.far),S.layers.mask=J.layers.mask|6,I.layers.mask=S.layers.mask&3,M.layers.mask=S.layers.mask&5;let Ne=J.parent,Pe=S.cameras;_e(S,Ne);for(let Fe=0;Fe<Pe.length;Fe++)_e(Pe[Fe],Ne);Pe.length===2?ge(S,I,M):S.projectionMatrix.copy(I.projectionMatrix),Me(J,S,Ne)};function Me(J,ye,pe){pe===null?J.matrix.copy(ye.matrixWorld):(J.matrix.copy(pe.matrixWorld),J.matrix.invert(),J.matrix.multiply(ye.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ye.projectionMatrix),J.projectionMatrixInverse.copy(ye.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=pa*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(J){c=J,p!==null&&(p.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)},this.getCameraTexture=function(J){return m[J]};let Ue=null;function He(J,ye){if(u=ye.getViewerPose(l||a),g=ye,u!==null){let pe=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Ne=!1;pe.length!==S.cameras.length&&(S.cameras.length=0,Ne=!0);for(let ke=0;ke<pe.length;ke++){let D=pe[ke],se=null;if(f!==null)se=f.getViewport(D);else{let ae=d.getViewSubImage(p,D);se=ae.viewport,ke===0&&(e.setRenderTargetTextures(y,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(y))}let Q=T[ke];Q===void 0&&(Q=new Dt,Q.layers.enable(ke),Q.viewport=new mt,T[ke]=Q),Q.matrix.fromArray(D.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(D.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(se.x,se.y,se.width,se.height),ke===0&&(S.matrix.copy(Q.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Ne===!0&&S.cameras.push(Q)}let Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){let ke=d.getDepthInformation(pe[0]);ke&&ke.isValid&&ke.texture&&_.init(ke,s.renderState)}if(Pe&&Pe.includes("camera-access")&&(e.state.unbindTexture(),d))for(let ke=0;ke<pe.length;ke++){let D=pe[ke].camera;if(D){let se=m[D];se||(se=new Do,m[D]=se);let Q=d.getCameraImage(D);se.sourceTexture=Q}}}for(let pe=0;pe<v.length;pe++){let Ne=A[pe],Pe=v[pe];Ne!==null&&Pe!==void 0&&Pe.update(Ne,ye,l||a)}Ue&&Ue(J,ye),ye.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ye}),g=null}let Xe=new Du;Xe.setAnimationLoop(He),this.setAnimationLoop=function(J){Ue=J},this.dispose=function(){}}},ki=new jt,i_=new et;function s_(i,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,ec(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,w,y,v){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(m,h):h.isMeshToonMaterial?(r(m,h),d(m,h)):h.isMeshPhongMaterial?(r(m,h),u(m,h)):h.isMeshStandardMaterial?(r(m,h),p(m,h),h.isMeshPhysicalMaterial&&f(m,h,v)):h.isMeshMatcapMaterial?(r(m,h),g(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),_(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(a(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?c(m,h,w,y):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Bt&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Bt&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let w=e.get(h),y=w.envMap,v=w.envMapRotation;y&&(m.envMap.value=y,ki.copy(v),ki.x*=-1,ki.y*=-1,ki.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),m.envMapRotation.value.setFromMatrix4(i_.makeRotationFromEuler(ki)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function a(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function c(m,h,w,y){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*w,m.scale.value=y*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function d(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function p(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function f(m,h,w){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Bt&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function _(m,h){let w=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function r_(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,y){let v=y.program;n.uniformBlockBinding(w,v)}function l(w,y){let v=s[w.id];v===void 0&&(g(w),v=u(w),s[w.id]=v,w.addEventListener("dispose",m));let A=y.program;n.updateUBOMapping(w,A);let C=e.render.frame;r[w.id]!==C&&(p(w),r[w.id]=C)}function u(w){let y=d();w.__bindingPointIndex=y;let v=i.createBuffer(),A=w.__size,C=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function d(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(w){let y=s[w.id],v=w.uniforms,A=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let C=0,R=v.length;C<R;C++){let I=Array.isArray(v[C])?v[C]:[v[C]];for(let M=0,T=I.length;M<T;M++){let S=I[M];if(f(S,C,M,A)===!0){let O=S.__offset,z=Array.isArray(S.value)?S.value:[S.value],V=0;for(let $=0;$<z.length;$++){let q=z[$],ce=_(q);typeof q=="number"||typeof q=="boolean"?(S.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,O+V,S.__data)):q.isMatrix3?(S.__data[0]=q.elements[0],S.__data[1]=q.elements[1],S.__data[2]=q.elements[2],S.__data[3]=0,S.__data[4]=q.elements[3],S.__data[5]=q.elements[4],S.__data[6]=q.elements[5],S.__data[7]=0,S.__data[8]=q.elements[6],S.__data[9]=q.elements[7],S.__data[10]=q.elements[8],S.__data[11]=0):(q.toArray(S.__data,V),V+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(w,y,v,A){let C=w.value,R=y+"_"+v;if(A[R]===void 0)return typeof C=="number"||typeof C=="boolean"?A[R]=C:A[R]=C.clone(),!0;{let I=A[R];if(typeof C=="number"||typeof C=="boolean"){if(I!==C)return A[R]=C,!0}else if(I.equals(C)===!1)return I.copy(C),!0}return!1}function g(w){let y=w.uniforms,v=0,A=16;for(let R=0,I=y.length;R<I;R++){let M=Array.isArray(y[R])?y[R]:[y[R]];for(let T=0,S=M.length;T<S;T++){let O=M[T],z=Array.isArray(O.value)?O.value:[O.value];for(let V=0,$=z.length;V<$;V++){let q=z[V],ce=_(q),W=v%A,ge=W%ce.boundary,_e=W+ge;v+=ge,_e!==0&&A-_e<ce.storage&&(v+=A-_e),O.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=v,v+=ce.storage}}}let C=v%A;return C>0&&(v+=A-C),w.__size=v,w.__cache={},this}function _(w){let y={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(y.boundary=4,y.storage=4):w.isVector2?(y.boundary=8,y.storage=8):w.isVector3||w.isColor?(y.boundary=16,y.storage=12):w.isVector4?(y.boundary=16,y.storage=16):w.isMatrix3?(y.boundary=48,y.storage=48):w.isMatrix4?(y.boundary=64,y.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),y}function m(w){let y=w.target;y.removeEventListener("dispose",m);let v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function h(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:c,update:l,dispose:h}}var Lo=class{constructor(e={}){let{canvas:t=eu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),_=new Int32Array(4),m=null,h=null,w=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,A=!1;this._outputColorSpace=Mt;let C=0,R=0,I=null,M=-1,T=null,S=new mt,O=new mt,z=null,V=new qe(0),$=0,q=t.width,ce=t.height,W=1,ge=null,_e=null,Me=new mt(0,0,q,ce),Ue=new mt(0,0,q,ce),He=!1,Xe=new xs,J=!1,ye=!1,pe=new et,Ne=new U,Pe=new mt,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function ke(){return I===null?W:1}let D=n;function se(b,B){return t.getContext(b,B)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"179"}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",oe,!1),D===null){let B="webgl2";if(D=se(B,b),D===null)throw se(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Q,ae,j,xe,le,ve,ie,ue,E,x,N,H,te,Z,Ee,fe,Ce,P,F,G,ee,de,re,we;function L(){Q=new bg(D),Q.init(),de=new e_(D,Q),ae=new gg(D,Q,e,de),j=new Q0(D,Q),ae.reversedDepthBuffer&&p&&j.buffers.depth.setReversed(!0),xe=new Eg(D),le=new z0,ve=new j0(D,Q,j,le,ae,de,xe),ie=new xg(v),ue=new Sg(v),E=new Df(D),re=new pg(D,E),x=new Tg(D,E,xe,re),N=new Cg(D,x,E,xe),F=new Ag(D,ae,ve),fe=new _g(le),H=new B0(v,ie,ue,Q,ae,re,fe),te=new s_(v,le),Z=new V0,Ee=new Y0(Q),P=new fg(v,ie,ue,j,N,f,c),Ce=new J0(v,N,ae),we=new r_(D,xe,ae,j),G=new mg(D,Q,xe),ee=new wg(D,Q,xe),xe.programs=H.programs,v.capabilities=ae,v.extensions=Q,v.properties=le,v.renderLists=Z,v.shadowMap=Ce,v.state=j,v.info=xe}L();let ne=new xc(v,D);this.xr=ne,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let b=Q.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Q.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(b){b!==void 0&&(W=b,this.setSize(q,ce,!1))},this.getSize=function(b){return b.set(q,ce)},this.setSize=function(b,B,X=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=b,ce=B,t.width=Math.floor(b*W),t.height=Math.floor(B*W),X===!0&&(t.style.width=b+"px",t.style.height=B+"px"),this.setViewport(0,0,b,B)},this.getDrawingBufferSize=function(b){return b.set(q*W,ce*W).floor()},this.setDrawingBufferSize=function(b,B,X){q=b,ce=B,W=X,t.width=Math.floor(b*X),t.height=Math.floor(B*X),this.setViewport(0,0,b,B)},this.getCurrentViewport=function(b){return b.copy(S)},this.getViewport=function(b){return b.copy(Me)},this.setViewport=function(b,B,X,Y){b.isVector4?Me.set(b.x,b.y,b.z,b.w):Me.set(b,B,X,Y),j.viewport(S.copy(Me).multiplyScalar(W).round())},this.getScissor=function(b){return b.copy(Ue)},this.setScissor=function(b,B,X,Y){b.isVector4?Ue.set(b.x,b.y,b.z,b.w):Ue.set(b,B,X,Y),j.scissor(O.copy(Ue).multiplyScalar(W).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(b){j.setScissorTest(He=b)},this.setOpaqueSort=function(b){ge=b},this.setTransparentSort=function(b){_e=b},this.getClearColor=function(b){return b.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(b=!0,B=!0,X=!0){let Y=0;if(b){let k=!1;if(I!==null){let me=I.texture.format;k=me===eo||me===ja||me===Qa}if(k){let me=I.texture.type,Ae=me===wn||me===gi||me===ws||me===As||me===$a||me===Ja,De=P.getClearColor(),Re=P.getClearAlpha(),ze=De.r,Ve=De.g,Oe=De.b;Ae?(g[0]=ze,g[1]=Ve,g[2]=Oe,g[3]=Re,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=ze,_[1]=Ve,_[2]=Oe,_[3]=Re,D.clearBufferiv(D.COLOR,0,_))}else Y|=D.COLOR_BUFFER_BIT}B&&(Y|=D.DEPTH_BUFFER_BIT),X&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),P.dispose(),Z.dispose(),Ee.dispose(),le.dispose(),ie.dispose(),ue.dispose(),N.dispose(),re.dispose(),we.dispose(),H.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",st),ne.removeEventListener("sessionend",Xt),qt.stop()};function he(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let b=xe.autoReset,B=Ce.enabled,X=Ce.autoUpdate,Y=Ce.needsUpdate,k=Ce.type;L(),xe.autoReset=b,Ce.enabled=B,Ce.autoUpdate=X,Ce.needsUpdate=Y,Ce.type=k}function oe(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function K(b){let B=b.target;B.removeEventListener("dispose",K),Ie(B)}function Ie(b){Ge(b),le.remove(b)}function Ge(b){let B=le.get(b).programs;B!==void 0&&(B.forEach(function(X){H.releaseProgram(X)}),b.isShaderMaterial&&H.releaseShaderCache(b))}this.renderBufferDirect=function(b,B,X,Y,k,me){B===null&&(B=Fe);let Ae=k.isMesh&&k.matrixWorld.determinant()<0,De=sd(b,B,X,Y,k);j.setMaterial(Y,Ae);let Re=X.index,ze=1;if(Y.wireframe===!0){if(Re=x.getWireframeAttribute(X),Re===void 0)return;ze=2}let Ve=X.drawRange,Oe=X.attributes.position,$e=Ve.start*ze,rt=(Ve.start+Ve.count)*ze;me!==null&&($e=Math.max($e,me.start*ze),rt=Math.min(rt,(me.start+me.count)*ze)),Re!==null?($e=Math.max($e,0),rt=Math.min(rt,Re.count)):Oe!=null&&($e=Math.max($e,0),rt=Math.min(rt,Oe.count));let gt=rt-$e;if(gt<0||gt===1/0)return;re.setup(k,Y,De,X,Re);let lt,at=G;if(Re!==null&&(lt=E.get(Re),at=ee,at.setIndex(lt)),k.isMesh)Y.wireframe===!0?(j.setLineWidth(Y.wireframeLinewidth*ke()),at.setMode(D.LINES)):at.setMode(D.TRIANGLES);else if(k.isLine){let Be=Y.linewidth;Be===void 0&&(Be=1),j.setLineWidth(Be*ke()),k.isLineSegments?at.setMode(D.LINES):k.isLineLoop?at.setMode(D.LINE_LOOP):at.setMode(D.LINE_STRIP)}else k.isPoints?at.setMode(D.POINTS):k.isSprite&&at.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Pi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),at.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))at.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Be=k._multiDrawStarts,dt=k._multiDrawCounts,Qe=k._multiDrawCount,Zt=Re?E.get(Re).bytesPerElement:1,Zi=le.get(Y).currentProgram.getUniforms();for(let $t=0;$t<Qe;$t++)Zi.setValue(D,"_gl_DrawID",$t),at.render(Be[$t]/Zt,dt[$t])}else if(k.isInstancedMesh)at.renderInstances($e,gt,k.count);else if(X.isInstancedBufferGeometry){let Be=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,dt=Math.min(X.instanceCount,Be);at.renderInstances($e,gt,dt)}else at.render($e,gt)};function nt(b,B,X){b.transparent===!0&&b.side===fn&&b.forceSinglePass===!1?(b.side=Bt,b.needsUpdate=!0,an(b,B,X),b.side=Hn,b.needsUpdate=!0,an(b,B,X),b.side=fn):an(b,B,X)}this.compile=function(b,B,X=null){X===null&&(X=b),h=Ee.get(X),h.init(B),y.push(h),X.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(h.pushLight(k),k.castShadow&&h.pushShadow(k))}),b!==X&&b.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(h.pushLight(k),k.castShadow&&h.pushShadow(k))}),h.setupLights();let Y=new Set;return b.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let me=k.material;if(me)if(Array.isArray(me))for(let Ae=0;Ae<me.length;Ae++){let De=me[Ae];nt(De,X,k),Y.add(De)}else nt(me,X,k),Y.add(me)}),h=y.pop(),Y},this.compileAsync=function(b,B,X=null){let Y=this.compile(b,B,X);return new Promise(k=>{function me(){if(Y.forEach(function(Ae){le.get(Ae).currentProgram.isReady()&&Y.delete(Ae)}),Y.size===0){k(b);return}setTimeout(me,10)}Q.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Je=null;function rn(b){Je&&Je(b)}function st(){qt.stop()}function Xt(){qt.start()}let qt=new Du;qt.setAnimationLoop(rn),typeof self<"u"&&qt.setContext(self),this.setAnimationLoop=function(b){Je=b,ne.setAnimationLoop(b),b===null?qt.stop():qt.start()},ne.addEventListener("sessionstart",st),ne.addEventListener("sessionend",Xt),this.render=function(b,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(B),B=ne.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,B,I),h=Ee.get(b,y.length),h.init(B),y.push(h),pe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Xe.setFromProjectionMatrix(pe,Sn,B.reversedDepth),ye=this.localClippingEnabled,J=fe.init(this.clippingPlanes,ye),m=Z.get(b,w.length),m.init(),w.push(m),ne.enabled===!0&&ne.isPresenting===!0){let me=v.xr.getDepthSensingMesh();me!==null&&Yt(me,B,-1/0,v.sortObjects)}Yt(b,B,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ge,_e),tt=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,tt&&P.addToRenderList(m,b),this.info.render.frame++,J===!0&&fe.beginShadows();let X=h.state.shadowsArray;Ce.render(X,b,B),J===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,k=m.transmissive;if(h.setupLights(),B.isArrayCamera){let me=B.cameras;if(k.length>0)for(let Ae=0,De=me.length;Ae<De;Ae++){let Re=me[Ae];_n(Y,k,b,Re)}tt&&P.render(b);for(let Ae=0,De=me.length;Ae<De;Ae++){let Re=me[Ae];gn(m,b,Re,Re.viewport)}}else k.length>0&&_n(Y,k,b,B),tt&&P.render(b),gn(m,b,B);I!==null&&R===0&&(ve.updateMultisampleRenderTarget(I),ve.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(v,b,B),re.resetDefaultState(),M=-1,T=null,y.pop(),y.length>0?(h=y[y.length-1],J===!0&&fe.setGlobalState(v.clippingPlanes,h.state.camera)):h=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Yt(b,B,X,Y){if(b.visible===!1)return;if(b.layers.test(B.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(B);else if(b.isLight)h.pushLight(b),b.castShadow&&h.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Xe.intersectsSprite(b)){Y&&Pe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(pe);let Ae=N.update(b),De=b.material;De.visible&&m.push(b,Ae,De,X,Pe.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Xe.intersectsObject(b))){let Ae=N.update(b),De=b.material;if(Y&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Pe.copy(b.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Pe.copy(Ae.boundingSphere.center)),Pe.applyMatrix4(b.matrixWorld).applyMatrix4(pe)),Array.isArray(De)){let Re=Ae.groups;for(let ze=0,Ve=Re.length;ze<Ve;ze++){let Oe=Re[ze],$e=De[Oe.materialIndex];$e&&$e.visible&&m.push(b,Ae,$e,X,Pe.z,Oe)}}else De.visible&&m.push(b,Ae,De,X,Pe.z,null)}}let me=b.children;for(let Ae=0,De=me.length;Ae<De;Ae++)Yt(me[Ae],B,X,Y)}function gn(b,B,X,Y){let k=b.opaque,me=b.transmissive,Ae=b.transparent;h.setupLightsView(X),J===!0&&fe.setGlobalState(v.clippingPlanes,X),Y&&j.viewport(S.copy(Y)),k.length>0&&Nn(k,B,X),me.length>0&&Nn(me,B,X),Ae.length>0&&Nn(Ae,B,X),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function _n(b,B,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[Y.id]===void 0&&(h.state.transmissionRenderTarget[Y.id]=new In(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Es:wn,minFilter:mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let me=h.state.transmissionRenderTarget[Y.id],Ae=Y.viewport||S;me.setSize(Ae.z*v.transmissionResolutionScale,Ae.w*v.transmissionResolutionScale);let De=v.getRenderTarget(),Re=v.getActiveCubeFace(),ze=v.getActiveMipmapLevel();v.setRenderTarget(me),v.getClearColor(V),$=v.getClearAlpha(),$<1&&v.setClearColor(16777215,.5),v.clear(),tt&&P.render(X);let Ve=v.toneMapping;v.toneMapping=Yn;let Oe=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),h.setupLightsView(Y),J===!0&&fe.setGlobalState(v.clippingPlanes,Y),Nn(b,X,Y),ve.updateMultisampleRenderTarget(me),ve.updateRenderTargetMipmap(me),Q.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let rt=0,gt=B.length;rt<gt;rt++){let lt=B[rt],at=lt.object,Be=lt.geometry,dt=lt.material,Qe=lt.group;if(dt.side===fn&&at.layers.test(Y.layers)){let Zt=dt.side;dt.side=Bt,dt.needsUpdate=!0,Yi(at,X,Y,Be,dt,Qe),dt.side=Zt,dt.needsUpdate=!0,$e=!0}}$e===!0&&(ve.updateMultisampleRenderTarget(me),ve.updateRenderTargetMipmap(me))}v.setRenderTarget(De,Re,ze),v.setClearColor(V,$),Oe!==void 0&&(Y.viewport=Oe),v.toneMapping=Ve}function Nn(b,B,X){let Y=B.isScene===!0?B.overrideMaterial:null;for(let k=0,me=b.length;k<me;k++){let Ae=b[k],De=Ae.object,Re=Ae.geometry,ze=Ae.group,Ve=Ae.material;Ve.allowOverride===!0&&Y!==null&&(Ve=Y),De.layers.test(X.layers)&&Yi(De,B,X,Re,Ve,ze)}}function Yi(b,B,X,Y,k,me){b.onBeforeRender(v,B,X,Y,k,me),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),k.onBeforeRender(v,B,X,Y,b,me),k.transparent===!0&&k.side===fn&&k.forceSinglePass===!1?(k.side=Bt,k.needsUpdate=!0,v.renderBufferDirect(X,B,Y,k,b,me),k.side=Hn,k.needsUpdate=!0,v.renderBufferDirect(X,B,Y,k,b,me),k.side=fn):v.renderBufferDirect(X,B,Y,k,b,me),b.onAfterRender(v,B,X,Y,k,me)}function an(b,B,X){B.isScene!==!0&&(B=Fe);let Y=le.get(b),k=h.state.lights,me=h.state.shadowsArray,Ae=k.state.version,De=H.getParameters(b,k.state,me,B,X),Re=H.getProgramCacheKey(De),ze=Y.programs;Y.environment=b.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(b.isMeshStandardMaterial?ue:ie).get(b.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&b.envMap===null?B.environmentRotation:b.envMapRotation,ze===void 0&&(b.addEventListener("dispose",K),ze=new Map,Y.programs=ze);let Ve=ze.get(Re);if(Ve!==void 0){if(Y.currentProgram===Ve&&Y.lightsStateVersion===Ae)return xi(b,De),Ve}else De.uniforms=H.getUniforms(b),b.onBeforeCompile(De,v),Ve=H.acquireProgram(De,Re),ze.set(Re,Ve),Y.uniforms=De.uniforms;let Oe=Y.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Oe.clippingPlanes=fe.uniform),xi(b,De),Y.needsLights=ad(b),Y.lightsStateVersion=Ae,Y.needsLights&&(Oe.ambientLightColor.value=k.state.ambient,Oe.lightProbe.value=k.state.probe,Oe.directionalLights.value=k.state.directional,Oe.directionalLightShadows.value=k.state.directionalShadow,Oe.spotLights.value=k.state.spot,Oe.spotLightShadows.value=k.state.spotShadow,Oe.rectAreaLights.value=k.state.rectArea,Oe.ltc_1.value=k.state.rectAreaLTC1,Oe.ltc_2.value=k.state.rectAreaLTC2,Oe.pointLights.value=k.state.point,Oe.pointLightShadows.value=k.state.pointShadow,Oe.hemisphereLights.value=k.state.hemi,Oe.directionalShadowMap.value=k.state.directionalShadowMap,Oe.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Oe.spotShadowMap.value=k.state.spotShadowMap,Oe.spotLightMatrix.value=k.state.spotLightMatrix,Oe.spotLightMap.value=k.state.spotLightMap,Oe.pointShadowMap.value=k.state.pointShadowMap,Oe.pointShadowMatrix.value=k.state.pointShadowMatrix),Y.currentProgram=Ve,Y.uniformsList=null,Ve}function Jn(b){if(b.uniformsList===null){let B=b.currentProgram.getUniforms();b.uniformsList=Ds.seqWithValue(B.seq,b.uniforms)}return b.uniformsList}function xi(b,B){let X=le.get(b);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function sd(b,B,X,Y,k){B.isScene!==!0&&(B=Fe),ve.resetTextureUnits();let me=B.fog,Ae=Y.isMeshStandardMaterial?B.environment:null,De=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ii,Re=(Y.isMeshStandardMaterial?ue:ie).get(Y.envMap||Ae),ze=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ve=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Oe=!!X.morphAttributes.position,$e=!!X.morphAttributes.normal,rt=!!X.morphAttributes.color,gt=Yn;Y.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(gt=v.toneMapping);let lt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,at=lt!==void 0?lt.length:0,Be=le.get(Y),dt=h.state.lights;if(J===!0&&(ye===!0||b!==T)){let Nt=b===T&&Y.id===M;fe.setState(Y,b,Nt)}let Qe=!1;Y.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==dt.state.version||Be.outputColorSpace!==De||k.isBatchedMesh&&Be.batching===!1||!k.isBatchedMesh&&Be.batching===!0||k.isBatchedMesh&&Be.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Be.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Be.instancing===!1||!k.isInstancedMesh&&Be.instancing===!0||k.isSkinnedMesh&&Be.skinning===!1||!k.isSkinnedMesh&&Be.skinning===!0||k.isInstancedMesh&&Be.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Be.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Be.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Be.instancingMorph===!1&&k.morphTexture!==null||Be.envMap!==Re||Y.fog===!0&&Be.fog!==me||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==fe.numPlanes||Be.numIntersection!==fe.numIntersection)||Be.vertexAlphas!==ze||Be.vertexTangents!==Ve||Be.morphTargets!==Oe||Be.morphNormals!==$e||Be.morphColors!==rt||Be.toneMapping!==gt||Be.morphTargetsCount!==at)&&(Qe=!0):(Qe=!0,Be.__version=Y.version);let Zt=Be.currentProgram;Qe===!0&&(Zt=an(Y,B,k));let Zi=!1,$t=!1,Ns=!1,ft=Zt.getUniforms(),on=Be.uniforms;if(j.useProgram(Zt.program)&&(Zi=!0,$t=!0,Ns=!0),Y.id!==M&&(M=Y.id,$t=!0),Zi||T!==b){j.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ft.setValue(D,"projectionMatrix",b.projectionMatrix),ft.setValue(D,"viewMatrix",b.matrixWorldInverse);let zt=ft.map.cameraPosition;zt!==void 0&&zt.setValue(D,Ne.setFromMatrixPosition(b.matrixWorld)),ae.logarithmicDepthBuffer&&ft.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ft.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),T!==b&&(T=b,$t=!0,Ns=!0)}if(k.isSkinnedMesh){ft.setOptional(D,k,"bindMatrix"),ft.setOptional(D,k,"bindMatrixInverse");let Nt=k.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),ft.setValue(D,"boneTexture",Nt.boneTexture,ve))}k.isBatchedMesh&&(ft.setOptional(D,k,"batchingTexture"),ft.setValue(D,"batchingTexture",k._matricesTexture,ve),ft.setOptional(D,k,"batchingIdTexture"),ft.setValue(D,"batchingIdTexture",k._indirectTexture,ve),ft.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&ft.setValue(D,"batchingColorTexture",k._colorsTexture,ve));let ln=X.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&F.update(k,X,Zt),($t||Be.receiveShadow!==k.receiveShadow)&&(Be.receiveShadow=k.receiveShadow,ft.setValue(D,"receiveShadow",k.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(on.envMap.value=Re,on.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&B.environment!==null&&(on.envMapIntensity.value=B.environmentIntensity),$t&&(ft.setValue(D,"toneMappingExposure",v.toneMappingExposure),Be.needsLights&&rd(on,Ns),me&&Y.fog===!0&&te.refreshFogUniforms(on,me),te.refreshMaterialUniforms(on,Y,W,ce,h.state.transmissionRenderTarget[b.id]),Ds.upload(D,Jn(Be),on,ve)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ds.upload(D,Jn(Be),on,ve),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ft.setValue(D,"center",k.center),ft.setValue(D,"modelViewMatrix",k.modelViewMatrix),ft.setValue(D,"normalMatrix",k.normalMatrix),ft.setValue(D,"modelMatrix",k.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Nt=Y.uniformsGroups;for(let zt=0,Wo=Nt.length;zt<Wo;zt++){let vi=Nt[zt];we.update(vi,Zt),we.bind(vi,Zt)}}return Zt}function rd(b,B){b.ambientLightColor.needsUpdate=B,b.lightProbe.needsUpdate=B,b.directionalLights.needsUpdate=B,b.directionalLightShadows.needsUpdate=B,b.pointLights.needsUpdate=B,b.pointLightShadows.needsUpdate=B,b.spotLights.needsUpdate=B,b.spotLightShadows.needsUpdate=B,b.rectAreaLights.needsUpdate=B,b.hemisphereLights.needsUpdate=B}function ad(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,B,X){let Y=le.get(b);Y.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),le.get(b.texture).__webglTexture=B,le.get(b.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:X,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,B){let X=le.get(b);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0};let od=D.createFramebuffer();this.setRenderTarget=function(b,B=0,X=0){I=b,C=B,R=X;let Y=!0,k=null,me=!1,Ae=!1;if(b){let Re=le.get(b);if(Re.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(D.FRAMEBUFFER,null),Y=!1;else if(Re.__webglFramebuffer===void 0)ve.setupRenderTarget(b);else if(Re.__hasExternalTextures)ve.rebindTextures(b,le.get(b.texture).__webglTexture,le.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Oe=b.depthTexture;if(Re.__boundDepthTexture!==Oe){if(Oe!==null&&le.has(Oe)&&(b.width!==Oe.image.width||b.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(b)}}let ze=b.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ae=!0);let Ve=le.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ve[B])?k=Ve[B][X]:k=Ve[B],me=!0):b.samples>0&&ve.useMultisampledRTT(b)===!1?k=le.get(b).__webglMultisampledFramebuffer:Array.isArray(Ve)?k=Ve[X]:k=Ve,S.copy(b.viewport),O.copy(b.scissor),z=b.scissorTest}else S.copy(Me).multiplyScalar(W).floor(),O.copy(Ue).multiplyScalar(W).floor(),z=He;if(X!==0&&(k=od),j.bindFramebuffer(D.FRAMEBUFFER,k)&&Y&&j.drawBuffers(b,k),j.viewport(S),j.scissor(O),j.setScissorTest(z),me){let Re=le.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,Re.__webglTexture,X)}else if(Ae){let Re=B;for(let ze=0;ze<b.textures.length;ze++){let Ve=le.get(b.textures[ze]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+ze,Ve.__webglTexture,X,Re)}}else if(b!==null&&X!==0){let Re=le.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Re.__webglTexture,X)}M=-1},this.readRenderTargetPixels=function(b,B,X,Y,k,me,Ae,De=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=le.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ae!==void 0&&(Re=Re[Ae]),Re){j.bindFramebuffer(D.FRAMEBUFFER,Re);try{let ze=b.textures[De],Ve=ze.format,Oe=ze.type;if(!ae.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ae.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=b.width-Y&&X>=0&&X<=b.height-k&&(b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+De),D.readPixels(B,X,Y,k,de.convert(Ve),de.convert(Oe),me))}finally{let ze=I!==null?le.get(I).__webglFramebuffer:null;j.bindFramebuffer(D.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(b,B,X,Y,k,me,Ae,De=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=le.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ae!==void 0&&(Re=Re[Ae]),Re)if(B>=0&&B<=b.width-Y&&X>=0&&X<=b.height-k){j.bindFramebuffer(D.FRAMEBUFFER,Re);let ze=b.textures[De],Ve=ze.format,Oe=ze.type;if(!ae.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,$e),D.bufferData(D.PIXEL_PACK_BUFFER,me.byteLength,D.STREAM_READ),b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+De),D.readPixels(B,X,Y,k,de.convert(Ve),de.convert(Oe),0);let rt=I!==null?le.get(I).__webglFramebuffer:null;j.bindFramebuffer(D.FRAMEBUFFER,rt);let gt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await tu(D,gt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,$e),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,me),D.deleteBuffer($e),D.deleteSync(gt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,B=null,X=0){let Y=Math.pow(2,-X),k=Math.floor(b.image.width*Y),me=Math.floor(b.image.height*Y),Ae=B!==null?B.x:0,De=B!==null?B.y:0;ve.setTexture2D(b,0),D.copyTexSubImage2D(D.TEXTURE_2D,X,0,0,Ae,De,k,me),j.unbindTexture()};let ld=D.createFramebuffer(),cd=D.createFramebuffer();this.copyTextureToTexture=function(b,B,X=null,Y=null,k=0,me=null){me===null&&(k!==0?(Pi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=k,k=0):me=0);let Ae,De,Re,ze,Ve,Oe,$e,rt,gt,lt=b.isCompressedTexture?b.mipmaps[me]:b.image;if(X!==null)Ae=X.max.x-X.min.x,De=X.max.y-X.min.y,Re=X.isBox3?X.max.z-X.min.z:1,ze=X.min.x,Ve=X.min.y,Oe=X.isBox3?X.min.z:0;else{let ln=Math.pow(2,-k);Ae=Math.floor(lt.width*ln),De=Math.floor(lt.height*ln),b.isDataArrayTexture?Re=lt.depth:b.isData3DTexture?Re=Math.floor(lt.depth*ln):Re=1,ze=0,Ve=0,Oe=0}Y!==null?($e=Y.x,rt=Y.y,gt=Y.z):($e=0,rt=0,gt=0);let at=de.convert(B.format),Be=de.convert(B.type),dt;B.isData3DTexture?(ve.setTexture3D(B,0),dt=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ve.setTexture2DArray(B,0),dt=D.TEXTURE_2D_ARRAY):(ve.setTexture2D(B,0),dt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);let Qe=D.getParameter(D.UNPACK_ROW_LENGTH),Zt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Zi=D.getParameter(D.UNPACK_SKIP_PIXELS),$t=D.getParameter(D.UNPACK_SKIP_ROWS),Ns=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,lt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,lt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ze),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ve),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Oe);let ft=b.isDataArrayTexture||b.isData3DTexture,on=B.isDataArrayTexture||B.isData3DTexture;if(b.isDepthTexture){let ln=le.get(b),Nt=le.get(B),zt=le.get(ln.__renderTarget),Wo=le.get(Nt.__renderTarget);j.bindFramebuffer(D.READ_FRAMEBUFFER,zt.__webglFramebuffer),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,Wo.__webglFramebuffer);for(let vi=0;vi<Re;vi++)ft&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,le.get(b).__webglTexture,k,Oe+vi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,le.get(B).__webglTexture,me,gt+vi)),D.blitFramebuffer(ze,Ve,Ae,De,$e,rt,Ae,De,D.DEPTH_BUFFER_BIT,D.NEAREST);j.bindFramebuffer(D.READ_FRAMEBUFFER,null),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||b.isRenderTargetTexture||le.has(b)){let ln=le.get(b),Nt=le.get(B);j.bindFramebuffer(D.READ_FRAMEBUFFER,ld),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,cd);for(let zt=0;zt<Re;zt++)ft?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ln.__webglTexture,k,Oe+zt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ln.__webglTexture,k),on?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Nt.__webglTexture,me,gt+zt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Nt.__webglTexture,me),k!==0?D.blitFramebuffer(ze,Ve,Ae,De,$e,rt,Ae,De,D.COLOR_BUFFER_BIT,D.NEAREST):on?D.copyTexSubImage3D(dt,me,$e,rt,gt+zt,ze,Ve,Ae,De):D.copyTexSubImage2D(dt,me,$e,rt,ze,Ve,Ae,De);j.bindFramebuffer(D.READ_FRAMEBUFFER,null),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else on?b.isDataTexture||b.isData3DTexture?D.texSubImage3D(dt,me,$e,rt,gt,Ae,De,Re,at,Be,lt.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(dt,me,$e,rt,gt,Ae,De,Re,at,lt.data):D.texSubImage3D(dt,me,$e,rt,gt,Ae,De,Re,at,Be,lt):b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,me,$e,rt,Ae,De,at,Be,lt.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,me,$e,rt,lt.width,lt.height,at,lt.data):D.texSubImage2D(D.TEXTURE_2D,me,$e,rt,Ae,De,at,Be,lt);D.pixelStorei(D.UNPACK_ROW_LENGTH,Qe),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Zt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Zi),D.pixelStorei(D.UNPACK_SKIP_ROWS,$t),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ns),me===0&&B.generateMipmaps&&D.generateMipmap(dt),j.unbindTexture()},this.copyTextureToTexture3D=function(b,B,X=null,Y=null,k=0){return Pi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,B,X,Y,k)},this.initRenderTarget=function(b){le.get(b).__webglFramebuffer===void 0&&ve.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ve.setTextureCube(b,0):b.isData3DTexture?ve.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ve.setTexture2DArray(b,0):ve.setTexture2D(b,0),j.unbindTexture()},this.resetState=function(){C=0,R=0,I=null,j.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};var Lr=new U;function mn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Lr.copy(e),Lr[n]=0,Lr.normalize();let l=.5*a/(a+o),u=1-Lr.angleTo(i)/c;return Math.sign(Lr[t])===1?u*l:o/(a+o)+l+l*(1-u)}var No=class i extends en{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new U,l=new U,u=new U(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,_=new U,m=.5/a;for(let h=0,w=0;h<d.length;h+=3,w+=2)switch(c.fromArray(d,h),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),d[h+0]=u.x*Math.sign(c.x)+l.x*r,d[h+1]=u.y*Math.sign(c.y)+l.y*r,d[h+2]=u.z*Math.sign(c.z)+l.z*r,p[h+0]=l.x,p[h+1]=l.y,p[h+2]=l.z,Math.floor(h/g)){case 0:_.set(1,0,0),f[w+0]=mn(_,l,"z","y",r,n),f[w+1]=1-mn(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),f[w+0]=1-mn(_,l,"z","y",r,n),f[w+1]=1-mn(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),f[w+0]=1-mn(_,l,"x","z",r,e),f[w+1]=mn(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),f[w+0]=1-mn(_,l,"x","z",r,e),f[w+1]=1-mn(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),f[w+0]=1-mn(_,l,"x","y",r,e),f[w+1]=1-mn(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),f[w+0]=mn(_,l,"x","y",r,e),f[w+1]=1-mn(_,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Mc=new Map;function Oo(i,e,t,n,s){let r=[i,e,t,n,s].join();return Mc.has(r)||Mc.set(r,new No(i,e,t,n,s)),Mc.get(r)}function Tt(i,e=.08,t=.36){return new Dn({color:i,metalness:e,roughness:t})}function wt(i,e,t,n,s=.04){let r=new _t(Oo(...e,3,s),n);return r.position.set(...t),i.add(r),r}function Ur(i,e,t,n,s=512,r=512,a=!1){let o=document.createElement("canvas");o.width=s,o.height=r;let c=o.getContext("2d",{willReadFrequently:a});n(c,s,r);let l=new Xn(o);l.colorSpace=Mt,l.anisotropy=4;let u=new _t(new Tn(...e),new Pn({map:l,transparent:!0,depthWrite:!1}));return u.position.set(...t),i.add(u),u}function Fo(i,e,t,n,s,r,a,o,c="bold 94px Arial"){let l=t/n,u=Math.round(128*l);return Ur(i,[t,n],[s,r,a],(d,p,f)=>{d.textAlign="center",d.textBaseline="middle",d.fillStyle=o,d.font=c,d.fillText(e,p/2,f*.54,p-3)},u,128)}function Ou(){let i=new ut,e=Tt(2697776,.38,.28),t=Tt(12172746,.78,.24),n=Tt(1052950,.21,.27),s=Tt(592656),r=Tt(16184040),a=Tt(4869204,.09,.47),o=Tt(16739096,.06,.45),c=Tt(11971327);wt(i,[2.81,3.85,.47],[0,0,-.1],n,.217),wt(i,[2.815,3.84,.249],[0,.006,.025],t,.12),wt(i,[2.83,3.87,.42],[0,.015,.219],e,.19),wt(i,[2.46,.758,.094],[0,1.355,.435],s,.047),wt(i,[2.39,.693,.059],[0,1.355,.471],Tt(8492425,.15,.21),.029);let l=.625,u=(h,w,y,v)=>{w/=l,y/=l,h.setTransform(l,0,0,l,0,0);let A=h.createLinearGradient(0,0,0,y);A.addColorStop(0,"#a1b0a2"),A.addColorStop(1,"#ccddc6"),h.fillStyle=A,h.fillRect(0,0,w,y),h.textAlign="left",h.font="bold 43px monospace",h.fillStyle="#385042",h.fillText("OLS     60",30,56),h.fillRect(30,80,112,3),h.font="bold 167px monospace",h.textAlign="right",h.fillStyle="#172620",h.fillText(v,w-22,y-39,w*.86),h.fillStyle="#ffffff22",h.beginPath(),h.moveTo(50,0),h.lineTo(210,0),h.lineTo(390,y),h.lineTo(230,y),h.closePath(),h.fill()},d=Ur(i,[2.3,.625],[0,1.355,.503],(h,w,y)=>u(h,w,y,""),640,174,!0);Fo(i,"EKONOMETR\u0130",1.05,.166,-.674,.838,.435,"#f1f1ec","bold 96px Arial"),[16739112,16750690,16767897].forEach((h,w)=>{wt(i,[.102,.094,.011],[.882+w*.109,.838,.433],Tt(h),.005).rotation.z=.3});let p=[["OLS","ARDL","VECM","AC"],["7","8","9","\xF7"],["4","5","6","\xD7"],["1","2","3","\u2212"],["0",",","=","+"]],f=[];for(let h=0;h<p.length;h++)for(let w=0;w<4;w++){let y=(w-1.5)*.615,v=.427-h*.491,A=h===0,C=A?.605:.582,R=new ut;R.position.set(y,v,.437),i.add(R),f.push(R);let I=w===3?o:A?a:h===4&&w===2?c:r;wt(i,[C,.466,.052],[y,v-.013,.446],s,.03),wt(R,[C-.058,.402,.184],[0,0,.094],I,.086),Fo(R,p[h][w],A?.406:.342,A?.185:.3,0,.002,.19,w===3||A?"#ffffff":"#191a21",A?"bold 95px Arial":"600 104px Arial")}d.material.map.generateMipmaps=!1,d.material.map.minFilter=Qt;let g=new Array(f.length).fill(0),_=i.userData,m="";return Object.assign(_,{keys:f,over:-1,down:-1,auto:-1,screen:new U(0,1.355,.5),print(h){if(h===m)return;m=h;let{map:w}=d.material,y=w.image.getContext("2d");u(y,640,174,h),w.needsUpdate=!0}}),_.update=(h,w,y)=>{let v=!1;for(let A=0;A<f.length;A++){let C=0;_.over<0&&w>.01&&(C=Math.max(C,.07*w*Math.max(0,Math.cos(5*h-A*1.728))**8)),A===_.over&&(C=.05),A===_.auto&&(C=.12),A===_.down&&(C=.12),g[A]+=(C-g[A])*(1-Math.exp(-y/(C>g[A]?22:55))),Math.abs(C-g[A])>.002&&(v=!0),f[A].position.z=.437-g[A]}return v},i}function Bu(){let i=new ut,e=Tt(16743184,.07,.26),t=Tt(15094537,.16,.24);wt(i,[3.78,2.61,.23],[0,-.16,-.31],t,.11),wt(i,[1.64,.48,.225],[-1.07,1.17,-.311],t,.11),wt(i,[3.75,.29,.84],[0,-1.355,0],t,.14);let n=[];for(let r=0;r<3;r++){let a=new ut;i.add(a),n.push(a);let o=[-.125,.115,-.028][r];if(a.rotation.z=o,a.position.set([-.16,.18,.015][r],.275-r*.118,-.1+r*.19),wt(a,[3.04,2.7,.065],[0,0,0],Tt([5391324,16764757,16644848][r]),.032),r===2){Fo(a,"VER\u0130   /   06",1.18,.23,-.7,1.06,.037,"#0e203a");for(let c=0;c<4;c++)wt(a,[2.59,.018,.008],[0,.815-.145*c,.035],Tt(9541289),.002);for(let c=0;c<3;c++)wt(a,[.015,.48,.008],[-.82+.8*c,.575,.035],Tt(9541289),.002)}}let s=new ut;i.add(s),s.position.set(0,-1.39,.409),wt(s,[3.85,2.205,.187],[0,1.056,0],e,.093),wt(s,[1.782,.693,.054],[-.783,1.575,.103],Tt(16773069),.027),Fo(s,"DATA",.87,.413,-1.018,1.595,.135,"#29202b","bold 98px Arial");for(let r=0;r<12;r++)wt(s,[.015+.009*(r%3),.327,.008],[-.472+.044*r,1.579,.14],Tt(2302763),.002);return s.rotation.x=.077,Object.assign(i.userData,{papers:n,pose(r,a=0){s.rotation.x=.085+.3*r,n.forEach((o,c)=>{o.position.y=.275-c*.118+(.24+.05*c)*r+(c===1?1.5*a:0),o.rotation.z=[-.125,.115,-.028][c]*(1+.62*r)})}}),i}function zu(i){let e=new dn().setFromObject(i),t=e.getSize(new U);i.position.copy(e.getCenter(new U)).negate();let n=new ut;return n.add(i),i.scale.setScalar(3.8/Math.max(t.x,t.y,t.z)),i.position.multiplyScalar(i.scale.x),n}var Wt=(i,e=.48,t=0)=>new Dn({color:i,metalness:t,roughness:e});function Us(i,e,t,n=0,s=0,r=0){let a=new _t(e,t);return a.position.set(n,s,r),a.castShadow=a.receiveShadow=!0,i.add(a),a}function xt(i,e,t,n,s,r,a,o,c){return Us(i,Oo(r,a,o,c>.045?4:2,c),e,t,n,s)}function Gi(i,e,t,n){let s=new Wn(e,t,n.length),r=new et;return n.forEach(([a,o,c],l)=>s.setMatrixAt(l,r.makeTranslation(a,o,c))),s.castShadow=s.receiveShadow=!0,s.computeBoundingBox(),i.add(s),s}function zo(i,e,t,n=!1){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d");t(r);let a=new Xn(s);return a.colorSpace=Mt,a.anisotropy=4,new Dn({map:a,roughness:n?.3:.68,metalness:n?.52:0})}function Bo(i,e,t,n,s,r,a){let o=Us(i,new Tn(r,a),e,t,n,s);return o.castShadow=!1,o}function a_(){return zo(1024,1440,i=>{let e="#101f3d",t="#104bdb";i.fillStyle="#fffaf0",i.fillRect(0,0,1024,1440),i.fillStyle=e,i.font="bold 168px Arial, sans-serif",i.fillText("Ekonometri",58,208,906),i.font="500 78px Arial, sans-serif",i.fillText("Ders k\u0131lavuzu",65,315),i.fillRect(68,369,888,5),i.textAlign="center",i.fillStyle=t,i.font='italic bold 872px Georgia, "Times New Roman", serif';let n=i.measureText("\u03B2"),s=835+(n.actualBoundingBoxAscent-n.actualBoundingBoxDescent)*.5;i.fillText("\u03B2",496,s),i.fillStyle=e,i.fillRect(68,1290,888,4),i.textAlign="right",i.font="bold 36px Menlo, monospace",i.fillText("ULA\u015E CEM BUDAK",952,1373),i.translate(76,1330),i.transform(1,0,-.38,1,0,0),["#ff5127","#ffa92d","#114dd7"].forEach((r,a)=>{i.fillStyle=r,i.fillRect(a*51,0,44,49)})})}function o_(){return zo(768,1080,i=>{i.fillStyle="#fffdf6",i.fillRect(0,0,768,1080),i.fillStyle="#101f3d",i.font="bold 74px Arial, sans-serif",i.fillText("Estimate Equation",58,130,650),i.font="500 40px Menlo, monospace",i.fillText("tuketim c gelir faiz",60,212),i.fillRect(58,250,652,4),[["C","17.59783"],["GELIR","0.682787"],["FAIZ","-1.389747"]].forEach(([e,t],n)=>{i.textAlign="left",i.fillText(e,60,330+n*66),i.textAlign="right",i.fillText(t,708,330+n*66)}),i.fillRect(58,500,652,4),i.strokeStyle="#101f3d",i.lineWidth=4,i.beginPath(),i.moveTo(80,570),i.lineTo(80,990),i.lineTo(700,990),i.stroke(),i.fillStyle="#104bdb";for(let e=0;e<34;e++){let t=e/33,n=Math.sin(e*12.9)*.5+Math.sin(e*4.7)*.5;i.beginPath(),i.arc(120+t*540,930-t*290+n*46,9,0,7),i.fill()}i.strokeStyle="#ff541b",i.lineWidth=9,i.beginPath(),i.moveTo(110,934),i.lineTo(672,632),i.stroke()})}function ku(){let i=new ut,e=Wt(1056312,.35),t=Wt(462880,.42),n=Wt(15001581,.22,.68),s=Wt(16775920,.62),r=Wt(14076852,.68),a=Wt(16733211,.62);xt(i,e,0,0,-.237,2.72,3.5,.115,.055),xt(i,r,.014,0,-.046,2.59,3.377,.284,.038),xt(i,s,.012,0,.128,2.59,3.377,.083,.023),Gi(i,Oo(2.6,3.383,.016,1,.005),Wt(16445916,.82),Array.from({length:10},(m,h)=>[.013,0,-.162+h*.026]));let o=new di;o.moveTo(0,0),o.lineTo(.318,0),o.lineTo(.318,-.69),o.lineTo(.159,-.58),o.lineTo(0,-.69),o.closePath(),Us(i,new Ui(o,{depth:.016,bevelSize:.008,bevelThickness:.008,bevelSegments:2}),a,.71,-1.37,.092).rotation.z=-.053,[16737837,16760377,3632373].forEach((m,h)=>{xt(i,Wt(m,.36),1.34,1.13-h*.54,.047-h*.085,.43,.439,.077,.038)}),Bo(i,o_(),.1,0,.1715,2.25,3.16);let c=new ut,l=new ut;c.position.set(-1.116,0,.213),l.position.copy(c.position).negate(),c.add(l),i.add(c),xt(l,e,0,0,.213,2.72,3.5,.125,.054),xt(l,t,.191,0,.275,2.252,3.409,.033,.016),xt(l,s,.191,0,.288,2.233,3.39,.052,.025),Bo(l,a_(),.191,0,.315,2.183,3.071);let u=new Ss,d=(m,h)=>new U(m,0,h),p=(m,h,w,y)=>u.add(new Ms(d(m,h),d(w,y))),f=(m,h,w,y,v,A)=>u.add(new Di(d(m,h),d(w,y),d(v,A)));p(-1.116,-.25,-1.116,.25),f(-1.116,.25,-1.116,.393,-1.25,.393),p(-1.25,.393,-1.425,.393),f(-1.425,.393,-1.55,.393,-1.55,.25),p(-1.55,.25,-1.55,-.25),f(-1.55,-.25,-1.55,-.393,-1.425,-.393),p(-1.425,-.393,-1.25,-.393),f(-1.25,-.393,-1.116,-.393,-1.116,-.25);let g=Array.from({length:11},(m,h)=>(h-5)*.302);Gi(l,new _r(.064,.011,6,20),Wt(9214127,.3,.56),g.map(m=>[-1.116,m,.279])),Gi(l,new or(.06,18),t,g.map(m=>[-1.116,m,.278])),Gi(i,new xr(u,52,.033,9,!0),n,g.map(m=>[0,m,0]));let _=zu(i);return Object.assign(_.userData,{cover:l,beta:new U(.157,-.2,.33),pose(m){c.rotation.y=-2.05*m}}),_}function l_(){return zo(1280,818,i=>{i.fillStyle="#fffdf3",i.fillRect(0,0,1280,818),i.fillStyle="#202632",i.font="bold 279px Arial, sans-serif",i.fillText("VER\u0130",64,336),i.font="bold 84px Menlo, monospace",i.fillText("CSV / XLSX",78,526),i.fillStyle="#8792a0",i.fillRect(78,403,1124,5),i.fillRect(78,576,1124,5),i.fillStyle="#292e36";let e=943;for(let t=0;t<34;t++){let n=[2,8,6,2,4,3,7][(t*t+3*t)%7];i.fillRect(e,456,n,83),e+=n+3}i.save(),i.transform(1,0,-.28,1,1021,119),["#ff4829","#ff822b","#ffbd36"].forEach((t,n)=>{i.fillStyle=t,i.fillRect(70*n,0,58,215)}),i.restore(),i.fillStyle="#ff562a",i.fillRect(0,653,1280,165),i.fillStyle="#fffdf3",i.font="bold 54px Menlo, monospace",i.fillText("EKONOMETR\u0130",77,755),i.textAlign="right",i.fillText("3\xBD\u2033",1205,755)})}function c_(){return zo(768,512,i=>{let e=i.createLinearGradient(0,0,768,65);["#a8afbd","#ebedf4","#c3c9d7","#f4f6fa","#a4adbc"].forEach((t,n)=>e.addColorStop(n*.25,t)),i.fillStyle=e,i.fillRect(0,0,768,512);for(let t=0;t<512;t++)i.fillStyle=t%2?"#111722":"white",i.globalAlpha=.055+.035*Math.sin(17.87*t),i.fillRect(0,t,768,1)},!0)}function Vu(){let i=new ut,e=Wt(2238516,.34,.08),t=Wt(658968,.51),n=Wt(3949908,.39,.14),s=Wt(11582408,.29,.58),r=new di;r.moveTo(-1.683,1.783),r.lineTo(1.409,1.783),r.lineTo(1.743,1.449),r.lineTo(1.743,-1.697),r.quadraticCurveTo(1.743,-1.78,1.65,-1.78),r.lineTo(-1.656,-1.78),r.quadraticCurveTo(-1.743,-1.78,-1.743,-1.69),r.lineTo(-1.743,1.706),r.quadraticCurveTo(-1.743,1.783,-1.683,1.783),r.closePath();let a=new Ui(r,{depth:.066,bevelSize:.054,bevelThickness:.055,bevelSegments:5});Us(i,a,e,0,0,-.12),Us(i,a,e,0,0,.033),xt(i,t,-.08,1.181,.164,2.717,1.328,.057,.028),xt(i,n,-.09,1.19,.18,2.65,1.275,.03,.015);let o=new ut;i.add(o),xt(o,s,-.122,1.208,.214,2.164,1.31,.106,.049),xt(o,s,-.122,1.802,.012,2.164,.122,.425,.053),xt(o,s,-.122,1.2,-.192,2.164,1.29,.086,.042);let c=c_();Bo(o,c,-.122,1.208,.268,2.084,1.238),xt(o,s,.493,1.223,.268,.45,.975,.023,.011),xt(o,t,.493,1.223,.279,.401,.931,.018,.008),xt(o,n,.493,1.223,.292,.244,.849,.013,.006),xt(o,t,.493,1.223,.301,.055,.795,.01,.005),xt(i,t,-.041,-.608,.165,2.8,1.963,.065,.03),xt(i,Wt(16775403,.76),-.041,-.608,.195,2.685,1.857,.042,.02),Bo(i,l_(),-.041,-.608,.218,2.648,1.693);let l=[[-1.565,1.599,.164],[1.565,1.288,.164],[-1.565,-1.573,.164],[1.565,-1.573,.164]];Gi(i,new vs(.071,.085,.032,18).rotateX(Math.PI/2),t,l),Gi(i,new vs(.052,.058,.033,16).rotateX(Math.PI/2),s,l),Gi(i,new en(.076,.015,.006).rotateZ(.54),t,l.map(([p,f])=>[p,f,.183])),[-1.596,1.533].forEach((p,f)=>{xt(i,n,p,-1.186,.16,.237,.343,.037,.018),xt(i,t,p,-1.186,.18,.193,.306,.024,.011),xt(i,f?n:s,p,f?-1.24:-1.115,.189,.144,.121,.026,.012)});let u=new di;u.moveTo(-.1,0),u.lineTo(0,.129),u.lineTo(.1,0),u.lineTo(.037,0),u.lineTo(.037,-.161),u.lineTo(-.037,-.161),u.lineTo(-.037,0),u.lineTo(-.1,0),Us(i,new Ui(u,{depth:.009,bevelSize:.005,bevelThickness:.005,bevelSegments:2}),n,-1.58,.846,.157);let d=zu(i);return d.userData.pose=p=>{o.position.x=.27*p},d}var $n=[[105.072,72.174],[99.539,68.098],[101.98,72.792],[104.059,69.306],[101.432,68.966],[104.778,74.889],[105.75,74.366],[101.479,70.392],[110.796,77.817],[110.553,75.813],[107.894,66.644],[110.284,71.471],[113.352,72.3],[112.1,72.57],[113.212,68.106],[110.648,65.688],[117.749,77.617],[117.544,71.444],[119.093,71.513],[114.798,80.291],[125.447,80.337],[122.087,82.96],[121.602,79.587],[130,85.166],[124.937,80.766],[121.892,82.639],[126.211,86.676],[121.755,79.86],[132.973,89.868],[129.791,84.327],[130.041,91.346],[136.724,88.953],[129.804,91.988],[137.626,101.349],[131.1,99.63],[136.593,105.342],[136.264,89.23],[145.573,106.85],[147.808,111.895],[142.856,107.871],[147.713,104.066],[146.011,106.59],[149.628,114.71],[147.05,101.781],[145.582,105.904],[146.71,110.327],[154.693,105.555],[161.724,116.755],[157.241,104.615],[156.324,107.448],[165.113,112.701],[161.582,113.062],[162.68,111.164],[164.655,116.813],[165.035,111.348],[166.053,112.894],[164.24,115.745],[171.629,119.287],[171.433,111.453],[176.905,119.558]],Hu=[["2010Q1","72.174","105.072","11.557"],["2010Q2","68.098","99.539","10.186"],["2010Q3","72.792","101.980","12.821"],["2010Q4","69.306","104.059","15.433"],["2011Q1","68.966","101.432","13.368"],["2011Q2","74.889","104.778","13.168"],["2011Q3","74.366","105.750","13.181"],["2011Q4","70.392","101.479","13.693"],["2012Q1","77.817","110.796","14.892"],["2012Q2","75.813","110.553","14.089"],["2012Q3","66.644","107.894","17.505"],["2012Q4","71.471","110.284","15.521"]],Wu=i=>$n.reduce((e,t)=>e+t[i],0)/$n.length,Vo=Wu(0),Tc=Wu(1),Xu=$n.reduce((i,[e,t])=>i+(e-Vo)*(t-Tc),0)/$n.reduce((i,[e])=>i+(e-Vo)**2,0),h_=Xu**2*$n.reduce((i,[e])=>i+(e-Vo)**2,0)/$n.reduce((i,[,e])=>i+(e-Tc)**2,0),_i=i=>(i-138)/39*2.15,bc=i=>(i-92.6)/27*1.45,Sc=i=>bc(Tc+Xu*(i-Vo)),u_=[[-.33,-.31,-.135],[-.215,-.33,-.08],[-.28,.34,.145],[-.235,-.345,-.115]],ko=2*11.98*Math.tan(13*Math.PI/180),Gu="Y = \u03B2X + \u03B5";function d_([,,,i,e]){let t=new ut;return wt(t,[.74,.74,.2],[0,0,0],Tt(new qe(e),.05,.3),.09),Ur(t,[.56,.56],[0,0,.103],(n,s)=>{n.scale(s/24,s/24),n.strokeStyle="#fff",n.lineWidth=1.9,n.lineCap=n.lineJoin="round",n.stroke(new Path2D(i))},128,128),t}function f_(i,e){let t=new ut;return Ur(t,[2.5,.34],[0,0,0],(n,s,r)=>{n.fillStyle=e%2?"#ffffff":"#fff6d6",n.beginPath(),n.roundRect(2,2,s-4,r-4,14),n.fill(),n.font="600 33px Menlo, monospace",n.textBaseline="middle",n.fillStyle="#1c212b",i.forEach((a,o)=>{n.textAlign=o?"right":"left",n.fillText(a,o?s*(.25+o*.24):24,r*.54)})},640,87).material.side=fn,t}function p_(i){let e={center:{value:new Se},size:{value:new Se},radius:{value:0},angle:{value:0},tint:{value:new qe},alpha:{value:0}},t=n=>{let s=new tn({uniforms:e,depthTest:!1,depthWrite:!1,transparent:n,blending:Oa,blendSrc:fs,blendDst:Ci,blendSrcAlpha:Ba,blendDstAlpha:Ci,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform vec2 center,size;uniform float radius,angle,alpha;uniform vec3 tint;
     void main(){vec2 p=gl_FragCoord.xy-center;float c=cos(angle),s=sin(angle);p=vec2(c*p.x+s*p.y,-s*p.x+c*p.y);
     vec2 q=abs(p)-size+radius;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-radius;
     float a=alpha*clamp(.5-d,0.,1.);if(a<=0.)discard;gl_FragColor=vec4(tint,a);}`}),r=new _t(new Tn(2,2),s);return r.frustumCulled=!1,r.renderOrder=n?999:-999,r.visible=!1,i.add(r),r};return{uniforms:e,front:t(!0),back:t(!1)}}function qu(i,e,t,n){let s=i.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"});if(!s)return null;let r=new Lo({canvas:i,context:s,alpha:!0,antialias:!0});r.setClearColor(0,0);let a=new sr,o=new Dt(26,1,.1,60);a.add(new Mr(16775930,9871834,1.14));for(let[P,F,G]of[[[-4,6,6],16774892,2.02],[[5,1,3],13489663,.73],[[3,4,-4],16775935,3.2]]){let ee=new br(F,G);ee.position.set(...P),a.add(ee)}let c=document.createElement("canvas");c.width=512,c.height=256;let l=c.getContext("2d");l.scale(.5,.5),l.fillStyle="#444551",l.fillRect(0,0,1024,512);for(let[P,F,G,ee]of[[100,36,140,230],[10,260,320,20],[490,56,88,212],[675,80,120,110],[822,119,105,38],[924,55,100,188]])l.fillStyle="#fff",l.fillRect(P,F,G,ee);let u=new Xn(c);u.mapping=Ts,u.colorSpace=Mt,a.environment=u,a.environmentIntensity=.86;let d=[],p=new U,f=new U,g=new U,_=new U,m=new et,h=new bn,w=new U,y=new jt,v=1,A=1,C=1,R=0,I=0,M=0,T=0,S=0,O=0,z=!1,V=null,$=$n.length,q=new Wn(new gr(1,18,12),new Dn({roughness:.32,metalness:.05}),$),ce=new qe("#ff7a35"),W=new qe("#ffffff"),ge=new qe("#ffd451");for(let P=0;P<$;P++)q.setColorAt(P,P===0||P%9===4?ce:P%7===3?ge:W);let _e=new Wn(new en(1,1,1),new Pn({color:16777215,transparent:!0,opacity:.62}),$),Me=new Wn(new en(1,1,1),new Pn({color:16777215}),3);Me.setColorAt(0,ge),Me.setColorAt(1,W),Me.setColorAt(2,W);for(let P of[q,_e,Me])P.frustumCulled=!1,P.visible=!1,a.add(P);let Ue=p_(a),He=new ut,Xe=[],J=(P,F,G=0,ee=new U)=>ee.set((P/v-.5)*ko*v/A,(.5-F/A)*ko,G);function ye(){v=i.clientWidth||1,A=i.clientHeight||1;let P=e.getBoundingClientRect(),F=i.getBoundingClientRect();J(P.left-F.left+P.width/2,P.top-F.top+P.height/2,0,p),C=P.height/A,o.aspect=v/A,o.updateProjectionMatrix();let G=Math.min(devicePixelRatio||1,pe[R]);r.setPixelRatio(G),r.setSize(v,A,!1)}let pe=[1.25,1,.8];(devicePixelRatio||1)>1.25&&pe.unshift(1.6),R=pe.indexOf(1.25);function Ne(P){let F=Rt(R+(P>42?1:P<18?-1:0),0,pe.length-1);return F===R?P<=80:(R=F,ye(),!0)}let Pe=[Ou,Bu,Vu,ku];function Fe(P){return d[P]||(d[P]=Pe[P](),d[P].visible=!1,a.add(d[P]),P===1&&(t.forEach(F=>He.add(d_(F))),He.visible=!1,a.add(He)),P===2&&Hu.forEach((F,G)=>{let ee=f_(F,G);d[2].add(ee),Xe.push(ee)})),d[P]}function tt(P,F,G={}){let ee=Fe(P),[de,re,we]=u_[P],L=(G.s??1)*(1+O*.04);return ee.visible=!0,ee.rotation.set(de+(G.rx||0)+M*.22+Math.sin(F*.9)*.026,re+(G.ry||0)+I*.35+Math.sin(F*.72)*.068,we+(G.rz||0)+I*.047+Math.sin(F*.64)*.019),ee.position.set(p.x+(G.x||0)*C,p.y+((G.y||0)+Math.sin(F*1.6)*.051+.018)*C,(G.z||0)*C),ee.scale.set(C*L*(G.sx??1),C*L*(G.sy??1),C*L),ee.updateMatrixWorld(!0),ee}let ke=(P,F)=>(F.copy(P).project(o),F.x=(F.x*.5+.5)*v,F.y=(F.y*.5+.5)*A,F);function D(P,F,G,ee,de,re,we,L=!0){let ne=r.getPixelRatio(),he=Ue.uniforms,be=Math.hypot(v,A)*1.15;ke(P,_);let oe=A/ko*C,K=Math.exp(je(0,Math.log(be/(Math.min(ee,de)*oe)),F));he.center.value.set(je(_.x,v/2,F*F)*ne,je(_.y,A/2,F*F)*ne),he.size.value.set(ee*oe*K*ne,de*oe*K*ne),he.radius.value=we*Math.min(ee,de)*oe*K*ne,he.angle.value=re*(1-F),he.tint.value.set(G).convertLinearToSRGB(),he.alpha.value=1,Ue.front.visible=L,Ue.back.visible=!L}function se(P,F){let G=1-Le(P,.06,.36);if(G<=0)return;let ee=Ue.uniforms;ee.center.value.set(v/2,A/2).multiplyScalar(r.getPixelRatio()),ee.size.value.setScalar(1e5),ee.radius.value=0,ee.angle.value=0,ee.tint.value.set(F).convertLinearToSRGB(),ee.alpha.value=G,Ue.back.visible=!0}let Q=(P,F,G,ee,de,re,we,L)=>P.setMatrixAt(F,m.compose(f.set(G,ee,de),h,w.set(re,we,L)));function ae(P,F,G){y.set(-.1,je(-.75,-.16,Ft(Le(P,.5,2.2)))+I*.12,0),h.setFromEuler(y);let ee=.062*C,de=je(-2.4,2.5,yt(Le(P,1.35,1.95)));for(let st=0;st<$;st++){let[Xt,qt]=$n[st],Yt=ei(st)*.22,gn=ei(st+90)*6.283,_n=.9+3.6*ei(st+40),Nn=v/A;g.set(Math.cos(gn)*_n*Math.max(.7,Nn*.62),Math.sin(gn)*_n*.74,ei(st+7)*8.4-1),g.multiplyScalar(Ft(Le(P,.16,.8))).add(p),f.set(_i(Xt)*C,bc(qt)*C,(ei(st+3)-.5)*.5*C).applyQuaternion(h).add(p);let Yi=yt(Le(P,.62+Yt,1.28+Yt));g.lerp(f,Yi);let an=ee*(1+.85*xn(Le(de,_i(Xt)-.35,_i(Xt)+.45)))*Le(P,.12,.2);if(!st){let xi=Le(P,0,.2);an=Math.max(an,ee*je(1.9,1,Ft(Le(P,.2,.7)))*(1+.55*xn(xi)))}let Jn=Le(P,2.42+Yt*1.7,3+Yt*1.7);if(Jn>0&&G){let xi=hn(Jn);g.lerp(G,xi),g.y+=xn(Jn)*.55*C,g.z+=xn(Jn)*1.1*C,an*=1-.75*xi,Jn>=1&&(an=0)}m.makeScale(an,an,an),m.setPosition(g),q.setMatrixAt(st,m)}q.instanceMatrix.needsUpdate=!0,q.visible=!0;let re=1-hn(Le(P,2.3,2.62)),we=(st,Xt,qt,Yt,gn,_n,Nn=0)=>{if(f.set(qt*C,Yt*C,0).applyQuaternion(h).add(p),m.makeRotationFromQuaternion(h),Nn){let Yi=new et().makeRotationZ(Nn);m.multiply(Yi)}m.scale(w.set(Math.max(1e-5,gn*C),Math.max(1e-5,_n*C),.012*C)),m.setPosition(f),st.setMatrixAt(Xt,m)},L=Ft(Le(P,.95,1.4))*re;we(Me,1,-2.45+2.45*L,-1.75,4.9*L,L?.018:0),we(Me,2,-2.45,-1.75+1.75*L,L?.018:0,3.5*L);let ne=97,he=179,be=_i(ne),oe=_i(he),K=Sc(ne),Ie=Sc(he),Ge=Math.hypot(oe-be,Ie-K),nt=yt(Le(P,1.35,1.95)),Je=re<1?1-re/2:nt/2,rn=re<1?re:nt;we(Me,0,je(be,oe,Je),je(K,Ie,Je),Ge*rn,rn?.055:0,Math.atan2(Ie-K,oe-be)),Me.instanceMatrix.needsUpdate=!0,Me.visible=P>.9&&re>0;for(let st=0;st<$;st++){let[Xt,qt]=$n[st],Yt=bc(qt),gn=Sc(Xt),_n=Ft(Le(de,_i(Xt),_i(Xt)+.8))*(1-hn(Le(P,2.12,2.4)));we(_e,st,_i(Xt),je(gn,(Yt+gn)/2,_n),_n?.016:0,Math.abs(Yt-gn)*_n)}_e.instanceMatrix.needsUpdate=!0,_e.visible=P>1.35&&P<2.42,h.identity()}function j(P,F,G){let ee=null,de=!1;if(P>2.05){let re=Cn(P-2.08,1.15,.62),we=hn(Le(P,4.98,5.36)),L=tt(0,F,{y:-6.4*(1-re),ry:1.7*(1-re),rz:-.45*(1-re),z:1.9*we,s:1+.18*we}),ne=L.userData,he=Math.floor(Le(P,3.02,3.62)*Gu.length+.001);ne.print(P<4.3?Gu.slice(0,he)+(P<3.62?"_":""):"R\xB2 = "+h_.toFixed(4)),ne.auto=P>2.86&&P<3.06?0:P>4.18&&P<4.32||P>4.8&&P<4.98?18:-1,de=ne.update(F,O,G),ee=g.copy(ne.screen).applyMatrix4(L.matrixWorld).clone(),P>4.93&&(ne.keys[18].getWorldPosition(f),f.z+=.19*C,D(f,hn(Le(P,4.93,5.33)),P>5.2?"#bda5ff":"#b7a9ff",.262,.201,L.rotation.z,.4))}return P<3.5&&ae(P,F,ee),de}function xe(P,F){se(P,"#bda5ff");let G=Cn(P-.1,1.35,.52),ee=Math.exp(-7*Math.max(0,P-.38))*xn(Le(P,.3,.62)),de=Cn(P-.62,1.5,.5)*(1-.75*yt(Le(P,3.95,4.4))),re=yt(Le(P,4.02,4.5)),we=tt(1,F,{y:6.2*(1-G),rz:.4*(1-G),ry:-.8*(1-G),sx:1+.14*ee,sy:1-.2*ee,s:1-.1*Le(P,.6,1.2)});if(we.userData.pose(de,re),He.visible=P>.7&&P<4.6,He.visible&&He.children.forEach((L,ne)=>{let he=Cn(P-.72-ne*.075,1.25,.62)*(1-yt(Le(P,3.85+ne*.05,4.25+ne*.05))),be=ne/6*Math.PI*2+F*.42+(1-Le(P,.7,1.9))*-1.6;f.set(Math.cos(be)*2.36,Math.sin(be)*.66+.22,Math.sin(be)*-1.9),g.set(0,.9,0).lerp(f,he).multiplyScalar(C).add(p),L.position.copy(g),L.rotation.set(-.12+M*.2,Math.cos(be)*.34+I*.25+(1-he)*4,Math.sin(F*.8+ne)*.07),L.scale.setScalar(Math.max(1e-4,C*Rt(he,0,1.15)*1.02))}),P>4.44){let L=we.userData.papers[1];L.getWorldPosition(f),f.z+=.2*C,D(f,hn(Le(P,4.44,4.92)),"#ffd451",1.37,1.21,L.rotation.z+we.rotation.z,.03)}}function le(P,F){se(P,"#ffd451");let G=Ft(Le(P,.08,1)),ee=hn(Le(P,4.12,4.5)),de=0,re=yt(Le(P,.55,1.15))*(1-yt(Le(P,3.75,4.2)));Hu.forEach((we,L)=>{let ne=P-(1.62+L*.17);ne>0&&(de+=Math.exp(-9*ne)*Math.sin(ne*26)*.05)}),P<4.5&&(tt(2,F*(1-ee),{x:6.5*(1-G)*(1-G),ry:-9.4*(1-G)+je(0,Math.PI/2-.34-I*.35,ee),rx:.28*ee,rz:-.145*ee,y:-de-.52*re,z:-1.2*(1-G),s:1-.13*re}).userData.pose(Rt(Cn(P-.95,2,.5)-Le(P,3.86,3.98),0,1.1)),Xe.forEach((L,ne)=>{let he=P-(.88+ne*.17),be=Le(he,0,.52),oe=hn(Le(he,.46,.78));if(L.visible=he>0&&oe<1,!L.visible)return;let K=yt(be);L.position.set(je(6.4,0,K),je(-1.6+ei(ne)*4.2,2.42,K)+xn(be)*.25-1.45*oe,je(3.2,0,K)-.02*oe),L.rotation.set((1-K)*1.2,(1-K)*.9,(1-K)*(ei(ne+5)-.5)*1.3)})),P>4.42&&ve(hn(Le(P,4.44,4.76))),P>4.5&&ie(P-4.8,F)}function ve(P){let F=r.getPixelRatio(),G=Ue.uniforms;ke(p,_),G.center.value.set(_.x*F,A/2*F),G.size.value.set(je(2,Math.max(_.x,v-_.x)*1.05,P)*F,A*F),G.radius.value=0,G.angle.value=0,G.tint.value.set("#ff9eb5").convertLinearToSRGB(),G.alpha.value=1,Ue.back.visible=!0}function ie(P,F){let G=Cn(P+.3,1,.62),ee=yt(Le(P,1.05,1.9))*(1-yt(Le(P,3.2,3.75))),de=1+.05*Math.sin(F*1.7)*ee,re=tt(3,F*Rt(P+.3),{ry:(1-G)*(Math.PI/2+.345)*-1,x:.55*ee,s:1-.06*ee+.5*hn(Le(P,3.95,4.36)),rz:.06*ee});return re.userData.pose(ee*de),re}function ue(P,F){se(P,"#ff9eb5");let G=ie(P,F);P>3.9&&(f.copy(G.userData.beta).applyMatrix4(G.userData.cover.matrixWorld),D(f,hn(Le(P,3.92,4.34)),P>4.2?"#2253e7":"#1f55dd",.17,.17,0,1))}function E(P){if(se(P,"#2253e7"),!V)return;let F=.062*C,G=Le(P,3.98,4.6);J(V.x,V.y,0,f),f.lerp(g.copy(p),yt(G)),f.y+=xn(G)*1.35*C,f.z+=xn(G)*2.4;let ee=je(V.r*ko/A,F*1.9,Ft(G))*V.on;for(let de=0;de<$;de++)m.makeScale(de?0:ee,de?0:ee,de?0:ee),m.setPosition(f),q.setMatrixAt(de,m);q.instanceMatrix.needsUpdate=!0,q.visible=!0}function x(P,F){let G=11.98,ee=0,de=0,re=0;if(P===0&&(G-=2.6*(1-Ft(Le(F,.1,1.5)))*Le(F,-.01,.12),ee=.1*(1-Ft(Le(F,.12,1.9)))),P===1){let we=F-.4;we>0&&(re=Math.exp(-7*we)*Math.sin(we*34)*.13,ee=Math.exp(-6*we)*Math.sin(we*27)*.012)}P===2&&(ee=-.09*(1-Ft(Le(F,0,1.1)))),P===3&&(G-=1.1*yt(Le(F,1.05,2))*(1-yt(Le(F,3.1,3.8)))),o.position.set(I*.28+de,-M*.18+re,G),o.lookAt(I*.05,re*.4,0),o.rotateZ(ee),o.updateMatrixWorld()}let N=[j,xe,le,ue,E];function H(P,F,G,ee){let de=1-Math.exp(-ee*.011);I+=(T-I)*de,M+=(S-M)*de,O+=((z?1:0)-O)*de,x(F,P-Ct[F]);for(let we of d)we&&(we.visible=!1);for(let we of[q,_e,Me,He,Ue.front,Ue.back])we.visible=!1;let re=N[F](P-Ct[F],G,ee);return r.render(a,o),!!re||Math.abs(T-I)+Math.abs(S-M)+Math.abs(Number(z)-O)>.006}function*te(){ye();for(let P=0;P<4;P++)Fe(P),yield;for(r.compile(a,o),yield"compiling";!r.info.programs.every(P=>P.isReady());)yield;yield"draw";for(let[P,F]of[[0,3.9],[1,2],[2,2.2],[3,2],[0,2.2],[0,5.1],[1,.1]])H(Ct[P]+F,P,0,16),yield}let Z=new Tr,Ee=new Se;function fe(P,F){let G=d[0];if(!G?.visible)return-1;Z.setFromCamera(Ee.set(P/v*2-1,1-F/A*2),o);let ee=Z.intersectObjects(G.userData.keys,!0)[0]?.object;for(;ee&&!G.userData.keys.includes(ee);)ee=ee.parent;return G.userData.keys.indexOf(ee)}let Ce=(P,F)=>{d[0]&&(d[0].userData[P]=F)};return i.addEventListener("webglcontextlost",n),{draw:H,resize:ye,tune:Ne,warm:te,keyAt:fe,point:P=>Ce("over",P),press:P=>Ce("down",P),pen(P){V=P},move(P,F,G){T=P,S=F,z=G},level:()=>pe[R],dispose(){i.removeEventListener("webglcontextlost",n),a.traverse(P=>{P.geometry?.dispose();for(let F of[P.material].flat())F&&(F.map?.dispose(),F.dispose())}),u.dispose(),r.dispose()}}}var Wi=14,Xi=(120+2*Wi)/(562+2*Wi);function Yu(i){let e=[],t=0,n=null;for(let o of i){let c=o.getTotalLength(),l=Math.max(12,Math.round(c)),u=c/l,d=Math.min(11,c*.22),p=o.getAttribute("stroke-width")!==null,f=Array.from({length:l+1},(h,w)=>{let y=o.getPointAtLength(w*u);return[y.x+Wi,y.y+Wi]});n&&(t+=26+Math.hypot(f[0][0]-n[0],f[0][1]-n[1])*.42);let g={from:t,time:[],width:[],p:f},_=.5,m=0;for(let h=0;h<=l;h++){let w=f[Math.max(0,h-4)],y=f[h],v=f[Math.min(l,h+4)],A=Math.abs(Math.atan2((y[0]-w[0])*(v[1]-y[1])-(y[1]-w[1])*(v[0]-y[0]),(y[0]-w[0])*(v[0]-y[0])+(y[1]-w[1])*(v[1]-y[1])));_=je(_,Rt(A*1.5),.15);let C=v[0]-w[0],R=v[1]-w[1],I=Math.hypot(C,R)||1,M=c<40?2.5:p?2+1.5*Math.sin(Math.PI*h/l):2.5+2.1*_+1.9*Math.max(0,R/I);m=h?je(m,M,.1):M;let T=Math.min(h,l-h)*u,S=m*je(.42,1,Rt(T/d))/2;g.width.push(S),g.time.push(t),t+=u*(p?.52:je(.72,1.75,_))}g.to=t,n=f[l],e.push(g)}for(let o of e)o.from/=t,o.to/=t,o.time=o.time.map(c=>c/t);function s(o,c,l,u){for(let d=l;d<=u;d++){let[p,f]=c.p[d],g=c.width[d];if(o.moveTo(p+g,f),o.arc(p,f,g,0,2*Math.PI),d===l)continue;let[_,m]=c.p[d-1],h=c.width[d-1],w=Math.hypot(p-_,f-m)||1,y=(f-m)/w,v=(_-p)/w;o.moveTo(_+y*h,m+v*h),o.lineTo(p+y*g,f+v*g),o.lineTo(p-y*g,f-v*g),o.lineTo(_-y*h,m-v*h),o.closePath()}}let r=e.map(()=>-1);function a(o,c,l,u){u&&(o.setTransform(1,0,0,1,0,0),o.clearRect(0,0,o.canvas.width,o.canvas.height),r.fill(-1)),o.setTransform(l,0,0,l,0,0);let d=e[0].p[0],p=0;o.beginPath();for(let f=0;f<e.length;f++){let g=e[f];if(c<=g.from){let m=e[f-1];if(m){let h=Rt((c-m.to)/(g.from-m.to)),w=m.p.at(-1),y=g.p[0];d=[je(w[0],y[0],h),je(w[1],y[1],h)],p=Math.sin(Math.PI*h)}break}let _=g.time.length-1;if(c<g.to)for(_=0;_<g.time.length-1&&g.time[_+1]<=c;)_++;_>r[f]&&(s(o,g,Math.max(0,r[f]),_),r[f]=_),d=g.p[_],p=0}return o.fill(),{x:d[0]/(562+2*Wi),y:d[1]/(562+2*Wi),lift:p}}return{draw:a,pad:Wi}}var m_=[...Ct.slice(1),jn],Zu=Ct[4]+.1,wc=Ct[4]+3,Ec=!1;function $u(i,{sets:e,reduced:t,onScene:n}){let s=ie=>i.querySelector(ie),r=s(".object"),a=s(".still"),o=s(".pool"),c=s(".desc"),l=s(".go"),u=s(".legend"),d=[...i.querySelectorAll(".name")].map(ie=>({el:ie,letters:[...ie.children]})),p=[...i.querySelectorAll("nav .fill")],f=document.querySelector(".imza"),g=f.querySelector(".hand"),_=s(".autograph"),m=_.querySelector("canvas"),h=_.querySelector("p"),w=m.getContext("2d"),y=Yu(f.querySelectorAll(".hand path[pathLength]")),v=Ec?jn-.55:Zu,A=!Ec,C=0,R=1,I=0,M=0,T=0,S=-1,O=-1,z=null,V=!1,$=!t.matches,q=!1,ce=!1,W=null,ge=0,_e=!1,Me={x:0,y:0,w:1},Ue={x:0,y:0,w:1},He=0,Xe=[],J=[];Ec=!0,A&&!t.matches&&(f.style.opacity=0);function ye(){_e||(z?.dispose(),z=null,V=!0,i.classList.remove("three"),i.classList.add("light"),ae())}function pe(){let ie=i.getBoundingClientRect(),ue=ie.width,E=ie.height,x=Math.min(ue*(ue>E?.64:.9),1080,E*.46/Xi);Me={x:(ue-x)/2,y:E*.455-x*Xi/2,w:x};let N=g.getBoundingClientRect(),H=N.width/562;Ue={x:N.left-ie.left-y.pad*H,y:N.top-ie.top-y.pad*H,w:N.width+2*y.pad*H};let te=Math.min(devicePixelRatio||1,1.6);m.width=Math.round(x*te),m.height=Math.round(x*Xi*te),m.style.width=x+"px",m.style.height=x*Xi+"px",h.style.top=Me.y+x*Xi*1.1+"px",w.fillStyle="#fff",He=0,z?.resize()}function Ne(ie,ue){d.forEach(({el:N,letters:H},te)=>{let Z=te===ie;N.hidden===Z&&(N.hidden=!Z),Z&&H.forEach((Ee,fe)=>{let Ce=ue-(ie?.3:.34)-fe*.042,P=Cn(Ce,1.75,.6);Ee.style.opacity=Rt(Ce/.09),Ee.style.transform=P>.9995&&P<1.0005&&Ce>1.6?"none":"translate3d(0,"+((1-P)*.92).toFixed(4)+"em,0) rotateX("+((1-P)*-98).toFixed(2)+"deg) rotateZ("+((1-P)*(fe%2?9:-9)).toFixed(2)+"deg)"})});let E=ie<4?Ft(Le(ue,.62,1.1)):0,x=ie===4?0:ie===3?1-Le(ue,3.95,4.2):ie?1:Le(ue,.25,.6);l.style.opacity=x,l.style.visibility=x||l.matches(":focus-visible")?"":"hidden",c.style.opacity=E,c.style.transform="translate3d(0,"+((1-E)*18).toFixed(2)+"px,0)"}function Pe(ie){let ue=O;O=ie,i.dataset.page=ie,ie<4&&(c.textContent=c.dataset["t"+ie]),r.inert=ie===4,n(ie,ue)}function Fe(ie,ue){let E=ie===3?1-Le(ue,3.86,4.1):ie===4&&ue<4?0:1;f.style.opacity=E;let x=ie===4&&ue<4.02;if(_.hidden===x&&(_.hidden=!x),ie!==4){z?.pen(null);return}let N=Le(ue,.22,2.62),H=je(N,yt(N),.22),te=yt(Le(ue,3.28,4));x&&H!==He&&(y.tip=y.draw(w,H,m.width/590,!He||H<He),He=H);let Z=y.tip||{x:0,y:0,lift:0},Ee=je(Me.w,Ue.w,te),fe=je(Me.x,Ue.x,te),Ce=je(Me.y,Ue.y,te)-xn(te)*Me.w*.03,P=1.045-.045*Ft(Le(ue,.2,2.9)),F=te?1:P,G=fe+Ee*(1-F)/2,ee=Ce+Ee*Xi*(1-F)/2,de=Ee*F;if(x){m.style.transform="translate3d("+G.toFixed(2)+"px,"+ee.toFixed(2)+"px,0) scale("+(de/Me.w).toFixed(5)+")";let re=Le(ue,2.5,2.95),we=Le(ue,3.2,3.42);h.style.opacity=re*(1-we),h.style.letterSpacing=je(.16,-.012,Ft(re))+"em"}z?.pen({x:G+Z.x*de,y:ee+(Z.y-Z.lift*.05)*de,r:de/590*je(5.4,3.4,te)*(1+Z.lift*.5),on:Le(ue,.06,.24)})}let tt=[[2.3,3,4.95],[.28,.55,4.55],[.5,1,4.2],[0,.35,3.95],[9,9,9]];function ke(ie,ue){let[E,x,N]=tt[ie],H=Le(ue,E,x)*(1-Le(ue,N,N+.3));o.style.opacity=H,o.style.transform="rotate(-1deg) scaleX("+je(.5,1,H).toFixed(3)+")"}function D(ie,ue){if(ie===4){a.style.opacity=0;return}let E=Cn(ue-.15,1.2,.68);a.style.opacity=Le(ue,.1,.35),a.style.transform="perspective(1000px) translate3d("+((1-E)*22).toFixed(2)+"%,"+(Math.sin(C*1.6)*.8).toFixed(2)+"%,0) rotateY("+((1-E)*-42+Math.sin(C*.72)*3).toFixed(2)+"deg)"}function se(ie){let ue=Os(v),E=v-Ct[ue];return ue!==O&&Pe(ue),Ne(ue,E),Fe(ue,E),ke(ue,E),p.forEach((x,N)=>{x.style.transform="scaleX("+(N===ue?Le(E,0,m_[ue]-Ct[ue]).toFixed(4):0)+")"}),V?z?z.draw(v,ue,C,ie):(D(ue,E),!0):!0}function Q(ie){if(T=0,_e||!i.isConnected)return;let ue=M?ie-M:16,E=Math.min(ue,64);if(M=ie,document.hidden||q){M=0;return}let x=E/1e3,N=Os(v),[H,te]=kr[N],Z=ce&&v-Ct[N]>=H&&v-Ct[N]<=te;R+=(($&&!Z?1:0)-R)*(1-Math.exp(-x*9)),R<.004&&(R=0);let Ee=R*x*(A?1.5:1)+I*x;if(I*=Math.exp(-x*5),Math.abs(I)<.02&&(I=0),W){W.t+=x;let P=Rt(W.t/W.len);v=Vr(je(W.from,W.to,yt(P))),Ee=0,P===1&&(W=null)}else!V&&v>=Ct[4]?v=v<wc?Math.min(v+Ee,wc):v:V&&(v=Vr(v+Ee));(!t.matches||$)&&(C+=x);let fe=Os(v);if(fe!==S){if(z&&Xe.length>25){let P=Xe.sort((F,G)=>F-G)[Xe.length>>1];if(!z.tune(P)){ye();return}}Xe.length=0,S=fe,fe!==4&&(A=!1)}else V&&ue<250&&Xe.push(ue);let Ce=se(E);$||W||I||R||Ce||ie<ge?ae():M=0}function ae(){!T&&!_e&&(T=requestAnimationFrame(Q))}function j(){ge=performance.now()+900,ae()}function xe(){pe(),t.matches&&(v=Ct[0]+kr[0][0]+.2);try{z=qu(s(".stage"),r,e,ye)}catch(x){console.warn("3B g\xF6r\xFCn\xFCm ba\u015Flat\u0131lamad\u0131.",x)}if(!z)return ye();(!A||t.matches)&&ae();let ie=z.warm(),ue=performance.now(),E=!1;(function x(){if(_e||!z)return;if(E&&v>=Zu&&v<wc&&(R||q))return requestAnimationFrame(x);let N=performance.now(),{done:H,value:te}=ie.next();J.push(Math.round(performance.now()-N)),te==="compiling"&&ae(),te==="draw"&&(E=!0),H?(J.push("toplam "+Math.round(performance.now()-ue)),V=!0,i.classList.add("three"),ae()):requestAnimationFrame(x)})()}let le=new ResizeObserver(()=>{(V||z)&&(pe(),j())});le.observe(i);let ve=()=>{M=0,document.hidden||ae()};return document.addEventListener("visibilitychange",ve),requestAnimationFrame(()=>requestAnimationFrame(()=>{_e||xe()})),{get scene(){return O<0?0:O},get playing(){return $},get time(){return v},set time(ie){v=Vr(ie),j()},play(ie){$=ie,j()},sleep(ie){q=ie,M=0,ie||j()},hold(ie){ce=ie,j()},push(ie){W||!V||(I=Rt(I+ie,-15,15),j())},jump(ie){if(!V)return;let ue=Os(v),E=(ue+ie+5)%5,x=Ct[E]+kr[E][0]+.15;ie>0&&x<v&&(x+=jn),ie<0&&x>v&&(x-=jn),I=0,W={from:v,to:x,t:0,len:Rt(Math.abs(x-v)*.24,.75,1.25)},j()},move(ie,ue,E){z?.move(ie,ue,E),j()},keyAt(ie,ue){if(!z||O)return-1;let E=i.getBoundingClientRect();return z.keyAt(ie-E.left,ue-E.top)},point(ie){z?.point(ie)},press(ie){z?.press(ie),j()},stats:()=>({slices:J,time:v,scene:O,level:z?.level(),rate:R}),end(){_e=!0,cancelAnimationFrame(T),le.disconnect(),document.removeEventListener("visibilitychange",ve),f.style.opacity="",z?.dispose(),z=null}}}var Ho=matchMedia("(prefers-reduced-motion: reduce)"),qi=i=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${i}"/></svg>`,g_=qi("M9 5v14M15 5v14"),__=qi("M8 5.2v13.6L19 12z"),Ku=qi("M5 19 19 5M6 5h13v13"),x_=qi("M5 5l14 14M5 19 19 5"),Qu=qi("M3 9h4l5-4v14l-5-4H3zM15.5 8.6a5 5 0 0 1 0 6.8M18 5a9.2 9.2 0 0 1 0 14"),ju=qi("M3 9h4l5-4v14l-5-4H3zM16 9l6 6M16 15l6-6");function ed(){return'<button type="button" class="speaker" title="'+(cn()?"Sesi kapat":"Sesi a\xE7")+'" aria-label="Ses efektleri" aria-pressed="'+cn()+'">'+(cn()?Qu:ju)+"</button>"}var Go=[["Modeller","\xD6rnek verilerle OLS, ARDL veya VECM \xE7al\u0131\u015Ft\u0131r.","Model se\xE7"],["Veri setleri","Alt\u0131 \xF6rnekten birini se\xE7ip kendi denklemini kur.","Veri se\xE7"],["Dosya a\xE7","Excel veya CSV dosyan\u0131 buraya b\u0131rak. En fazla 10 MB.","Dosya se\xE7"],["K\u0131lavuz","EViews\u2019te kulland\u0131\u011F\u0131n i\u015Flemleri burada ad\u0131m ad\u0131m bul.","K\u0131lavuzu a\xE7"]],td=[["ilk-model","OLS","T\xFCketim, gelir ve faiz","\u03B2","#4383ff"],["ilk-ardl","ARDL","K\u0131sa ve uzun d\xF6nem","\u03A3","#ff7436"],["ilk-vecm","VECM","Hata d\xFCzeltme","\u0394","#8552fa"]],Ac=[["tuketim","T\xFCketim","60 \xE7eyrek","M3 5h3l3 12h10l2-9H7M10 20h.1M18 20h.1","#fb7331"],["talep","Talep","60 \xE7eyrek","M4 4h8l9 9-8 8-9-9zM8 8h.1","#556dff"],["pwt","T\xFCrkiye","1950\u20132023","M2 9l10-6 10 6H2zm4 3v6m6-6v6m6-6v6M3 21h18","#f64660"],["mroz","Emek arz\u0131","753 g\xF6zlem","M8 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8m-6 9v-1a6 5 0 0 1 12 0v1m2-16a4 4 0 0 1 0 7m1 3q5 1 5 6","#8052ea"],["grunfeld","Yat\u0131r\u0131m","10 firma","M3 8h18v12H3zM8 8V4h8v4M3 12q9 4 18 0M12 13v3","#0e9d9d"],["getiri","Hisse getirisi","600 ay","M10 15h4a3 3 0 1 0 0-6h-4a2 2 0 0 1 0-4h5M12 2v16M5 3q-7 8 0 15m14-15q7 8 0 15M6 21h12","#1378de"]];function nd(i){return`<span class="gem" aria-hidden="true" style="--tone:${i[4]}">${i[3].length===1?i[3]:qi(i[3])}</span>`}function v_(i){return i>1?"":`<span class="pocket p${i}">${(i?Ac:td).map(nd).join("")}</span>`}function Ju(i){let e=(i?Ac:td).map((t,n)=>`<button type="button" ${n?"":"autofocus"} class="app-item" data-e="${i?"ornek":t[0]}" ${i?'data-ornek="'+t[0]+'"':""}><span class="emblem">${nd(t)}</span><span class="caption"><b>${t[1]}</b><small>${t[2]}</small></span></button>`).join("");return`<dialog class="kit" aria-labelledby="folder${i}" id="apps${i}"><section class="box"><div class="sheet" aria-hidden="true"></div>
 <header>${ed()}<h2 id="folder${i}">${i?"Veri setleri":"Model se\xE7"}</h2><button class="dismiss" aria-label="Kapat">${x_}</button></header>
 <div class="tiles">${e}</div><p role="status" class="note"></p></section></dialog>`}var y_=i=>[...i].map(e=>e===" "?'<span class="gap"> </span>':"<span>"+e+"</span>").join(""),id=i=>`${v_(i)}<span>${Go[i][2]}</span>${Ku}`;function M_(i,e){return`<div class="giris gallery" id="birak" data-page="4">
 <header class="mast">
 <div class="word"><svg viewBox="0 0 36 32" fill="currentColor" aria-hidden="true"><path d="M8 2h27l-5 7H3zM5 12.5h25l-5 7H0zM4 23h20l-5 7H0z"/></svg>Ekonometri</div>
 <nav aria-label="H\u0131zl\u0131 eri\u015Fim">${Go.map((t,n)=>`<button type="button" data-jump="${n}">${t[0]}${n===3?Ku:""}<i class="fill"></i></button>`).join("")}</nav>
 </header>
 <div class="feature">
 <button class="object" tabindex="-1" aria-label="Modelleri a\xE7" type="button"><span class="pool"></span><span class="still" aria-hidden="true"></span></button>
 <div class="legend"><h1 class="gizli">Ekonometri</h1>
 <div class="mask" aria-hidden="true">${Go.map(t=>`<div class="name" hidden>${y_(t[0])}</div>`).join("")}</div>
 <p class="desc" ${Go.map((t,n)=>`data-t${n}="${t[1]}"`).join(" ")}></p>
 <button type="button" class="go">${id(0)}</button>
 <input type="file" id="dosya" hidden accept=".xlsx,.xlsm,.csv" aria-label="Dosya se\xE7">
 </div>
 </div>
 <canvas class="stage" aria-hidden="true"></canvas>
 <div class="autograph" aria-hidden="true" hidden><canvas></canvas><p>startup builder and developer</p></div>
 <div class="basement"><div class="message"><p class="alt" role="status"></p>${i?`<p class="oops" role="alert">${i} <a target="_blank" href="${e}#veri" rel="noopener">Aktar\u0131m k\u0131lavuzu</a></p>`:""}</div>
 <div class="advance">${ed()}<button type="button" class="flow"></button></div></div>
 <div class="droptext">Dosyan\u0131 buraya b\u0131rak</div>${Ju(0)}${Ju(1)}</div>`}function S_(i,e){let t=new AbortController,n=(S,O,z,V)=>S.addEventListener(O,z,{signal:t.signal,...V}),s=S=>i.querySelector(S),r=s(".object"),a=s(".go"),o=s(".flow"),c=!1,l=null,u=!1,d=!1,p,f=!1,g=!1,_=()=>{let S=s(".alt").textContent;for(let O of i.querySelectorAll(".note"))O.textContent=S},m=new MutationObserver(_);m.observe(s(".alt"),{childList:!0}),_();let h=0,w=$u(i,{sets:Ac,reduced:Ho,onScene(S,O){S!==4&&(r.setAttribute("aria-label",["Modelleri a\xE7","Veri setlerini a\xE7","Disketten dosya se\xE7","Ders k\u0131lavuzunu a\xE7"][S]),h!==S&&(h=S,a.innerHTML=id(S),O>=0&&!Ho.matches&&a.animate([{transform:"scale(.94)"},{transform:"scale(1.02)",offset:.55},{transform:"none"}],{duration:340,easing:"ease-out"})))}});i.film=w;function y(){let S=w.playing;o.innerHTML=S?g_:__,o.title=S?"Ak\u0131\u015F\u0131 durdur":"Ak\u0131\u015F\u0131 ba\u015Flat",o.setAttribute("aria-label",o.title)}y();let v=()=>w.hold(f||g||a.matches(":focus-visible"));function A(S){An("scene"),w.jump(S)}let C,R;function I(){Vc(!cn());for(let S of i.querySelectorAll(".speaker"))S.setAttribute("aria-pressed",String(cn())),S.title=cn()?"Sesi kapat":"Sesi a\xE7",S.innerHTML=cn()?Qu:ju;cn()&&An("toggle")}async function M(S){if(!(c||!S.open)){c=!0,An("close");try{await R?.close()}finally{t.signal.aborted||(S.close(),R?.dispose(),R=null,C?.focus({preventScroll:!0}),w.sleep(!1)),c=!1}}}function T(S,O,z){if(z===2)return An("select"),s("#dosya").click();if(z===3){An("paper"),window.open(e,"_blank","noopener");return}let V=s("#apps"+z);c||s("dialog[open]")||(C=S===r?a:S,w.sleep(!0),An("open"),V.showModal(),R=Nc(V,S,O,Ho,!1))}n(window,"resize",()=>{c||(R?.dispose(),R=null)}),n(i,"pointerdown",S=>{i.classList.add("by-pointer"),S.target.closest("button")&&zc()}),n(i,"click",S=>{let O=S.target.closest("button");if(S.target.matches("dialog"))return M(S.target);if(O){if(O.matches(".speaker"))return I();if(O===o)return w.play(!w.playing),An("toggle"),y();if(O.matches(".app-item")){if(c){S.stopPropagation();return}An("select")}if(O.matches(".dismiss"))return M(O.closest("dialog"));if(O.matches("[data-jump]")&&T(O,S,Number(O.dataset.jump)),O===a&&T(O,S,h),O===r){let z=h;clearTimeout(p),u||(d?p=setTimeout(()=>T(O,S,z),130):T(O,S,z)),u=!1,d=!1}}});for(let S of i.querySelectorAll("dialog"))n(S,"cancel",O=>{O.preventDefault(),M(S)});return n(window,"keydown",S=>{i.classList.remove("by-pointer"),!(S.metaKey||S.ctrlKey||S.altKey||s("dialog[open]")||S.repeat)&&(S.key==="ArrowLeft"||S.key==="ArrowRight"?(S.preventDefault(),A(S.key==="ArrowLeft"?-1:1)):S.key===" "&&!S.target.closest?.("button,a,input")&&(S.preventDefault(),w.play(!w.playing),y()))}),n(i,"wheel",S=>{if(s("dialog[open]")||S.ctrlKey||document.documentElement.scrollHeight>innerHeight+4)return;let O=(Math.abs(S.deltaY)>Math.abs(S.deltaX)?S.deltaY:S.deltaX)*(S.deltaMode===1?18:1);w.push(Math.max(-160,Math.min(160,O))*.024)},{passive:!0}),n(r,"pointerdown",S=>{if(u=!1,d=!1,w.scene)return;let O=w.keyAt(S.clientX,S.clientY);O>=0&&(d=!0,w.press(O),An("press"))}),n(i,"pointerdown",S=>{l=S.pointerType==="mouse"||S.target.closest("dialog")?null:[S.clientX,S.clientY]}),n(i,"pointercancel",()=>{l=null,d=!1,w.press(-1)}),n(i,"pointerup",S=>{w.press(-1),l&&Math.abs(S.clientX-l[0])>44&&Math.abs(S.clientX-l[0])>Math.abs(S.clientY-l[1])&&(u=!0,setTimeout(()=>u=!1,240),A(S.clientX<l[0]?1:-1)),l=null}),n(i,"pointermove",S=>{if(S.pointerType!=="mouse"||Ho.matches||s("dialog[open]"))return;g=!!S.target.closest(".object"),f=!!S.target.closest(".go");let O=(g?r:i).getBoundingClientRect(),z=$=>Math.min(1,Math.max(-1,$)),V=g?1:.35;w.move(z((S.clientX-O.left)/O.width*2-1)*V,z((S.clientY-O.top)/O.height*2-1)*V,g),w.point(g?w.keyAt(S.clientX,S.clientY):-1),v()}),n(i,"pointerleave",()=>{g=f=!1,w.point(-1),w.move(0,0,!1),v()}),n(a,"focus",v),n(a,"blur",v),n(i,"dragleave",S=>{S.relatedTarget&&i.contains(S.relatedTarget)&&S.stopPropagation()}),()=>{clearTimeout(p),R?.dispose(),m.disconnect(),t.abort(),w.end()}}return md(b_);})();
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */

const HIZLI_ORNEKLER = {"/api/ornek/tuketim":{"veri":{"ad":"Tüketim fonksiyonu","sutunlar":[{"ad":"DATE","tur":"metin","eksik":0,"rol":"donem"},{"ad":"TUKETIM","tur":"sayı","eksik":0,"rol":"degisken","dolu":60,"ort":91.51128166666668,"enaz":65.6875,"encok":119.5584},{"ad":"GELIR","tur":"sayı","eksik":0,"rol":"degisken","dolu":60,"ort":133.2532566666667,"enaz":99.5387,"encok":176.9046},{"ad":"FAIZ","tur":"sayı","eksik":0,"rol":"degisken","dolu":60,"ort":12.282891666666668,"enaz":6.5676,"encok":17.7877}],"satir_sayisi":60,"yapi":"zaman","panel":null,"yapi_neden":"DATE sütunu dönem gibi görünüyor, zaman serisi seçildi.","aralik":["2010Q1","2024Q4"],"veri_turu":"zaman","orneklem_metin":"2010Q1 2024Q4","filtreler":[],"toplam":60,"secili":60,"onizleme":[["2010Q1",72.174,105.0716,11.5574],["2010Q2",68.0983,99.5387,10.1858],["2010Q3",72.7923,101.9804,12.8207],["2010Q4",69.3057,104.0586,15.4333],["2011Q1",68.9663,101.4324,13.3677],["2011Q2",74.8888,104.7775,13.1683],["2011Q3",74.3657,105.7499,13.1807],["2011Q4",70.392,101.4789,13.6931],["2012Q1",77.8173,110.7957,14.8915],["2012Q2",75.8134,110.5533,14.0886],["2012Q3",66.6444,107.8941,17.5053],["2012Q4",71.4713,110.2838,15.5205]],"sayfalar":["Veri"],"sayfa":"Veri","sayiya_cevrilen":{},"belirsiz":{},"ayirici":{},"ornek":true,"not":"Sentetik örnek veri, 60 çeyrek. Tüketim, gelir ve faizle LS veya ARDL tahmin et."},"tablo":{"etiketler":["2010Q1","2010Q2","2010Q3","2010Q4","2011Q1","2011Q2","2011Q3","2011Q4","2012Q1","2012Q2","2012Q3","2012Q4","2013Q1","2013Q2","2013Q3","2013Q4","2014Q1","2014Q2","2014Q3","2014Q4","2015Q1","2015Q2","2015Q3","2015Q4","2016Q1","2016Q2","2016Q3","2016Q4","2017Q1","2017Q2","2017Q3","2017Q4","2018Q1","2018Q2","2018Q3","2018Q4","2019Q1","2019Q2","2019Q3","2019Q4","2020Q1","2020Q2","2020Q3","2020Q4","2021Q1","2021Q2","2021Q3","2021Q4","2022Q1","2022Q2","2022Q3","2022Q4","2023Q1","2023Q2","2023Q3","2023Q4","2024Q1","2024Q2","2024Q3","2024Q4"],"toplam_satir":60,"adlar":["TUKETIM","GELIR","FAIZ"],"degerler":{"TUKETIM":[72.174,68.0983,72.7923,69.3057,68.9663,74.8888,74.3657,70.392,77.8173,75.8134,66.6444,71.4713,72.2996,72.5698,68.1061,65.6875,77.6174,71.4442,71.5132,80.291,80.3369,82.9599,79.5874,85.1661,80.7662,82.6388,86.6757,79.8597,89.8679,84.3266,91.3462,88.9533,91.9879,101.349,99.6305,105.3425,89.2301,106.8505,111.8949,107.8711,104.0665,106.5898,114.7101,101.7809,105.9038,110.3274,105.5552,116.7551,104.6147,107.4476,112.7014,113.062,111.1641,116.8129,111.3484,112.894,115.7447,119.287,111.4534,119.5584],"GELIR":[105.0716,99.5387,101.9804,104.0586,101.4324,104.7775,105.7499,101.4789,110.7957,110.5533,107.8941,110.2838,113.352,112.0995,113.2125,110.6482,117.7487,117.5439,119.093,114.7977,125.4474,122.0868,121.6015,129.9999,124.937,121.8925,126.2112,121.7554,132.9732,129.7914,130.0405,136.7243,129.8041,137.6257,131.1,136.5926,136.2643,145.573,147.8078,142.8558,147.7134,146.0111,149.6277,147.0504,145.5823,146.7095,154.6928,161.7243,157.2412,156.3243,165.113,161.5815,162.6805,164.6547,165.0348,166.0529,164.2403,171.6286,171.4327,176.9046],"FAIZ":[11.5574,10.1858,12.8207,15.4333,13.3677,13.1683,13.1807,13.6931,14.8915,14.0886,17.5053,15.5205,16.0872,17.7243,17.7877,15.6578,16.1858,16.4905,15.1474,12.968,15.5665,15.4942,14.5256,12.4964,12.9244,11.9894,11.8676,13.3092,13.1176,11.6247,11.0357,10.7679,9.5486,9.1142,8.0775,8.5436,11.095,9.2491,7.6723,7.4482,6.9648,8.4954,8.6155,6.5676,9.0886,8.0765,10.7724,9.5903,11.8416,9.64,10.2791,11.4388,12.8133,12.6989,11.0129,13.179,13.4391,13.3306,13.4748,16.725]},"istat":{"TUKETIM":{"ortalama":91.51128166666668,"ortanca":89.0917,"en_buyuk":119.5584,"en_kucuk":65.6875,"std":17.497855110119726,"carpiklik":0.09843300958397572,"basiklik":1.4758258699416407,"jb":5.904657520605482,"jb_p":0.052217961131231005,"toplam":5490.6769,"kare_sapma":18064.321073829837,"gozlem":60},"GELIR":{"ortalama":133.2532566666667,"ortanca":130.0202,"en_buyuk":176.9046,"en_kucuk":99.5387,"std":22.046301221903505,"carpiklik":0.2368085381729351,"basiklik":1.8562088103454797,"jb":3.831428551344281,"jb_p":0.14723662747685498,"toplam":7995.1954000000005,"kare_sapma":28676.32445644733,"gozlem":60},"FAIZ":{"ortalama":12.282891666666668,"ortanca":12.7561,"en_buyuk":17.7877,"en_kucuk":6.5676,"std":2.902196304629882,"carpiklik":-0.030814759009422286,"basiklik":2.1822449304068194,"jb":1.6813038783414567,"jb_p":0.43142916615232085,"toplam":736.9735000000001,"kare_sapma":496.9418600458333,"gozlem":60}},"ortak_istat":{"TUKETIM":{"ortalama":91.51128166666668,"ortanca":89.0917,"en_buyuk":119.5584,"en_kucuk":65.6875,"std":17.497855110119726,"carpiklik":0.09843300958397572,"basiklik":1.4758258699416407,"jb":5.904657520605482,"jb_p":0.052217961131231005,"toplam":5490.6769,"kare_sapma":18064.321073829837,"gozlem":60},"GELIR":{"ortalama":133.2532566666667,"ortanca":130.0202,"en_buyuk":176.9046,"en_kucuk":99.5387,"std":22.046301221903505,"carpiklik":0.2368085381729351,"basiklik":1.8562088103454797,"jb":3.831428551344281,"jb_p":0.14723662747685498,"toplam":7995.1954000000005,"kare_sapma":28676.32445644733,"gozlem":60},"FAIZ":{"ortalama":12.282891666666668,"ortanca":12.7561,"en_buyuk":17.7877,"en_kucuk":6.5676,"std":2.902196304629882,"carpiklik":-0.030814759009422286,"basiklik":2.1822449304068194,"jb":1.6813038783414567,"jb_p":0.43142916615232085,"toplam":736.9735000000001,"kare_sapma":496.9418600458333,"gozlem":60}},"ortak_gozlem":60,"korelasyon":[[1.0,0.9559281113882708,-0.5875039082145536],[0.9559281113882708,1.0,-0.4149850660054534],[-0.5875039082145536,-0.4149850660054534,1.0]],"orneklem_metin":"2010Q1 2024Q4"},"modeller":{"ls":{"ayar":{"spec":"tuketim c gelir faiz","yontem":"ls","kovaryans":"ols","orneklem":"","bg_gecikme":2,"arch_gecikme":1,"reset_terim":1},"sonuc":{"bagimli":"TUKETIM","x":["GELIR","FAIZ"],"yontem":"En küçük kareler (OLS)","kovaryans":"ols","kovaryans_ad":"Sıradan standart hatalar","veri_turu":"zaman","nw_bant":3,"orneklem":["2010Q1","2024Q4"],"gozlem":60,"cikarilan":0,"denklem":"TUKETIM = C + GELIR + FAIZ","ozet":{"r2":0.9577804991226707,"r2_duz":0.9562991131269749,"ser":3.6578841056356195,"ssr":762.6666194249168,"ll":-161.41060518227906,"f":646.5435085153676,"f_p":6.716193497486036e-40,"f_ad":"F-statistic","wald_f":null,"wald_f_p":null,"ort_y":91.51128166666668,"sd_y":17.497855110119726,"aic":5.480353506075968,"sc":5.585070734187073,"hq":5.521314170718863,"dw":2.0754316581834864},"katsayilar":[{"ad":"C","katsayi":17.59782800566747,"se":4.577707984274765,"t":3.84424433933294,"p":0.00030692496748106816,"alt":8.431125884436593,"ust":26.764530126898347,"kat_var":20.955410389292933,"vif":null,"vif_merkezsiz":93.9696345769298},{"ad":"GELIR","katsayi":0.6827868346065753,"se":0.023741534972175186,"t":28.759169759107568,"p":1.2686734119381097e-35,"alt":0.635245230874245,"ust":0.7303284383389056,"kat_var":0.0005636604828350174,"vif":1.2080396561355244,"vif_merkezsiz":46.08925612168578},{"ad":"FAIZ","katsayi":-1.3897473105438582,"se":0.18035066429928548,"t":-7.705806440710538,"p":2.12015668662467e-10,"alt":-1.750893286363365,"ust":-1.0286013347243514,"kat_var":0.03252636211319356,"vif":1.2080396561355247,"vif_merkezsiz":23.213380667734604}],"testler":[{"kod":"bg","konu":"Seri korelasyon","ad":"Breusch-Godfrey LM, 2 gecikme","istatistik":"Obs*R-squared","deger":0.20738352425599738,"p":0.9015031320064465,"dagilim":"Ki-kare(2)","ikinci":{"istatistik":"F-statistic","deger":0.09538045419627623,"p":0.9091770513287317,"dagilim":"F(2, 55)"},"durum":"geçti","ek":{"denklem":{"gozlem":60,"katsayilar":[{"ad":"C","katsayi":0.047724773856448625,"se":4.6574448146465555,"t":0.010246986439080409,"p":0.9918613096094188},{"ad":"GELIR","katsayi":-0.00038645776936758114,"se":0.024152487170760663,"t":-0.01600074421467584,"p":0.9872917011593909},{"ad":"FAIZ","katsayi":-1.139522223921527e-05,"se":0.18350824044609418,"t":-6.209651518381069e-05,"p":0.9999506788342902},{"ad":"RESID(-1)","katsayi":-0.05349536689343527,"se":0.13657668425198416,"t":-0.3916874039403113,"p":0.6968027242419323},{"ad":"RESID(-2)","katsayi":-0.028145307154684364,"se":0.1384241967780418,"t":-0.20332649789410986,"p":0.8396302368563573}],"ozet":{"r2":0.0034563920709332896,"r2_duz":-0.06901950668754431,"ser":3.71735620757248,"ssr":760.0305445687709,"ll":-161.3067338064625,"f":0.04769022709813573,"f_p":0.995595040989134,"ort_y":-9.450218385609333e-14,"sd_y":3.5953515643965552,"aic":5.54355779354875,"sc":5.718086507067258,"hq":5.611825567953575,"dw":1.9630424367922568},"bagimli":"RESID","not":"Presample missing value lagged residuals set to zero."}}},{"kod":"bpg","konu":"Değişen varyans","ad":"Breusch-Pagan-Godfrey","istatistik":"Obs*R-squared","deger":3.9063601831915884,"p":0.14182234565277596,"dagilim":"Ki-kare(2)","ikinci":{"istatistik":"F-statistic","deger":1.984739545954726,"p":0.14680051442589806,"dagilim":"F(2, 57)"},"durum":"geçti","ek":{"denklem":{"gozlem":60,"katsayilar":[{"ad":"C","katsayi":19.397942469485283,"se":16.466228916894835,"t":1.178044017691411,"p":0.2436740520799148},{"ad":"GELIR","katsayi":0.042451107288495146,"se":0.08539940752735362,"t":0.4970890140531474,"p":0.6210382873720758},{"ad":"FAIZ","katsayi":-1.004940919126784,"se":0.648729742890441,"t":-1.5490902492758076,"p":0.12689491460106936}],"ozet":{"r2":0.06510600305319314,"r2_duz":0.03230270491470866,"ser":13.157579566406001,"ssr":9867.948302639368,"ll":-238.21739228800098,"f":1.984739545954726,"f_p":0.14680051442589806,"ort_y":12.711110323748613,"sd_y":13.375383451005714,"aic":8.040579742933366,"sc":8.145296971044472,"hq":8.081540407576261,"dw":2.159738892900732},"bagimli":"RESID^2"},"olcekli":{"deger":2.126613452420287,"p":0.3453120678851244,"df":2}}},{"kod":"white","konu":"Değişen varyans","ad":"White (çapraz terimli)","istatistik":"Obs*R-squared","deger":6.2458922805385075,"p":0.28302250386459826,"dagilim":"Ki-kare(5)","ikinci":{"istatistik":"F-statistic","deger":1.2548926861898926,"p":0.2968408746817745,"dagilim":"F(5, 54)"},"durum":"geçti","ek":{"denklem":{"gozlem":60,"katsayilar":[{"ad":"C","katsayi":51.99888719706166,"se":120.97510753593782,"t":0.42983129551353744,"p":0.6690287760383343},{"ad":"GELIR","katsayi":0.5452802632241709,"se":1.2875398325021759,"t":0.4235055486900825,"p":0.6736085669968606},{"ad":"GELIR^2","katsayi":-0.003349183568659936,"se":0.0047060618752635995,"t":-0.711674359035566,"p":0.4797297521681748},{"ad":"GELIR*FAIZ","katsayi":0.03255472699942081,"se":0.043308220483190885,"t":0.7516985606013573,"p":0.45549622844864324},{"ad":"FAIZ","katsayi":-12.102371367960325,"se":9.509257485555331,"t":-1.2726936236971145,"p":0.20857929838691486},{"ad":"FAIZ^2","katsayi":0.2848898427815042,"se":0.21776517628274739,"t":1.3082433456284204,"p":0.19633220740152776}],"ozet":{"r2":0.10409820467564179,"r2_duz":0.02114433473820132,"ser":13.233221161822744,"ssr":9456.379685156517,"ll":-236.93932187569806,"f":1.2548926861898926,"f_p":0.2968408746817745,"ort_y":12.711110323748613,"sd_y":13.375383451005714,"aic":8.097977395856601,"sc":8.307411852078811,"hq":8.179898725142392,"dw":2.2630530621232268},"bagimli":"RESID^2"},"olcekli":{"deger":3.400249317334845,"p":0.6385319517695323,"df":5}}},{"kod":"arch","konu":"Koşullu varyans","ad":"ARCH LM, 1 gecikme","istatistik":"Obs*R-squared","deger":0.051130333700665775,"p":0.8211079532751573,"dagilim":"Ki-kare(1)","ikinci":{"istatistik":"F-statistic","deger":0.04943994749069987,"p":0.8248354872538075,"dagilim":"F(1, 57)"},"durum":"geçti","ek":{"denklem":{"gozlem":59,"katsayilar":[{"ad":"C","katsayi":13.275174853560125,"se":2.4194897830319753,"t":5.4867662375182205,"p":9.796453061623512e-07},{"ad":"RESID^2(-1)","katsayi":-0.029315578421529678,"se":0.13184372575420458,"t":-0.22235095567750052,"p":0.8248354872538112}],"ozet":{"r2":0.0008666158254350131,"r2_duz":-0.01666204003727656,"ser":13.515282059027001,"ssr":10411.782400698257,"ll":-236.3254731903687,"f":0.04943994749069987,"f_p":0.8248354872538075,"ort_y":12.905914892524736,"sd_y":13.404073777547293,"aic":8.078829599673515,"sc":8.149254597772014,"hq":8.1063206666922,"dw":2.0001831102084022},"bagimli":"RESID^2","ornek_bas":"2010Q2","ornek_son":"2024Q4"}}},{"kod":"jb","konu":"Normallik","ad":"Jarque-Bera","istatistik":"Jarque-Bera","deger":2.491214746382154,"p":0.2877660736428225,"dagilim":"Ki-kare(2)","ikinci":null,"durum":"geçti","ek":{"skewness":-0.23379406438995562,"kurtosis":2.088795376100084}},{"kod":"reset","konu":"Model kurulumu","ad":"Ramsey RESET, 1 uydurulan terim","istatistik":"F-statistic","deger":2.064585084505798,"p":0.15631979215848577,"dagilim":"F(1, 56)","ikinci":{"istatistik":"Likelihood ratio","deger":2.172254173784653,"p":0.14052012324437713,"dagilim":"Ki-kare(1)"},"durum":"geçti","ek":{"denklem":{"gozlem":60,"katsayilar":[{"ad":"C","katsayi":39.10450590886425,"se":15.639858509117998,"t":2.500310721229762,"p":0.015362870167032437},{"ad":"GELIR","katsayi":0.19179174106053987,"se":0.3425210965548274,"t":0.5599413962807974,"p":0.5777524921991544},{"ad":"FAIZ","katsayi":-0.5288248094112309,"se":0.6252445423863724,"t":-0.8457887651331812,"p":0.4012701652062868},{"ad":"FITTED^2","katsayi":0.0038493187464996594,"se":0.0026789677284423867,"t":1.4368664115031133,"p":0.15631979215848305}],"ozet":{"r2":0.9592816852873485,"r2_duz":0.9571003469991707,"ser":3.6241962423081455,"ssr":735.5487105545869,"ll":-160.3244780953867,"f":439.76749983548416,"f_p":7.033751387442252e-39,"ort_y":91.51128166666668,"sd_y":17.497855110119726,"aic":5.477482603179557,"sc":5.617105573994364,"hq":5.5320968227034175,"dw":2.205105410954583}},"reset":{"t":1.4368664115031133,"t_p":0.15631979215848305,"df_t":56,"test_ssr":27.11790887032987,"kisitli_ssr":762.6666194249168,"serbest_ssr":735.5487105545869,"df_test":1,"df_kisitli":57,"df_serbest":56,"kisitli_ll":-161.41060518227906,"serbest_ll":-160.3244780953867}}},{"kod":"chow","konu":"Yapısal kırılma","ad":"Chow kırılma noktası, 2017Q3","istatistik":"F-statistic","deger":1.6408347186555812,"p":0.19073240949874928,"dagilim":"F(3, 54)","ikinci":{"istatistik":"Likelihood ratio","deger":5.234342704613529,"p":0.1554199815567812,"dagilim":"Ki-kare(3)"},"durum":"geçti","ek":{"nokta":30,"not":null,"wald":{"deger":4.9225041559667435,"p":0.1775605214057274,"df":3}}}],"test_ayar":{"bg":2,"arch":1,"reset":1},"seri":{"etiket":["2010Q1","2010Q2","2010Q3","2010Q4","2011Q1","2011Q2","2011Q3","2011Q4","2012Q1","2012Q2","2012Q3","2012Q4","2013Q1","2013Q2","2013Q3","2013Q4","2014Q1","2014Q2","2014Q3","2014Q4","2015Q1","2015Q2","2015Q3","2015Q4","2016Q1","2016Q2","2016Q3","2016Q4","2017Q1","2017Q2","2017Q3","2017Q4","2018Q1","2018Q2","2018Q3","2018Q4","2019Q1","2019Q2","2019Q3","2019Q4","2020Q1","2020Q2","2020Q3","2020Q4","2021Q1","2021Q2","2021Q3","2021Q4","2022Q1","2022Q2","2022Q3","2022Q4","2023Q1","2023Q2","2023Q3","2023Q4","2024Q1","2024Q2","2024Q3","2024Q4"],"gercek":[72.174,68.0983,72.7923,69.3057,68.9663,74.8888,74.3657,70.392,77.8173,75.8134,66.6444,71.4713,72.2996,72.5698,68.1061,65.6875,77.6174,71.4442,71.5132,80.291,80.3369,82.9599,79.5874,85.1661,80.7662,82.6388,86.6757,79.8597,89.8679,84.3266,91.3462,88.9533,91.9879,101.349,99.6305,105.3425,89.2301,106.8505,111.8949,107.8711,104.0665,106.5898,114.7101,101.7809,105.9038,110.3274,105.5552,116.7551,104.6147,107.4476,112.7014,113.062,111.1641,116.8129,111.3484,112.894,115.7447,119.287,111.4534,119.5584],"uydurulan":[73.27746760983612,71.40585374378337,69.41116916929022,67.19928294544272,68.27681020505834,70.83791605922323,71.48462511054392,67.85633601801656,72.55225122172334,73.50257180865037,66.93855542212937,71.32858158275614,72.63593834781084,69.50559251537476,70.17742428280339,71.3865767995491,75.50091813870594,74.9376273894558,77.86190208773631,77.95794308564997,81.6181596517114,79.42406494588487,80.43881774004306,88.99320993435853,84.94151662051613,84.1621858379149,87.28020856295457,82.23438726243457,90.16002900038441,90.06229160994414,91.05093497635498,95.98671995126205,92.95621739416374,98.90040913142278,95.88549812167147,98.98801186798707,95.21805166206411,104.13924402989926,107.85648960714357,104.7867715744647,108.77528075216651,105.4858254900973,107.78828370413913,108.87460071257037,104.36864839080339,106.54484896377335,108.24912132599285,114.69295724932287,108.50321747087074,110.93683790111334,116.04945904825156,112.02650738580073,110.86668243869082,112.37362729989734,114.97626854130824,112.66108216825215,111.0619894763718,116.25741102968959,115.92325152660973,115.14243609816378],"artik":[-1.103467609836116,-3.307553743783373,3.381130830709779,2.1064170545572836,0.6894897949416645,4.050883940776771,2.8810748894560874,2.535663981983433,5.265048778276665,2.3108281913496285,-0.2941554221293643,0.1427184172438558,-0.3363383478108375,3.0642074846252427,-2.0713242828033884,-5.699076799549104,2.116481861294062,-3.4934273894558032,-6.348702087736314,2.333056914350024,-1.2812596517113946,3.5358350541151395,-0.8514177400430611,-3.827109934358532,-4.175316620516128,-1.5233858379149012,-0.6045085629545639,-2.3746872624345627,-0.29212900038440637,-5.735691609944141,0.2952650236450154,-7.033419951262047,-0.9683173941637477,2.4485908685772273,3.745001878328523,6.354488132012932,-5.98795166206412,2.711255970100737,4.038410392856434,3.084328425535304,-4.708780752166504,1.1039745099026987,6.921816295860864,-7.093700712570367,1.5351516091966175,3.78255103622665,-2.6939213259928465,2.0621427506771255,-3.888517470870738,-3.4892379011133414,-3.3480590482515566,1.0354926141992706,0.2974175613091887,4.439272700102663,-3.6278685413082457,0.23291783174785508,4.682710523628188,3.0295889703104137,-4.46985152660973,4.415963901836221]},"sabit":true,"chow_not":null,"etiket_not":null,"saglik":{"gecti":7,"sinirda":0,"kaldi":0,"hesaplanamadi":0,"toplam":7},"yorum":{"cumleler":["GELIR katsayısı 0,68 ve %5'te anlamlı: GELIR bir birim artınca TUKETIM ortalama 0,68 birim artıyor.","FAIZ katsayısı -1,39 ve %5'te anlamlı: FAIZ bir birim artınca TUKETIM ortalama 1,39 birim azalıyor.","Değişkenler TUKETIM değişimindeki payın %95,8'ini açıklıyor."],"nw_oner":false,"nw_acik":false,"white_oner":false,"white_acik":false,"dw_uyari":false,"sahte_regresyon":false,"cokluluk":false},"korelogram":{"gecikme":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29],"ac":[-0.05129868260898587,-0.025302627528699623,0.20366466633670666,0.04588164393234557,0.0333951074315862,-0.04063730472130881,0.03718017888865043,-0.05929726566135772,-0.019478493910394617,-0.20778580772214078,-0.05786473368899925,0.04096619658665302,-0.14266739007071208,0.17384727568502173,-0.12671193936509642,-0.1697262164565462,0.0060829982461643286,0.07733924511509148,-0.020594698264435683,-0.1675704796385889,-0.03386780241996372,0.019292078487869874,-0.05494246265330141,-0.1501577320892478,0.07009419768067518,0.10650041405636129,-0.12352221018271238,-0.009609961749779737,0.04717396897430898],"pac":[-0.0512986826089859,-0.02800788665573184,0.2015817395941833,0.06837571538964954,0.05062403013707422,-0.0787448634871692,0.008730501066672234,-0.08404567262692376,-0.006518145080849495,-0.23246571812309197,-0.05794957745485279,0.030029334042995487,-0.03893439711628782,0.23255502527046856,-0.10861510837256268,-0.17786161689980365,-0.10858487760660614,0.09296974221579103,0.040120120971819904,-0.1647070044742399,-0.1833479618911571,0.02317863554628334,0.009463662217282131,-0.0432488304221901,0.022003554272583478,-0.009401077496845085,-0.0729077752259275,-0.04840113558664281,0.052309027780313384],"q":[0.16592176263038957,0.20698433867633304,2.9140542033822356,3.0538946664136017,3.129324984692982,3.2430874437716213,3.3401138666424592,3.5916549524016657,3.619329689991161,6.8315453666624,7.0857449165853295,7.215807684450493,8.82680387988177,11.270914662028437,12.598203683115317,15.033703624385184,15.036904802703923,15.566682299515747,15.605165390719742,18.216592895826267,18.326001724329313,18.362436607688824,18.665935743714854,20.995828009354106,21.518030613937277,22.75901585165305,24.478978864966095,24.489714711127842,24.756760712982533],"p":[0.683761995606097,0.901683083489518,0.4050670272136222,0.5488471197542715,0.6800555322187201,0.7777763142431082,0.8518589516296637,0.8919610734989064,0.9346368413102029,0.7412466540865951,0.7920977837653599,0.8430286624342271,0.785894802678959,0.6646345748057199,0.6333013522064489,0.5221714090840286,0.5928233330921524,0.6227600431952314,0.6834373311468097,0.5731426563925239,0.6282908611689639,0.6842962234524266,0.7204345665881227,0.6389713326262199,0.6633983601335922,0.6465419638300713,0.6036355016973396,0.6554438367954011,0.6908059399856991],"sinir":0.2530349119522179},"filtreler":[],"toplam":60,"histogram":{"kenar":[-7.093700712570367,-5.091483997080191,-3.0892672815900157,-1.0870505660998404,0.9151661493903358,2.917382864880512,4.9195995803706865,6.921816295860864],"sayi":[6,10,6,11,12,12,3],"ozet":{"ortalama":-9.450218385609333e-14,"ortanca":0.26409142769643523,"en_buyuk":6.921816295860864,"en_kucuk":-7.093700712570367,"std":3.5953515643965552,"carpiklik":-0.23379406438995562,"basiklik":2.088795376100084,"jb":2.491214746382154,"jb_p":0.2877660736428225}},"veri_adi":"Tüketim fonksiyonu","zaman":{"tarih":"12/22/26","saat":"10:52"},"spec":"tuketim c gelir faiz","komut":"ls tuketim c gelir faiz","orneklem_metin":"2010Q1 2024Q4"},"veri":{"ad":"Tüketim fonksiyonu","sutunlar":[{"ad":"DATE","tur":"metin","eksik":0,"rol":"donem"},{"ad":"TUKETIM","tur":"sayı","eksik":0,"rol":"degisken","dolu":60,"ort":91.51128166666668,"enaz":65.6875,"encok":119.5584},{"ad":"GELIR","tur":"sayı","eksik":0,"rol":"degisken","dolu":60,"ort":133.2532566666667,"enaz":99.5387,"encok":176.9046},{"ad":"FAIZ","tur":"sayı","eksik":0,"rol":"degisken","dolu":60,"ort":12.282891666666668,"enaz":6.5676,"encok":17.7877},{"ad":"resid","tur":"sayı","eksik":0,"rol":"degisken","dolu":60,"ort":-9.450218385609333e-14,"enaz":-7.093700712570367,"encok":6.921816295860864,"turetilmis":{"islev":"resid"}}],"satir_sayisi":60,"yapi":"zaman","panel":null,"yapi_neden":"DATE sütunu dönem gibi görünüyor, zaman serisi seçildi.","aralik":["2010Q1","2024Q4"],"veri_turu":"zaman","orneklem_metin":"2010Q1 2024Q4","filtreler":[],"toplam":60,"secili":60,"onizleme":[["2010Q1",72.174,105.0716,11.5574,-1.103467609836116],["2010Q2",68.0983,99.5387,10.1858,-3.307553743783373],["2010Q3",72.7923,101.9804,12.8207,3.381130830709779],["2010Q4",69.3057,104.0586,15.4333,2.1064170545572836],["2011Q1",68.9663,101.4324,13.3677,0.6894897949416645],["2011Q2",74.8888,104.7775,13.1683,4.050883940776771],["2011Q3",74.3657,105.7499,13.1807,2.8810748894560874],["2011Q4",70.392,101.4789,13.6931,2.535663981983433],["2012Q1",77.8173,110.7957,14.8915,5.265048778276665],["2012Q2",75.8134,110.5533,14.0886,2.3108281913496285],["2012Q3",66.6444,107.8941,17.5053,-0.2941554221293643],["2012Q4",71.4713,110.2838,15.5205,0.1427184172438558]],"sayfalar":["Veri"],"sayfa":"Veri","sayiya_cevrilen":{},"belirsiz":{},"ayirici":{},"ornek":true,"not":"Sentetik örnek veri, 60 çeyrek. Tüketim, gelir ve faizle LS veya ARDL tahmin et."}},"ardl":{"ayar":{"spec":"tuketim c gelir","p":1,"q":1,"case":3,"secim":"sabit","orneklem":""},"sonuc":{"baslik":"ARDL(1, 1)","bloklar":[{"ust":["Dependent Variable: TUKETIM","Method: ARDL","Date: 12/22/26   Time: 10:52","Sample (adjusted): 2010Q2 2024Q4","Included observations: 59 after adjustments","Fixed regressors: C","Selected Model: ARDL(1, 1)"]},{"kat":[["TUKETIM(-1)","0.436316","0.122550","3.560312","0.0008"],["GELIR","0.736999","0.133143","5.535413","0.0000"],["GELIR(-1)","-0.310531","0.162908","-1.906175","0.0619"],["C","-5.291474","4.148969","-1.275371","0.2075"]]},{"iki":[["R-squared","0.928644","Mean dependent var","91.83903"],["Adjusted R-squared","0.924752","S.D. dependent var","17.46131"],["S.E. of regression","4.789883","Akaike info criterion","6.036278"],["Sum squared resid","1261.864","Schwarz criterion","6.177128"],["Log likelihood","-174.0702","Hannan-Quinn criter.","6.091260"],["F-statistic","238.5943","Durbin-Watson stat","2.249536"],["Prob(F-statistic)","0.000000","",""]]},{"ust":["Conditional Error Correction Regression","Dependent Variable: D(TUKETIM)","Case 3: Unrestricted Constant and No Trend"]},{"kat":[["C","-5.291474","4.148969","-1.275371","0.2075"],["TUKETIM(-1)*","-0.563684","0.122550","-4.599621","0.0000"],["GELIR(-1)","0.426468","0.098482","4.330402","0.0001"],["D(GELIR)","0.736999","0.133143","5.535413","0.0000"]]},{"ust":["* Ordinary p-value does not apply to the t-Bounds Test."]},{"ust":["Levels Equation","Case 3: Unrestricted Constant and No Trend"]},{"kat":[["GELIR","0.756574","0.052023","14.54309","0.0000"]]},{"ust":["EC = TUKETIM - (0.756574*GELIR)"]},{"ust":["F-Bounds Test","Null Hypothesis: No levels relationship","Asymptotic critical values: Pesaran, Shin and Smith (2001)"]},{"tablo":{"bas":["Test Statistic","Value","Signif.","I(0)","I(1)"],"satir":[["F-statistic","10.59928","10%","4.04","4.78"],["k","1","5%","4.94","5.73"],["","","2.5%","5.77","6.68"],["","","1%","6.84","7.84"]]}},{"ust":["t-Bounds Test","Null Hypothesis: No levels relationship","Asymptotic critical values: Pesaran, Shin and Smith (2001)"]},{"tablo":{"bas":["Test Statistic","Value","Signif.","I(0)","I(1)"],"satir":[["t-statistic","-4.599621","10%","-2.57","-2.91"],["k","1","5%","-2.86","-3.22"],["","","2.5%","-3.13","-3.50"],["","","1%","-3.43","-3.82"]]}},{"ust":["ECM Regression","Dependent Variable: D(TUKETIM)"]},{"kat":[["C","-5.291474","1.292330","-4.094521","0.0001"],["D(GELIR)","0.736999","0.131933","5.586174","0.0000"],["CointEq(-1)*","-0.563684","0.121330","-4.645858","0.0000"]]},{"iki":[["R-squared","0.477903","Mean dependent var","0.803125"],["Adjusted R-squared","0.459257","S.D. dependent var","6.455304"],["S.E. of regression","4.746923","Akaike info criterion","6.002380"],["Sum squared resid","1261.864","Schwarz criterion","6.108017"],["Log likelihood","-174.0702","Hannan-Quinn criter.","6.043616"],["F-statistic","25.62990","Durbin-Watson stat","2.249536"],["Prob(F-statistic)","0.000000","",""]]},{"ust":["t-Bounds Test","Null Hypothesis: No levels relationship","Asymptotic critical values: Pesaran, Shin and Smith (2001)"]},{"tablo":{"bas":["Test Statistic","Value","Signif.","I(0)","I(1)"],"satir":[["t-statistic","-4.645858","10%","-2.57","-2.91"],["k","1","5%","-2.86","-3.22"],["","","2.5%","-3.13","-3.50"],["","","1%","-3.43","-3.82"]]}}],"p":1,"q":[1],"case":3,"gozlem":59,"orneklem":["2010Q2","2024Q4"],"orneklem_metin":"2010Q1 2024Q4","secim":"sabit","model_sayisi":1,"ortak_gozlem":59,"katsayilar":[{"ad":"TUKETIM(-1)","katsayi":0.4363163322216128,"se":0.12255002850189009,"t":3.560311960391617,"p":0.0007728462798153919},{"ad":"GELIR","katsayi":0.7369992603345759,"se":0.1331425953907573,"t":5.535413052236009,"p":8.942553795181221e-07},{"ad":"GELIR(-1)","katsayi":-0.310531078158999,"se":0.16290796551197148,"t":-1.9061749201955338,"p":0.06185820581780003},{"ad":"C","katsayi":-5.291473845954272,"se":4.148968525085304,"t":-1.2753709298976852,"p":0.20753878849825508}],"ozet":{"r2":0.9286439783475819,"r2_duz":0.9247518317119955,"ser":4.789882623363517,"ssr":1261.8636550079868,"ll":-174.0701963179436,"aic":6.036277841286224,"sic":6.177127837483223,"hq":6.091259975323596,"dw":2.249535669404097,"f":238.59429391916055,"f_p":1.705391112579926e-31},"cec":[{"ad":"C","katsayi":-5.291473845954243,"se":4.148968525085303,"t":-1.2753709298976788,"p":0.2075387884982573},{"ad":"TUKETIM(-1)*","katsayi":-0.5636836677783864,"se":0.12255002850189015,"t":-4.599620862345964,"p":2.5290164896896176e-05},{"ad":"GELIR(-1)","katsayi":0.4264681821755763,"se":0.09848235762956042,"t":4.33040183481115,"p":6.356136418857651e-05},{"ad":"D(GELIR)","katsayi":0.7369992603345752,"se":0.1331425953907573,"t":5.535413052236004,"p":8.942553795181384e-07}],"alfa":-0.5636836677783864,"f":10.599283381942382,"t":-4.599620862345964,"f_sinir":[{"yuzde":10,"i0":4.04,"i1":4.78,"karar":"reject"},{"yuzde":5,"i0":4.94,"i1":5.73,"karar":"reject"},{"yuzde":2.5,"i0":5.77,"i1":6.68,"karar":"reject"},{"yuzde":1,"i0":6.84,"i1":7.84,"karar":"reject"}],"t_sinir":[{"yuzde":10,"i0":-2.57,"i1":-2.91,"karar":"reject"},{"yuzde":5,"i0":-2.86,"i1":-3.22,"karar":"reject"},{"yuzde":2.5,"i0":-3.13,"i1":-3.5,"karar":"reject"},{"yuzde":1,"i0":-3.43,"i1":-3.82,"karar":"reject"}],"k":1,"cec_ssr":1261.8636550079866,"uzun_donem":[{"ad":"GELIR","katsayi":0.7565736006799532,"se":0.05202288157936966,"t":14.543092918174338,"p":1.703133968606774e-20}],"ecm":[{"ad":"C","katsayi":-5.291473845954245,"se":1.2923302927820315,"t":-4.094521250107941,"p":0.00013735697569908117},{"ad":"D(GELIR)","katsayi":0.7369992603345752,"se":0.13193274840601402,"t":5.58617378352879,"p":7.088673645626247e-07},{"ad":"CointEq(-1)*","katsayi":-0.5636836677783865,"se":0.12133037316844734,"t":-4.64585785948094,"p":2.097465673645947e-05}],"ecm_ozet":{"r2":0.47790314215150165,"r2_duz":0.45925682579976956,"ser":4.746923167032941,"ssr":1261.8636550079868,"ll":-174.0701963179436,"aic":6.002379536201478,"sic":6.108017033349227,"hq":6.043616136729507,"dw":2.2495356694040987,"f":25.62989563925898,"f_p":1.2503460479539326e-08}},"veri":{"ad":"Tüketim fonksiyonu","sutunlar":[{"ad":"DATE","tur":"metin","eksik":0,"rol":"donem"},{"ad":"TUKETIM","tur":"sayı","eksik":0,"rol":"degisken","dolu":60,"ort":91.51128166666668,"enaz":65.6875,"encok":119.5584},{"ad":"GELIR","tur":"sayı","eksik":0,"rol":"degisken","dolu":60,"ort":133.2532566666667,"enaz":99.5387,"encok":176.9046},{"ad":"FAIZ","tur":"sayı","eksik":0,"rol":"degisken","dolu":60,"ort":12.282891666666668,"enaz":6.5676,"encok":17.7877},{"ad":"resid","tur":"sayı","eksik":1,"rol":"degisken","dolu":59,"ort":2.167757498929119e-14,"enaz":-9.451520344568848,"encok":8.5601833383366,"turetilmis":{"islev":"resid"}}],"satir_sayisi":60,"yapi":"zaman","panel":null,"yapi_neden":"DATE sütunu dönem gibi görünüyor, zaman serisi seçildi.","aralik":["2010Q1","2024Q4"],"veri_turu":"zaman","orneklem_metin":"2010Q1 2024Q4","filtreler":[],"toplam":60,"secili":60,"onizleme":[["2010Q1",72.174,105.0716,11.5574,null],["2010Q2",68.0983,99.5387,10.1858,1.167127841417397],["2010Q3",72.7923,101.9804,12.8207,4.121753820348189],["2010Q4",69.3057,104.0586,15.4333,-2.186323172386551],["2011Q1",68.9663,101.4324,13.3677,1.576390495658032],["2011Q2",74.8888,104.7775,13.1683,4.366123315607695],["2011Q3",74.3657,105.7499,13.1807,1.5810392668255133],["2011Q4",70.392,101.4789,13.6931,1.2852606015014203],["2012Q1",77.8173,110.7957,14.8915,2.2515978673481953],["2012Q2",75.8134,110.5533,14.0886,0.07972277539991524],["2012Q3",66.6444,107.8941,17.5053,-6.33038722672525],["2012Q4",71.4713,110.2838,15.5205,-0.08987415204721572]],"sayfalar":["Veri"],"sayfa":"Veri","sayiya_cevrilen":{},"belirsiz":{},"ayirici":{},"ornek":true,"not":"Sentetik örnek veri, 60 çeyrek. Tüketim, gelir ve faizle LS veya ARDL tahmin et."}}}},"/api/ornek/talep":{"veri":{"ad":"Talep fonksiyonu","sutunlar":[{"ad":"DATE","tur":"metin","eksik":0,"rol":"donem"},{"ad":"TALEP","tur":"sayı","eksik":0,"rol":"degisken","dolu":60,"ort":33.699625,"enaz":9.0941,"encok":55.6236},{"ad":"GELIR","tur":"sayı","eksik":0,"rol":"degisken","dolu":60,"ort":132.26456666666667,"enaz":99.4992,"encok":172.1685},{"ad":"FIYAT","tur":"sayı","eksik":0,"rol":"degisken","dolu":60,"ort":51.76265,"enaz":37.0255,"encok":63.0872}],"satir_sayisi":60,"yapi":"zaman","panel":null,"yapi_neden":"DATE sütunu dönem gibi görünüyor, zaman serisi seçildi.","aralik":["2010Q1","2024Q4"],"veri_turu":"zaman","orneklem_metin":"2010Q1 2024Q4","filtreler":[],"toplam":60,"secili":60,"onizleme":[["2010Q1",19.7131,99.4992,50.0684],["2010Q2",18.6601,102.4671,54.3785],["2010Q3",14.3894,100.9382,55.7214],["2010Q4",16.4357,102.7003,53.7736],["2011Q1",14.948,104.3513,55.5878],["2011Q2",14.4653,102.8503,56.347],["2011Q3",16.2898,106.7457,59.5542],["2011Q4",16.1952,106.2928,59.0823],["2012Q1",17.2382,108.4505,61.2132],["2012Q2",19.4469,107.3934,56.2803],["2012Q3",15.6742,111.5898,63.0872],["2012Q4",13.1538,111.617,59.4645]],"sayfalar":["Sheet1"],"sayfa":"Sheet1","sayiya_cevrilen":{},"belirsiz":{},"ayirici":{},"ornek":true,"not":"Sentetik örnek veri, 60 çeyrek. Hata terimleri birbirine bağlı."},"tablo":{"etiketler":["2010Q1","2010Q2","2010Q3","2010Q4","2011Q1","2011Q2","2011Q3","2011Q4","2012Q1","2012Q2","2012Q3","2012Q4","2013Q1","2013Q2","2013Q3","2013Q4","2014Q1","2014Q2","2014Q3","2014Q4","2015Q1","2015Q2","2015Q3","2015Q4","2016Q1","2016Q2","2016Q3","2016Q4","2017Q1","2017Q2","2017Q3","2017Q4","2018Q1","2018Q2","2018Q3","2018Q4","2019Q1","2019Q2","2019Q3","2019Q4","2020Q1","2020Q2","2020Q3","2020Q4","2021Q1","2021Q2","2021Q3","2021Q4","2022Q1","2022Q2","2022Q3","2022Q4","2023Q1","2023Q2","2023Q3","2023Q4","2024Q1","2024Q2","2024Q3","2024Q4"],"toplam_satir":60,"adlar":["TALEP","GELIR","FIYAT"],"degerler":{"TALEP":[19.7131,18.6601,14.3894,16.4357,14.948,14.4653,16.2898,16.1952,17.2382,19.4469,15.6742,13.1538,9.0941,15.7652,17.3271,20.1269,19.8943,29.1263,31.9732,33.5503,35.9724,38.408,32.3148,36.4245,38.3582,34.5596,36.9525,39.7007,41.9906,36.5999,36.9629,37.2937,42.5959,42.8451,40.6292,39.0334,41.1398,41.556,46.3045,50.0295,42.2106,42.1357,39.6872,43.2397,41.7649,40.2575,42.0579,35.9085,34.1593,34.4392,35.032,35.844,41.2387,43.7105,44.6001,50.2371,51.0806,52.8087,55.6236,52.8034],"GELIR":[99.4992,102.4671,100.9382,102.7003,104.3513,102.8503,106.7457,106.2928,108.4505,107.3934,111.5898,111.617,111.0487,113.6759,115.9477,118.036,112.3413,118.2988,118.5162,118.4614,117.7084,123.3185,119.3728,124.1321,126.714,122.0329,125.7594,124.8884,129.1477,132.8515,135.0436,128.6245,132.2258,135.9886,138.957,137.8684,136.7724,140.109,140.7428,141.6413,141.864,145.4033,146.5521,147.0697,148.1436,147.3604,150.3134,155.0663,153.6524,152.5467,159.5001,159.3096,163.8959,161.2484,161.6572,161.1545,168.1806,172.1685,166.8976,168.769],"FIYAT":[50.0684,54.3785,55.7214,53.7736,55.5878,56.347,59.5542,59.0823,61.2132,56.2803,63.0872,59.4645,60.4537,58.0035,56.4727,56.9109,56.2218,52.6289,51.1056,51.1207,46.3536,43.4634,45.7772,42.2801,38.5913,39.8244,39.7747,37.8383,37.0255,40.1463,42.2053,40.548,40.3795,43.7146,45.6525,45.0517,48.2952,50.9232,50.0874,50.5242,54.4368,55.7232,58.7675,55.1604,57.3517,57.7037,56.357,60.2507,60.9492,58.0375,61.6442,59.6287,58.1303,56.379,56.0325,49.8886,52.141,50.454,44.0692,46.7212]},"istat":{"TALEP":{"ortalama":33.699625,"ortanca":36.7762,"en_buyuk":55.6236,"en_kucuk":9.0941,"std":12.17791099469807,"carpiklik":-0.41580112801902686,"basiklik":2.0561711253503168,"jb":3.9559381421751705,"jb_p":0.13834993105490187,"toplam":2021.9775,"kare_sapma":8749.7894554925,"gozlem":60},"GELIR":{"ortalama":132.26456666666667,"ortanca":130.68675,"en_buyuk":172.1685,"en_kucuk":99.4992,"std":20.785738836345665,"carpiklik":0.20384712542417516,"basiklik":1.8874750189227818,"jb":3.5098160892391563,"jb_p":0.17292314277401524,"toplam":7935.874,"kare_sapma":25490.76939939334,"gozlem":60},"FIYAT":{"ortalama":51.76265,"ortanca":54.07605,"en_buyuk":63.0872,"en_kucuk":37.0255,"std":7.246612473506945,"carpiklik":-0.4843953550134082,"basiklik":2.0110790461073784,"jb":4.791300232205389,"jb_p":0.0911134253588394,"toplam":3105.759,"kare_sapma":3098.29014813,"gozlem":60}},"ortak_istat":{"TALEP":{"ortalama":33.699625,"ortanca":36.7762,"en_buyuk":55.6236,"en_kucuk":9.0941,"std":12.17791099469807,"carpiklik":-0.41580112801902686,"basiklik":2.0561711253503168,"jb":3.9559381421751705,"jb_p":0.13834993105490187,"toplam":2021.9775,"kare_sapma":8749.7894554925,"gozlem":60},"GELIR":{"ortalama":132.26456666666667,"ortanca":130.68675,"en_buyuk":172.1685,"en_kucuk":99.4992,"std":20.785738836345665,"carpiklik":0.20384712542417516,"basiklik":1.8874750189227818,"jb":3.5098160892391563,"jb_p":0.17292314277401524,"toplam":7935.874,"kare_sapma":25490.76939939334,"gozlem":60},"FIYAT":{"ortalama":51.76265,"ortanca":54.07605,"en_buyuk":63.0872,"en_kucuk":37.0255,"std":7.246612473506945,"carpiklik":-0.4843953550134082,"basiklik":2.0110790461073784,"jb":4.791300232205389,"jb_p":0.0911134253588394,"toplam":3105.759,"kare_sapma":3098.29014813,"gozlem":60}},"ortak_gozlem":60,"korelasyon":[[1.0,0.8455556817162636,-0.4513660177817217],[0.8455556817162636,1.0,-0.012825001645223117],[-0.4513660177817217,-0.012825001645223117,1.0]],"orneklem_metin":"2010Q1 2024Q4"},"modeller":{}},"/api/ornek/pwt":{"veri":{"ad":"Türkiye, Cobb-Douglas (Penn World Table 11.0)","sutunlar":[{"ad":"YIL","tur":"sayı","eksik":0,"rol":"donem","dolu":74,"ort":1986.5,"enaz":1950.0,"encok":2023.0},{"ad":"GSYH","tur":"sayı","eksik":0,"rol":"degisken","dolu":74,"ort":824652.8435388514,"enaz":79897.265625,"encok":2904107.0},{"ad":"SERMAYE","tur":"sayı","eksik":0,"rol":"degisken","dolu":74,"ort":2217359.6286951015,"enaz":88921.8125,"encok":9800645.0},{"ad":"ISGUCU","tur":"sayı","eksik":0,"rol":"degisken","dolu":74,"ort":16.271050388748584,"enaz":8.74670028686523,"encok":31.6075744628906}],"satir_sayisi":74,"yapi":"zaman","panel":null,"yapi_neden":"YIL sütunu dönem gibi görünüyor, zaman serisi seçildi.","aralik":["1950","2023"],"veri_turu":"zaman","orneklem_metin":"1950 2023","filtreler":[],"toplam":74,"secili":74,"onizleme":[[1950,79897.265625,88921.8125,8.74670028686523],[1951,98736.078125,91903.2109375,8.8690185546875],[1952,106992.5234375,97089.4140625,8.9935884475708],[1953,120836.421875,103057.984375,9.1240816116333],[1954,109303.5703125,109535.375,9.26402378082275],[1955,120461.0,116693.03125,9.41637229919434],[1956,121796.28125,124029.5078125,8.98250675201416],[1957,148307.875,133744.84375,9.09607982635498],[1958,159961.109375,147574.296875,9.21121501922607],[1959,156924.546875,158543.875,9.32322692871094],[1960,154930.734375,168832.375,9.53171062469482],[1961,157593.5,179214.203125,9.64138793945313]],"sayfalar":["Veri","Kaynak"],"sayfa":"Veri","sayiya_cevrilen":{},"belirsiz":{},"ayirici":{},"ornek":true,"not":"Gerçek veri, yıllık 1950–2023 (74 gözlem). GSYH ve sermaye: sabit 2021 ulusal fiyatlarla, milyon ABD doları; işgücü: çalışan, milyon kişi. Kaynak: Feenstra, Inklaar ve Timmer (2015), Penn World Table 11.0, CC BY 4.0."},"tablo":{"etiketler":["1950","1951","1952","1953","1954","1955","1956","1957","1958","1959","1960","1961","1962","1963","1964","1965","1966","1967","1968","1969","1970","1971","1972","1973","1974","1975","1976","1977","1978","1979","1980","1981","1982","1983","1984","1985","1986","1987","1988","1989","1990","1991","1992","1993","1994","1995","1996","1997","1998","1999","2000","2001","2002","2003","2004","2005","2006","2007","2008","2009","2010","2011","2012","2013","2014","2015","2016","2017","2018","2019","2020","2021","2022","2023"],"toplam_satir":74,"adlar":["GSYH","SERMAYE","ISGUCU"],"degerler":{"GSYH":[79897.265625,98736.078125,106992.5234375,120836.421875,109303.5703125,120461.0,121796.28125,148307.875,159961.109375,156924.546875,154930.734375,157593.5,167166.0,182925.5625,190499.359375,195486.34375,219184.28125,227864.859375,243055.859375,256076.6875,269097.53125,284080.59375,305176.40625,315130.59375,332759.65625,356628.9375,393943.15625,407356.1875,413484.90625,410902.71875,400852.875,420314.96875,435290.0625,456919.875,487587.34375,508268.75,543925.3125,595512.625,608139.625,609670.0,666096.75,672268.3125,712498.75,769798.0,727800.4375,780138.1875,834789.25,897638.9375,925392.75,895195.625,957261.625,902219.125,960391.625,1015740.9375,1115242.375,1215528.25,1299983.25,1365547.875,1376677.25,1310277.5,1420697.25,1579816.25,1655465.25,1795945.25,1884659.5,1999331.625,2065771.75,2220745.25,2287660.5,2306385.5,2349280.75,2618024.0,2762891.75,2904107.0],"SERMAYE":[88921.8125,91903.2109375,97089.4140625,103057.984375,109535.375,116693.03125,124029.5078125,133744.84375,147574.296875,158543.875,168832.375,179214.203125,190314.65625,203262.40625,216239.71875,228848.015625,249153.140625,268755.03125,290708.34375,312583.1875,340917.5,364395.6875,394034.15625,425681.28125,478303.15625,531057.4375,599927.375,643092.8125,671596.625,702117.5,720226.4375,757500.5,789437.1875,822007.8125,854320.75,894542.8125,940886.125,1024980.1875,1103769.125,1181061.0,1275515.75,1365261.875,1460726.0,1589932.5,1681591.125,1785073.25,1908644.75,2052130.875,2175746.5,2259053.75,2384086.25,2438819.0,2528489.25,2658071.25,2863557.5,3113557.0,3403840.25,3695331.0,3953534.0,4110565.75,4345502.0,4674676.5,5001464.5,5395631.0,5806579.5,6265647.0,6718667.5,7218943.0,7702868.5,8060471.5,8455769.0,8893598.0,9321762.0,9800645.0],"ISGUCU":[8.74670028686523,8.8690185546875,8.9935884475708,9.1240816116333,9.26402378082275,9.41637229919434,8.98250675201416,9.09607982635498,9.21121501922607,9.32322692871094,9.53171062469482,9.64138793945313,9.62427711486816,9.76897239685059,9.89421081542969,9.98600196838379,10.1042451858521,10.1229152679443,10.1680364608765,10.1882638931274,10.528208732605,10.7188625335693,11.0068817138672,11.1743440628052,11.4170083999634,11.5030755996704,11.6332530975342,11.9892120361328,12.1382522583008,12.30517578125,12.4591388702393,12.5330295562744,12.9728298187256,13.2538328170776,13.5728425979614,14.0565576553345,14.7086000442505,15.3681688308716,16.0421485900879,16.3996067047119,16.1260776519775,16.7546043395996,17.0585556030273,16.3480854034424,17.6107406616211,18.0960083007813,18.6520233154297,18.787088394165,19.2822647094727,19.5571670532227,19.4090595245361,19.2610321044922,19.2046203613281,19.042516708374,19.5711135864258,20.0669860839844,20.4468612670898,20.7662334442139,21.2253513336182,21.260082244873,22.5815200805664,24.0761661529541,24.798152923584,25.5230007171631,25.9309997558594,26.6200008392334,27.2049999237061,28.1889991760254,28.7409992218018,28.0819530487061,26.8138656616211,28.7990016937256,30.7261581420898,31.6075744628906]},"istat":{"GSYH":{"ortalama":824652.8435388514,"ortanca":569718.96875,"en_buyuk":2904107.0,"en_kucuk":79897.265625,"std":742065.1750146217,"carpiklik":1.1728931841219288,"basiklik":3.3946516253551713,"jb":17.446929405072073,"jb_p":0.00016272242830950526,"toplam":61024310.421875,"kare_sapma":40198232849772.12,"gozlem":74},"SERMAYE":{"ortalama":2217359.6286951015,"ortanca":982933.15625,"en_buyuk":9800645.0,"en_kucuk":88921.8125,"std":2626780.7141657486,"carpiklik":1.4288740037259668,"basiklik":3.9717718074429413,"jb":28.092447702828952,"jb_p":7.939670689650545e-07,"toplam":164084612.5234375,"kare_sapma":503698315182857.7,"gozlem":74},"ISGUCU":{"ortalama":16.271050388748584,"ortanca":15.03838443756105,"en_buyuk":31.6075744628906,"en_kucuk":8.74670028686523,"std":6.552623785489264,"carpiklik":0.6638858752068754,"basiklik":2.2951604783029773,"jb":6.967644432007224,"jb_p":0.030689883204728,"toplam":1204.0577287673952,"kare_sapma":3134.3921286136547,"gozlem":74}},"ortak_istat":{"GSYH":{"ortalama":824652.8435388514,"ortanca":569718.96875,"en_buyuk":2904107.0,"en_kucuk":79897.265625,"std":742065.1750146217,"carpiklik":1.1728931841219288,"basiklik":3.3946516253551713,"jb":17.446929405072073,"jb_p":0.00016272242830950526,"toplam":61024310.421875,"kare_sapma":40198232849772.12,"gozlem":74},"SERMAYE":{"ortalama":2217359.6286951015,"ortanca":982933.15625,"en_buyuk":9800645.0,"en_kucuk":88921.8125,"std":2626780.7141657486,"carpiklik":1.4288740037259668,"basiklik":3.9717718074429413,"jb":28.092447702828952,"jb_p":7.939670689650545e-07,"toplam":164084612.5234375,"kare_sapma":503698315182857.7,"gozlem":74},"ISGUCU":{"ortalama":16.271050388748584,"ortanca":15.03838443756105,"en_buyuk":31.6075744628906,"en_kucuk":8.74670028686523,"std":6.552623785489264,"carpiklik":0.6638858752068754,"basiklik":2.2951604783029773,"jb":6.967644432007224,"jb_p":0.030689883204728,"toplam":1204.0577287673952,"kare_sapma":3134.3921286136547,"gozlem":74}},"ortak_gozlem":74,"korelasyon":[[1.0,0.9935827566770037,0.9799311263812078],[0.9935827566770037,1.0,0.9565413669799022],[0.9799311263812078,0.9565413669799022,1.0]],"orneklem_metin":"1950 2023"},"modeller":{"vecm":{"adlar":["GSYH","SERMAYE","ISGUCU"],"alanlar":{"johansen":{"gecikme":2},"vecm":{"gecikme":2,"rank":1}},"raporlar":{"johansen":{"baslik":"Johansen Cointegration Test","gozlem":71,"ozdeger":[0.3896966722842796,0.1415701265839378,0.0471187147871808],"iz":[49.324724281110136,14.264982014299916,3.426811637702327],"maks":[35.05974226681022,10.838170376597589,3.426811637702327],"iz_rank":1,"maks_rank":1,"bloklar":[{"ust":["Date: 12/22/26   Time: 10:52","Sample (adjusted): 1953 2023","Included observations: 71 after adjustments","Trend assumption: Linear deterministic trend (unrestricted constant)","Series: GSYH SERMAYE ISGUCU","Lags interval (in first differences): 1 to 2"]},{"ust":["Unrestricted Cointegration Rank Test (Trace)"]},{"tablo":{"bas":["No. of CE(s)","Eigenvalue","Statistic","Critical Value","Prob. range"],"satir":[["None *","0.389697","49.32472","29.79610","< 0.01"],["At most 1","0.141570","14.26498","15.49430","0.05 ≤ p < 0.10"],["At most 2","0.047119","3.426812","3.841500","0.05 ≤ p < 0.10"]],"bas0":["Hypothesized","","Trace","0.05",""]}},{"ust":["Trace test indicates 1 cointegrating eqn(s) at the 0.05 level","* denotes rejection of the hypothesis at the 0.05 level"]},{"ust":["Unrestricted Cointegration Rank Test (Maximum Eigenvalue)"]},{"tablo":{"bas":["No. of CE(s)","Eigenvalue","Statistic","Critical Value","Prob. range"],"satir":[["None *","0.389697","35.05974","21.13140","< 0.01"],["At most 1","0.141570","10.83817","14.26390","≥ 0.10"],["At most 2","0.047119","3.426812","3.841500","0.05 ≤ p < 0.10"]],"bas0":["Hypothesized","","Max-Eigen","0.05",""]}},{"ust":["Max-eigenvalue test indicates 1 cointegrating eqn(s) at the 0.05 level","* denotes rejection of the hypothesis at the 0.05 level"]},{"ust":["Probability ranges from statsmodels critical values (10%, 5%, 1%)."]}]},"vecm":{"baslik":"Vector Error Correction Estimates","gozlem":71,"rank":1,"gecikme":2,"beta":[[1.0],[-0.7815724228535811],[-3206.959761775975]],"ce_sabit":[932460.618887234],"beta_sh":[[0.10659644239346733],[30123.768356808447]],"alpha":[[-0.07622566679985113],[-0.04144501425441248],[-3.9203348525110984e-07]],"terimler":["CointEq1","D(GSYH(-1))","D(GSYH(-2))","D(SERMAYE(-1))","D(SERMAYE(-2))","D(ISGUCU(-1))","D(ISGUCU(-2))","C"],"katsayilar":[[-0.07622566679985113,-0.04144501425441248,-3.9203348525110984e-07],[-0.6420497688242741,-0.2728789373189259,-2.518383452859669e-06],[0.060555621304239624,-0.031282063949040685,6.548988177463541e-07],[0.7685662574395016,1.1303104852875998,6.942936026360385e-06],[-1.0883477934645538,-0.433493020245395,-8.878028767746425e-06],[15471.420250521114,10087.39814128448,0.1851889906970931],[-3190.727676577977,13021.012262093996,-0.2271949776450467],[92514.78146662483,48063.68973799392,0.59514176487665]],"sh":[[0.013438688591505559,0.012550379157264665,1.6087154511971953e-07],[0.21109314713899963,0.1971396997597887,2.526949003483881e-06],[0.13945390962441082,0.13023588044562298,1.6693716623841607e-06],[0.23069950183459445,0.21545005672996717,2.761652304521698e-06],[0.24432893383228993,0.22817857098226965,2.9248071964327527e-06],[11225.593977207198,10483.572092630306,0.1343790828772842],[11125.303414915375,10389.910826943023,0.1331785269147769],[15254.930607317678,14246.565938034697,0.18261337337963876]],"kov":[[1128974342.6057143,893714175.5093235,5213.06496587349],[893714175.5093235,984654758.9821668,3462.276734754227],[5213.06496587349,3462.276734754227,0.161781462693789]],"log_olabilirlik":-1661.5466565213324,"log_olabilirlik_duz":-1674.2782150655341,"portmanteau":[{"h":1,"q":2.4539425100007337,"q_duz":2.488998831572173,"sd":null,"p":null,"p_duz":null},{"h":2,"q":9.409462745925488,"q_duz":9.646128349697644,"sd":null,"p":null,"p_duz":null},{"h":3,"q":13.303133876965752,"q_duz":13.711579089460272,"sd":6,"p":0.038466905996792006,"p_duz":0.03302927082260504},{"h":4,"q":24.984217497846807,"q_duz":26.09004083696109,"sd":15,"p":0.05015579214743339,"p_duz":0.037086848765862074},{"h":5,"q":28.884857644880263,"q_duz":30.286184025436473,"sd":24,"p":0.2244943730309066,"p_duz":0.1754468211364882},{"h":6,"q":37.67023659723222,"q_duz":39.88252103492861,"sd":33,"p":0.2640062498710722,"p_duz":0.19067948344738792},{"h":7,"q":47.55058582947538,"q_duz":50.84353346444836,"sd":42,"p":0.25691705421245326,"p_duz":0.16451268233374527},{"h":8,"q":49.65106969072398,"q_duz":53.21074543506187,"sd":51,"p":0.5273233211232251,"p_duz":0.3891067666771869},{"h":9,"q":57.479103802360314,"q_duz":62.17510707903251,"sd":60,"p":0.5684024353351791,"p_duz":0.3986147454027935},{"h":10,"q":68.70439750027674,"q_duz":75.24061285857458,"sd":69,"p":0.48739140199230274,"p_duz":0.2835287411793703},{"h":11,"q":83.78149804257815,"q_duz":93.08184850029791,"sd":78,"p":0.30677552836164834,"p_duz":0.11701654874522911},{"h":12,"q":93.7411574730941,"q_duz":105.06720137430864,"sd":87,"p":0.29161862158097446,"p_duz":0.0909943790091664}],"normallik":{"jb":86.63347486065422,"p":1.5139328039895492e-16,"sd":6},"bloklar":[{"ust":["Vector Error Correction Estimates","Date: 12/22/26   Time: 10:52","Sample (adjusted): 1953 2023","Included observations: 71 after adjustments","Trend assumption: Linear deterministic trend (unrestricted constant)","Lags interval (in first differences): 1 to 2","Number of cointegrating relations: 1","Standard errors in ( ) & t-statistics in [ ]"]},{"tablo":{"bas":["Cointegrating Eq:","CointEq1"],"satir":[["GSYH(-1)","1.000000"],["SERMAYE(-1)","-0.781572"],["","(0.10660)"],["","[-7.33207]"],["ISGUCU(-1)","-3206.960"],["","(30123.76836)"],["","[-0.10646]"],["C","932460.6"]],"bas0":null}},{"tablo":{"bas":["Error Correction:","D(GSYH)","D(SERMAYE)","D(ISGUCU)"],"satir":[["CointEq1","-0.076226","-0.041445","-3.92E-07"],["","(0.01344)","(0.01255)","(1.61E-07)"],["","[-5.67211]","[-3.30229]","[-2.43693]"],["D(GSYH(-1))","-0.642050","-0.272879","-2.52E-06"],["","(0.21109)","(0.19714)","(2.53E-06)"],["","[-3.04155]","[-1.38419]","[-0.99661]"],["D(GSYH(-2))","0.060556","-0.031282","6.55E-07"],["","(0.13945)","(0.13024)","(1.67E-06)"],["","[0.43423]","[-0.24020]","[0.39230]"],["D(SERMAYE(-1))","0.768566","1.130310","6.94E-06"],["","(0.23070)","(0.21545)","(2.76E-06)"],["","[3.33146]","[5.24628]","[2.51405]"],["D(SERMAYE(-2))","-1.088348","-0.433493","-8.88E-06"],["","(0.24433)","(0.22818)","(2.92E-06)"],["","[-4.45444]","[-1.89980]","[-3.03542]"],["D(ISGUCU(-1))","15471.42","10087.40","0.185189"],["","(11225.59398)","(10483.57209)","(0.13438)"],["","[1.37823]","[0.96221]","[1.37811]"],["D(ISGUCU(-2))","-3190.728","13021.01","-0.227195"],["","(11125.30341)","(10389.91083)","(0.13318)"],["","[-0.28680]","[1.25324]","[-1.70594]"],["C","92514.78","48063.69","0.595142"],["","(15254.93061)","(14246.56594)","(0.18261)"],["","[6.06458]","[3.37370]","[3.25903]"],["R-squared","0.609714","0.957221","0.367595"],["Adj. R-squared","0.566349","0.952467","0.297328"],["Sum sq. resids","8.02E+10","6.99E+10","11.48648"],["S.E. equation","35669.82","33312.01","0.426995"],["F-statistic","14.06000","201.3823","5.231382"],["Log likelihood","-840.7271","-835.8716","-36.08107"],["Akaike AIC","23.90780","23.77103","1.241720"],["Schwarz SC","24.16275","24.02598","1.496670"],["Mean dependent","39395.98","136669.8","0.318507"],["S.D. dependent","54166.48","152793.7","0.509386"]],"bas0":null}},{"iki":[["Determinant resid covariance (dof adj.)","6.10E+16"],["Determinant resid covariance","4.26E+16"],["Log Likelihood (d.f. adjusted)","-1674.278"],["Log Likelihood","-1661.547"],["Akaike information criterion","47.53653"],["Schwarz criterion","48.36511"],["Number of coefficients",26]]},{"ust":["VEC Residual Portmanteau Tests for Autocorrelations","Null Hypothesis: No residual autocorrelations up to lag h"]},{"tablo":{"bas":["Lags","Q-Stat","Prob.","Adj Q-Stat","Prob.","df"],"satir":[[1,"2.453943","NA","2.488999","NA","NA"],[2,"9.409463","NA","9.646128","NA","NA"],[3,"13.30313","0.0385","13.71158","0.0330",6],[4,"24.98422","0.0502","26.09004","0.0371",15],[5,"28.88486","0.2245","30.28618","0.1754",24],[6,"37.67024","0.2640","39.88252","0.1907",33],[7,"47.55059","0.2569","50.84353","0.1645",42],[8,"49.65107","0.5273","53.21075","0.3891",51],[9,"57.47910","0.5684","62.17511","0.3986",60],[10,"68.70440","0.4874","75.24061","0.2835",69],[11,"83.78150","0.3068","93.08185","0.1170",78],[12,"93.74116","0.2916","105.0672","0.0910",87]],"bas0":null}},{"ust":["VEC Residual Normality Tests","Orthogonalization: Cholesky (Lutkepohl)","Null Hypothesis: Residuals are multivariate normal","Probabilities in brackets"]},{"tablo":{"bas":["Component","Skewness","Kurtosis","Jarque-Bera"],"satir":[["RESID1","-0.853721","5.303919","24.32756"],["","[0.0033]","[0.0001]","[0.0000]"],["RESID2","-0.512147","5.576501","22.74229"],["","[0.0781]","[0.0000]","[0.0000]"],["RESID3","0.480543","6.528446","39.56363"],["","[0.0983]","[0.0000]","[0.0000]"],["Joint","14.46099","72.17249","86.63347"],["","[0.0023]","[0.0000]","[0.0000]"]],"bas0":null}}]}}}}},"/api/ornek/mroz":{"veri":{"ad":"Evli kadınların emek arzı (Mroz, 1987)","sutunlar":[{"ad":"obs","tur":"sayı","eksik":0,"rol":"kimlik","dolu":753,"ort":377.0,"enaz":1.0,"encok":753.0},{"ad":"hours","tur":"sayı","eksik":0,"rol":"degisken","dolu":753,"ort":740.5763612217795,"enaz":0.0,"encok":4950.0},{"ad":"kidsl6","tur":"sayı","eksik":0,"rol":"degisken","dolu":753,"ort":0.23771580345285526,"enaz":0.0,"encok":3.0},{"ad":"kids618","tur":"sayı","eksik":0,"rol":"degisken","dolu":753,"ort":1.3532536520584328,"enaz":0.0,"encok":8.0},{"ad":"age","tur":"sayı","eksik":0,"rol":"degisken","dolu":753,"ort":42.537848605577686,"enaz":30.0,"encok":60.0},{"ad":"educ","tur":"sayı","eksik":0,"rol":"degisken","dolu":753,"ort":12.286852589641434,"enaz":5.0,"encok":17.0},{"ad":"wage","tur":"sayı","eksik":0,"rol":"degisken","dolu":753,"ort":2.3745653381346075,"enaz":0.0,"encok":25.0},{"ad":"hhours","tur":"sayı","eksik":0,"rol":"degisken","dolu":753,"ort":2267.2709163346613,"enaz":175.0,"encok":5010.0},{"ad":"hage","tur":"sayı","eksik":0,"rol":"degisken","dolu":753,"ort":45.12084993359894,"enaz":30.0,"encok":60.0},{"ad":"heduc","tur":"sayı","eksik":0,"rol":"degisken","dolu":753,"ort":12.49136786188579,"enaz":3.0,"encok":17.0},{"ad":"hwage","tur":"sayı","eksik":0,"rol":"degisken","dolu":753,"ort":7.482178743577415,"enaz":0.4120999872684479,"encok":40.50899887084961},{"ad":"faminc","tur":"sayı","eksik":0,"rol":"degisken","dolu":753,"ort":23080.594953519256,"enaz":1500.0,"encok":96000.0},{"ad":"mtr","tur":"sayı","eksik":0,"rol":"degisken","dolu":753,"ort":0.6788632098342952,"enaz":0.4415000081062317,"encok":0.9415000081062317},{"ad":"mothereduc","tur":"sayı","eksik":0,"rol":"degisken","dolu":753,"ort":9.250996015936256,"enaz":0.0,"encok":17.0},{"ad":"fathereduc","tur":"sayı","eksik":0,"rol":"degisken","dolu":753,"ort":8.808764940239044,"enaz":0.0,"encok":17.0},{"ad":"unemployment","tur":"sayı","eksik":0,"rol":"degisken","dolu":753,"ort":8.623505976095618,"enaz":3.0,"encok":14.0},{"ad":"exper","tur":"sayı","eksik":0,"rol":"degisken","dolu":753,"ort":10.630810092961488,"enaz":0.0,"encok":45.0}],"satir_sayisi":753,"yapi":"kesit","panel":null,"yapi_neden":"Kesit veri: her satır bir kadın, sıranın anlamı yok.","aralik":["1","753"],"veri_turu":"kesit","orneklem_metin":"1 753","filtreler":[],"toplam":753,"secili":753,"onizleme":[[1,1610,1,0,32,12,3.3540000915527344,2708,34,12,4.028800010681152,16310,0.7214999794960022,12,7,5.0,14],[2,1656,0,2,30,12,1.3889000415802002,2310,30,9,8.44159984588623,21800,0.6614999771118164,7,7,11.0,5],[3,1980,1,3,35,12,4.545499801635742,3072,40,12,3.580699920654297,21040,0.6915000081062317,12,7,5.0,15],[4,456,0,3,34,12,1.096500039100647,1920,53,10,3.5416998863220215,7300,0.781499981880188,7,7,5.0,6],[5,1568,1,2,31,14,4.591800212860107,2000,32,12,10.0,27300,0.6215000152587891,12,14,9.5,7],[6,2032,0,0,54,12,4.742099761962891,1040,57,11,6.710599899291992,19495,0.6915000081062317,14,7,7.5,33],[7,1440,0,2,37,16,8.33329963684082,2670,37,12,3.4277000427246094,21152,0.6915000081062317,14,7,5.0,11],[8,1020,0,0,54,12,7.843100070953369,4120,53,8,2.5485000610351562,18900,0.6915000081062317,3,3,5.0,35],[9,1458,0,2,48,12,2.126199960708618,1995,52,4,4.220600128173828,20405,0.7515000104904175,7,7,3.0,24],[10,1600,0,2,39,12,4.6875,2100,43,12,5.714300155639648,20425,0.6915000081062317,7,7,5.0,21],[11,1969,0,1,33,12,4.063000202178955,2450,34,12,9.795900344848633,32300,0.5814999938011169,12,3,5.0,15],[12,1960,0,1,42,11,4.591800212860107,2375,47,14,8.0,28700,0.6215000152587891,14,7,5.0,14]],"sayfalar":["Sayfa1"],"sayfa":"Sayfa1","sayiya_cevrilen":{},"belirsiz":{},"ayirici":{},"ornek":true,"not":"Kesit veri, 753 evli kadın: çalışma saati, ücret, eğitim, çocuk sayısı ve eş bilgileri. Wooldridge'in ders kitaplarındaki MROZ verisi."},"tablo":{"etiketler":["1","2","3","4","5","6","7","8","9","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28","29","30","31","32","33","34","35","36","37","38","39","40","41","42","43","44","45","46","47","48","49","50","51","52","53","54","55","56","57","58","59","60","61","62","63","64","65","66","67","68","69","70","71","72","73","74","75","76","77","78","79","80","81","82","83","84","85","86","87","88","89","90","91","92","93","94","95","96","97","98","99","100","101","102","103","104","105","106","107","108","109","110","111","112","113","114","115","116","117","118","119","120","121","122","123","124","125","126","127","128","129","130","131","132","133","134","135","136","137","138","139","140","141","142","143","144","145","146","147","148","149","150","151","152","153","154","155","156","157","158","159","160","161","162","163","164","165","166","167","168","169","170","171","172","173","174","175","176","177","178","179","180","181","182","183","184","185","186","187","188","189","190","191","192","193","194","195","196","197","198","199","200","201","202","203","204","205","206","207","208","209","210","211","212","213","214","215","216","217","218","219","220","221","222","223","224","225","226","227","228","229","230","231","232","233","234","235","236","237","238","239","240","241","242","243","244","245","246","247","248","249","250","251","252","253","254","255","256","257","258","259","260","261","262","263","264","265","266","267","268","269","270","271","272","273","274","275","276","277","278","279","280","281","282","283","284","285","286","287","288","289","290","291","292","293","294","295","296","297","298","299","300","301","302","303","304","305","306","307","308","309","310","311","312","313","314","315","316","317","318","319","320","321","322","323","324","325","326","327","328","329","330","331","332","333","334","335","336","337","338","339","340","341","342","343","344","345","346","347","348","349","350","351","352","353","354","355","356","357","358","359","360","361","362","363","364","365","366","367","368","369","370","371","372","373","374","375","376","377","378","379","380","381","382","383","384","385","386","387","388","389","390","391","392","393","394","395","396","397","398","399","400","401","402","403","404","405","406","407","408","409","410","411","412","413","414","415","416","417","418","419","420","421","422","423","424","425","426","427","428","429","430","431","432","433","434","435","436","437","438","439","440","441","442","443","444","445","446","447","448","449","450","451","452","453","454","455","456","457","458","459","460","461","462","463","464","465","466","467","468","469","470","471","472","473","474","475","476","477","478","479","480","481","482","483","484","485","486","487","488","489","490","491","492","493","494","495","496","497","498","499","500","501","502","503","504","505","506","507","508","509","510","511","512","513","514","515","516","517","518","519","520","521","522","523","524","525","526","527","528","529","530","531","532","533","534","535","536","537","538","539","540","541","542","543","544","545","546","547","548","549","550","551","552","553","554","555","556","557","558","559","560","561","562","563","564","565","566","567","568","569","570","571","572","573","574","575","576","577","578","579","580","581","582","583","584","585","586","587","588","589","590","591","592","593","594","595","596","597","598","599","600","601","602","603","604","605","606","607","608","609","610","611","612","613","614","615","616","617","618","619","620","621","622","623","624","625","626","627","628","629","630","631","632","633","634","635","636","637","638","639","640","641","642","643","644","645","646","647","648","649","650","651","652","653","654","655","656","657","658","659","660","661","662","663","664","665","666","667","668","669","670","671","672","673","674","675","676","677","678","679","680","681","682","683","684","685","686","687","688","689","690","691","692","693","694","695","696","697","698","699","700","701","702","703","704","705","706","707","708","709","710","711","712","713","714","715","716","717","718","719","720","721","722","723","724","725","726","727","728","729","730","731","732","733","734","735","736","737","738","739","740","741","742","743","744","745","746","747","748","749","750","751","752","753"],"toplam_satir":753,"adlar":["hours","kidsl6","kids618","age","educ","wage","hhours","hage","heduc","hwage","faminc","mtr","mothereduc","fathereduc","unemployment","exper"],"degerler":{"hours":[1610,1656,1980,456,1568,2032,1440,1020,1458,1600,1969,1960,240,997,1848,1224,1400,640,2000,1324,2215,1680,1600,800,1955,660,525,1904,1516,346,1040,732,1880,1680,2081,690,4210,2205,1952,1302,112,893,583,480,1900,576,2056,1984,2640,240,1173,3640,340,500,1599,1830,1920,2052,2312,196,2500,1980,1840,320,419,1880,72,120,1885,240,1729,1850,2033,608,1153,2208,252,337,90,1174,372,30,1800,282,720,1440,2100,1000,952,1413,2100,120,3000,1000,336,1216,988,2581,2030,413,782,1388,1450,1720,800,360,2000,1176,2058,900,215,2000,757,1264,2064,1280,1715,2000,12,1528,561,2058,1823,1680,1440,4950,1176,1100,1516,900,1080,480,288,1875,630,234,1600,960,120,2025,1809,3087,910,1840,784,400,1000,1904,1771,1486,740,1820,1275,450,1221,1550,180,2090,1960,1440,794,993,160,105,1200,450,996,1052,1128,1840,1910,980,2317,1089,800,1230,1158,2272,528,1000,520,760,1920,1220,200,2480,2750,2014,1355,80,1670,520,288,2014,800,1984,1823,1500,2261,1728,1960,1578,1316,1530,2220,1336,1008,1944,2000,258,1785,480,772,900,1428,210,239,1878,215,2340,1960,532,394,675,1515,1030,1250,1158,112,336,1984,716,1410,1300,1640,1202,489,2076,526,1721,1327,584,1376,1040,548,15,1980,1520,1880,1260,1092,1587,156,1939,1250,610,270,660,1000,1920,200,1500,868,2318,2000,60,1715,550,1960,44,1920,2540,156,780,3120,2040,1610,215,1120,846,3225,1376,980,1838,1494,450,1976,2012,561,1715,1912,3686,1080,1799,1984,1839,1579,96,1920,1688,1589,345,1521,1490,989,600,2646,2149,320,1600,2419,2005,1960,2147,1207,2000,1260,90,1800,573,1825,75,1348,1880,1240,848,150,2000,1952,1456,1740,1400,2000,1750,1101,2000,1877,160,1886,1446,1500,860,1848,1678,160,108,1738,1170,15,2088,2490,135,1944,690,608,63,154,420,651,675,1663,1680,180,1581,1200,450,547,300,975,1621,300,1868,1803,2143,1080,1352,537,352,200,2045,1253,1960,2000,1960,2000,1568,1225,780,480,1923,2000,2110,1664,48,1791,1404,1920,2141,1720,3533,2000,800,3000,293,1872,2058,1832,120,1632,778,1984,225,1960,444,384,1170,1330,1350,480,1984,1944,50,460,680,2450,2144,1760,490,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"kidsl6":[1,0,1,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,0,0,0,2,0,0,0,0,0,0,0,0,0,0,1,0,2,1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,2,0,0,0,0,0,0,0,1,0,0,0,0,1,0,0,0,1,0,0,1,0,0,0,0,0,0,1,1,0,0,0,0,0,0,1,0,0,0,0,0,1,0,1,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,2,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,1,2,0,0,0,0,0,0,2,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,2,0,1,2,0,0,0,0,0,1,0,0,2,0,0,2,2,0,0,2,0,0,1,0,0,0,0,0,0,1,1,0,1,0,0,0,2,3,0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,2,0,1,1,0,0,0,1,0,0,0,0,0,1,1,0,0,0,0,2,0,0,1,1,0,1,1,0,1,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,2,0,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0,1,1,1,2,1,0,0,1,0,2,1,0,0,0,2,0,1,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1,1,0,3,1,1,0,0,0,0,0,0,0,0,0,2,1,0,0,1,0,1,1,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,2,1,0,0,1,0,1,0,0,0,0,1,0,0,1,0,1,0,0,1,0,1,0,1,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,1,0,0,0,1,0,0,1,0,1,0,0,0,0,1,0,0,1,0,0,0,1,0,1,1,0,0,0,1,1,0,0,0,3,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,2,0,0,0,1,0,0,1,0,1,0,0,0,0,2,1,0,0,2,0,0,0],"kids618":[0,2,3,3,2,0,2,0,2,2,1,1,2,2,1,3,2,5,0,4,2,0,0,0,1,2,0,3,0,0,0,0,2,1,3,1,0,1,0,0,2,0,2,2,3,2,2,0,0,2,1,0,8,0,0,0,0,0,0,2,3,4,0,0,4,0,2,0,3,1,0,0,0,4,1,1,2,0,2,0,0,0,1,0,0,1,0,2,1,3,2,0,2,2,4,1,1,2,0,2,1,1,2,1,2,3,0,3,1,4,0,0,1,0,3,0,0,2,3,0,3,0,2,1,0,2,3,0,1,4,2,0,2,1,1,1,2,0,2,0,0,0,2,1,0,2,2,2,1,3,2,1,3,0,0,0,3,0,1,3,3,2,3,0,0,3,0,0,2,0,2,1,1,0,1,0,1,0,2,1,4,1,2,2,2,5,0,1,3,0,0,4,3,3,3,3,1,0,1,3,1,1,0,0,0,2,1,1,0,0,0,0,2,0,0,0,5,2,0,2,1,1,0,2,4,3,2,2,0,3,1,0,0,1,1,3,1,0,2,0,0,2,1,2,3,3,4,1,0,0,0,5,0,2,4,0,3,0,3,3,0,1,1,1,0,1,1,4,2,2,0,1,3,2,0,0,3,3,0,2,0,1,0,0,1,0,0,2,1,1,0,0,2,0,1,0,3,0,0,1,0,2,3,2,1,2,1,3,0,1,1,0,1,0,1,1,0,1,0,1,0,0,4,0,1,1,5,2,2,2,2,0,0,2,2,2,0,2,1,4,1,0,1,2,3,0,0,2,2,0,0,1,3,1,2,2,0,1,0,3,3,0,3,1,2,0,3,1,1,1,5,1,2,1,2,3,1,2,3,3,2,1,0,3,2,0,3,3,0,0,0,2,0,1,0,3,0,0,1,2,2,1,0,2,1,1,1,3,0,0,2,2,1,0,3,2,2,4,4,3,2,1,0,5,1,2,1,1,1,0,0,4,1,5,1,0,0,2,0,3,1,0,1,3,1,2,3,1,0,0,1,2,2,0,2,1,3,0,0,0,3,2,3,1,2,0,2,0,2,0,1,1,0,2,2,3,4,3,2,0,0,5,1,1,0,0,1,0,0,3,3,3,0,3,1,2,4,0,5,2,0,0,2,1,1,0,0,1,0,0,3,2,3,0,1,2,0,0,4,0,0,2,0,1,3,0,2,0,0,1,3,0,2,1,2,3,2,0,1,1,0,1,4,4,2,1,2,0,1,1,1,1,2,0,2,2,0,4,0,0,2,1,0,1,0,1,1,0,2,2,1,1,1,0,1,0,3,1,0,1,1,2,1,0,1,0,1,0,3,0,0,3,0,4,5,2,2,0,2,3,1,1,3,4,3,2,1,1,4,0,2,2,1,0,1,1,1,3,1,2,4,0,1,1,3,0,0,1,0,3,0,1,2,0,3,0,0,2,0,3,2,3,0,0,1,0,2,0,0,0,0,1,2,4,3,0,3,1,0,2,0,1,0,2,2,0,0,1,1,2,3,1,2,0,2,0,0,5,1,0,4,3,2,2,0,2,0,0,1,2,2,0,0,1,2,3,1,2,3,0,1,1,1,0,1,1,0,1,2,3,1,0,3,1,0,0,3,3,0,7,3,3,1,2,2,0,0,3,2,1,1,0,1,0,2,1,0,0,2,0,1,1,1,1,3,6,2,2,2,3,0,0,3],"age":[32,30,35,34,31,54,37,54,48,39,33,42,30,43,43,35,43,39,45,35,42,30,48,45,31,43,59,32,31,42,50,59,36,51,45,42,46,46,51,30,30,57,31,48,30,34,48,45,51,30,46,58,37,52,52,31,55,34,55,39,40,43,48,47,41,36,46,34,41,51,33,52,58,34,31,48,32,49,32,58,50,60,50,56,51,54,59,46,46,39,44,33,33,48,31,45,45,32,47,34,37,36,47,48,42,33,46,47,44,36,31,55,45,47,46,49,49,45,38,47,54,41,43,31,47,35,45,33,54,35,31,55,34,38,45,47,39,36,33,50,58,49,41,51,53,36,46,36,53,40,42,33,43,31,47,54,33,43,46,35,37,37,34,43,46,35,46,46,43,30,41,54,31,44,32,47,46,37,51,49,36,39,48,38,40,39,37,49,33,30,54,39,43,31,33,40,36,51,44,42,40,34,30,54,51,44,43,34,45,39,50,52,41,59,52,46,41,33,45,36,48,47,45,37,46,43,42,34,52,37,37,52,30,31,38,43,49,55,38,52,48,32,32,38,46,40,31,43,51,30,52,30,51,31,34,49,35,53,32,38,54,47,45,47,59,32,45,40,47,36,56,41,48,36,41,41,36,37,38,43,54,38,30,49,45,51,34,34,41,49,32,32,32,47,39,49,37,59,50,32,46,43,37,32,39,34,39,45,50,40,30,57,39,53,48,46,47,43,47,47,47,46,34,48,30,51,52,37,32,36,35,45,56,40,45,32,45,40,38,49,47,52,34,44,36,50,45,44,57,35,46,30,42,34,45,35,40,32,54,38,43,54,39,37,46,56,41,45,44,50,37,44,32,34,32,37,44,34,33,43,35,43,34,36,41,41,35,32,30,43,54,35,50,34,52,35,55,35,49,38,42,48,51,43,43,38,44,36,38,47,34,40,31,46,36,39,36,37,39,36,49,45,32,36,40,43,33,30,49,30,30,41,45,43,42,60,57,38,56,32,49,55,36,44,44,35,44,45,34,30,39,36,38,53,36,32,51,38,33,54,38,30,34,34,50,30,38,54,30,55,51,44,53,42,38,38,41,35,33,48,47,34,33,31,58,49,55,44,44,36,38,37,47,47,32,43,42,56,38,52,50,33,44,41,45,53,53,42,32,56,37,40,54,53,48,36,57,51,33,52,56,36,36,46,31,52,46,35,59,36,51,31,31,32,35,40,33,54,36,50,54,48,41,50,46,42,31,53,51,47,50,37,30,49,52,47,49,44,53,30,54,47,56,49,48,49,56,46,45,32,43,34,30,38,33,52,43,33,45,36,34,37,46,47,31,57,30,30,44,53,51,39,52,46,47,52,45,60,41,39,49,32,33,36,37,30,44,48,40,47,36,40,46,52,44,45,30,40,43,49,46,52,31,42,33,57,49,45,56,41,56,48,52,51,35,45,54,54,31,53,35,36,59,54,37,44,34,49,49,60,51,30,47,36,35,58,41,51,47,45,60,30,55,32,36,55,47,47,37,50,30,48,43,48,41,50,58,38,37,50,42,37,41,31,51,36,54,49,48,42,41,55,42,32,43,33,48,43,47,54,51,51,43,53,34,31,56,42,32,35,30,51,47,54,31,47,47,40,48,34,38,32,48,41,49,59,58,41,45,30,41,30,53,31,43,31,51,43,31,48,31,44,48,53,42,39,32,36,40,31,43,60,39],"educ":[12,12,12,12,14,12,16,12,12,12,12,11,12,12,10,11,12,12,12,12,16,12,13,12,12,17,12,12,17,12,11,16,13,12,16,11,12,10,14,17,12,12,16,12,12,12,16,12,12,12,12,12,12,8,10,16,14,17,14,12,14,12,8,12,12,8,17,12,12,12,12,12,9,10,12,12,12,17,15,12,6,14,12,14,9,17,13,9,15,12,12,12,12,12,12,12,12,13,12,13,12,12,12,16,12,13,11,12,12,12,17,14,16,17,12,11,12,12,17,10,13,11,12,16,17,12,16,12,16,8,12,12,12,13,11,12,12,14,12,12,12,17,14,12,9,12,12,12,14,16,17,15,12,16,17,17,12,16,13,12,11,16,14,16,12,9,17,14,12,12,11,12,12,10,12,5,17,11,12,12,14,11,12,14,12,10,16,13,12,12,12,11,12,9,13,12,12,12,13,16,12,16,17,12,12,9,12,12,13,12,12,12,12,10,12,16,12,11,12,10,12,12,12,12,16,17,12,17,12,12,12,8,12,13,12,12,8,12,17,17,12,13,12,12,12,12,9,10,12,16,13,8,16,13,12,11,13,12,12,10,12,17,15,16,10,11,12,12,14,16,14,8,7,12,12,14,12,12,12,14,16,12,12,12,13,13,10,12,12,12,12,14,17,10,9,12,12,16,12,17,12,17,11,16,11,13,11,8,11,12,10,17,12,12,17,14,12,12,12,12,12,12,9,10,12,12,12,12,12,17,12,17,12,10,12,12,12,12,12,12,16,13,13,12,16,17,12,14,12,17,12,14,12,12,17,16,16,12,9,12,12,16,14,12,12,11,12,16,17,17,14,12,14,12,10,12,13,16,12,7,16,14,12,10,12,16,10,12,14,12,6,15,12,17,14,13,6,16,14,15,14,8,14,12,12,12,12,12,12,8,12,17,12,12,14,13,17,8,12,11,12,12,17,10,12,13,12,12,12,16,12,12,12,12,13,12,12,10,12,12,7,12,9,12,10,14,14,12,12,17,8,12,17,12,12,12,9,11,12,12,9,11,12,9,12,17,12,14,12,12,10,12,12,10,12,13,12,8,12,13,12,12,13,13,8,12,8,14,9,16,12,16,12,12,12,12,11,12,13,12,12,16,16,12,12,14,14,12,13,12,11,12,15,7,12,12,12,12,13,12,10,12,14,12,10,11,12,12,12,8,7,16,14,12,16,12,10,7,12,10,8,11,15,12,12,13,9,12,12,12,12,6,12,12,12,12,12,12,8,12,12,7,15,12,6,12,12,12,12,12,12,12,12,17,16,12,11,12,10,10,12,14,10,12,16,5,12,12,12,13,8,12,8,8,12,8,12,11,13,8,12,15,12,10,13,12,11,12,11,13,12,11,12,12,12,10,7,12,12,12,12,11,12,10,11,16,10,14,11,12,5,10,16,12,11,12,12,12,12,6,14,12,12,16,12,12,17,12,12,9,12,12,12,12,12,12,14,10,12,9,14,16,11,12,12,12,12,12,11,12,12,17,10,11,14,12,8,13,12,16,8,9,16,12,12,12,15,12,9,9,12,16,9,15,12,12,15,12,17,12,12,10,13,12,11,8,12,16,12,12,12,10,12,12,15,10,14,12,8,8,12,12,16,12,5,8,13,12,12,14,12,12,12,12,14,12,12,9,14,11,12,12,11,12,10,12,10,12,13,12,12,12,9],"wage":[3.3540000915527344,1.3889000415802002,4.545499801635742,1.096500039100647,4.591800212860107,4.742099761962891,8.33329963684082,7.843100070953369,2.126199960708618,4.6875,4.063000202178955,4.591800212860107,2.0833001136779785,2.2667999267578125,3.6796998977661133,1.3472000360488892,3.2142999172210693,5.175000190734863,2.0,7.5528998374938965,3.505199909210205,3.5713999271392822,3.25,3.25,2.1545000076293945,3.787899971008301,4.0,4.726900100708008,7.255899906158447,5.867099761962891,1.5384999513626099,2.4590001106262207,5.851099967956543,3.5713999271392822,3.80679988861084,2.4637999534606934,2.3752999305725098,4.535099983215332,5.618299961090088,14.630999565124512,2.6786000728607178,3.9193999767303467,2.5729000568389893,4.537499904632568,2.0,3.4721999168395996,2.0160999298095703,4.571599960327148,2.272700071334839,2.637500047683716,2.289900064468384,1.0988999605178833,1.1764999628067017,1.600000023841858,1.8761999607086182,4.043700218200684,9.63539981842041,8.040900230407715,4.598999977111816,2.142899990081787,4.400000095367432,3.535399913787842,2.717400074005127,6.25,11.932999610900879,3.593100070953369,6.944399833679199,2.9166998863220215,3.076900005340576,3.75,5.725900173187256,3.6756999492645264,5.16480016708374,8.223699569702148,4.33650016784668,4.981900215148926,0.3571000099182129,2.967400074005127,1.0,2.5553998947143555,0.8601999878883362,1.0,2.926100015640259,3.546099901199341,1.6263999938964844,8.33329963684082,3.0952000617980957,2.700000047683716,5.252099990844727,1.4154000282287598,4.798600196838379,1.666700005531311,1.1217000484466553,0.5,0.7142999768257141,2.796099901199341,4.85830020904541,1.743499994277954,2.463099956512451,2.421299934387207,1.534500002861023,2.8817999362945557,2.406899929046631,5.232600212097168,3.75,1.3889000415802002,4.0,3.231300115585327,3.401400089263916,1.333299994468689,9.302300453186035,4.5,4.623499870300293,3.955699920654297,5.814000129699707,0.5,4.081600189208984,6.0,3.6666998863220215,3.861299991607666,2.7629001140594482,2.930999994277954,4.388400077819824,5.4166998863220215,9.861100196838379,0.1615999937057495,0.38260000944137573,3.636399984359741,2.3747000694274902,4.6666998863220215,1.8518999814987183,5.199999809265137,3.2985999584198,8.533300399780273,2.063499927520752,2.5641000270843506,2.1875,6.25,3.3333001136779785,4.444399833679199,6.633500099182129,8.42240047454834,4.395599842071533,2.44569993019104,1.2244999408721924,1.625,3.0,4.726900100708008,1.1292999982833862,7.402400016784668,4.459499835968018,2.4725000858306885,1.8824000358581543,4.0,8.1899995803833,7.096799850463867,1.666700005531311,3.444999933242798,4.2347002029418945,2.7778000831604004,1.88919997215271,5.035200119018555,1.25,2.857100009918213,4.116700172424316,1.7777999639511108,13.553999900817871,4.562699794769287,2.127700090408325,2.9890999794006348,2.5653998851776123,5.612199783325195,2.8053998947143555,1.6069999933242798,2.25,2.0325000286102295,5.5320000648498535,1.5844999551773071,3.787899971008301,3.0,8.653800010681152,4.2104997634887695,4.6875,4.098400115966797,25.0,2.6331000328063965,6.0,5.412600040435791,0.6642000079154968,1.25,2.275399923324585,3.4614999294281006,4.1666998863220215,4.468699932098389,1.75,3.6693999767303467,6.582600116729736,2.5999999046325684,4.865099906921387,5.7870001792907715,4.540800094604492,9.50570011138916,10.637999534606934,1.1110999584197998,4.054100036621094,2.6870999336242676,2.9762001037597656,3.172800064086914,3.549999952316284,17.906999588012695,3.4173998832702637,3.3333001136779785,3.885999917984009,2.3111000061035156,1.710800051689148,2.114300012588501,9.933099746704102,3.0276999473571777,1.8604999780654907,0.1281999945640564,6.632699966430664,5.639100074768066,1.5989999771118164,2.6666998863220215,7.92080020904541,5.339799880981445,4.0,6.044899940490723,6.25,2.9762001037597656,4.23390007019043,3.4916000366210938,4.9644999504089355,2.769200086593628,3.6584999561309814,5.393499851226807,0.6564000248908997,4.768799781799316,8.555100440979004,10.458999633789062,2.637500047683716,6.849299907684326,5.087200164794922,0.9614999890327454,4.306600093841553,7.066699981689453,2.5253000259399414,7.894700050354004,4.148900032043457,8.174599647521973,9.597100257873535,2.016400098800659,7.621799945831299,3.197499990463257,1.600000023841858,4.098400115966797,1.4815000295639038,3.636399984359741,1.0,2.6041998863220215,1.75,4.800000190734863,5.53000020980835,4.098400115966797,1.25,1.666700005531311,3.79010009765625,2.363600015640259,10.204000473022461,6.81820011138916,7.214600086212158,2.4484000205993652,1.198699951171875,1.6410000324249268,1.782099962234497,2.941200017929077,4.968900203704834,1.8604999780654907,8.035699844360352,3.97160005569458,3.041599988937378,2.9070000648498535,3.061199903488159,4.896599769592285,4.01609992980957,5.555600166320801,1.2226999998092651,2.6839001178741455,2.673799991607666,9.329400062561035,3.1380999088287354,0.5425999760627747,8.611100196838379,3.6686999797821045,2.31850004196167,2.881999969482422,3.166599988937378,3.6458001136779785,6.25,10.24899959564209,3.2095999717712402,7.652200222015381,1.9723999500274658,4.697999954223633,2.1233999729156494,2.3333001136779785,2.3896000385284424,1.2563999891281128,1.0937999486923218,3.75,3.3071999549865723,5.135200023651123,6.632699966430664,4.564499855041504,11.847999572753906,3.75,4.365099906921387,3.933300018310547,3.3333001136779785,3.3159000873565674,3.5615999698638916,1.600000023841858,2.2255001068115234,4.787199974060059,5.80649995803833,2.3585000038146973,2.0,1.899999976158142,5.123000144958496,5.494500160217285,6.321800231933594,7.142899990081787,2.375,2.5429000854492188,2.179800033569336,2.5999999046325684,3.7293999195098877,4.375,4.443299770355225,4.287700176239014,1.666700005531311,3.2558000087738037,5.411300182342529,2.2049999237060547,4.0625,0.6481999754905701,5.382599830627441,0.17090000212192535,23.466999053955078,9.578499794006348,3.6947999000549316,2.2221999168395996,1.7489999532699585,1.1593999862670898,6.990099906921387,3.9683001041412354,21.429000854492188,0.47620001435279846,2.1505000591278076,1.857800006866455,4.329500198364258,8.928600311279297,2.7778000831604004,2.6565001010894775,2.5,18.267000198364258,0.8190000057220459,2.0,15.385000228881836,6.477499961853027,8.33329963684082,4.550300121307373,2.495800018310547,4.479700088500977,2.2323999404907227,2.071000099182129,1.6759999990463257,3.40910005569458,2.5,3.960900068283081,6.227499961853027,3.9286000728607178,2.9000000953674316,4.081600189208984,2.8499999046325684,7.0152997970581055,2.938800096511841,1.9230999946594238,6.875,3.9001998901367188,2.0,4.97629976272583,1.2019000053405762,22.5,6.867700099945068,3.561300039291382,1.979200005531311,5.371300220489502,1.7441999912261963,5.094799995422363,2.5,3.825000047683716,1.0,3.071700096130371,1.7163000106811523,4.020899772644043,5.458499908447266,25.0,2.389699935913086,3.213399887084961,3.377000093460083,1.7777999639511108,3.163300037384033,2.702699899673462,1.6927000284194946,0.21369999647140503,6.766900062561035,1.7407000064849854,2.5,4.485899925231934,2.572000026702881,3.4600000381469727,4.782599925994873,2.311800003051758,5.306099891662598,5.867499828338623,3.40910005569458,4.081600189208984,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],"hhours":[2708,2310,3072,1920,2000,1040,2670,4120,1995,2100,2450,2375,2830,3317,2024,1694,2156,2250,2024,2123,4160,2000,2420,1150,2024,1904,2448,2000,2390,1920,1840,3360,2284,1875,2140,1896,1040,2200,1952,1560,4030,2570,1530,3149,2690,3096,2552,2040,2180,1864,2068,2010,2152,1496,2100,1960,1985,2020,2178,3684,5010,1880,1904,2083,2125,1985,2640,2070,2107,2250,2880,1848,1927,1304,3000,1892,3644,1430,2350,1948,1804,2326,1739,1176,1100,1528,2250,1927,2414,768,1984,2246,3024,2921,2045,1928,1920,2280,2300,2480,1135,1384,1848,2499,2390,2400,1920,2301,1944,2100,1920,2880,1932,3234,2805,2272,2227,1720,2300,3410,2304,1984,1890,1970,2400,2504,2398,1960,2550,2500,2164,2640,1936,2136,1955,1980,2550,2058,2263,1763,2096,2059,1820,2832,1990,2000,1885,2860,1913,1800,2880,1993,2250,2286,1880,2350,3640,1770,1875,2200,2033,2739,1626,2248,2140,1985,1528,1920,1918,2112,2144,1920,2241,880,2070,1050,2635,3000,2500,1990,2390,1430,1800,2103,1350,2880,2400,1135,2750,2085,2600,3542,1975,2400,3000,1960,2000,3000,2400,2450,2423,2000,2526,2695,2048,1920,2338,2945,2047,1668,175,1798,1222,1820,1560,2210,2874,2499,3088,2020,1980,1968,2100,2651,1918,2585,2250,2480,2924,1896,2332,3482,2106,1160,2040,2856,950,2068,1896,2000,288,2160,3120,1944,2046,2005,2070,3000,2640,2450,1000,2080,2413,2570,2030,4684,2802,2090,2053,1984,2040,2794,3290,1911,2000,2580,2400,1740,2500,1840,2036,3536,880,2007,2632,2600,2156,3625,2420,2080,3443,2250,2535,2352,3036,2600,2223,2666,2006,1710,1920,1647,3080,1920,2420,2205,3035,2185,1880,1863,2456,1847,2000,1856,1880,3020,2646,1640,1950,1920,2025,2470,1800,1920,2039,2570,1914,1516,2520,2327,2188,1864,2183,1920,1824,2878,2390,3120,2040,2151,1976,2286,2032,1680,1560,2895,1820,2450,1748,1020,2342,2250,2880,2032,3120,1760,1725,2080,2040,2940,2280,2164,1999,1824,2182,2385,2460,2595,2400,3120,2850,760,2500,2630,2597,2760,2070,2256,1505,2364,2895,2041,2195,1935,1950,2375,1920,3300,3680,1968,2504,2000,1656,1968,2016,2602,1560,1827,2080,3390,2524,2777,3120,2700,1904,2360,1960,2000,2600,2000,2218,2000,2595,2400,2856,2601,2054,2500,1960,2058,2410,1278,2875,2340,3060,1920,3390,2400,1640,1656,1920,1780,1850,3430,2008,2140,3380,2430,2550,1928,1100,3193,2250,2012,3856,1645,1554,2352,1980,2352,1784,2500,2088,4640,3900,1988,1920,2400,1867,3570,2805,1110,2695,1950,2128,3260,1987,2185,2475,2610,1920,2352,3160,1040,3120,2240,1980,1960,2940,2467,2256,1680,2250,2400,2196,2400,3825,2860,2750,2103,1880,3185,2677,3600,4334,2874,1936,1964,1900,2500,3173,2916,2208,2094,2250,2000,2600,4368,3068,2218,1848,2430,2640,2108,1998,2500,1665,2990,1795,2500,2205,2460,1880,3481,2450,2062,2146,1575,3096,3280,1680,2625,1846,2178,960,2210,2192,1960,1920,2286,2000,2256,2370,1800,2250,1080,2840,2250,2746,2300,2860,1765,2520,2208,2119,2580,1984,1880,2185,2080,1920,3000,2100,1690,2600,1984,2064,2553,2776,2315,1880,2160,900,2467,1820,2223,2142,1928,2783,1960,1920,1587,2496,2280,2750,2115,2590,2372,2295,2096,3315,1777,1880,2184,3250,1520,3119,640,2250,3000,2028,2412,2452,2304,3120,1670,2137,2071,1960,2068,2190,2295,2970,2068,2419,2150,1152,2640,2550,1360,2420,2205,3268,3672,1800,1926,1920,2080,2856,2115,1880,2000,2044,1677,2184,3185,2680,3615,2139,3080,1261,2227,1920,2350,1785,2598,2455,2450,1218,2040,2600,2450,2717,2701,2600,3640,2940,1880,3500,3320,1605,2500,2400,1634,2260,3478,2550,840,1520,1920,2703,1896,1960,3060,2805,1944,1960,2112,2544,1700,2550,2080,2060,1955,2500,2750,2040,3275,2400,2024,1840,2033,1946,3660,2088,2048,1920,2000,2204,3157,1665,2304,2275,2760,1750,3366,2205,1990,1930,1350,3340,960,2732,1624,1804,2805,2160,2052,2250,1120,2450,3432,2700,2817,3000,2125,1864,2400,2160,1040,2450,2500,2131,2165,2230,1995,2025,2450,2160,1715,3018,2216,2499,2250,2116,2016,2470,1640,2016,2185,800,3022,1512,2677,3150,1430,3307,3120,3020,2056,2383,1705,3120],"hage":[34,30,40,53,32,57,37,53,52,43,34,47,33,46,45,38,45,40,51,40,48,35,52,53,31,43,53,33,30,47,53,57,35,50,47,44,49,52,58,30,33,58,34,48,32,33,53,47,50,37,46,58,40,54,47,35,55,33,56,39,42,47,56,47,44,37,48,51,48,54,34,53,53,38,35,52,32,47,31,59,42,51,55,57,55,58,52,47,47,49,43,36,30,52,37,44,44,37,47,35,34,39,50,46,43,44,53,48,43,37,32,55,48,48,47,52,52,49,38,50,57,42,33,32,46,37,48,39,55,41,37,60,36,41,51,48,42,37,32,54,59,47,40,53,60,40,46,37,48,54,45,32,47,30,47,58,33,47,49,38,39,39,38,44,48,42,59,48,46,30,46,54,41,47,31,53,57,47,50,49,37,44,50,43,42,36,43,47,35,32,56,40,43,32,37,39,39,51,43,48,40,33,41,53,54,46,42,37,52,47,48,53,45,59,60,49,48,35,38,37,56,47,45,48,49,46,46,39,53,52,40,59,30,32,46,48,51,58,42,56,51,33,33,41,47,42,36,50,51,34,53,33,51,31,52,59,41,59,46,42,54,58,47,46,60,31,49,47,50,37,56,43,51,38,44,43,36,41,42,43,59,41,34,48,49,57,39,34,41,49,46,39,35,48,47,53,39,60,56,33,48,46,42,35,43,35,41,48,54,39,34,56,43,56,53,48,54,47,47,48,50,48,33,55,31,54,54,39,33,35,37,51,60,45,49,30,50,44,42,45,49,53,40,46,42,57,47,46,57,42,52,35,44,36,47,37,44,35,57,42,42,60,37,39,48,60,44,48,47,52,38,46,34,40,35,38,55,33,33,43,33,45,37,39,41,44,43,37,34,47,57,34,54,36,57,38,58,42,45,38,45,52,53,47,48,38,48,35,31,51,49,38,35,49,43,47,38,41,40,38,53,46,31,43,40,43,34,33,54,34,39,40,46,44,46,58,57,41,58,37,58,58,39,50,60,34,45,45,38,32,44,39,42,54,42,31,51,46,36,53,44,31,30,37,49,30,42,58,31,56,56,46,55,49,42,40,41,44,34,50,51,41,37,36,58,52,56,49,48,37,46,38,51,47,33,46,48,57,40,51,56,33,44,42,45,55,56,46,35,53,40,42,55,53,51,38,52,49,37,49,60,38,50,47,33,51,55,44,56,40,52,31,36,39,38,43,38,52,37,60,49,49,42,53,51,47,34,58,57,57,50,52,31,39,49,49,53,31,59,31,55,51,56,52,55,53,60,46,49,35,41,39,51,39,36,55,45,34,48,38,39,50,51,55,32,58,30,43,45,53,54,36,54,50,49,54,46,52,54,45,51,37,34,37,39,34,37,49,45,49,40,42,46,54,45,46,35,44,43,53,48,52,33,47,38,57,51,47,56,43,53,48,53,55,39,51,58,54,32,54,34,40,60,54,47,54,40,50,51,60,55,30,49,45,38,53,42,52,52,35,55,46,57,50,38,53,47,52,39,53,31,45,49,46,44,52,59,43,39,51,44,37,40,31,55,41,52,54,47,45,44,56,46,33,44,37,51,48,57,60,52,57,42,59,36,31,59,55,35,37,36,50,48,55,34,45,42,39,50,51,42,34,45,46,43,55,57,48,45,32,42,33,54,37,44,30,60,45,34,48,33,46,50,53,44,34,36,39,43,33,43,55,48],"heduc":[12,9,12,10,12,11,12,8,4,12,12,14,16,12,17,12,12,12,11,10,16,12,17,17,12,17,16,13,17,10,10,17,13,8,17,8,16,12,12,17,16,12,16,8,12,12,16,11,13,12,12,12,10,11,4,14,15,17,16,12,13,12,8,12,12,12,17,8,8,10,16,12,7,9,12,12,12,17,14,16,12,12,11,17,8,17,15,10,16,8,14,12,17,12,17,12,10,17,17,13,10,12,14,17,12,14,8,13,10,17,16,14,16,17,12,9,14,6,13,12,16,12,14,12,12,12,17,12,12,12,10,12,12,12,10,10,11,13,14,13,14,13,17,8,10,7,12,12,16,16,16,16,14,16,16,17,11,14,13,9,12,17,14,17,12,12,17,16,10,12,9,15,9,11,16,5,17,8,11,12,13,12,8,17,12,17,17,12,17,16,8,12,12,12,14,14,9,12,12,14,8,16,16,12,12,11,9,8,12,7,10,12,12,7,8,12,16,8,12,8,10,11,12,17,14,16,17,17,12,9,12,7,14,12,12,16,8,10,17,16,11,12,17,17,12,9,10,12,12,17,15,8,16,12,12,17,17,12,16,10,16,8,14,16,12,12,17,12,12,17,14,11,11,12,13,12,13,12,12,9,17,12,16,15,6,14,7,10,17,17,14,14,15,10,4,15,14,15,12,17,16,17,6,14,14,12,8,9,11,12,12,17,12,8,17,16,12,10,16,12,12,12,10,12,12,12,16,13,12,15,14,16,10,4,14,12,8,12,8,12,17,12,16,12,16,16,12,13,10,17,12,16,12,13,16,16,17,16,10,8,12,12,17,14,8,11,8,16,16,17,14,12,17,12,10,14,8,12,16,12,10,14,12,7,12,17,9,10,14,12,6,12,13,17,12,14,8,16,16,9,14,5,16,12,12,14,9,12,12,8,10,17,12,12,17,12,12,12,11,8,16,10,17,12,8,11,12,11,15,16,17,16,16,13,15,12,12,8,12,7,6,12,14,12,12,17,10,12,12,17,12,15,16,16,12,12,12,11,12,12,12,14,12,13,12,16,16,14,17,11,12,12,12,9,11,12,11,9,12,16,12,13,17,17,8,8,9,8,8,17,14,17,12,10,12,12,10,8,16,11,12,17,17,16,12,16,17,12,16,12,11,14,16,9,12,14,14,7,12,11,8,11,16,10,9,12,12,16,10,12,7,12,17,13,16,12,12,11,12,8,8,12,16,12,8,17,12,8,12,12,12,5,12,12,16,16,12,16,9,13,12,7,12,16,12,10,12,11,17,12,12,12,10,12,17,12,12,12,12,12,17,16,12,10,16,5,13,17,12,13,8,14,12,12,12,8,15,11,7,12,12,13,13,8,14,11,10,12,11,16,12,14,12,12,12,14,7,12,12,10,12,12,15,11,8,13,10,14,12,12,6,10,16,12,10,12,17,13,8,4,14,16,12,17,17,10,16,12,12,8,12,14,9,17,12,12,16,8,12,9,17,16,13,8,12,7,12,8,12,17,12,17,12,8,17,10,5,15,12,17,6,17,17,12,11,12,15,12,8,10,14,11,8,17,14,13,16,9,16,12,12,10,13,8,12,10,8,15,16,12,14,11,12,13,17,11,16,12,7,7,16,16,17,7,3,12,16,15,12,17,16,16,12,14,17,14,10,12,16,12,14,12,14,12,12,12,4,12,16,12,12,8,12],"hwage":[4.028800010681152,8.44159984588623,3.580699920654297,3.5416998863220215,10.0,6.710599899291992,3.4277000427246094,2.5485000610351562,4.220600128173828,5.714300155639648,9.795900344848633,8.0,5.3003997802734375,4.341300010681152,10.869999885559082,9.149900436401367,6.122399806976318,6.149799823760986,6.916999816894531,4.710299968719482,3.13100004196167,4.0,7.222700119018555,7.965199947357178,4.088399887084961,14.180999755859375,6.535900115966797,8.5,6.276199817657471,5.2083001136779785,2.782099962234497,4.910699844360352,5.8668999671936035,7.519999980926514,7.544899940490723,5.538000106811523,6.923099994659424,5.0,7.306399822235107,11.218000411987305,3.8461999893188477,5.836599826812744,13.725000381469727,6.349299907684326,5.252799987792969,1.3075000047683716,2.799799919128418,2.6960999965667725,7.56879997253418,3.4077000617980957,6.54010009765625,7.213900089263916,6.273200035095215,5.882400035858154,3.809499979019165,6.377600193023682,6.045300006866455,8.81190013885498,8.876500129699707,3.3420000076293945,3.1835999488830566,6.914899826049805,5.514699935913086,5.280799865722656,3.200000047683716,5.8790998458862305,6.25,7.4878997802734375,6.9766998291015625,8.0,4.131899833679199,14.47599983215332,5.734300136566162,3.3742001056671143,1.833299994468689,5.602499961853027,4.297500133514404,3.916100025177002,4.878699779510498,9.24020004272461,6.651899814605713,4.621699810028076,9.974100112915039,20.917999267578125,1.940000057220459,8.835100173950195,4.6666998863220215,5.1894001960754395,18.724000930786133,10.416999816894531,8.845800399780273,7.568999767303467,4.450699806213379,9.32040023803711,9.168700218200684,6.483399868011475,7.8125,11.404000282287598,5.086999893188477,6.975800037384033,5.286300182342529,11.562000274658203,8.606100082397461,12.805000305175781,6.6946001052856445,8.33329963684082,4.1666998863220215,5.475900173187256,5.144000053405762,11.666999816894531,7.2916998863220215,4.861100196838379,12.163999557495117,10.822999954223633,12.477999687194824,6.1620001792907715,7.184599876403809,7.0929999351501465,17.826000213623047,6.39300012588501,11.718999862670898,4.788300037384033,4.232800006866455,7.106599807739258,8.33329963684082,6.988800048828125,9.591300010681152,6.020400047302246,2.968600034713745,7.0,7.162700176239014,4.736400127410889,8.781000137329102,9.831500053405762,6.649600028991699,9.84850025177002,9.803899765014648,8.26039981842041,9.06760025024414,8.508199691772461,7.156499862670898,7.042300224304199,6.593400001525879,4.345699787139893,7.236199855804443,1.7400000095367432,6.896599769592285,5.045499801635742,17.25,8.33329963684082,9.375,8.279000282287598,4.5,4.19950008392334,16.06399917602539,11.277000427246094,0.5493999719619751,9.54800033569336,5.3333001136779785,5.454500198364258,5.902599811553955,9.857600212097168,11.6850004196167,6.227799892425537,9.174799919128418,6.2972002029418945,10.470999717712402,14.583000183105469,6.214300155639648,6.628799915313721,3.8245999813079834,7.8125,3.480600118637085,5.550000190734863,11.593999862670898,9.523799896240234,7.2804999351501465,3.0,10.399999618530273,10.050000190734863,8.786600112915039,10.140000343322754,5.0,11.887999534606934,13.333000183105469,8.6806001663208,7.2916998863220215,3.524199962615967,6.18179988861084,2.9755001068115234,4.576900005340576,3.105600118637085,5.822800159454346,7.5,8.33329963684082,9.234700202941895,5.5,6.0,6.6666998863220215,13.060999870300293,12.793999671936035,12.0,6.730000019073486,6.678999900817871,4.394499778747559,4.6875,7.69890022277832,4.328700065612793,6.741600036621094,9.352499961853027,9.142900466918945,2.6417999267578125,7.364999771118164,1.406599998474121,1.5191999673843384,3.343899965286255,2.910599946975708,4.383399963378906,4.209799766540527,3.712899923324585,10.605999946594238,8.638199806213379,3.836699962615967,7.167099952697754,8.86340045928955,7.7368998527526855,9.17020034790039,11.289999961853027,6.326900005340576,4.746799945831299,4.888500213623047,2.4842000007629395,8.54699993133545,6.637899875640869,3.186300039291382,4.546599864959717,12.788999557495117,6.5279998779296875,16.402999877929688,7.0,13.541999816894531,6.7129998207092285,5.448699951171875,6.68720006942749,9.094300270080566,6.533699989318848,4.685999870300293,8.0,4.052999973297119,8.163299560546875,16.5,3.4614999294281006,11.361000061035156,3.8910999298095703,9.605899810791016,2.6686999797821045,8.886500358581543,6.36359977722168,17.72800064086914,5.292300224304199,15.685999870300293,5.242300033569336,3.0394999980926514,16.7450008392334,3.75,5.814000129699707,10.833000183105469,9.002900123596191,6.539999961853027,5.978300094604492,8.624799728393555,4.832900047302246,10.909000396728516,3.886399984359741,8.45740032196045,5.0,7.421199798583984,4.493800163269043,7.025199890136719,3.2788000106811523,1.2861000299453735,5.555600166320801,7.495100021362305,22.108999252319336,9.057999610900879,11.538000106811523,6.046800136566162,1.3653000593185425,16.549999237060547,8.771900177001953,9.63539981842041,6.678800106048584,7.572700023651123,7.8125,1.9835000038146973,9.523799896240234,6.425000190734863,10.984000205993652,12.765999794006348,9.554499626159668,5.496699810028076,9.761799812316895,5.0,5.999499797821045,6.914899826049805,4.966899871826172,2.3896000385284424,4.512199878692627,9.230799674987793,11.458000183105469,7.6992998123168945,4.183000087738037,8.33329963684082,5.1041998863220215,8.227100372314453,5.663400173187256,5.2220001220703125,7.190000057220459,13.906999588012695,6.016300201416016,7.678199768066406,5.311200141906738,4.122799873352051,7.8125,4.605299949645996,3.974600076675415,15.062999725341797,4.506400108337402,5.882400035858154,10.227999687194824,6.57889986038208,8.814499855041504,2.9528000354766846,4.517300128936768,5.128200054168701,4.145100116729736,8.791199684143066,7.306099891662598,6.006899833679199,8.33329963684082,11.529000282287598,6.6666998863220215,8.6806001663208,3.4679999351501465,3.032099962234497,13.807000160217285,6.217400074005127,4.230800151824951,11.470000267028809,12.244999885559082,9.21049976348877,6.330900192260742,7.803899765014648,7.6753997802734375,15.581999778747559,9.643600463867188,12.88599967956543,6.55109977722168,8.25,1.3791999816894531,5.263199806213379,10.526000022888184,10.0,12.54800033569336,4.620699882507324,1.8539999723434448,7.426599979400635,13.29800033569336,26.577999114990234,13.958999633789062,13.12600040435791,7.888299942016602,8.656000137329102,3.410900115966797,4.6255998611450195,4.2104997634887695,4.2708001136779785,3.342400074005127,8.635899543762207,6.7581000328063965,0.5842999815940857,5.335000038146973,4.710100173950195,4.979700088500977,2.9762001037597656,12.744000434875488,3.8461999893188477,7.223299980163574,8.807700157165527,5.38640022277832,3.6846001148223877,1.8437000513076782,1.301300048828125,7.2221999168396,7.35290002822876,11.86400032043457,5.332699775695801,5.5,7.230800151824951,7.0,7.213699817657471,4.5,8.863200187683105,9.33329963684082,3.8262999057769775,5.444799900054932,8.763400077819824,8.399999618530273,5.1020002365112305,7.410099983215332,5.352700233459473,19.562000274658203,5.0782999992370605,0.5127999782562256,5.4019999504089355,7.86460018157959,6.053100109100342,5.0,7.6828999519348145,6.038599967956543,5.85099983215332,6.741600036621094,8.108099937438965,5.306099891662598,7.270899772644043,8.177599906921387,7.100599765777588,6.584400177001953,7.85290002822876,11.928999900817871,18.0,10.022000312805176,9.33329963684082,6.085000038146973,5.705399990081787,9.118499755859375,7.207200050354004,5.314599990844727,8.28279972076416,7.057799816131592,6.165900230407715,2.700000047683716,7.662799835205078,1.8490999937057495,3.8461999893188477,9.054300308227539,9.375,8.33329963684082,9.373299598693848,4.481800079345703,5.347599983215332,3.202699899673462,12.800999641418457,6.910299777984619,4.229300022125244,4.44789981842041,8.052300453186035,7.50570011138916,7.474699974060059,6.321800231933594,2.1354000568389893,4.209199905395508,0.7595000267028809,4.807700157165527,12.788000106811523,7.142899990081787,15.152000427246094,7.908199787139893,6.972799777984619,4.918099880218506,8.311200141906738,7.142899990081787,5.688899993896484,7.0833001136779785,5.692200183868408,11.399999618530273,1.4151999950408936,2.750699996948242,6.618199825286865,9.272500038146973,12.286999702453613,2.8548998832702637,7.970900058746338,19.444000244140625,1.4805999994277954,1.891800045967102,6.921500205993652,10.692000389099121,9.947400093078613,19.0,7.4882001876831055,9.258999824523926,11.321999549865723,6.447000026702881,6.5777997970581055,6.099999904632568,4.230800151824951,2.2170000076293945,6.518899917602539,6.492300033569336,11.36400032043457,9.876500129699707,7.657599925994873,8.3016996383667,14.11400032043457,16.0,11.291000366210938,2.3394999504089355,7.7993998527526855,6.0,6.689300060272217,8.536600112915039,13.829999923706055,1.4800000190734863,8.571399688720703,8.229900360107422,8.387700080871582,7.365099906921387,3.441499948501587,3.3536999225616455,2.9762001037597656,5.181000232696533,10.293000221252441,13.243000030517578,3.6458001136779785,10.406999588012695,8.211700439453125,8.673500061035156,8.320799827575684,4.2870001792907715,10.5,7.978700160980225,11.814000129699707,6.111100196838379,12.57800006866455,11.244000434875488,2.740799903869629,4.444399833679199,5.826700210571289,2.3478000164031982,4.475500106811523,8.498600006103516,7.182499885559082,10.869999885559082,7.122200012207031,10.659199714660645,3.27620005607605,7.752099990844727,11.944999694824219,4.6153998374938965,13.020999908447266,2.6666998863220215,8.83329963684082,2.3668999671936035,5.0,7.459700107574463,7.7519001960754395,5.405399799346924,6.123899936676025,8.336899757385254,7.127699851989746,6.1203999519348145,3.1110999584198,12.16100025177002,5.3846001625061035,3.983799934387207,7.469699859619141,11.41100025177002,12.935999870300293,5.612199783325195,6.809899806976318,8.506600379943848,5.507999897003174,7.228499889373779,9.454500198364258,8.983499526977539,5.984600067138672,3.962899923324585,7.057499885559082,7.156499862670898,4.014500141143799,3.8828999996185303,7.978700160980225,5.036600112915039,7.076900005340576,3.6184000968933105,13.465999603271484,14.531000137329102,6.800000190734863,6.6666998863220215,5.917200088500977,10.239999771118164,8.156599998474121,6.677499771118164,0.9614999890327454,16.906999588012695,13.569999694824219,8.932900428771973,4.737199783325195,8.510600090026855,5.251100063323975,21.785999298095703,7.912499904632568,7.10830020904541,5.043399810791016,2.2441999912261963,8.5068998336792,7.575799942016602,5.882400035858154,40.441001892089844,6.23390007019043,9.297100067138672,0.7038000226020813,2.5425000190734863,5.0833001136779785,7.684299945831299,4.0625,6.5106000900268555,2.9509999752044678,5.673799991607666,12.765999794006348,6.0,9.295499801635742,5.132400035858154,9.065899848937988,11.930999755859375,6.716400146484375,4.585100173950195,9.256699562072754,8.565600395202637,6.740699768066406,9.878800392150879,9.375,6.2769999504089355,6.424099922180176,8.371800422668457,12.220000267028809,3.561199903488159,8.866999626159668,1.8515000343322754,8.076899528503418,8.979599952697754,6.661799907684326,11.107000350952148,14.07699966430664,0.4120999872684479,23.809999465942383,9.57450008392334,1.9285999536514282,2.5782999992370605,7.227399826049805,8.800000190734863,7.75,14.687999725341797,10.487000465393066,4.025300025939941,11.765000343322754,9.523799896240234,6.907899856567383,5.151000022888184,20.496000289916992,13.555000305175781,14.795999526977539,1.690500020980835,7.229599952697754,4.115200042724609,2.999000072479248,8.049200057983398,8.57699966430664,9.32349967956543,4.705900192260742,9.134599685668945,7.767000198364258,4.1269001960754395,10.0,4.072700023651123,7.85290002822876,7.816800117492676,9.16670036315918,29.643999099731445,4.076099872589111,8.362000465393066,12.062000274658203,2.3250999450683594,10.010000228881836,5.273399829864502,10.416999816894531,7.5,6.352099895477295,3.8071000576019287,9.909899711608887,2.670099973678589,4.395599842071533,7.9710001945495605,15.428999900817871,1.9853999614715576,7.256199836730957,7.035200119018555,8.134699821472168,11.980999946594238,5.992199897766113,4.1458001136779785,8.510199546813965,2.963099956512451,8.814900398254395,2.495500087738037,4.884300231933594,10.199999809265137,10.0,5.357100009918213,9.795900344848633,1.3740999698638916,3.4630000591278076,5.040800094604492,16.66699981689453,4.329400062561035,10.192999839782715,7.5833001136779785,4.1203999519348145,4.807700157165527,3.15310001373291,19.0,6.053500175476074,3.7874999046325684,2.9286999702453613,9.297200202941895,9.382699966430664,26.5310001373291,40.50899887084961,15.15999984741211,18.964000701904297,5.415200233459473,1.9988000392913818,8.0,11.152999877929688,5.952400207519531,2.1194000244140625,3.838399887084961,17.361000061035156,8.009200096130371,3.0,10.58899974822998,10.913000106811523,5.603300094604492,7.936500072479248,2.9475998878479004,2.0562000274658203,1.301300048828125,9.271499633789062,4.863800048828125,1.0898000001907349,12.4399995803833,6.089700222015381],"faminc":[16310,21800,21040,7300,27300,19495,21152,18900,20405,20425,32300,28700,15500,16860,31431,19180,18600,19151,18100,20300,30419,14090,22679,12160,12487,29850,18100,26000,26100,17730,6719,18550,24600,23100,24656,15897,20320,21384,25561,36550,15810,25500,24000,22172,17930,7000,25300,16212,22650,6985,30000,18500,16658,10300,11000,19900,32500,37300,30018,12807,39500,22050,15500,13810,11950,19175,17900,15850,27017,18900,21800,33552,22650,15200,13120,21660,18190,9600,13755,35350,12405,12180,22962,25700,3305,32950,17000,13250,50750,15632,28316,17290,33600,29200,19870,16225,28600,30800,25700,27000,12077,29612,24479,79750,20050,21500,16120,24686,24669,26400,16245,23300,27200,51000,55000,15389,23150,29774,91044,28200,36150,15652,18900,23600,36200,18700,24125,15800,19742,22600,17500,19820,20155,37300,24860,21450,29650,23000,21120,26000,28000,45500,16000,18232,28160,5965,19000,36872,42000,26900,30800,21520,24795,12900,42700,38800,2500,26921,18300,17200,14209,32300,21400,14700,25516,13300,31000,48800,15519,19500,14545,22897,14300,14884,27400,16400,25704,12800,40000,47000,25872,26868,18000,30200,26220,40500,33570,16917,18000,8337,17100,17800,13740,27000,32600,28030,23100,24580,29000,42430,41800,39100,31800,22200,19500,14027,21195,19013,20900,26820,12800,7850,18600,5380,6114,8234,20646,16640,13900,11500,34000,28700,9563,20960,38590,27900,25633,35200,29500,10000,19800,12900,26080,13066,12500,35600,19424,26250,36525,34700,8311,28626,24400,14025,21367,14136,19900,37000,18500,34550,49620,10400,33000,16200,22660,16000,25780,20675,40213,15500,35207,35702,17800,50900,17280,15150,36200,17465,45205,14500,32011,35200,13579,10455,32600,19150,24400,21700,26201,11920,16300,16500,30000,62500,58500,40900,16308,9300,35700,35700,24500,13000,52600,25360,9400,26800,33040,26350,39000,35100,22502,21950,13000,18180,20957,13700,20000,12260,24850,29150,23591,24717,30455,19600,31875,24055,18795,12198,52645,16600,32590,10020,12048,39750,15700,24250,43210,37100,23820,31600,24000,30750,11050,12239,12870,17200,23980,18600,23920,16084,31100,20460,36000,17302,16450,41170,20130,9200,24751,57300,37200,14000,20610,14800,40005,23750,35300,17350,21650,6740,32275,33220,26500,38700,15400,19007,16771,31100,66300,43550,37250,24900,24200,16200,11431,13200,15420,18400,43500,21972,7774,24470,13600,22500,13600,90800,10776,19007,23900,26060,13300,15620,16500,20880,30600,39000,15428,23300,42100,36430,26000,62060,28300,24149,28141,23057,28900,24000,13900,31810,19840,25490,20800,2400,32650,16370,35500,15100,14100,19600,19434,23882,17300,19772,35641,34220,30000,18000,21025,23600,22800,35910,21700,21823,31000,15300,12925,15830,30200,16600,11000,15000,20528,13126,15550,18010,18874,24800,17500,16150,15189,6000,37250,27760,9090,14500,19700,16788,18520,20950,7574,10027,5000,7040,40800,16050,33100,33856,20500,28600,18750,20300,13420,18400,16682,32685,7050,10867,18220,26613,25000,15700,40250,73600,10592,8000,13400,23700,18900,48300,24470,28630,25320,13530,14800,17400,15980,16576,21850,14600,21600,24000,20883,19500,42800,41500,18965,16100,14700,18800,14750,21000,35400,10700,24500,17045,18800,14000,18214,20177,8300,14200,21768,29553,4350,24000,18300,17200,16476,13400,44988,18200,28000,11550,28450,15096,8009,10040,16700,8400,13000,17970,18450,31000,24135,31700,10190,21574,26680,17700,29400,22159,35000,8630,17080,32500,16000,18850,17500,19392,14450,21800,7700,31800,17258,13399,16073,23260,37300,11000,13075,13700,25100,18600,29000,19237,19855,9450,30000,15000,24701,15900,16240,21100,23000,6340,42250,14694,21417,20200,12090,24760,23000,19365,5550,68035,29300,18500,22582,21500,28070,50300,23500,15500,13440,8100,9800,20300,15000,56100,22846,22225,17635,18500,13390,15150,16200,33920,14000,16736,30650,12400,19022,11203,19876,57000,18290,20220,22150,30623,9380,22000,23675,33671,12367,21950,32000,22610,12092,3777,36000,26900,32242,35020,37600,1500,96000,18150,15500,14000,14756,22000,24466,24400,24000,15500,30800,10660,13350,10090,55600,25700,29000,7286,37752,13072,7044,18200,27000,30300,12000,31500,27092,20968,27000,11225,37700,28200,34000,63200,7500,17410,51000,12916,21900,17640,20000,15000,14060,15825,16510,13000,10000,22000,29800,15000,22300,14550,19730,35000,21014,10876,27850,9560,30300,7720,10550,24106,22995,6000,24350,7608,28200,16150,51200,12646,19000,19000,14400,7232,21943,47500,28900,12400,6531,22422,22200,77000,88000,26040,63500,12100,17505,18000,28069,14000,8117,11895,45250,31106,4000,40500,21620,23426,26000,7840,6800,5330,28200,10000,9952,24984,28363],"mtr":[0.7214999794960022,0.6614999771118164,0.6915000081062317,0.781499981880188,0.6215000152587891,0.6915000081062317,0.6915000081062317,0.6915000081062317,0.7515000104904175,0.6915000081062317,0.5814999938011169,0.6215000152587891,0.7214999794960022,0.7214999794960022,0.5814999938011169,0.7214999794960022,0.6915000081062317,0.7214999794960022,0.6915000081062317,0.6915000081062317,0.6215000152587891,0.7214999794960022,0.6614999771118164,0.7214999794960022,0.7515000104904175,0.5814999938011169,0.6915000081062317,0.6614999771118164,0.6215000152587891,0.7214999794960022,0.7515000104904175,0.6915000081062317,0.6614999771118164,0.6915000081062317,0.6614999771118164,0.7515000104904175,0.6915000081062317,0.6614999771118164,0.6215000152587891,0.5799999833106995,0.7214999794960022,0.6215000152587891,0.6614999771118164,0.6614999771118164,0.7214999794960022,0.781499981880188,0.7214999794960022,0.7214999794960022,0.6614999771118164,0.781499981880188,0.6915000081062317,0.6915000081062317,0.7515000104904175,0.7515000104904175,0.7515000104904175,0.6915000081062317,0.6399999856948853,0.5799999833106995,0.5814999938011169,0.7515000104904175,0.5515000224113464,0.6915000081062317,0.7214999794960022,0.7214999794960022,0.7515000104904175,0.6915000081062317,0.6915000081062317,0.7214999794960022,0.6915000081062317,0.6915000081062317,0.6915000081062317,0.5515000224113464,0.6614999771118164,0.7914999723434448,0.7214999794960022,0.6614999771118164,0.7214999794960022,0.7515000104904175,0.7515000104904175,0.6614999771118164,0.7214999794960022,0.7515000104904175,0.6614999771118164,0.6215000152587891,0.7914999723434448,0.5814999938011169,0.6915000081062317,0.7515000104904175,0.4415000081062317,0.7714999914169312,0.6215000152587891,0.7214999794960022,0.6215000152587891,0.6215000152587891,0.6915000081062317,0.7214999794960022,0.6915000081062317,0.5814999938011169,0.6915000081062317,0.6215000152587891,0.7714999914169312,0.6614999771118164,0.6915000081062317,0.4415000081062317,0.6915000081062317,0.6915000081062317,0.6915000081062317,0.7214999794960022,0.6915000081062317,0.6614999771118164,0.7214999794960022,0.6614999771118164,0.6215000152587891,0.46149998903274536,0.46149998903274536,0.7214999794960022,0.6614999771118164,0.6215000152587891,0.4415000081062317,0.5814999938011169,0.5515000224113464,0.7214999794960022,0.7515000104904175,0.6614999771118164,0.6100000143051147,0.6915000081062317,0.6614999771118164,0.7214999794960022,0.7214999794960022,0.6915000081062317,0.7214999794960022,0.6915000081062317,0.6915000081062317,0.5799999833106995,0.7214999794960022,0.6614999771118164,0.6215000152587891,0.6614999771118164,0.6915000081062317,0.6215000152587891,0.6215000152587891,0.5199999809265137,0.7214999794960022,0.6915000081062317,0.7214999794960022,0.8015000224113464,0.7214999794960022,0.5515000224113464,0.49149999022483826,0.6215000152587891,0.5814999938011169,0.6915000081062317,0.6915000081062317,0.7214999794960022,0.49149999022483826,0.5214999914169312,0.9415000081062317,0.6215000152587891,0.6915000081062317,0.7214999794960022,0.7515000104904175,0.5814999938011169,0.7214999794960022,0.7214999794960022,0.6215000152587891,0.7515000104904175,0.5814999938011169,0.49149999022483826,0.7214999794960022,0.6915000081062317,0.7214999794960022,0.6915000081062317,0.7214999794960022,0.7515000104904175,0.6215000152587891,0.7214999794960022,0.6215000152587891,0.7214999794960022,0.6215000152587891,0.6614999771118164,0.6614999771118164,0.6915000081062317,0.6915000081062317,0.5814999938011169,0.6614999771118164,0.5814999938011169,0.6100000143051147,0.7214999794960022,0.7214999794960022,0.7515000104904175,0.7214999794960022,0.7515000104904175,0.7515000104904175,0.6215000152587891,0.6215000152587891,0.6614999771118164,0.6614999771118164,0.6614999771118164,0.6215000152587891,0.5214999914169312,0.5214999914169312,0.5799999833106995,0.5814999938011169,0.6915000081062317,0.6915000081062317,0.7515000104904175,0.6614999771118164,0.6915000081062317,0.6614999771118164,0.6215000152587891,0.7515000104904175,0.7515000104904175,0.7214999794960022,0.7714999914169312,0.7714999914169312,0.7515000104904175,0.7214999794960022,0.7214999794960022,0.7214999794960022,0.781499981880188,0.5515000224113464,0.6614999771118164,0.7515000104904175,0.6915000081062317,0.6215000152587891,0.6614999771118164,0.6215000152587891,0.5515000224113464,0.5814999938011169,0.7515000104904175,0.6915000081062317,0.7214999794960022,0.6215000152587891,0.7515000104904175,0.7214999794960022,0.5814999938011169,0.7515000104904175,0.6614999771118164,0.5515000224113464,0.6100000143051147,0.7515000104904175,0.6915000081062317,0.6614999771118164,0.7214999794960022,0.6915000081062317,0.7515000104904175,0.7515000104904175,0.5214999914169312,0.6915000081062317,0.5515000224113464,0.46149998903274536,0.781499981880188,0.5515000224113464,0.7214999794960022,0.6915000081062317,0.7214999794960022,0.6614999771118164,0.7214999794960022,0.5515000224113464,0.7214999794960022,0.5814999938011169,0.5515000224113464,0.7214999794960022,0.49149999022483826,0.6915000081062317,0.7214999794960022,0.5814999938011169,0.7214999794960022,0.6100000143051147,0.7515000104904175,0.5814999938011169,0.6215000152587891,0.7515000104904175,0.7515000104904175,0.5515000224113464,0.6915000081062317,0.6614999771118164,0.6915000081062317,0.6215000152587891,0.7515000104904175,0.7214999794960022,0.7214999794960022,0.5814999938011169,0.4415000081062317,0.4415000081062317,0.5214999914169312,0.6915000081062317,0.7515000104904175,0.5515000224113464,0.6399999856948853,0.6614999771118164,0.7214999794960022,0.4415000081062317,0.6614999771118164,0.7515000104904175,0.6215000152587891,0.6614999771118164,0.6215000152587891,0.5214999914169312,0.6100000143051147,0.6614999771118164,0.6915000081062317,0.7515000104904175,0.7214999794960022,0.6915000081062317,0.7214999794960022,0.6915000081062317,0.7515000104904175,0.6614999771118164,0.5814999938011169,0.6614999771118164,0.6614999771118164,0.6215000152587891,0.6915000081062317,0.6399999856948853,0.6614999771118164,0.7214999794960022,0.7515000104904175,0.49149999022483826,0.7214999794960022,0.6215000152587891,0.7515000104904175,0.7515000104904175,0.6215000152587891,0.7214999794960022,0.6614999771118164,0.5214999914169312,0.6215000152587891,0.6614999771118164,0.5814999938011169,0.6614999771118164,0.5814999938011169,0.7515000104904175,0.7515000104904175,0.7515000104904175,0.7214999794960022,0.6614999771118164,0.6915000081062317,0.6915000081062317,0.7515000104904175,0.5814999938011169,0.6614999771118164,0.5515000224113464,0.7214999794960022,0.7214999794960022,0.5814999938011169,0.6614999771118164,0.7515000104904175,0.6614999771118164,0.5,0.5814999938011169,0.7214999794960022,0.6915000081062317,0.7214999794960022,0.5515000224113464,0.6614999771118164,0.5515000224113464,0.6915000081062317,0.6614999771118164,0.7914999723434448,0.6915000081062317,0.7200000286102295,0.6215000152587891,0.5214999914169312,0.7214999794960022,0.6915000081062317,0.7214999794960022,0.5814999938011169,0.5,0.49149999022483826,0.6215000152587891,0.6614999771118164,0.6614999771118164,0.7214999794960022,0.7515000104904175,0.7515000104904175,0.7714999914169312,0.6915000081062317,0.49149999022483826,0.6915000081062317,0.7714999914169312,0.6915000081062317,0.7214999794960022,0.7214999794960022,0.7214999794960022,0.4415000081062317,0.7515000104904175,0.7515000104904175,0.6614999771118164,0.6215000152587891,0.7214999794960022,0.7214999794960022,0.7214999794960022,0.6915000081062317,0.6614999771118164,0.6215000152587891,0.7214999794960022,0.6614999771118164,0.5214999914169312,0.6399999856948853,0.6915000081062317,0.7515000104904175,0.6215000152587891,0.6614999771118164,0.6614999771118164,0.6614999771118164,0.6215000152587891,0.6614999771118164,0.7214999794960022,0.6915000081062317,0.6915000081062317,0.6614999771118164,0.6915000081062317,0.8015000224113464,0.5814999938011169,0.7214999794960022,0.5515000224113464,0.7515000104904175,0.7515000104904175,0.7214999794960022,0.7214999794960022,0.7214999794960022,0.7214999794960022,0.7214999794960022,0.6215000152587891,0.5814999938011169,0.5814999938011169,0.6915000081062317,0.6614999771118164,0.6614999771118164,0.6614999771118164,0.5814999938011169,0.6614999771118164,0.7515000104904175,0.6614999771118164,0.7214999794960022,0.7214999794960022,0.7515000104904175,0.6915000081062317,0.7214999794960022,0.7515000104904175,0.7214999794960022,0.7214999794960022,0.7515000104904175,0.7214999794960022,0.7214999794960022,0.7214999794960022,0.6614999771118164,0.6915000081062317,0.7214999794960022,0.7214999794960022,0.781499981880188,0.5515000224113464,0.6215000152587891,0.7714999914169312,0.7214999794960022,0.7214999794960022,0.6915000081062317,0.6915000081062317,0.6915000081062317,0.8015000224113464,0.7714999914169312,0.9415000081062317,0.7914999723434448,0.5214999914169312,0.7214999794960022,0.5814999938011169,0.7214999794960022,0.6915000081062317,0.5814999938011169,0.6915000081062317,0.7214999794960022,0.7214999794960022,0.7214999794960022,0.7214999794960022,0.6215000152587891,0.8015000224113464,0.781499981880188,0.7214999794960022,0.6915000081062317,0.6215000152587891,0.7515000104904175,0.5214999914169312,0.4415000081062317,0.7515000104904175,0.7515000104904175,0.7214999794960022,0.6614999771118164,0.6915000081062317,0.46149998903274536,0.6614999771118164,0.6215000152587891,0.6215000152587891,0.7515000104904175,0.7214999794960022,0.7515000104904175,0.781499981880188,0.7214999794960022,0.6915000081062317,0.7214999794960022,0.6614999771118164,0.6614999771118164,0.6915000081062317,0.6915000081062317,0.6215000152587891,0.5214999914169312,0.6915000081062317,0.7214999794960022,0.7214999794960022,0.7214999794960022,0.7515000104904175,0.6915000081062317,0.6215000152587891,0.7515000104904175,0.6614999771118164,0.7214999794960022,0.6915000081062317,0.7214999794960022,0.7214999794960022,0.7515000104904175,0.781499981880188,0.7515000104904175,0.6915000081062317,0.5814999938011169,0.9415000081062317,0.6614999771118164,0.6915000081062317,0.7214999794960022,0.6915000081062317,0.7515000104904175,0.5214999914169312,0.6915000081062317,0.6215000152587891,0.7515000104904175,0.6215000152587891,0.7515000104904175,0.781499981880188,0.7515000104904175,0.7214999794960022,0.781499981880188,0.7214999794960022,0.7214999794960022,0.7214999794960022,0.6614999771118164,0.7214999794960022,0.5814999938011169,0.7914999723434448,0.7214999794960022,0.6215000152587891,0.7515000104904175,0.6215000152587891,0.7515000104904175,0.5814999938011169,0.7914999723434448,0.7515000104904175,0.7214999794960022,0.7214999794960022,0.7515000104904175,0.6915000081062317,0.6915000081062317,0.7214999794960022,0.6915000081062317,0.7515000104904175,0.5814999938011169,0.7515000104904175,0.7515000104904175,0.7214999794960022,0.6614999771118164,0.5515000224113464,0.7515000104904175,0.7515000104904175,0.7214999794960022,0.6614999771118164,0.6915000081062317,0.6215000152587891,0.6915000081062317,0.7214999794960022,0.7515000104904175,0.5814999938011169,0.7214999794960022,0.6614999771118164,0.7214999794960022,0.7214999794960022,0.7515000104904175,0.6614999771118164,0.7714999914169312,0.49149999022483826,0.7214999794960022,0.7214999794960022,0.6614999771118164,0.7214999794960022,0.6614999771118164,0.6915000081062317,0.7214999794960022,0.9415000081062317,0.4415000081062317,0.6215000152587891,0.6915000081062317,0.7214999794960022,0.7214999794960022,0.7515000104904175,0.4415000081062317,0.6614999771118164,0.7515000104904175,0.7714999914169312,0.781499981880188,0.7515000104904175,0.6915000081062317,0.7515000104904175,0.4415000081062317,0.7214999794960022,0.6915000081062317,0.9415000081062317,0.6915000081062317,0.7515000104904175,0.7214999794960022,0.781499981880188,0.6614999771118164,0.7214999794960022,0.7515000104904175,0.6614999771118164,0.7515000104904175,0.6915000081062317,0.7515000104904175,0.6915000081062317,0.4415000081062317,0.6915000081062317,0.6915000081062317,0.6915000081062317,0.6215000152587891,0.7515000104904175,0.6915000081062317,0.6614999771118164,0.7214999794960022,0.7515000104904175,0.6614999771118164,0.5814999938011169,0.7214999794960022,0.7515000104904175,0.9415000081062317,0.5515000224113464,0.6614999771118164,0.6614999771118164,0.5814999938011169,0.5515000224113464,0.9415000081062317,0.4415000081062317,0.6915000081062317,0.7214999794960022,0.7214999794960022,0.7214999794960022,0.6614999771118164,0.6614999771118164,0.6614999771118164,0.6614999771118164,0.7214999794960022,0.6215000152587891,0.7515000104904175,0.7214999794960022,0.7515000104904175,0.4415000081062317,0.6614999771118164,0.5814999938011169,0.781499981880188,0.5214999914169312,0.7515000104904175,0.7714999914169312,0.6915000081062317,0.6215000152587891,0.5814999938011169,0.7515000104904175,0.6614999771118164,0.7214999794960022,0.7515000104904175,0.6614999771118164,0.7515000104904175,0.5814999938011169,0.6614999771118164,0.6614999771118164,0.4415000081062317,0.7914999723434448,0.7214999794960022,0.4415000081062317,0.7515000104904175,0.6614999771118164,0.7515000104904175,0.6915000081062317,0.7214999794960022,0.7214999794960022,0.7214999794960022,0.7214999794960022,0.7214999794960022,0.7515000104904175,0.6614999771118164,0.5814999938011169,0.7214999794960022,0.7214999794960022,0.7214999794960022,0.6915000081062317,0.5515000224113464,0.6614999771118164,0.7515000104904175,0.6215000152587891,0.7515000104904175,0.6215000152587891,0.781499981880188,0.7515000104904175,0.6614999771118164,0.6614999771118164,0.8015000224113464,0.6614999771118164,0.7714999914169312,0.7214999794960022,0.7214999794960022,0.4415000081062317,0.7515000104904175,0.6915000081062317,0.7214999794960022,0.7515000104904175,0.9415000081062317,0.7515000104904175,0.46149998903274536,0.6215000152587891,0.7714999914169312,0.781499981880188,0.6915000081062317,0.6614999771118164,0.4415000081062317,0.4415000081062317,0.6215000152587891,0.4415000081062317,0.7515000104904175,0.7515000104904175,0.6915000081062317,0.6614999771118164,0.7515000104904175,0.7515000104904175,0.7714999914169312,0.49149999022483826,0.6915000081062317,0.8015000224113464,0.5814999938011169,0.7214999794960022,0.7214999794960022,0.6614999771118164,0.9415000081062317,0.7914999723434448,0.7914999723434448,0.6215000152587891,0.7714999914169312,0.7515000104904175,0.6215000152587891,0.6915000081062317],"mothereduc":[12,7,12,7,12,14,14,3,7,7,12,14,16,10,7,16,10,12,7,12,10,12,7,7,12,16,3,3,12,12,7,3,12,7,12,10,3,10,7,14,12,9,14,3,12,12,14,10,7,12,7,7,12,7,7,12,7,17,17,12,14,12,7,7,7,12,12,12,7,12,12,10,7,0,7,12,7,3,10,7,12,12,7,7,7,7,7,7,7,10,7,12,10,12,7,7,7,14,7,12,12,7,7,14,12,10,7,7,7,7,12,7,12,10,10,7,7,7,12,7,7,12,14,12,7,10,7,7,12,10,7,7,12,10,7,12,7,7,7,7,3,12,16,7,3,12,7,12,12,16,12,12,7,14,7,10,7,14,7,7,12,12,17,7,7,3,12,7,7,7,3,7,10,10,12,7,14,10,7,7,10,12,12,7,7,7,12,7,12,12,12,10,12,10,12,12,12,7,12,12,12,12,16,7,16,7,7,10,12,10,0,7,12,12,10,12,3,7,12,10,7,7,7,7,12,12,7,12,7,10,10,7,12,17,7,7,7,7,12,14,7,12,7,7,16,7,10,12,7,16,10,3,16,7,12,7,7,7,12,12,7,10,14,16,7,10,7,14,14,12,7,7,3,7,7,7,12,10,7,3,12,7,12,7,10,7,0,7,10,9,12,12,12,3,9,12,12,14,7,12,12,12,7,12,10,12,7,7,3,12,7,16,12,12,7,14,7,7,12,10,7,3,7,7,10,7,7,12,12,12,10,14,7,7,14,10,10,7,7,7,14,7,12,14,14,14,0,16,7,12,7,10,7,10,10,14,7,12,7,7,12,14,12,7,7,7,12,16,3,16,7,16,7,10,10,10,10,12,10,7,16,7,7,7,7,7,10,10,12,7,7,7,7,14,14,7,7,7,16,12,7,7,12,12,12,10,3,12,12,12,7,16,12,10,10,12,7,7,7,7,7,7,7,7,7,7,12,12,14,14,12,7,7,7,10,7,9,12,12,10,7,7,7,9,7,3,10,12,12,12,7,7,10,10,7,12,7,10,10,16,7,7,12,12,10,12,10,12,12,7,10,7,7,3,10,7,3,12,12,7,12,7,12,12,12,7,7,12,7,7,14,16,12,12,7,12,10,7,12,7,12,12,7,7,14,7,12,12,12,7,10,12,0,7,7,7,7,10,7,7,0,14,12,10,7,7,7,7,7,0,3,12,12,12,12,7,7,0,12,12,0,7,14,12,10,12,3,10,3,7,12,7,12,16,7,10,7,12,9,7,7,0,7,7,7,10,12,7,12,12,7,7,7,12,16,7,12,12,7,10,12,10,7,12,12,7,10,12,12,7,7,12,7,3,7,7,10,7,17,7,7,12,12,7,7,12,7,7,7,9,12,7,12,3,12,7,7,12,7,12,12,7,7,7,7,7,10,14,7,10,3,7,12,7,7,7,7,10,7,7,16,12,7,16,7,7,12,7,7,7,7,12,7,12,7,12,14,7,7,12,16,12,7,10,7,3,3,7,12,10,3,16,10,7,17,7,3,12,7,12,3,10,16,10,7,7,14,7,10,7,3,12,7,12,7,7,10,3,14,12,7,14,12,0,7,7,10,12,12,12,14,7,7,3,7,7,7,7,3,3,7,7,12,7,0,3,7,7,10,12,7,10,12,10,12,12,10,7,16,7,12,7,10,0,3,7,7,7,10,12,10,12,7],"fathereduc":[7,7,7,7,14,7,7,3,7,7,3,7,16,10,7,10,7,12,7,7,16,10,3,7,7,14,7,7,12,12,7,3,10,14,12,3,3,3,7,17,12,9,16,3,7,7,16,10,7,7,7,3,7,7,3,12,7,17,7,7,3,12,7,7,7,12,16,7,7,7,12,10,9,0,10,14,7,3,12,12,7,17,3,7,7,12,7,7,12,10,0,12,10,7,7,7,3,12,7,12,7,7,10,14,7,12,7,7,10,7,12,7,7,17,7,7,7,10,10,12,7,12,7,10,7,10,7,7,7,7,7,7,16,12,7,3,7,7,7,12,7,12,12,14,7,7,7,12,12,14,10,12,7,16,7,17,3,10,9,7,3,16,12,7,7,7,12,3,7,7,7,7,10,10,7,12,17,10,7,7,12,7,12,7,7,7,7,14,7,12,7,7,12,3,7,12,12,7,7,14,12,17,17,7,7,10,7,7,7,3,0,7,12,7,7,12,7,7,12,7,7,3,7,7,10,12,7,12,7,7,7,7,12,7,7,7,7,7,14,17,7,10,7,7,12,7,7,9,7,14,7,3,16,3,16,7,16,12,7,7,12,12,12,16,7,9,7,12,12,10,7,12,7,7,3,10,17,7,3,3,12,7,7,7,10,7,10,7,9,9,12,12,12,7,9,12,7,12,7,12,12,14,7,14,10,12,7,7,12,7,7,12,12,12,12,14,10,7,7,7,7,7,7,7,7,7,12,12,7,14,10,12,7,7,12,7,10,12,10,7,14,7,12,12,7,16,0,12,7,17,7,12,3,7,14,7,12,12,7,7,14,7,12,12,7,7,7,7,3,12,7,7,14,10,10,10,10,12,3,7,16,7,7,0,7,7,10,7,12,7,7,7,7,16,12,10,7,7,16,7,7,7,12,10,10,10,7,10,12,12,7,17,12,16,10,16,7,7,9,3,7,7,7,7,7,7,16,12,12,7,12,7,7,7,7,7,3,7,12,7,7,10,7,9,14,12,10,12,17,12,3,7,12,10,7,7,7,7,10,10,3,7,12,7,7,12,7,12,12,7,10,7,7,3,7,7,3,7,12,7,10,7,10,16,7,7,3,12,7,12,14,7,7,10,7,7,10,7,7,7,12,12,7,7,12,7,12,10,17,7,7,7,7,7,7,7,7,7,0,7,7,9,12,7,7,7,7,3,7,0,3,12,12,12,7,10,7,0,12,7,0,7,17,7,7,12,3,10,3,9,12,7,12,16,0,7,7,10,9,12,10,0,7,7,7,12,16,7,12,7,7,7,10,16,16,7,14,7,7,10,12,14,7,12,12,7,10,10,12,12,7,7,3,3,7,3,14,7,7,7,7,12,12,9,0,12,12,12,7,9,7,12,7,12,12,7,3,12,12,3,12,7,10,7,14,12,10,12,7,10,3,7,10,7,7,7,7,10,7,7,14,16,7,17,7,7,12,7,7,7,7,10,7,12,7,9,12,7,7,3,14,12,3,7,7,3,3,7,7,12,7,17,10,7,7,10,3,16,12,7,3,10,17,7,7,7,16,7,12,14,16,12,7,12,7,7,14,16,12,12,3,7,10,3,7,7,7,7,14,12,14,7,7,7,10,7,7,7,3,7,10,10,7,7,0,7,7,14,10,10,7,10,7,7,12,14,3,7,16,10,7,7,7,0,3,0,3,12,10,12,3,12,7],"unemployment":[5.0,11.0,5.0,5.0,9.5,7.5,5.0,5.0,3.0,5.0,5.0,5.0,5.0,7.5,7.5,7.5,7.5,7.5,5.0,5.0,7.5,3.0,5.0,11.0,5.0,9.5,9.5,11.0,5.0,9.5,7.5,14.0,7.5,5.0,5.0,7.5,11.0,11.0,14.0,5.0,3.0,7.5,9.5,5.0,5.0,3.0,5.0,11.0,3.0,14.0,11.0,9.5,5.0,5.0,7.5,7.5,14.0,7.5,11.0,14.0,7.5,9.5,14.0,9.5,5.0,7.5,7.5,5.0,5.0,5.0,7.5,7.5,7.5,7.5,7.5,5.0,3.0,14.0,7.5,7.5,7.5,9.5,7.5,9.5,3.0,5.0,5.0,5.0,5.0,14.0,11.0,9.5,7.5,9.0,11.0,11.0,5.0,7.5,3.0,3.0,9.5,11.0,9.5,7.5,11.0,11.0,5.0,9.5,9.5,7.5,7.5,9.5,9.5,9.5,14.0,7.5,9.5,14.0,14.0,14.0,9.5,7.5,11.0,7.5,7.5,7.5,11.0,7.5,3.0,9.5,7.5,7.5,11.0,7.5,7.5,7.5,5.0,11.0,9.0,5.0,7.5,11.0,14.0,11.0,14.0,11.0,9.5,11.0,14.0,11.0,9.0,11.0,7.5,14.0,7.5,11.0,3.0,11.0,3.0,14.0,9.5,14.0,7.5,9.5,9.5,5.0,9.5,11.0,14.0,7.5,5.0,14.0,7.5,9.5,11.0,14.0,7.5,7.5,7.5,14.0,9.5,9.5,9.5,5.0,7.5,3.0,7.5,14.0,9.5,11.0,9.5,11.0,14.0,9.5,7.5,14.0,3.0,9.5,9.5,9.5,7.5,9.5,11.0,14.0,3.0,11.0,11.0,7.5,11.0,11.0,14.0,14.0,7.5,5.0,14.0,14.0,11.0,9.5,5.0,7.5,14.0,11.0,7.5,7.5,14.0,5.0,7.5,7.5,7.5,7.5,5.0,5.0,7.5,11.0,7.5,9.0,5.0,5.0,9.5,14.0,11.0,11.0,5.0,7.5,14.0,7.5,5.0,9.5,7.5,5.0,11.0,7.5,11.0,7.5,7.5,7.5,9.5,7.5,11.0,7.5,9.5,11.0,9.5,5.0,5.0,5.0,7.5,5.0,3.0,5.0,7.5,9.5,11.0,11.0,5.0,11.0,9.5,3.0,9.5,7.5,9.5,5.0,11.0,9.5,9.5,9.5,7.5,7.5,7.5,11.0,5.0,7.5,5.0,7.5,7.5,11.0,7.5,7.5,14.0,9.5,11.0,14.0,7.5,9.0,9.0,7.5,5.0,5.0,7.5,7.5,11.0,11.0,9.0,7.5,5.0,7.5,7.5,7.5,7.5,14.0,7.5,7.5,11.0,11.0,7.5,3.0,14.0,5.0,5.0,5.0,7.5,5.0,14.0,14.0,7.5,7.5,7.5,14.0,9.5,14.0,11.0,11.0,7.5,3.0,3.0,9.5,7.5,9.5,11.0,9.5,7.5,14.0,14.0,7.5,14.0,14.0,14.0,7.5,7.5,14.0,5.0,9.5,7.5,5.0,5.0,3.0,7.5,11.0,7.5,5.0,11.0,14.0,9.5,14.0,7.5,11.0,9.0,14.0,5.0,7.5,11.0,7.5,7.5,7.5,14.0,7.5,7.5,5.0,14.0,7.5,7.5,7.5,7.5,5.0,9.5,9.0,7.5,7.5,9.5,9.5,9.5,7.5,9.5,7.5,7.5,7.5,7.5,9.5,7.5,5.0,7.5,14.0,7.5,7.5,14.0,11.0,14.0,3.0,3.0,14.0,5.0,9.5,7.5,7.5,5.0,7.5,11.0,7.5,7.5,9.5,7.5,7.5,5.0,7.5,11.0,7.5,7.5,5.0,7.5,5.0,7.5,3.0,11.0,14.0,7.5,7.5,14.0,14.0,5.0,7.5,3.0,14.0,9.5,7.5,3.0,7.5,14.0,14.0,11.0,9.5,11.0,3.0,7.5,3.0,7.5,11.0,11.0,9.5,7.5,5.0,11.0,9.5,5.0,5.0,7.5,7.5,9.5,9.5,9.5,7.5,7.5,7.5,5.0,11.0,7.5,3.0,7.5,14.0,11.0,9.5,9.5,7.5,5.0,7.5,9.0,7.5,3.0,7.5,11.0,14.0,7.5,7.5,7.5,14.0,11.0,7.5,14.0,9.5,7.5,7.5,11.0,14.0,7.5,7.5,9.5,9.5,7.5,14.0,3.0,7.5,7.5,7.5,7.5,14.0,7.5,11.0,7.5,7.5,14.0,14.0,14.0,9.0,14.0,7.5,14.0,7.5,14.0,3.0,7.5,3.0,3.0,7.5,5.0,14.0,7.5,7.5,14.0,14.0,7.5,11.0,14.0,7.5,11.0,5.0,14.0,14.0,11.0,14.0,9.5,14.0,7.5,7.5,14.0,11.0,9.5,9.5,11.0,7.5,14.0,11.0,14.0,9.5,5.0,5.0,9.5,9.5,7.5,9.5,7.5,14.0,9.5,11.0,11.0,9.5,7.5,14.0,5.0,11.0,9.5,7.5,9.5,5.0,3.0,11.0,3.0,7.5,7.5,7.5,11.0,7.5,7.5,14.0,14.0,14.0,5.0,11.0,9.5,5.0,14.0,5.0,5.0,5.0,7.5,7.5,11.0,7.5,7.5,14.0,7.5,11.0,11.0,11.0,9.5,5.0,7.5,14.0,11.0,11.0,14.0,7.5,14.0,5.0,7.5,14.0,7.5,5.0,9.5,9.5,3.0,11.0,3.0,7.5,11.0,5.0,9.0,7.5,5.0,11.0,3.0,3.0,7.5,5.0,11.0,7.5,9.5,11.0,7.5,14.0,11.0,11.0,14.0,9.5,5.0,3.0,3.0,14.0,14.0,14.0,3.0,3.0,14.0,3.0,5.0,3.0,14.0,7.5,7.5,7.5,5.0,9.5,7.5,9.5,9.0,3.0,5.0,5.0,14.0,14.0,5.0,9.5,9.5,7.5,5.0,7.5,7.5,5.0,9.5,7.5,7.5,7.5,7.5,7.5,7.5,3.0,7.5,7.5,7.5,9.5,9.5,9.5,9.5,7.5,3.0,3.0,7.5,5.0,11.0,7.5,7.5,11.0,9.5,7.5,7.5,7.5,7.5,11.0,11.0,14.0,14.0,11.0,7.5,7.5,7.5,7.5,11.0,14.0,7.5,5.0,5.0,9.5,9.5,7.5,7.5,7.5,11.0,9.5,7.5,14.0,9.5,7.5,7.5,14.0,11.0],"exper":[14,5,15,6,7,33,11,35,24,21,15,14,0,14,6,9,20,6,23,9,5,11,18,15,4,21,31,9,7,7,32,11,16,14,27,0,17,28,24,11,1,14,6,10,6,4,10,22,16,6,12,32,15,17,34,9,37,10,35,6,19,10,11,15,12,12,14,11,9,24,12,13,29,11,13,19,2,24,9,6,22,30,10,6,29,29,36,19,8,13,16,11,15,6,13,22,24,2,6,2,2,14,9,11,9,6,19,26,19,3,7,28,13,9,15,20,29,9,1,8,19,23,3,13,8,17,4,15,11,7,0,0,10,8,2,4,6,18,3,22,33,28,23,27,11,6,11,14,17,17,14,11,7,8,6,8,4,25,24,11,19,9,19,14,22,6,23,15,6,11,2,22,10,14,12,9,13,18,8,11,9,9,14,9,2,12,15,11,7,9,19,11,8,13,4,7,19,14,14,3,9,7,7,14,29,19,14,16,10,12,24,6,9,14,26,7,4,15,23,1,29,9,6,11,17,6,7,2,24,4,11,25,11,2,19,7,2,20,10,19,17,12,11,6,10,4,2,13,21,9,4,2,19,4,9,14,6,24,1,13,3,10,16,9,19,4,10,5,7,3,38,16,13,1,7,15,10,2,19,25,25,7,15,11,25,19,4,14,19,18,14,11,4,29,21,24,19,31,28,15,27,13,4,10,8,4,18,3,11,8,10,33,19,35,21,7,18,4,12,16,14,3,1,27,12,6,9,2,6,9,16,22,26,11,11,15,13,6,20,17,8,13,15,14,14,6,24,10,2,9,23,12,8,16,10,7,19,2,9,14,9,16,7,6,22,9,9,14,17,12,13,8,10,16,1,6,4,8,4,15,7,14,16,15,23,19,4,12,12,25,14,14,11,7,18,4,37,13,14,17,5,2,0,3,21,20,19,4,19,11,14,8,13,24,1,1,3,4,21,10,13,9,14,2,21,22,14,7,2,5,12,1,12,4,9,9,6,5,5,8,2,6,0,3,7,3,10,3,2,12,15,5,4,10,1,8,20,4,7,10,3,5,10,0,3,10,2,10,4,0,10,5,0,0,19,2,12,5,5,5,10,0,4,3,2,1,0,1,1,6,12,6,9,14,13,8,0,1,3,13,3,8,8,18,2,3,5,2,10,30,1,5,8,0,4,2,30,25,3,20,20,0,15,10,4,3,10,9,7,12,0,16,4,7,7,14,2,20,5,10,20,10,8,11,3,6,4,4,9,10,3,2,2,0,8,6,15,15,9,8,18,3,10,6,20,8,3,4,13,4,17,4,0,15,11,23,1,5,1,5,3,3,19,20,5,0,3,3,7,7,1,13,0,0,12,0,5,45,10,2,3,1,5,10,4,7,9,5,4,11,9,4,2,23,3,15,8,3,25,2,0,19,3,7,1,9,3,8,0,5,20,3,12,5,1,0,7,13,3,0,2,0,2,1,10,10,1,3,32,0,7,5,2,5,3,25,0,3,10,10,7,5,15,1,5,9,18,1,0,6,1,2,15,25,1,0,0,0,8,22,5,10,1,1,6,4,6,0,1,3,15,33,2,1,10,0,14,15,15,10,6,18,15,30,15,10,0,0,4,0,3,20,3,1,5,7,6,2,0,10,6,4,8,18,7,15,7,8,8,3,10,9,24,12,2,6,18,17,7,6,10,5,7,11,14,5,2,4,5,14,4,15,12]},"istat":{"hours":{"ortalama":740.5763612217795,"ortanca":288.0,"en_buyuk":4950.0,"en_kucuk":0.0,"std":871.3142157561548,"carpiklik":0.922531476897883,"basiklik":3.1939488536954723,"jb":107.98877984889442,"jb_p":3.552502580610706e-24,"toplam":557654.0,"kare_sapma":570909723.8592298,"gozlem":753},"kidsl6":{"ortalama":0.23771580345285526,"ortanca":0.0,"en_buyuk":3.0,"en_kucuk":0.0,"std":0.5239590378839151,"carpiklik":2.3095188095993135,"basiklik":8.254322159781925,"jb":1535.599485184153,"jb_p":0.0,"toplam":179.0,"kare_sapma":206.4488711819389,"gozlem":753},"kids618":{"ortalama":1.3532536520584328,"ortanca":1.0,"en_buyuk":8.0,"en_kucuk":0.0,"std":1.31987393042821,"carpiklik":0.9077226351640176,"basiklik":3.809829230226205,"jb":123.98348660412317,"jb_p":1.1948900930105514e-27,"toplam":1019.0,"kare_sapma":1310.0345285524568,"gozlem":753},"age":{"ortalama":42.537848605577686,"ortanca":43.0,"en_buyuk":60.0,"en_kucuk":30.0,"std":8.072574014303674,"carpiklik":0.15087896662680195,"basiklik":1.9810765542530941,"jb":35.4306215602666,"jb_p":2.0245955734933997e-08,"toplam":32031.0,"kare_sapma":49005.171314741034,"gozlem":753},"educ":{"ortalama":12.286852589641434,"ortanca":12.0,"en_buyuk":17.0,"en_kucuk":5.0,"std":2.2802458342638103,"carpiklik":0.021033993407345058,"basiklik":3.744086893956609,"jb":17.426773792428918,"jb_p":0.00016437060447694465,"toplam":9252.0,"kare_sapma":3910.0398406374497,"gozlem":753},"wage":{"ortalama":2.3745653381346075,"ortanca":1.625,"en_buyuk":25.0,"en_kucuk":0.0,"std":3.2418290724678553,"carpiklik":2.7777712454105608,"basiklik":15.796654330283758,"jb":6106.152752304793,"jb_p":0.0,"toplam":1788.0476996153593,"kare_sapma":7903.110712793542,"gozlem":753},"hhours":{"ortalama":2267.2709163346613,"ortanca":2164.0,"en_buyuk":5010.0,"en_kucuk":175.0,"std":595.566649463809,"carpiklik":0.5664506483495612,"basiklik":4.850938855979803,"jb":147.758679894529,"jb_p":8.215052330125624e-33,"toplam":1707255.0,"kare_sapma":266734124.73306772,"gozlem":753},"hage":{"ortalama":45.12084993359894,"ortanca":46.0,"en_buyuk":60.0,"en_kucuk":30.0,"std":8.058793487125826,"carpiklik":-0.06446894901696855,"basiklik":1.9959001173536006,"jb":32.15440381573258,"jb_p":1.041741407443506e-07,"toplam":33976.0,"kare_sapma":48838.002656042496,"gozlem":753},"heduc":{"ortalama":12.49136786188579,"ortanca":12.0,"en_buyuk":17.0,"en_kucuk":3.0,"std":3.020804170070045,"carpiklik":-0.2766478044834375,"basiklik":2.664493587403125,"jb":13.136730816588505,"jb_p":0.0014040906523047634,"toplam":9406.0,"kare_sapma":6862.193891102257,"gozlem":753},"hwage":{"ortalama":7.482178743577415,"ortanca":6.975800037384033,"en_buyuk":40.50899887084961,"en_kucuk":0.4120999872684479,"std":4.230558728917899,"carpiklik":2.2671924805123074,"basiklik":14.504508342939403,"jb":4797.688019508708,"jb_p":0.0,"toplam":5634.080593913794,"kare_sapma":13459.015623435218,"gozlem":753},"faminc":{"ortalama":23080.594953519256,"ortanca":20880.0,"en_buyuk":96000.0,"en_kucuk":1500.0,"std":12190.20202635838,"carpiklik":1.9013866284731742,"basiklik":9.482973612611227,"jb":1772.3747322119389,"jb_p":0.0,"toplam":17379688.0,"kare_sapma":111747971133.46082,"gozlem":753},"mtr":{"ortalama":0.6788632098342952,"ortanca":0.6915000081062317,"en_buyuk":0.9415000081062317,"en_kucuk":0.4415000081062317,"std":0.08349554616563303,"carpiklik":-0.6409599261372534,"basiklik":4.388402486708046,"jb":112.03949664511214,"jb_p":4.687404427529996e-25,"toplam":511.1839970052242,"kare_sapma":5.242572684582012,"gozlem":753},"mothereduc":{"ortalama":9.250996015936256,"ortanca":10.0,"en_buyuk":17.0,"en_kucuk":0.0,"std":3.3674683007614252,"carpiklik":-0.11868950833003475,"basiklik":2.9033879892536776,"jb":2.060794027613527,"jb_p":0.3568652520086796,"toplam":6966.0,"kare_sapma":8527.561752988047,"gozlem":753},"fathereduc":{"ortalama":8.808764940239044,"ortanca":7.0,"en_buyuk":17.0,"en_kucuk":0.0,"std":3.572289582452245,"carpiklik":0.19781345329359198,"basiklik":2.961573256732724,"jb":4.957164152160281,"jb_p":0.08386205133791452,"toplam":6633.0,"kare_sapma":9596.462151394422,"gozlem":753},"unemployment":{"ortalama":8.623505976095618,"ortanca":7.5,"en_buyuk":14.0,"en_kucuk":3.0,"std":3.114933562058967,"carpiklik":0.1950680483522214,"basiklik":2.357689544514916,"jb":17.719624086185732,"jb_p":0.0001419817481054603,"toplam":6493.5,"kare_sapma":7296.5139442231075,"gozlem":753},"exper":{"ortalama":10.630810092961488,"ortanca":9.0,"en_buyuk":45.0,"en_kucuk":0.0,"std":8.069129939869214,"carpiklik":0.9605118200710105,"basiklik":3.701369839187995,"jb":131.2181401005101,"jb_p":3.208801960893676e-29,"toplam":8005.0,"kare_sapma":48963.36520584329,"gozlem":753}},"ortak_istat":{"hours":{"ortalama":740.5763612217795,"ortanca":288.0,"en_buyuk":4950.0,"en_kucuk":0.0,"std":871.3142157561548,"carpiklik":0.922531476897883,"basiklik":3.1939488536954723,"jb":107.98877984889442,"jb_p":3.552502580610706e-24,"toplam":557654.0,"kare_sapma":570909723.8592298,"gozlem":753},"kidsl6":{"ortalama":0.23771580345285526,"ortanca":0.0,"en_buyuk":3.0,"en_kucuk":0.0,"std":0.5239590378839151,"carpiklik":2.3095188095993135,"basiklik":8.254322159781925,"jb":1535.599485184153,"jb_p":0.0,"toplam":179.0,"kare_sapma":206.4488711819389,"gozlem":753},"kids618":{"ortalama":1.3532536520584328,"ortanca":1.0,"en_buyuk":8.0,"en_kucuk":0.0,"std":1.31987393042821,"carpiklik":0.9077226351640176,"basiklik":3.809829230226205,"jb":123.98348660412317,"jb_p":1.1948900930105514e-27,"toplam":1019.0,"kare_sapma":1310.0345285524568,"gozlem":753},"age":{"ortalama":42.537848605577686,"ortanca":43.0,"en_buyuk":60.0,"en_kucuk":30.0,"std":8.072574014303674,"carpiklik":0.15087896662680195,"basiklik":1.9810765542530941,"jb":35.4306215602666,"jb_p":2.0245955734933997e-08,"toplam":32031.0,"kare_sapma":49005.171314741034,"gozlem":753},"educ":{"ortalama":12.286852589641434,"ortanca":12.0,"en_buyuk":17.0,"en_kucuk":5.0,"std":2.2802458342638103,"carpiklik":0.021033993407345058,"basiklik":3.744086893956609,"jb":17.426773792428918,"jb_p":0.00016437060447694465,"toplam":9252.0,"kare_sapma":3910.0398406374497,"gozlem":753},"wage":{"ortalama":2.3745653381346075,"ortanca":1.625,"en_buyuk":25.0,"en_kucuk":0.0,"std":3.2418290724678553,"carpiklik":2.7777712454105608,"basiklik":15.796654330283758,"jb":6106.152752304793,"jb_p":0.0,"toplam":1788.0476996153593,"kare_sapma":7903.110712793542,"gozlem":753},"hhours":{"ortalama":2267.2709163346613,"ortanca":2164.0,"en_buyuk":5010.0,"en_kucuk":175.0,"std":595.566649463809,"carpiklik":0.5664506483495612,"basiklik":4.850938855979803,"jb":147.758679894529,"jb_p":8.215052330125624e-33,"toplam":1707255.0,"kare_sapma":266734124.73306772,"gozlem":753},"hage":{"ortalama":45.12084993359894,"ortanca":46.0,"en_buyuk":60.0,"en_kucuk":30.0,"std":8.058793487125826,"carpiklik":-0.06446894901696855,"basiklik":1.9959001173536006,"jb":32.15440381573258,"jb_p":1.041741407443506e-07,"toplam":33976.0,"kare_sapma":48838.002656042496,"gozlem":753},"heduc":{"ortalama":12.49136786188579,"ortanca":12.0,"en_buyuk":17.0,"en_kucuk":3.0,"std":3.020804170070045,"carpiklik":-0.2766478044834375,"basiklik":2.664493587403125,"jb":13.136730816588505,"jb_p":0.0014040906523047634,"toplam":9406.0,"kare_sapma":6862.193891102257,"gozlem":753},"hwage":{"ortalama":7.482178743577415,"ortanca":6.975800037384033,"en_buyuk":40.50899887084961,"en_kucuk":0.4120999872684479,"std":4.230558728917899,"carpiklik":2.2671924805123074,"basiklik":14.504508342939403,"jb":4797.688019508708,"jb_p":0.0,"toplam":5634.080593913794,"kare_sapma":13459.015623435218,"gozlem":753},"faminc":{"ortalama":23080.594953519256,"ortanca":20880.0,"en_buyuk":96000.0,"en_kucuk":1500.0,"std":12190.20202635838,"carpiklik":1.9013866284731742,"basiklik":9.482973612611227,"jb":1772.3747322119389,"jb_p":0.0,"toplam":17379688.0,"kare_sapma":111747971133.46082,"gozlem":753},"mtr":{"ortalama":0.6788632098342952,"ortanca":0.6915000081062317,"en_buyuk":0.9415000081062317,"en_kucuk":0.4415000081062317,"std":0.08349554616563303,"carpiklik":-0.6409599261372534,"basiklik":4.388402486708046,"jb":112.03949664511214,"jb_p":4.687404427529996e-25,"toplam":511.1839970052242,"kare_sapma":5.242572684582012,"gozlem":753},"mothereduc":{"ortalama":9.250996015936256,"ortanca":10.0,"en_buyuk":17.0,"en_kucuk":0.0,"std":3.3674683007614252,"carpiklik":-0.11868950833003475,"basiklik":2.9033879892536776,"jb":2.060794027613527,"jb_p":0.3568652520086796,"toplam":6966.0,"kare_sapma":8527.561752988047,"gozlem":753},"fathereduc":{"ortalama":8.808764940239044,"ortanca":7.0,"en_buyuk":17.0,"en_kucuk":0.0,"std":3.572289582452245,"carpiklik":0.19781345329359198,"basiklik":2.961573256732724,"jb":4.957164152160281,"jb_p":0.08386205133791452,"toplam":6633.0,"kare_sapma":9596.462151394422,"gozlem":753},"unemployment":{"ortalama":8.623505976095618,"ortanca":7.5,"en_buyuk":14.0,"en_kucuk":3.0,"std":3.114933562058967,"carpiklik":0.1950680483522214,"basiklik":2.357689544514916,"jb":17.719624086185732,"jb_p":0.0001419817481054603,"toplam":6493.5,"kare_sapma":7296.5139442231075,"gozlem":753},"exper":{"ortalama":10.630810092961488,"ortanca":9.0,"en_buyuk":45.0,"en_kucuk":0.0,"std":8.069129939869214,"carpiklik":0.9605118200710105,"basiklik":3.701369839187995,"jb":131.2181401005101,"jb_p":3.208801960893676e-29,"toplam":8005.0,"kare_sapma":48963.36520584329,"gozlem":753}},"ortak_gozlem":753,"korelasyon":[[1.0,-0.22206329647164808,-0.0906320695545135,-0.03311417665909973,0.10596041619558375,0.4229444744245221,-0.05634758799702701,-0.031088746976691457,-0.009650429875589698,-0.09859893850391238,0.14630552227400168,-0.19192674211085428,0.05786374507614626,0.01367089837497944,-0.06028983254008628,0.4049587169804709],[-0.22206329647164808,1.0,0.08415987238109714,-0.43394868679606224,0.10869021826966671,-0.1228953434025874,0.024292256523025243,-0.44299143799466817,0.13362345253162686,0.03238423625946527,-0.027781251502301867,0.05980435394933377,0.10782887759867674,0.09607594590727968,-0.009050135535109593,-0.19403650747243192],[-0.0906320695545135,0.08415987238109714,1.0,-0.38541134089286383,-0.05889891206345349,-0.04734859832067242,0.09937789083823362,-0.35019943409191334,0.009437445702976856,-0.029707555368386773,-0.019510363531499552,0.14614977495334375,0.03238278179840289,-0.026830408053566002,0.014279274873151325,-0.2995133757746221],[-0.03311417665909973,-0.43394868679606224,-0.38541134089286383,1.0,-0.12022298985913757,-0.034559145203437884,-0.08437157355224074,0.8881379748786087,-0.1630494426827466,0.027014805368556428,0.05244005530125774,-0.05933638340195472,-0.23464156380135956,-0.16059085203862347,0.07707685105614766,0.33401587863092924],[0.10596041619558375,0.10869021826966671,-0.05889891206345349,-0.12022298985913757,1.0,0.31837807464282675,0.0789159246679107,-0.13352150364067508,0.6119537777377455,0.2849361142041552,0.36127495055592385,-0.40536781662904847,0.4353364971872674,0.44245823410564783,0.07214002781330456,0.06625556147412323],[0.4229444744245221,-0.1228953434025874,-0.04734859832067242,-0.034559145203437884,0.31837807464282675,1.0,-0.05991886008738558,-0.031835933463267914,0.12622373537115897,0.06128968865162561,0.23117514500249395,-0.26042792875365983,0.09030522023390282,0.09847684386981295,-0.00012772650265848926,0.25058007753850536],[-0.05634758799702701,0.024292256523025243,0.09937789083823362,-0.08437157355224074,0.0789159246679107,-0.05991886008738558,1.0,-0.09538703186227497,0.10784466867578736,-0.23602081398726907,0.1281415098466228,-0.136973473836964,0.05335375454729493,0.050345418812691535,-0.15521959256930581,-0.0993662488604573],[-0.031088746976691457,-0.44299143799466817,-0.35019943409191334,0.8881379748786087,-0.13352150364067508,-0.031835933463267914,-0.09538703186227497,1.0,-0.19532255342648655,0.0196808999519157,0.04050263368551118,-0.04461761935016359,-0.227456756916382,-0.13500022747322163,0.05309384247304871,0.27191045474316367],[-0.009650429875589698,0.13362345253162686,0.009437445702976856,-0.1630494426827466,0.6119537777377455,0.12622373537115897,0.10784466867578736,-0.19532255342648655,1.0,0.39466478917140846,0.3768718448508046,-0.43662899143557043,0.32447470974426185,0.36669956095495176,0.055017178472224364,-0.03630074192272841],[-0.09859893850391238,0.03238423625946527,-0.029707555368386773,0.027014805368556428,0.2849361142041552,0.06128968865162561,-0.23602081398726907,0.0196808999519157,0.39466478917140846,1.0,0.7250227452716411,-0.7206702165124858,0.12673585097634216,0.19322902114440046,0.15792017538794495,-0.10330619572768589],[0.14630552227400168,-0.027781251502301867,-0.019510363531499552,0.05244005530125774,0.36127495055592385,0.23117514500249395,0.1281415098466228,0.04050263368551118,0.3768718448508046,0.7250227452716411,1.0,-0.8842486168866928,0.1598939168886034,0.21106891945414166,0.06152144662968468,-0.02770269548938453],[-0.19192674211085428,0.05980435394933377,0.14614977495334375,-0.05933638340195472,-0.40536781662904847,-0.26042792875365983,-0.136973473836964,-0.04461761935016359,-0.43662899143557043,-0.7206702165124858,-0.8842486168866928,1.0,-0.18849023235585335,-0.24586885572127873,-0.05767401752103486,-0.03254126059306887],[0.05786374507614626,0.10782887759867674,0.03238278179840289,-0.23464156380135956,0.4353364971872674,0.09030522023390282,0.05335375454729493,-0.227456756916382,0.32447470974426185,0.12673585097634216,0.1598939168886034,-0.18849023235585335,1.0,0.5730717425208368,0.018402166150373274,-0.08217890230835087],[0.01367089837497944,0.09607594590727968,-0.026830408053566002,-0.16059085203862347,0.44245823410564783,0.09847684386981295,0.050345418812691535,-0.13500022747322163,0.36669956095495176,0.19322902114440046,0.21106891945414166,-0.24586885572127873,0.5730717425208368,1.0,0.058531825747092654,-0.07880217270073013],[-0.06028983254008628,-0.009050135535109593,0.014279274873151325,0.07707685105614766,0.07214002781330456,-0.00012772650265848926,-0.15521959256930581,0.05309384247304871,0.055017178472224364,0.15792017538794495,0.06152144662968468,-0.05767401752103486,0.018402166150373274,0.058531825747092654,1.0,0.004435374308851891],[0.4049587169804709,-0.19403650747243192,-0.2995133757746221,0.33401587863092924,0.06625556147412323,0.25058007753850536,-0.0993662488604573,0.27191045474316367,-0.03630074192272841,-0.10330619572768589,-0.02770269548938453,-0.03254126059306887,-0.08217890230835087,-0.07880217270073013,0.004435374308851891,1.0]],"orneklem_metin":"1 753"},"modeller":{}},"/api/ornek/grunfeld":{"veri":{"ad":"Firma yatırımları (Grunfeld, panel)","sutunlar":[{"ad":"firm","tur":"metin","eksik":0,"rol":"metin"},{"ad":"year","tur":"sayı","eksik":0,"rol":"degisken","dolu":200,"ort":1944.5,"enaz":1935.0,"encok":1954.0},{"ad":"invest","tur":"sayı","eksik":0,"rol":"degisken","dolu":200,"ort":145.95825000000002,"enaz":0.93,"encok":1486.7},{"ad":"value","tur":"sayı","eksik":0,"rol":"degisken","dolu":200,"ort":1081.6811000000002,"enaz":58.12,"encok":6241.7},{"ad":"capital","tur":"sayı","eksik":0,"rol":"degisken","dolu":200,"ort":276.01715,"enaz":0.8,"encok":2226.3}],"satir_sayisi":200,"yapi":"panel","panel":{"kimlik":"firm","donem":"year"},"yapi_neden":null,"aralik":["1","200"],"veri_turu":"kesit","orneklem_metin":"1 200","filtreler":[],"toplam":200,"secili":200,"onizleme":[["General Motors",1935.0,317.6,3078.5,2.8],["General Motors",1936.0,391.8,4661.7,52.6],["General Motors",1937.0,410.6,5387.1,156.9],["General Motors",1938.0,257.7,2792.2,209.2],["General Motors",1939.0,330.8,4313.2,203.4],["General Motors",1940.0,461.2,4643.9,207.2],["General Motors",1941.0,512.0,4551.2,255.2],["General Motors",1942.0,448.0,3244.1,303.7],["General Motors",1943.0,499.6,4053.7,264.1],["General Motors",1944.0,547.5,4379.3,201.6],["General Motors",1945.0,561.2,4840.9,265.0],["General Motors",1946.0,688.1,4900.9,402.2]],"sayfalar":[],"sayfa":null,"sayiya_cevrilen":{"year":["1935","1935"],"invest":["317,6","317.6"],"value":["3078,5","3078.5"],"capital":["2,8","2.8"]},"belirsiz":{},"ayirici":{},"ornek":true,"not":"10 firma, 1935–1954. Panel düğmesiyle invest c value capital tahmin et. Kaynak: statsmodels Grunfeld, American Steel hariç."},"tablo":{"etiketler":["1","2","3","4","5","6","7","8","9","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28","29","30","31","32","33","34","35","36","37","38","39","40","41","42","43","44","45","46","47","48","49","50","51","52","53","54","55","56","57","58","59","60","61","62","63","64","65","66","67","68","69","70","71","72","73","74","75","76","77","78","79","80","81","82","83","84","85","86","87","88","89","90","91","92","93","94","95","96","97","98","99","100","101","102","103","104","105","106","107","108","109","110","111","112","113","114","115","116","117","118","119","120","121","122","123","124","125","126","127","128","129","130","131","132","133","134","135","136","137","138","139","140","141","142","143","144","145","146","147","148","149","150","151","152","153","154","155","156","157","158","159","160","161","162","163","164","165","166","167","168","169","170","171","172","173","174","175","176","177","178","179","180","181","182","183","184","185","186","187","188","189","190","191","192","193","194","195","196","197","198","199","200"],"toplam_satir":200,"adlar":["year","invest","value","capital"],"degerler":{"year":[1935.0,1936.0,1937.0,1938.0,1939.0,1940.0,1941.0,1942.0,1943.0,1944.0,1945.0,1946.0,1947.0,1948.0,1949.0,1950.0,1951.0,1952.0,1953.0,1954.0,1935.0,1936.0,1937.0,1938.0,1939.0,1940.0,1941.0,1942.0,1943.0,1944.0,1945.0,1946.0,1947.0,1948.0,1949.0,1950.0,1951.0,1952.0,1953.0,1954.0,1935.0,1936.0,1937.0,1938.0,1939.0,1940.0,1941.0,1942.0,1943.0,1944.0,1945.0,1946.0,1947.0,1948.0,1949.0,1950.0,1951.0,1952.0,1953.0,1954.0,1935.0,1936.0,1937.0,1938.0,1939.0,1940.0,1941.0,1942.0,1943.0,1944.0,1945.0,1946.0,1947.0,1948.0,1949.0,1950.0,1951.0,1952.0,1953.0,1954.0,1935.0,1936.0,1937.0,1938.0,1939.0,1940.0,1941.0,1942.0,1943.0,1944.0,1945.0,1946.0,1947.0,1948.0,1949.0,1950.0,1951.0,1952.0,1953.0,1954.0,1935.0,1936.0,1937.0,1938.0,1939.0,1940.0,1941.0,1942.0,1943.0,1944.0,1945.0,1946.0,1947.0,1948.0,1949.0,1950.0,1951.0,1952.0,1953.0,1954.0,1935.0,1936.0,1937.0,1938.0,1939.0,1940.0,1941.0,1942.0,1943.0,1944.0,1945.0,1946.0,1947.0,1948.0,1949.0,1950.0,1951.0,1952.0,1953.0,1954.0,1935.0,1936.0,1937.0,1938.0,1939.0,1940.0,1941.0,1942.0,1943.0,1944.0,1945.0,1946.0,1947.0,1948.0,1949.0,1950.0,1951.0,1952.0,1953.0,1954.0,1935.0,1936.0,1937.0,1938.0,1939.0,1940.0,1941.0,1942.0,1943.0,1944.0,1945.0,1946.0,1947.0,1948.0,1949.0,1950.0,1951.0,1952.0,1953.0,1954.0,1935.0,1936.0,1937.0,1938.0,1939.0,1940.0,1941.0,1942.0,1943.0,1944.0,1945.0,1946.0,1947.0,1948.0,1949.0,1950.0,1951.0,1952.0,1953.0,1954.0],"invest":[317.6,391.8,410.6,257.7,330.8,461.2,512.0,448.0,499.6,547.5,561.2,688.1,568.9,529.2,555.1,642.9,755.9,891.2,1304.4,1486.7,209.9,355.3,469.9,262.3,230.4,361.6,472.8,445.6,361.6,288.2,258.7,420.3,420.5,494.5,405.1,418.8,588.2,645.5,641.0,459.3,33.1,45.0,77.2,44.6,48.1,74.4,113.0,91.9,61.3,56.8,93.6,159.9,147.2,146.3,98.3,93.5,135.2,157.3,179.5,189.6,40.29,72.76,66.26,51.6,52.41,69.41,68.35,46.8,47.4,59.57,88.78,74.12,62.68,89.36,78.98,100.66,160.62,145.0,174.93,172.49,39.68,50.73,74.24,53.51,42.65,46.48,61.4,39.67,62.24,52.32,63.21,59.37,58.02,70.34,67.42,55.74,80.3,85.4,91.9,81.43,20.36,25.98,25.94,27.53,24.6,28.54,43.41,42.81,27.84,32.6,39.03,50.17,51.85,64.03,68.16,77.34,95.3,99.49,127.52,135.72,24.43,23.21,32.78,32.54,26.65,33.71,43.5,34.46,44.28,70.8,44.12,48.98,48.51,50.0,50.59,42.53,64.77,72.68,73.86,89.51,12.93,25.9,35.05,22.89,18.84,28.57,48.51,43.34,37.02,37.81,39.27,53.46,55.56,49.56,32.04,32.24,54.38,71.78,90.08,68.6,26.63,23.39,30.65,20.89,28.78,26.93,32.08,32.21,35.69,62.47,52.32,56.95,54.32,40.53,32.54,43.48,56.49,65.98,66.11,49.34,2.54,2.0,2.19,1.99,2.03,1.81,2.14,1.86,0.93,1.18,1.36,2.24,3.81,5.66,4.21,3.42,4.67,6.0,6.53,5.12],"value":[3078.5,4661.7,5387.1,2792.2,4313.2,4643.9,4551.2,3244.1,4053.7,4379.3,4840.9,4900.9,3526.5,3254.7,3700.2,3755.6,4833.0,4924.9,6241.7,5593.6,1362.4,1807.1,2676.3,1801.9,1957.3,2202.9,2380.5,2168.6,1985.1,1813.9,1850.2,2067.7,1796.7,1625.8,1667.0,1677.4,2289.5,2159.4,2031.3,2115.5,1170.6,2015.8,2803.3,2039.7,2256.2,2132.2,1834.1,1588.0,1749.4,1687.2,2007.7,2208.3,1656.7,1604.4,1431.8,1610.5,1819.4,2079.7,2371.6,2759.9,417.5,837.8,883.9,437.9,679.7,727.8,643.6,410.9,588.4,698.4,846.4,893.8,579.0,694.6,590.3,693.5,809.0,727.0,1001.5,703.2,157.7,167.9,192.9,156.7,191.4,185.5,199.6,189.5,151.2,187.7,214.7,232.9,249.0,224.5,237.3,240.1,327.3,359.4,398.4,365.7,197.0,210.3,223.1,216.7,286.4,298.0,276.9,272.6,287.4,330.3,324.4,401.9,407.4,409.2,482.2,673.8,676.9,702.0,793.5,927.3,138.0,200.1,210.1,161.2,161.7,145.1,110.6,98.1,108.8,118.2,126.5,156.7,119.4,129.1,134.8,140.8,179.0,178.1,186.8,192.7,191.5,516.0,729.0,560.4,519.9,628.5,537.1,561.2,617.2,626.7,737.2,760.5,581.4,662.3,583.8,635.2,723.8,864.1,1193.5,1188.9,290.6,291.1,335.0,246.0,356.2,289.8,268.2,213.3,348.2,374.2,387.2,347.4,291.9,297.2,276.9,274.6,339.9,474.8,496.0,474.5,70.91,87.94,82.2,58.72,80.54,86.47,77.68,62.16,62.24,61.82,65.85,69.54,64.97,68.0,71.24,69.05,83.04,74.42,63.51,58.12],"capital":[2.8,52.6,156.9,209.2,203.4,207.2,255.2,303.7,264.1,201.6,265.0,402.2,761.5,922.4,1020.1,1099.0,1207.7,1430.5,1777.3,2226.3,53.8,50.5,118.1,260.2,312.7,254.2,261.4,298.7,301.8,279.1,213.8,132.6,264.8,306.9,351.1,357.8,342.1,444.2,623.6,669.7,97.8,104.4,118.0,156.2,172.6,186.6,220.9,287.8,319.9,321.3,319.6,346.0,456.4,543.4,618.3,647.4,671.3,726.1,800.3,888.9,10.5,10.2,34.7,51.8,64.3,67.1,75.2,71.4,67.1,60.5,54.6,84.8,96.8,110.2,147.4,163.2,203.5,290.6,346.1,414.9,183.2,204.0,236.0,291.7,323.1,344.0,367.7,407.2,426.6,470.0,499.2,534.6,566.6,595.3,631.4,662.3,683.9,729.3,774.3,804.9,6.5,15.8,27.7,39.2,48.6,52.5,61.5,80.5,94.4,92.6,92.3,94.2,111.4,127.4,149.3,164.4,177.2,200.0,211.5,238.7,100.2,125.0,142.4,165.1,194.8,222.9,252.1,276.3,300.3,318.2,336.2,351.2,373.6,389.4,406.7,429.5,450.6,466.9,486.2,511.3,1.8,0.8,7.4,18.1,23.5,26.5,36.2,60.8,84.4,91.2,92.4,86.0,111.1,130.6,141.8,136.7,129.7,145.5,174.8,213.5,162.0,174.0,183.0,198.0,208.0,223.0,234.0,248.0,274.0,282.0,316.0,302.0,333.0,359.0,370.0,376.0,391.0,414.0,443.0,468.0,4.5,4.71,4.57,4.56,4.38,4.21,4.12,3.83,3.58,3.41,3.31,3.23,3.9,5.38,7.39,8.74,9.07,9.93,11.68,14.33]},"istat":{"year":{"ortalama":1944.5,"ortanca":1944.5,"en_buyuk":1954.0,"en_kucuk":1935.0,"std":5.780751285701166,"carpiklik":0.0,"basiklik":1.793984962406015,"jb":12.120602257523512,"jb_p":0.002333698038109829,"toplam":388900.0,"kare_sapma":6650.0,"gozlem":200},"invest":{"ortalama":145.95825000000002,"ortanca":57.485,"en_buyuk":1486.7,"en_kucuk":0.93,"std":216.8752962303742,"carpiklik":2.8955129855405297,"basiklik":13.905044439325595,"jb":1270.4664668450118,"jb_p":1.3234636057931722e-276,"toplam":29191.65,"kare_sapma":9359943.928887501,"gozlem":200},"value":{"ortalama":1081.6811000000002,"ortanca":517.95,"en_buyuk":6241.7,"en_kucuk":58.12,"std":1314.4696949869117,"carpiklik":1.801321366270679,"basiklik":5.7279560712265365,"jb":170.17315820728987,"jb_p":1.1152396751843136e-37,"toplam":216336.22000000003,"kare_sapma":343838285.228758,"gozlem":200},"capital":{"ortalama":276.01715,"ortanca":205.6,"en_buyuk":2226.3,"en_kucuk":0.8,"std":301.1039071247773,"carpiklik":2.766389245999713,"basiklik":14.717215283366968,"jb":1399.2064319858325,"jb_p":1.466168121443697e-304,"toplam":55203.43,"kare_sapma":18042049.0142755,"gozlem":200}},"ortak_istat":{"year":{"ortalama":1944.5,"ortanca":1944.5,"en_buyuk":1954.0,"en_kucuk":1935.0,"std":5.780751285701166,"carpiklik":0.0,"basiklik":1.793984962406015,"jb":12.120602257523512,"jb_p":0.002333698038109829,"toplam":388900.0,"kare_sapma":6650.0,"gozlem":200},"invest":{"ortalama":145.95825000000002,"ortanca":57.485,"en_buyuk":1486.7,"en_kucuk":0.93,"std":216.8752962303742,"carpiklik":2.8955129855405297,"basiklik":13.905044439325595,"jb":1270.4664668450118,"jb_p":1.3234636057931722e-276,"toplam":29191.65,"kare_sapma":9359943.928887501,"gozlem":200},"value":{"ortalama":1081.6811000000002,"ortanca":517.95,"en_buyuk":6241.7,"en_kucuk":58.12,"std":1314.4696949869117,"carpiklik":1.801321366270679,"basiklik":5.7279560712265365,"jb":170.17315820728987,"jb_p":1.1152396751843136e-37,"toplam":216336.22000000003,"kare_sapma":343838285.228758,"gozlem":200},"capital":{"ortalama":276.01715,"ortanca":205.6,"en_buyuk":2226.3,"en_kucuk":0.8,"std":301.1039071247773,"carpiklik":2.766389245999713,"basiklik":14.717215283366968,"jb":1399.2064319858325,"jb_p":1.466168121443697e-304,"toplam":55203.43,"kare_sapma":18042049.0142755,"gozlem":200}},"ortak_gozlem":200,"korelasyon":[[1.0,0.22551281824137276,0.06753058931226447,0.5117352611008527],[0.22551281824137276,1.0,0.856932898508486,0.6625653253371563],[0.06753058931226447,0.856932898508486,1.0,0.4887058202185127],[0.5117352611008527,0.6625653253371563,0.4887058202185127,1.0]],"orneklem_metin":"1 200"},"modeller":{}},"/api/ornek/getiri":{"veri":{"ad":"Aylık hisse getirisi (sentetik, ARCH/GARCH için)","sutunlar":[{"ad":"DATE","tur":"metin","eksik":0,"rol":"donem"},{"ad":"GETIRI","tur":"sayı","eksik":0,"rol":"degisken","dolu":600,"ort":0.7434513333333332,"enaz":-9.8076,"encok":10.9101},{"ad":"PIYASA","tur":"sayı","eksik":0,"rol":"degisken","dolu":600,"ort":0.5189758333333333,"enaz":-10.8422,"encok":10.1087}],"satir_sayisi":600,"yapi":"zaman","panel":null,"yapi_neden":"DATE sütunu dönem gibi görünüyor, zaman serisi seçildi.","aralik":["1974M01","2023M12"],"veri_turu":"zaman","orneklem_metin":"1974M01 2023M12","filtreler":[],"toplam":600,"secili":600,"onizleme":[["1974M01",-0.6876,-1.9794],["1974M02",3.898,1.1217],["1974M03",-3.0384,-5.289],["1974M04",5.2619,4.5873],["1974M05",-2.6257,2.3149],["1974M06",-0.5806,-0.4761],["1974M07",0.8982,-0.5358],["1974M08",1.2586,1.3115],["1974M09",5.5416,-0.403],["1974M10",1.2853,-0.2777],["1974M11",3.0991,2.5602],["1974M12",-2.003,1.9441]],"sayfalar":["Veri"],"sayfa":"Veri","sayiya_cevrilen":{},"belirsiz":{},"ayirici":{},"ornek":true,"not":"Sentetik örnek veri, aylık 1974M01–2023M12 (600 gözlem): GETIRI ve PIYASA (%), oynaklık kümelenmesi GARCH(1,1) ile üretildi. Örnek: arch(1,1) getiri c piyasa"},"tablo":{"etiketler":["1974M01","1974M02","1974M03","1974M04","1974M05","1974M06","1974M07","1974M08","1974M09","1974M10","1974M11","1974M12","1975M01","1975M02","1975M03","1975M04","1975M05","1975M06","1975M07","1975M08","1975M09","1975M10","1975M11","1975M12","1976M01","1976M02","1976M03","1976M04","1976M05","1976M06","1976M07","1976M08","1976M09","1976M10","1976M11","1976M12","1977M01","1977M02","1977M03","1977M04","1977M05","1977M06","1977M07","1977M08","1977M09","1977M10","1977M11","1977M12","1978M01","1978M02","1978M03","1978M04","1978M05","1978M06","1978M07","1978M08","1978M09","1978M10","1978M11","1978M12","1979M01","1979M02","1979M03","1979M04","1979M05","1979M06","1979M07","1979M08","1979M09","1979M10","1979M11","1979M12","1980M01","1980M02","1980M03","1980M04","1980M05","1980M06","1980M07","1980M08","1980M09","1980M10","1980M11","1980M12","1981M01","1981M02","1981M03","1981M04","1981M05","1981M06","1981M07","1981M08","1981M09","1981M10","1981M11","1981M12","1982M01","1982M02","1982M03","1982M04","1982M05","1982M06","1982M07","1982M08","1982M09","1982M10","1982M11","1982M12","1983M01","1983M02","1983M03","1983M04","1983M05","1983M06","1983M07","1983M08","1983M09","1983M10","1983M11","1983M12","1984M01","1984M02","1984M03","1984M04","1984M05","1984M06","1984M07","1984M08","1984M09","1984M10","1984M11","1984M12","1985M01","1985M02","1985M03","1985M04","1985M05","1985M06","1985M07","1985M08","1985M09","1985M10","1985M11","1985M12","1986M01","1986M02","1986M03","1986M04","1986M05","1986M06","1986M07","1986M08","1986M09","1986M10","1986M11","1986M12","1987M01","1987M02","1987M03","1987M04","1987M05","1987M06","1987M07","1987M08","1987M09","1987M10","1987M11","1987M12","1988M01","1988M02","1988M03","1988M04","1988M05","1988M06","1988M07","1988M08","1988M09","1988M10","1988M11","1988M12","1989M01","1989M02","1989M03","1989M04","1989M05","1989M06","1989M07","1989M08","1989M09","1989M10","1989M11","1989M12","1990M01","1990M02","1990M03","1990M04","1990M05","1990M06","1990M07","1990M08","1990M09","1990M10","1990M11","1990M12","1991M01","1991M02","1991M03","1991M04","1991M05","1991M06","1991M07","1991M08","1991M09","1991M10","1991M11","1991M12","1992M01","1992M02","1992M03","1992M04","1992M05","1992M06","1992M07","1992M08","1992M09","1992M10","1992M11","1992M12","1993M01","1993M02","1993M03","1993M04","1993M05","1993M06","1993M07","1993M08","1993M09","1993M10","1993M11","1993M12","1994M01","1994M02","1994M03","1994M04","1994M05","1994M06","1994M07","1994M08","1994M09","1994M10","1994M11","1994M12","1995M01","1995M02","1995M03","1995M04","1995M05","1995M06","1995M07","1995M08","1995M09","1995M10","1995M11","1995M12","1996M01","1996M02","1996M03","1996M04","1996M05","1996M06","1996M07","1996M08","1996M09","1996M10","1996M11","1996M12","1997M01","1997M02","1997M03","1997M04","1997M05","1997M06","1997M07","1997M08","1997M09","1997M10","1997M11","1997M12","1998M01","1998M02","1998M03","1998M04","1998M05","1998M06","1998M07","1998M08","1998M09","1998M10","1998M11","1998M12","1999M01","1999M02","1999M03","1999M04","1999M05","1999M06","1999M07","1999M08","1999M09","1999M10","1999M11","1999M12","2000M01","2000M02","2000M03","2000M04","2000M05","2000M06","2000M07","2000M08","2000M09","2000M10","2000M11","2000M12","2001M01","2001M02","2001M03","2001M04","2001M05","2001M06","2001M07","2001M08","2001M09","2001M10","2001M11","2001M12","2002M01","2002M02","2002M03","2002M04","2002M05","2002M06","2002M07","2002M08","2002M09","2002M10","2002M11","2002M12","2003M01","2003M02","2003M03","2003M04","2003M05","2003M06","2003M07","2003M08","2003M09","2003M10","2003M11","2003M12","2004M01","2004M02","2004M03","2004M04","2004M05","2004M06","2004M07","2004M08","2004M09","2004M10","2004M11","2004M12","2005M01","2005M02","2005M03","2005M04","2005M05","2005M06","2005M07","2005M08","2005M09","2005M10","2005M11","2005M12","2006M01","2006M02","2006M03","2006M04","2006M05","2006M06","2006M07","2006M08","2006M09","2006M10","2006M11","2006M12","2007M01","2007M02","2007M03","2007M04","2007M05","2007M06","2007M07","2007M08","2007M09","2007M10","2007M11","2007M12","2008M01","2008M02","2008M03","2008M04","2008M05","2008M06","2008M07","2008M08","2008M09","2008M10","2008M11","2008M12","2009M01","2009M02","2009M03","2009M04","2009M05","2009M06","2009M07","2009M08","2009M09","2009M10","2009M11","2009M12","2010M01","2010M02","2010M03","2010M04","2010M05","2010M06","2010M07","2010M08","2010M09","2010M10","2010M11","2010M12","2011M01","2011M02","2011M03","2011M04","2011M05","2011M06","2011M07","2011M08","2011M09","2011M10","2011M11","2011M12","2012M01","2012M02","2012M03","2012M04","2012M05","2012M06","2012M07","2012M08","2012M09","2012M10","2012M11","2012M12","2013M01","2013M02","2013M03","2013M04","2013M05","2013M06","2013M07","2013M08","2013M09","2013M10","2013M11","2013M12","2014M01","2014M02","2014M03","2014M04","2014M05","2014M06","2014M07","2014M08","2014M09","2014M10","2014M11","2014M12","2015M01","2015M02","2015M03","2015M04","2015M05","2015M06","2015M07","2015M08","2015M09","2015M10","2015M11","2015M12","2016M01","2016M02","2016M03","2016M04","2016M05","2016M06","2016M07","2016M08","2016M09","2016M10","2016M11","2016M12","2017M01","2017M02","2017M03","2017M04","2017M05","2017M06","2017M07","2017M08","2017M09","2017M10","2017M11","2017M12","2018M01","2018M02","2018M03","2018M04","2018M05","2018M06","2018M07","2018M08","2018M09","2018M10","2018M11","2018M12","2019M01","2019M02","2019M03","2019M04","2019M05","2019M06","2019M07","2019M08","2019M09","2019M10","2019M11","2019M12","2020M01","2020M02","2020M03","2020M04","2020M05","2020M06","2020M07","2020M08","2020M09","2020M10","2020M11","2020M12","2021M01","2021M02","2021M03","2021M04","2021M05","2021M06","2021M07","2021M08","2021M09","2021M10","2021M11","2021M12","2022M01","2022M02","2022M03","2022M04","2022M05","2022M06","2022M07","2022M08","2022M09","2022M10","2022M11","2022M12","2023M01","2023M02","2023M03","2023M04","2023M05","2023M06","2023M07","2023M08","2023M09","2023M10","2023M11","2023M12"],"toplam_satir":600,"adlar":["GETIRI","PIYASA"],"degerler":{"GETIRI":[-0.6876,3.898,-3.0384,5.2619,-2.6257,-0.5806,0.8982,1.2586,5.5416,1.2853,3.0991,-2.003,0.0787,-1.572,7.4103,-1.777,0.3953,5.3871,2.5439,-5.9686,1.9136,4.1004,-0.2195,1.7788,2.1782,0.4668,-2.0896,3.2218,-2.9562,2.3865,1.0513,3.8463,1.3566,5.9289,-0.5132,2.8124,-1.9545,-0.5858,3.884,4.0302,0.6774,-0.372,-0.3164,1.3536,1.4063,0.951,1.7548,-0.3799,5.0281,3.2565,1.7711,2.0223,-7.0564,3.115,0.7401,2.536,-1.4197,-2.5459,4.8544,-4.072,0.5569,-2.9757,-3.7919,-1.0161,2.0751,2.6398,-0.9651,-2.9885,0.8651,1.2463,-3.1041,2.7588,0.642,-1.7752,2.7695,0.7784,-5.6968,0.6927,2.9635,3.3169,9.38,-1.1943,2.0689,2.3419,1.8962,-1.8547,0.5384,3.1819,-2.9729,6.8261,3.3019,-1.9204,-8.5998,-1.6022,-2.084,6.1828,2.8999,4.6135,-1.6802,-1.3583,-1.5975,-4.7821,1.0893,-1.515,4.7407,-0.1607,2.64,1.1686,3.7463,8.3409,4.0684,-0.2337,4.7132,-1.5846,-1.7395,1.133,-0.6522,6.327,0.2036,2.9697,-0.8087,-3.6956,2.1412,0.5354,-0.0617,8.8932,1.3522,3.5236,-0.4407,-0.0162,-4.8091,-1.0928,4.9189,-2.7182,-5.9308,2.4936,4.5737,7.2611,0.046,0.3804,0.3081,2.1067,1.5715,3.1546,-9.279,7.0835,4.4333,8.6292,1.4633,-2.6378,-4.2655,1.7941,1.6106,-2.8439,-1.0531,2.9318,-0.882,-3.5321,0.0497,6.0662,5.2388,2.8432,2.1946,-3.6383,10.9101,0.5509,1.2805,1.0784,0.6867,2.5839,5.3693,-0.8519,-3.9648,7.2227,-2.1363,1.7436,6.0763,-4.248,-1.1714,4.3554,2.1374,2.7216,1.0415,-0.7891,4.5663,6.0898,-0.0103,-0.2405,-6.3254,-1.5181,3.368,1.5438,3.4604,0.9467,3.1632,0.3664,0.9294,0.9772,1.7225,0.0789,0.3028,3.6597,0.9276,0.6846,2.4964,3.8377,-1.8045,0.7532,3.4264,2.0729,-0.5661,3.9187,2.0739,-5.3785,-1.1847,-2.8938,2.7061,1.056,-1.7287,-7.2439,-6.7938,-0.889,-5.9978,3.1659,1.0428,-0.0725,-0.7691,-3.3331,-4.34,-5.2104,0.4343,4.9473,2.7881,2.5985,1.9461,-0.7715,-4.3825,-1.5345,-0.5986,2.9362,5.975,1.9475,2.3406,1.9555,2.453,3.8693,4.1017,3.3888,1.7242,-2.9191,5.6986,-2.6905,6.2987,7.1179,-1.0622,-5.5812,-0.4148,4.4423,6.6041,-6.2495,4.1173,-9.8076,2.5267,1.6633,1.664,-0.884,0.1608,-0.2975,6.3774,-5.4201,-1.5571,-1.6676,2.9811,-4.8463,10.6524,0.3261,6.1624,-2.2255,-0.1778,5.5318,0.4635,-0.101,6.9534,3.2277,7.3454,10.0988,-7.5869,2.32,-0.2347,5.7697,6.3087,4.3991,-1.0986,1.9475,6.7586,5.8051,-2.6561,3.2701,3.147,6.3018,3.1877,3.8721,-4.729,2.4385,2.8755,4.7858,-6.1868,2.0058,0.9638,-2.927,4.5148,-4.415,-2.988,3.9459,2.4917,-1.3606,-1.3971,0.1844,4.8079,-1.2145,1.2284,-5.057,5.1633,7.7431,2.1988,-0.012,-3.1404,2.8109,-2.4102,0.9944,-6.8047,2.4628,0.4164,-2.0388,-1.5152,-2.0948,2.4577,-3.164,-0.7548,-5.2073,-4.2053,-2.0777,-0.1716,-0.058,0.8497,-0.7122,2.111,-0.4772,-9.4008,2.1996,-3.6186,2.7616,1.7283,3.8528,2.2482,5.8375,0.6694,-0.1858,3.1189,-0.4528,1.9159,-0.5821,-0.36,4.0435,1.7709,3.2666,1.622,-3.6942,-4.977,1.146,-5.0568,1.4584,4.6338,3.2093,6.58,4.9768,0.1491,2.2106,2.0383,3.5683,-0.8914,-1.4938,-7.8914,-0.3487,0.2504,-3.7096,-4.2693,-0.9621,8.341,-3.2454,3.614,-6.346,-3.5401,6.6166,2.8532,3.4839,1.6637,1.5072,-4.7876,0.3195,-2.2791,-0.0969,3.2815,3.0348,5.5404,-1.6344,2.796,3.4955,-0.8719,2.096,-1.4597,-1.0646,1.21,-0.6466,5.731,-4.3345,2.3351,-4.8395,-0.6997,3.5557,-2.2065,-0.281,1.3578,2.3988,6.0716,3.6253,3.2451,-0.1801,5.0983,2.4827,0.3125,6.1374,1.9276,4.2462,3.5765,-1.8839,-2.2037,0.4891,2.4198,-5.9658,1.9156,1.283,4.5104,-0.5788,-4.1671,3.6869,1.201,-2.8219,-0.8552,3.7376,-2.9148,-1.4543,0.1375,1.1654,5.1832,-6.3313,-0.3944,1.2351,1.2902,1.0663,1.4462,5.0354,0.1808,-1.2028,-1.0176,3.8464,4.2233,-3.467,-1.2682,1.6958,-1.0176,0.5578,2.6864,1.5006,2.9026,-0.5516,-1.9237,0.9778,-4.4969,2.8991,-2.1575,0.2257,1.461,3.9835,0.5031,0.4468,0.1481,1.5558,-3.8162,1.0365,-1.0487,-2.6596,-0.6407,-0.8783,2.7537,-6.9692,-3.76,-2.7573,-0.2471,3.9865,7.8796,3.7722,-0.0411,-2.8232,-1.5621,1.8376,2.8461,-2.439,-0.7682,6.3543,-2.2349,6.0557,3.7623,-1.245,4.4292,-4.0442,-3.4624,-5.1563,6.2621,-4.002,-0.2478,2.5178,4.6353,4.2761,3.5469,4.6224,-3.2952,-0.0046,5.8792,2.628,5.5531,0.1839,-5.5418,-1.5074,-2.7296,0.7647,-3.2551,0.1098,2.0808,3.5065,-1.7183,-0.4341,-4.3273,0.5179,3.9542,-0.5692,0.2233,2.9946,-4.18,-2.5175,0.252,-1.6716,1.7658,-1.77,-1.5836,1.3909,1.963,-2.4392,-1.0928,-0.6194,0.5357,-1.2814,-4.0375,-0.535,1.1149,-0.1718,4.0486,-0.4758,3.404,-2.8725,2.6272,-1.4871,-3.8328,4.1556,2.7361,1.031,0.9368,1.4326,-0.2577,1.0756,1.8153,-1.1118,-0.5417,-4.5274,-0.8956,2.0109,1.0735,-1.844,1.5759,-0.6084,-0.975,6.5112,-0.4312,4.4188,-2.2813,-2.6526,2.7786,3.71,-0.3008,3.6132],"PIYASA":[-1.9794,1.1217,-5.289,4.5873,2.3149,-0.4761,-0.5358,1.3115,-0.403,-0.2777,2.5602,1.9441,0.2076,0.1436,0.8827,-1.4421,-0.8113,2.0448,0.0086,-3.7233,-1.0318,2.3699,-0.2968,-0.0462,2.3255,5.8738,-1.7396,4.4446,-3.29,0.9249,-3.1086,4.4544,2.9018,3.8132,-2.2566,2.4537,-1.157,-0.9722,1.9196,3.0302,1.0133,-1.484,-2.0774,4.733,2.1818,2.5592,6.9505,-2.0476,8.0784,9.8527,5.2552,2.8813,-1.5915,3.3835,-0.9281,0.335,-0.4713,1.2515,4.2642,-1.2668,-2.5562,-2.6089,-2.5048,-3.8933,-2.3388,4.2798,-1.3799,1.1713,-3.2507,0.909,-4.8223,-1.6963,7.1636,-1.3489,3.7599,1.7652,-0.059,-1.5563,4.2607,-0.1322,4.9823,-1.7572,0.572,1.7965,1.5195,-3.3014,-1.5922,-0.1879,-2.1611,2.432,2.1641,-5.4713,-5.0158,-3.4447,0.7518,6.4995,-0.7471,1.152,-2.7893,-2.7405,-5.4717,0.315,3.2417,-0.6701,4.5894,0.9936,0.2908,1.9518,1.8621,3.8434,-2.0059,-6.4641,0.7442,-1.435,0.3185,5.3929,-2.9085,2.6944,3.2376,1.7822,3.7555,-0.9751,-1.6445,3.5169,2.5609,4.5711,1.0369,5.2707,-0.4462,-2.781,-5.7113,-2.9042,2.8555,-3.9948,-0.9571,6.7198,2.9404,5.773,-2.5747,-6.9799,4.9491,-3.8508,0.6728,1.0513,-2.4467,5.0579,5.048,2.0543,0.3115,0.9743,-2.8877,-0.3172,0.0852,-2.1567,2.9476,-3.8794,-0.9603,-6.3586,1.8905,2.6278,2.2639,9.1543,3.2194,-2.426,8.3906,-2.361,2.7662,2.6294,-2.2392,4.586,1.4638,2.1129,-1.6272,4.3079,-2.1828,-4.9375,4.6754,-0.8802,0.5301,6.1683,3.8095,2.2981,3.6097,-1.7825,2.6593,3.7298,2.6663,-0.2124,-10.8422,2.0719,0.7446,-0.7087,2.7343,1.1971,1.0119,-4.0508,-3.978,1.5116,0.6282,0.8162,0.8988,1.6344,0.5082,0.8733,1.1683,3.1882,-1.1441,2.7592,2.3092,0.7162,-1.0253,1.5074,2.9919,-2.8249,0.5864,0.5942,-1.5836,-1.4579,-4.2534,-2.9094,-4.2124,-1.4497,-1.28,-1.2239,1.5155,-0.1627,-1.7867,-1.7656,-2.9945,-0.1885,-0.2422,5.2689,5.0025,4.8337,6.6377,-3.2512,2.419,2.6832,1.8286,6.78,8.0136,3.3381,2.3594,-2.9672,-2.9611,2.5007,0.1731,-3.5917,0.0279,1.48,3.2078,0.077,-0.4077,0.4186,0.919,-3.0894,2.8999,6.971,2.8426,-3.9446,0.6835,-4.8969,-5.0876,2.3778,0.6329,-1.6613,-5.8623,-3.4068,0.8866,0.4957,2.4691,4.9702,-0.6178,1.8069,-0.0134,-1.0896,-0.3344,3.2823,-2.6853,3.8231,4.8319,0.5072,1.1648,-3.8354,7.4816,3.3367,0.9168,0.5723,1.7529,-1.5537,1.2498,-2.3707,1.892,-1.6346,3.0866,0.0389,1.2062,9.2827,2.8127,1.2034,0.5332,-2.7175,3.6527,5.207,0.5931,5.4303,0.0632,-4.9192,-1.5597,-2.771,-0.4236,2.2809,-2.3869,0.1593,0.9981,-1.7991,-2.328,0.6615,3.0171,-1.4097,-1.8542,-0.0238,1.2698,-1.2291,-0.6024,-0.2938,-2.8574,-0.1326,-1.2801,5.1502,-1.152,1.7713,1.5386,-2.9541,-3.3468,-0.9365,2.3877,-1.3197,-1.5685,-8.3007,-0.7905,1.3374,1.7341,1.6876,-0.5835,-0.2815,2.8968,-0.0071,-6.5091,3.46,-2.833,4.5259,5.4824,2.6873,3.1123,5.9734,-2.9064,1.1616,1.1172,-2.5013,6.4354,-1.3421,-1.7937,1.2031,3.4934,-1.4031,-1.3987,1.9123,-3.8768,-1.9178,-2.1147,-0.903,-0.0268,5.9326,3.1221,0.4672,-0.2741,3.0231,1.6852,3.0736,4.5429,-2.6246,-6.3586,0.3346,0.6384,1.2603,-1.3965,-0.2979,2.0762,2.2377,4.3929,-6.0988,-4.546,4.7858,2.2246,2.7803,-0.4545,-1.0225,0.9994,-2.4194,-4.1905,-2.9317,0.7496,2.3116,5.3538,1.5155,1.8176,5.4644,-1.93,-2.4779,-1.2138,0.1113,6.4697,-0.6465,4.3213,-1.018,1.8742,2.444,1.9989,2.6531,-1.6671,4.7684,3.343,-1.7056,1.9173,-2.8195,0.6847,-3.1133,2.5551,9.2931,4.8125,2.5923,-2.3086,1.5408,3.9537,0.1349,0.7878,-4.683,-2.1663,-5.1451,6.1434,1.8179,2.5741,-0.2081,-3.982,0.9279,-1.5095,-2.5095,0.5662,0.7295,-0.1415,-1.9228,-2.5576,0.419,4.0675,-4.4129,-1.5715,-0.0871,-0.0762,-1.3783,6.1855,1.5994,-2.5562,-5.2464,-0.1164,4.8384,0.9783,-6.548,-3.7308,0.7688,3.6028,0.8232,0.8479,3.619,4.1688,-1.6296,1.7141,-2.4721,-2.8297,2.165,-3.8703,0.9096,1.3426,2.9839,-3.0513,1.5424,0.0237,4.8582,-1.8283,-2.9301,1.9007,-2.1674,-3.4829,3.1302,1.6912,-8.9343,-2.363,-2.9241,2.333,4.8177,6.5743,2.5184,-2.888,-2.9938,-2.4582,1.8682,4.1963,-5.3533,2.2277,3.1836,1.3479,10.1087,2.0057,0.4975,2.2316,-1.2325,-2.8978,1.6665,3.8609,-0.3048,3.1772,-0.7273,5.2942,1.0444,2.0029,2.6985,-3.6562,-0.1464,5.9216,0.5095,4.6078,3.0523,-5.0832,2.5221,-2.8649,1.1837,-0.8468,0.4653,0.1874,1.128,-0.9449,-3.6529,-2.6299,3.1487,5.5735,1.0977,2.9269,3.3306,-3.6975,-5.218,0.2462,-5.2769,-0.4175,-4.0347,-1.4721,-1.8536,1.96,-1.5417,-3.0433,0.5464,9.3016,1.8783,-5.4348,0.6739,8.1133,0.9074,4.242,3.7303,3.9651,3.5524,1.2479,-0.1529,-0.4356,0.7608,1.6811,-3.427,-0.4414,0.2783,0.7236,-0.5291,2.8192,0.088,-0.7263,-3.3106,-1.9322,1.0888,0.7575,-5.7161,3.1729,-1.7078,-2.3058,3.7441,3.8901,-1.7342,-0.6669,-3.2722,2.8427,3.114,-0.9164,4.5751]},"istat":{"GETIRI":{"ortalama":0.7434513333333332,"ortanca":0.88165,"en_buyuk":10.9101,"en_kucuk":-9.8076,"std":3.3781526385704788,"carpiklik":-0.11746323129853471,"basiklik":3.116626213498296,"jb":1.7198029125830598,"jb_p":0.42320378433332617,"toplam":446.07079999999996,"kare_sapma":6835.737234438933,"gozlem":600},"PIYASA":{"ortalama":0.5189758333333333,"ortanca":0.59365,"en_buyuk":10.1087,"en_kucuk":-10.8422,"std":3.1539539429563312,"carpiklik":0.0607951699640662,"basiklik":3.193395796466313,"jb":1.3046536213669597,"jb_p":0.5208324871653802,"toplam":311.3855,"kare_sapma":5958.507859099584,"gozlem":600}},"ortak_istat":{"GETIRI":{"ortalama":0.7434513333333332,"ortanca":0.88165,"en_buyuk":10.9101,"en_kucuk":-9.8076,"std":3.3781526385704788,"carpiklik":-0.11746323129853471,"basiklik":3.116626213498296,"jb":1.7198029125830598,"jb_p":0.42320378433332617,"toplam":446.07079999999996,"kare_sapma":6835.737234438933,"gozlem":600},"PIYASA":{"ortalama":0.5189758333333333,"ortanca":0.59365,"en_buyuk":10.1087,"en_kucuk":-10.8422,"std":3.1539539429563312,"carpiklik":0.0607951699640662,"basiklik":3.193395796466313,"jb":1.3046536213669597,"jb_p":0.5208324871653802,"toplam":311.3855,"kare_sapma":5958.507859099584,"gozlem":600}},"ortak_gozlem":600,"korelasyon":[[1.0,0.549856066019432],[0.549856066019432,1.0]],"orneklem_metin":"1974M01 2023M12"},"modeller":{}}}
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
    // Motor arka planda hazırlanırken sayfayı itme; yalnız bekleyen işlem ya da hata varsa göster.
    el.hidden = !metin || !!alt || !(bekleyen.size || /yükl(enem|eyem)edi/.test(metin));
    if (!alt) return;
    alt.textContent = metin || '';
    if(alt.closest('.gallery') && metin){
      if(metin.includes('paketleri'))alt.textContent='İstatistik paketleri yükleniyor…';
      else if(metin.includes('hazırlanıyor. İlk'))alt.textContent='Hesap motoru hazırlanıyor…';
    }
    alt.classList.toggle('motor-bekle', !!metin && !metin.includes('yüklenemedi'));
  }
  let isci = null, isciNo = 0, isciHatasi = '';
  let ornekOturumu = null;
  function isciYuklenemedi() {
    isciHatasi = 'Tarayıcı hesap motorunu yükleyemedi. İnternet bağlantını kontrol edip sayfayı yenile.';
    motorDurumu(isciHatasi);
    for (const coz of bekleyen.values()) coz({ kod: 500, veri: { hata: isciHatasi } });
    bekleyen.clear();
  }
  function isciBaslat() {
    if (isci || isciHatasi) return;
    try { isci = new Worker('hesap-isci.js' + surum); }
    catch (e) { isciYuklenemedi(); return; }
    isci.onerror = isciYuklenemedi;
    isci.onmessage = (e) => {
      const m = e.data;
      if ('durum' in m) { motorDurumu(m.durum); return; }
      const coz = bekleyen.get(m.id);
      if (coz) { bekleyen.delete(m.id); coz(m); }
    };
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
  function denklemPenceresi(p) {
    const s = p.sonuc;
    if (!s) return `<p class="mono">${p.bekle ? 'Tahmin ediliyor…' : esc(p.hata || '')}</p>`;
    const kesit = s.veri_turu === 'kesit';
    const liste = gorunumListesi(s).map((g) => g.grup ? `<li class="gor-grup" lang="en">${esc(g.grup)}</li>`
      : `<li><button type="button" class="gor${p.gorunum === g.k ? ' etkin' : ''}${g.zaman && kesit ? ' soluk' : ''}" data-e="gor" data-k="${g.k}"${p.gorunum === g.k ? ' aria-current="true"' : ''}>${esc(g.ad)}</button></li>`).join('');
    return `<div class="pen-bas"><div><p class="ust-yazi">Equation: ${esc(p.ad)} · Workfile: ${esc(evAd(s.veri_adi.replace(/\.(xlsx|xlsm|csv)$/i, '')))}</p>
        <h1 class="pen-baslik">${esc(s.komut.toUpperCase())}</h1></div>
        <div class="arac"><button type="button" class="dugme ince" data-e="dy-estimate">Estimate</button><button type="button" class="baglanti" data-e="yazdir">Yazdır</button></div></div>
      ${p.hata ? `<p class="hata" role="alert">${esc(p.hata)}</p>` : ''}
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
              yap: duzeltildi || 'Standart hatalar için Newey-West kullan. Oynaklığı modellemek GARCH gerektirir, bu araçta yok.', eylem: duzeltildi ? null : 'nw' },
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
    // Hazır tabloyu görüntülemek tek başına kaydedilmemiş bir analiz oluşturmaz.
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
        // Motor ilk hesapta 25-40 sn sürüyor. Kullanıcı tabloya bakarken arka planda
        // başlasın; açılış ekranındaki animasyonları etkilemesin diye burada.
        setTimeout(isciBaslat, 900);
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
    if (var_) { durum.aktif = var_.id; var_.veri = null; } else pencereEkle(yeniPencere(tur, { adlar }));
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
  // Paketteki sonuçlar derleme anının saatini taşır; ekranda açıldığı an görünmeli.
  function simdiyeCek(o) {
    const d = new Date(), iki = (n) => String(n).padStart(2, '0');
    const zaman = { tarih: `${iki(d.getMonth() + 1)}/${iki(d.getDate())}/${iki(d.getFullYear() % 100)}`, saat: `${iki(d.getHours())}:${iki(d.getMinutes())}` };
    (function gez(x) {
      for (const k in x) {
        if (typeof x[k] === 'string') x[k] = x[k].replace(/^Date: [\d/]+   Time: [\d:]+$/, `Date: ${zaman.tarih}   Time: ${zaman.saat}`);
        else if (x[k] && typeof x[k] === 'object') { if (k === 'zaman' && 'saat' in x[k]) x[k] = zaman; else gez(x[k]); }
      }
    })(o);
  }
  function dersPenceresiAc(tur, ornek) {
    const sablon = ornek?.modeller?.[tur];
    if (tur === 'vecm' ? !sablon?.raporlar?.johansen || !sablon.raporlar.vecm : !sablon?.sonuc || !sablon.veri) return false;
    // Formlar ve sonuçlar bu pencereye ait. Paket sonraki açılışta aynı kalır.
    const model = JSON.parse(JSON.stringify(sablon));
    simdiyeCek(model);
    let p;
    if (tur === 'vecm') {
      p = yeniPencere('grup', { adlar: model.adlar, gorunum: 'vecm', alanlar: model.alanlar });
      p.raporlar = model.raporlar;
      p.veri = ornek.tablo;
    } else {
      const { ayar, sonuc, veri } = model;
      durum.veri = { ...veri, veri_id: ornekOturumu.kimlik };
      if (tur === 'ls') {
        ornekOturumu.tahmin = { yol: '/api/denklem', ayar };
        p = yeniPencere('denklem', { spec: ayar.spec, orneklem: sonuc.orneklem_metin });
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
    ileti(`Ders örneği · ${tur === 'ls' ? 'OLS' : tur.toUpperCase()} sonucu önceden hesaplandı.`);
    return true;
  }
  async function dersOrnegi(tur, el) {
    if (durum.yukleniyor || durum.veri) return;
    el.disabled = true;
    el.setAttribute('aria-busy', 'true');
    el.setAttribute('aria-label', 'Hesaplanıyor');
    const yol = tur === 'vecm' ? '/api/ornek/pwt' : '/api/ornek/tuketim';
    await veriYukle(yol, undefined, true);
    if (!durum.veri || durum.veriHata) return;
    el.closest('.giris').inert = true;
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
      await komutCalistir(tur === 'ardl' ? 'ardl(1,1) tuketim c gelir' : 'ls tuketim c gelir faiz');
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
      if (durum.veri && !window.confirm('Ana sayfaya dönersen açık veri ve pencereler kapanır. Devam edilsin mi?')) return;
      Object.assign(durum, { veri: null, secim: [], pencereler: [], aktif: null, diyalog: null, veriHata: null });
      ornekOturumu = null;
      if (['#ardl', '#vecm', '#turkiye'].includes(location.hash)) history.replaceState(null, '', location.href.split('#')[0]);
      ileti(null);
      $('komut').value = '';
      durum.komut.gecmis = [];
      durum.komut.konum = -1;
      try { sessionStorage.removeItem('ekonometri8'); } catch (er) { /* yok say */ }
      ciz(); window.scrollTo(0, 0);
    },
    'dy-veri': () => { durum.veriHata = null; durum.diyalog = { tur: 'veri' }; diyalogCiz(); },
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
    if (!durum.veri && location.hash === '#turkiye' && ornekTablolari?.['/api/ornek/pwt']) {
      return veriYukle('/api/ornek/pwt');
    }
    ciz();
    if (!durum.veri && location.hash === '#turkiye') veriYukle('/api/ornek/pwt');
    if (!durum.veri && ['#ardl', '#vecm'].includes(location.hash)) {
      const tur = location.hash.slice(1);
      dersOrnegi(tur, document.querySelector(`[data-e="ilk-${tur}"]`));
    }
  }, ciz);
  if (!TARAYICI) istek('/api/surum').catch(() => {
    $('isci-durum').textContent = 'Eski sunucu açık. Yeni işlemler için Ekonometri-Demo klasöründeki Ekonometri Aç.command dosyasını başlat.';
    $('isci-durum').hidden = false;
  });
})();
