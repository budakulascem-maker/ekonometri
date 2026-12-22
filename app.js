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
var Studio=(()=>{var Pc=Object.defineProperty;var mg=Object.getOwnPropertyDescriptor;var gg=Object.getOwnPropertyNames;var xg=Object.prototype.hasOwnProperty;var _g=(n,e)=>{for(var t in e)Pc(n,t,{get:e[t],enumerable:!0})},yg=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of gg(e))!xg.call(n,r)&&r!==t&&Pc(n,r,{get:()=>e[r],enumerable:!(i=mg(e,r))||i.enumerable});return n};var vg=n=>yg(Pc({},"__esModule",{value:!0}),n);var ZS={};_g(ZS,{markup:()=>$S,mount:()=>KS});function Dc(n,e){n.indexOf(e)===-1&&n.push(e)}function Pi(n,e){let t=n.indexOf(e);t>-1&&n.splice(t,1)}var vt=(n,e,t)=>t>e?e:t<n?n:t;var Jt=()=>{},Wt=()=>{};var zt={};var ds=n=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(n);var Lc=n=>typeof n=="object"&&n!==null;var ps=n=>/^0[^.\s]+$/u.test(n);function ms(n){let e;return()=>(e===void 0&&(e=n()),e)}var jt=n=>n;var Di=(...n)=>n.reduce((e,t)=>i=>t(e(i)));var Li=(n,e,t)=>{let i=e-n;return i?(t-n)/i:1};var Ui=class{constructor(){this.subscriptions=[]}add(e){return Dc(this.subscriptions,e),()=>Pi(this.subscriptions,e)}notify(e,t,i){let r=this.subscriptions.length;if(r)if(r===1)this.subscriptions[0](e,t,i);else for(let s=0;s<r;s++){let o=this.subscriptions[s];o&&o(e,t,i)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}};var st=n=>n*1e3,pt=n=>n/1e3;var Ni=(n,e)=>e?n*(1e3/e):0;var Zh=(n,e,t)=>{let i=e-n;return((t-n)%i+i)%i+n};var Jh=(n,e,t)=>(((1-3*t+3*e)*n+(3*t-6*e))*n+3*e)*n,Mg=1e-7,Sg=12;function bg(n,e,t,i,r){let s,o,a=0;do o=e+(t-e)/2,s=Jh(o,i,r)-n,s>0?t=o:e=o;while(Math.abs(s)>Mg&&++a<Sg);return o}function ni(n,e,t,i){if(n===e&&t===i)return jt;let r=s=>bg(s,0,1,n,t);return s=>s===0||s===1?s:Jh(r(s),e,i)}var qo=n=>e=>e<=.5?n(2*e)/2:(2-n(2*(1-e)))/2;var Fi=n=>e=>1-n(1-e);var Yo=ni(.33,1.53,.69,.99),pr=Fi(Yo),gs=qo(pr);var xs=n=>n>=1?1:(n*=2)<1?.5*pr(n):.5*(2-Math.pow(2,-10*(n-1)));var _s=n=>1-Math.sin(Math.acos(n)),Uc=Fi(_s),ys=qo(_s);var Nc=ni(.42,0,1,1),Fc=ni(0,0,.58,1),vs=ni(.42,0,.58,1);var Ms=n=>Array.isArray(n)&&typeof n[0]!="number";function Ss(n,e){return Ms(n)?n[Zh(0,n.length,e)]:n}var bs=n=>Array.isArray(n)&&typeof n[0]=="number";var jh={linear:jt,easeIn:Nc,easeInOut:vs,easeOut:Fc,circIn:_s,circInOut:ys,circOut:Uc,backIn:pr,backInOut:gs,backOut:Yo,anticipate:xs},Tg=n=>typeof n=="string",$o=n=>{if(bs(n)){Wt(n.length===4,"Cubic bezier arrays must contain four numerical values.","cubic-bezier-length");let[e,t,i,r]=n;return ni(e,t,i,r)}else if(Tg(n))return Wt(jh[n]!==void 0,`Invalid easing type '${n}'`,"invalid-easing-type"),jh[n];return n};var Ts=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function Qh(n){let e=new Set,t=new Set,i=!1,r=!1,s=new WeakSet,o={delta:0,timestamp:0,isProcessing:!1};function a(l){s.has(l)&&(c.schedule(l),n()),l(o)}let c={schedule:(l,u=!1,h=!1)=>{let d=h&&i?e:t;return u&&s.add(l),d.add(l),l},cancel:l=>{t.delete(l),s.delete(l)},process:l=>{if(o=l,i){r=!0;return}i=!0;let u=e;e=t,t=u,e.forEach(a),e.clear(),i=!1,r&&(r=!1,c.process(l))}};return c}var Ag=40;function Ko(n,e){let t=!1,i=!0,r={delta:0,timestamp:0,isProcessing:!1},s=()=>t=!0,o=Ts.reduce((S,_)=>(S[_]=Qh(s),S),{}),{setup:a,read:c,resolveKeyframes:l,preUpdate:u,update:h,preRender:p,render:d,postRender:g}=o,x=()=>{let S=zt.useManualTiming,_=S?r.timestamp:performance.now();t=!1,S||(r.delta=i?1e3/60:Math.max(Math.min(_-r.timestamp,Ag),1)),r.timestamp=_,r.isProcessing=!0,a.process(r),c.process(r),l.process(r),u.process(r),h.process(r),p.process(r),d.process(r),g.process(r),r.isProcessing=!1,t&&e&&(i=!1,n(x))},m=()=>{t=!0,i=!0,r.isProcessing||n(x)};return{schedule:Ts.reduce((S,_)=>{let E=o[_];return S[_]=(C,R=!1,I=!1)=>(t||m(),E.schedule(C,R,I)),S},{}),cancel:S=>{for(let _=0;_<Ts.length;_++)o[Ts[_]].cancel(S)},state:r,steps:o}}var{schedule:Lt,cancel:As,state:mr,steps:ST}=Ko(typeof requestAnimationFrame<"u"?requestAnimationFrame:jt,!0);var Zo;function Eg(){Zo=void 0}var bt={now:()=>(Zo===void 0&&bt.set(mr.isProcessing||zt.useManualTiming?mr.timestamp:performance.now()),Zo),set:n=>{Zo=n,queueMicrotask(Eg)}};var ef=n=>e=>typeof e=="string"&&e.startsWith(n),Jo=ef("--"),wg=ef("var(--"),gr=n=>wg(n)?Cg.test(n.split("/*")[0].trim()):!1,Cg=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function Oc(n){return typeof n!="string"?!1:n.split("/*")[0].includes("var(--")}var En={test:n=>typeof n=="number",parse:parseFloat,transform:n=>n},Fn={...En,transform:n=>vt(0,1,n)},Es={...En,default:1};var ii=n=>Math.round(n*1e5)/1e5;var xr=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function tf(n){return n==null}var nf=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu;var _r=(n,e)=>t=>!!(typeof t=="string"&&nf.test(t)&&t.startsWith(n)||e&&!tf(t)&&Object.prototype.hasOwnProperty.call(t,e)),jo=(n,e,t)=>i=>{if(typeof i!="string")return i;let[r,s,o,a]=i.match(xr);return{[n]:parseFloat(r),[e]:parseFloat(s),[t]:parseFloat(o),alpha:a!==void 0?parseFloat(a):1}};var Rg=n=>vt(0,255,n),Bc={...En,transform:n=>Math.round(Rg(n))},wn={test:_r("rgb","red"),parse:jo("red","green","blue"),transform:({red:n,green:e,blue:t,alpha:i=1})=>"rgba("+Bc.transform(n)+", "+Bc.transform(e)+", "+Bc.transform(t)+", "+ii(Fn.transform(i))+")"};function Ig(n){let e="",t="",i="",r="";return n.length>5?(e=n.substring(1,3),t=n.substring(3,5),i=n.substring(5,7),r=n.substring(7,9)):(e=n.substring(1,2),t=n.substring(2,3),i=n.substring(3,4),r=n.substring(4,5),e+=e,t+=t,i+=i,r+=r),{red:parseInt(e,16),green:parseInt(t,16),blue:parseInt(i,16),alpha:r?parseInt(r,16)/255:1}}var ws={test:_r("#"),parse:Ig,transform:wn.transform};var Cs=n=>({test:e=>typeof e=="string"&&e.endsWith(n)&&e.split(" ").length===1,parse:parseFloat,transform:e=>`${e}${n}`}),mn=Cs("deg"),ri=Cs("%"),Me=Cs("px"),rf=Cs("vh"),sf=Cs("vw"),Vc={...ri,parse:n=>ri.parse(n)/100,transform:n=>ri.transform(n*100)};var si={test:_r("hsl","hue"),parse:jo("hue","saturation","lightness"),transform:({hue:n,saturation:e,lightness:t,alpha:i=1})=>"hsla("+Math.round(n)+", "+ri.transform(ii(e))+", "+ri.transform(ii(t))+", "+ii(Fn.transform(i))+")"};var ut={test:n=>wn.test(n)||ws.test(n)||si.test(n),parse:n=>wn.test(n)?wn.parse(n):si.test(n)?si.parse(n):ws.parse(n),transform:n=>typeof n=="string"?n:n.hasOwnProperty("red")?wn.transform(n):si.transform(n),getAnimatableNone:n=>{let e=ut.parse(n);return e.alpha=0,ut.transform(e)}};var of=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function Pg(n){return isNaN(n)&&typeof n=="string"&&(n.match(xr)?.length||0)+(n.match(of)?.length||0)>0}var lf="number",cf="color",Dg="var",Lg="var(",af="${}",Ug=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function oi(n){let e=n.toString(),t=[],i={color:[],number:[],var:[]},r=[],s=0,a=e.replace(Ug,c=>(ut.test(c)?(i.color.push(s),r.push(cf),t.push(ut.parse(c))):c.startsWith(Lg)?(i.var.push(s),r.push(Dg),t.push(c)):(i.number.push(s),r.push(lf),t.push(parseFloat(c))),++s,af)).split(af);return{values:t,split:a,indexes:i,types:r}}function Ng(n){return oi(n).values}function uf({split:n,types:e}){let t=n.length;return i=>{let r="";for(let s=0;s<t;s++)if(r+=n[s],i[s]!==void 0){let o=e[s];o===lf?r+=ii(i[s]):o===cf?r+=ut.transform(i[s]):r+=i[s]}return r}}function Fg(n){return uf(oi(n))}var Og=n=>typeof n=="number"?0:ut.test(n)?ut.getAnimatableNone(n):n,Bg=(n,e)=>typeof n=="number"?e?.trim().endsWith("/")?n:0:Og(n);function Vg(n){let e=oi(n);return uf(e)(e.values.map((i,r)=>Bg(i,e.split[r])))}var Tt={test:Pg,parse:Ng,createTransformer:Fg,getAnimatableNone:Vg};function zc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*(2/3-t)*6:n}function hf({hue:n,saturation:e,lightness:t,alpha:i}){n/=360,e/=100,t/=100;let r=0,s=0,o=0;if(!e)r=s=o=t;else{let a=t<.5?t*(1+e):t+e-t*e,c=2*t-a;r=zc(c,a,n+1/3),s=zc(c,a,n),o=zc(c,a,n-1/3)}return{red:Math.round(r*255),green:Math.round(s*255),blue:Math.round(o*255),alpha:i}}function yr(n,e){return t=>t>0?e:n}var Qt=(n,e,t)=>n+(e-n)*t;var kc=(n,e,t)=>{let i=n*n,r=t*(e*e-i)+i;return r<0?0:Math.sqrt(r)},zg=[ws,wn,si],kg=n=>zg.find(e=>e.test(n));function ff(n){let e=kg(n);if(Jt(!!e,`'${n}' is not an animatable color. Use the equivalent color code instead.`,"color-not-animatable"),!e)return!1;let t=e.parse(n);return e===si&&(t=hf(t)),t}var Gc=(n,e)=>{let t=ff(n),i=ff(e);if(!t||!i)return yr(n,e);let r={...t};return s=>(r.red=kc(t.red,i.red,s),r.green=kc(t.green,i.green,s),r.blue=kc(t.blue,i.blue,s),r.alpha=Qt(t.alpha,i.alpha,s),wn.transform(r))};var Qo=new Set(["none","hidden"]);function df(n,e){return Qo.has(n)?t=>t<=0?n:e:t=>t>=1?e:n}function Gg(n,e){return t=>Qt(n,e,t)}function ea(n){return typeof n=="number"?Gg:typeof n=="string"?gr(n)?yr:ut.test(n)?Gc:Xg:Array.isArray(n)?pf:typeof n=="object"?ut.test(n)?Gc:Hg:yr}function pf(n,e){let t=[...n],i=t.length,r=n.map((s,o)=>ea(s)(s,e[o]));return s=>{for(let o=0;o<i;o++)t[o]=r[o](s);return t}}function Hg(n,e){let t={...n,...e},i={};for(let r in t)n[r]!==void 0&&e[r]!==void 0&&(i[r]=ea(n[r])(n[r],e[r]));return r=>{for(let s in i)t[s]=i[s](r);return t}}function Wg(n,e){let t=[],i={color:0,var:0,number:0};for(let r=0;r<e.values.length;r++){let s=e.types[r],o=n.indexes[s][i[s]],a=n.values[o]??0;t[r]=a,i[s]++}return t}var Xg=(n,e)=>{let t=Tt.createTransformer(e),i=oi(n),r=oi(e);return i.indexes.var.length===r.indexes.var.length&&i.indexes.color.length===r.indexes.color.length&&i.indexes.number.length>=r.indexes.number.length?Qo.has(n)&&!r.values.length||Qo.has(e)&&!i.values.length?df(n,e):Di(pf(Wg(i,r),r.values),t):(Jt(!0,`Complex values '${n}' and '${e}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`,"complex-values-different"),yr(n,e))};function ta(n,e,t){return typeof n=="number"&&typeof e=="number"&&typeof t=="number"?Qt(n,e,t):ea(n)(n,e)}var mf=n=>{let e=({timestamp:t})=>n(t);return{start:(t=!0)=>Lt.update(e,t),stop:()=>As(e),now:()=>mr.isProcessing?mr.timestamp:bt.now()}};var na=(n,e,t=10)=>{let i="",r=Math.max(Math.round(e/t),2);for(let s=0;s<r;s++)i+=Math.round(n(s/(r-1))*1e4)/1e4+", ";return`linear(${i.substring(0,i.length-2)})`};function vr(n){let e=0,t=50,i=n.next(e);for(;!i.done&&e<2e4;)e+=t,i=n.next(e);return e>=2e4?1/0:e}function Rs(n,e=100,t){let i=t({...n,keyframes:[0,e]}),r=Math.min(vr(i),2e4);return{type:"keyframes",ease:s=>i.next(r*s).value/e,duration:pt(r)}}var mt={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1};function Xc(n,e){return n*Math.sqrt(1-e*e)}var qg=12;function Yg(n,e,t){let i=t;for(let r=1;r<qg;r++)i=i-n(i)/e(i);return i}var Wc=.001;function $g({duration:n=mt.duration,bounce:e=mt.bounce,velocity:t=mt.velocity,mass:i=mt.mass}){let r,s;Jt(n<=st(mt.maxDuration),"Spring duration must be 10 seconds or less","spring-duration-limit");let o=1-e;o=vt(mt.minDamping,mt.maxDamping,o),n=vt(mt.minDuration,mt.maxDuration,pt(n)),o<1?(r=l=>{let u=l*o,h=u*n,p=u-t,d=Xc(l,o),g=Math.exp(-h);return Wc-p/d*g},s=l=>{let h=l*o*n,p=h*t+t,d=Math.pow(o,2)*Math.pow(l,2)*n,g=Math.exp(-h),x=Xc(Math.pow(l,2),o);return(-r(l)+Wc>0?-1:1)*((p-d)*g)/x}):(r=l=>{let u=Math.exp(-l*n),h=(l-t)*n+1;return-Wc+u*h},s=l=>{let u=Math.exp(-l*n),h=(t-l)*(n*n);return u*h});let a=5/n,c=Yg(r,s,a);if(n=st(n),isNaN(c))return{stiffness:mt.stiffness,damping:mt.damping,duration:n};{let l=Math.pow(c,2)*i;return{stiffness:l,damping:o*2*Math.sqrt(i*l),duration:n}}}var Kg=["duration","bounce"],Zg=["stiffness","damping","mass"];function gf(n,e){return e.some(t=>n[t]!==void 0)}function Jg(n){let e={velocity:mt.velocity,stiffness:mt.stiffness,damping:mt.damping,mass:mt.mass,isResolvedFromDuration:!1,...n};if(!gf(n,Zg)&&gf(n,Kg))if(e.velocity=0,n.visualDuration){let t=n.visualDuration,i=2*Math.PI/(t*1.2),r=i*i,s=2*vt(.05,1,1-(n.bounce||0))*Math.sqrt(r);e={...e,mass:mt.mass,stiffness:r,damping:s}}else{let t=$g({...n,velocity:0});e={...e,...t,mass:mt.mass},e.isResolvedFromDuration=!0}return e}function On(n=mt.visualDuration,e=mt.bounce){let t=typeof n!="object"?{visualDuration:n,keyframes:[0,1],bounce:e}:n,{restSpeed:i,restDelta:r}=t,s=t.keyframes[0],o=t.keyframes[t.keyframes.length-1],a={done:!1,value:s},{stiffness:c,damping:l,mass:u,duration:h,velocity:p,isResolvedFromDuration:d}=Jg({...t,velocity:-pt(t.velocity||0)}),g=p||0,x=l/(2*Math.sqrt(c*u)),m=o-s,f=pt(Math.sqrt(c/u)),T=Math.abs(m)<5;i||(i=T?mt.restSpeed.granular:mt.restSpeed.default),r||(r=T?mt.restDelta.granular:mt.restDelta.default);let S,_,E,C,R,I;if(x<1)E=Xc(f,x),C=(g+x*f*m)/E,S=y=>{let w=Math.exp(-x*f*y);return o-w*(C*Math.sin(E*y)+m*Math.cos(E*y))},R=x*f*C+m*E,I=x*f*m-C*E,_=y=>Math.exp(-x*f*y)*(R*Math.sin(E*y)+I*Math.cos(E*y));else if(x===1){S=w=>o-Math.exp(-f*w)*(m+(g+f*m)*w);let y=g+f*m;_=w=>Math.exp(-f*w)*(f*y*w-g)}else{let y=f*Math.sqrt(x*x-1);S=V=>{let Y=Math.exp(-x*f*V),G=Math.min(y*V,300);return o-Y*((g+x*f*m)*Math.sinh(G)+y*m*Math.cosh(G))/y};let w=(g+x*f*m)/y,z=x*f*w-m*y,B=x*f*m-w*y;_=V=>{let Y=Math.exp(-x*f*V),G=Math.min(y*V,300);return Y*(z*Math.sinh(G)+B*Math.cosh(G))}}let M={calculatedDuration:d&&h||null,velocity:y=>st(_(y)),next:y=>{if(!d&&x<1){let z=Math.exp(-x*f*y),B=Math.sin(E*y),V=Math.cos(E*y),Y=o-z*(C*B+m*V),G=st(z*(R*B+I*V));return a.done=Math.abs(G)<=i&&Math.abs(o-Y)<=r,a.value=a.done?o:Y,a}let w=S(y);if(d)a.done=y>=h;else{let z=st(_(y));a.done=Math.abs(z)<=i&&Math.abs(o-w)<=r}return a.value=a.done?o:w,a},toString:()=>{let y=Math.min(vr(M),2e4),w=na(z=>M.next(y*z).value,y,30);return y+"ms "+w},toTransition:()=>{}};return M}On.applyToOptions=n=>{let e=Rs(n,100,On);return n.ease=e.ease,n.duration=st(e.duration),n.type="keyframes",n};var jg=5;function ia(n,e,t){let i=Math.max(e-jg,0);return Ni(t-n(i),e-i)}function Is({keyframes:n,velocity:e=0,power:t=.8,timeConstant:i=325,bounceDamping:r=10,bounceStiffness:s=500,modifyTarget:o,min:a,max:c,restDelta:l=.5,restSpeed:u}){let h=n[0],p={done:!1,value:h},d=I=>a!==void 0&&I<a||c!==void 0&&I>c,g=I=>a===void 0?c:c===void 0||Math.abs(a-I)<Math.abs(c-I)?a:c,x=t*e,m=h+x,f=o===void 0?m:o(m);f!==m&&(x=f-h);let T=I=>-x*Math.exp(-I/i),S=I=>f+T(I),_=I=>{let M=T(I),y=S(I);p.done=Math.abs(M)<=l,p.value=p.done?f:y},E,C,R=I=>{d(p.value)&&(E=I,C=On({keyframes:[p.value,g(p.value)],velocity:ia(S,I,p.value),damping:r,stiffness:s,restDelta:l,restSpeed:u}))};return R(0),{calculatedDuration:null,next:I=>{let M=!1;return!C&&E===void 0&&(M=!0,_(I),R(I)),E!==void 0&&I>=E?C.next(I-E):(!M&&_(I),p)}}}function Qg(n,e,t){let i=[],r=t||zt.mix||ta,s=n.length-1;for(let o=0;o<s;o++){let a=r(n[o],n[o+1]);if(e){let c=Array.isArray(e)?e[o]||jt:e;a=Di(c,a)}i.push(a)}return i}function xf(n,e,{clamp:t=!0,ease:i,mixer:r}={}){let s=n.length;if(Wt(s===e.length,"Both input and output ranges must be the same length","range-length"),s===1)return()=>e[0];if(s===2&&e[0]===e[1])return()=>e[1];let o=n[0]===n[1];n[0]>n[s-1]&&(n=[...n].reverse(),e=[...e].reverse());let a=Qg(e,i,r),c=a.length,l=u=>{if(o&&u<n[0])return e[0];let h=0;if(c>1)for(;h<n.length-2&&!(u<n[h+1]);h++);let p=Li(n[h],n[h+1],u);return a[h](p)};return t?u=>l(vt(n[0],n[s-1],u)):l}function Ps(n,e){let t=n[n.length-1];for(let i=1;i<=e;i++){let r=Li(0,e,i);n.push(Qt(t,1,r))}}function Ds(n){let e=[0];return Ps(e,n.length-1),e}function _f(n,e){return n.map(t=>t*e)}function e0(n,e){return n.map(()=>e||vs).splice(0,n.length-1)}function Oi({duration:n=300,keyframes:e,times:t,ease:i="easeInOut"}){let r=Ms(i)?i.map($o):$o(i),s={done:!1,value:e[0]},o=_f(t&&t.length===e.length?t:Ds(e),n),a=xf(o,e,{ease:Array.isArray(r)?r:e0(e,r)});return{calculatedDuration:n,next:c=>(s.value=a(c),s.done=c>=n,s)}}var t0=n=>n!==null;function ai(n,{repeat:e,repeatType:t="loop"},i,r=1){let s=n.filter(t0),a=r<0||e&&t!=="loop"&&e%2===1?0:s.length-1;return!a||i===void 0?s[a]:i}var n0={decay:Is,inertia:Is,tween:Oi,keyframes:Oi,spring:On};function ra(n){typeof n.type=="string"&&(n.type=n0[n.type])}var li=class{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(e=>{this.resolve=e})}notifyFinished(){this.resolve()}then(e,t){return this.finished.then(e,t)}};var i0=n=>n/100,Bn=class extends li{constructor(e){super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.delayState={done:!1,value:void 0},this.stop=()=>{let{motionValue:t}=this.options;t&&t.updatedAt!==bt.now()&&this.tick(bt.now()),this.isStopped=!0,this.state!=="idle"&&(this.teardown(),this.options.onStop?.())},this.options=e,this.initAnimation(),this.play(),e.autoplay===!1&&this.pause()}initAnimation(){let{options:e}=this;ra(e);let{type:t=Oi,repeat:i=0,repeatDelay:r=0,repeatType:s,velocity:o=0}=e,{keyframes:a}=e,c=t||Oi;c!==Oi&&typeof a[0]!="number"&&(this.mixKeyframes=Di(i0,ta(a[0],a[1])),a=[0,100]);let l=c({...e,keyframes:a});s==="mirror"&&(this.mirroredGenerator=c({...e,keyframes:[...a].reverse(),velocity:-o})),l.calculatedDuration===null&&(l.calculatedDuration=vr(l));let{calculatedDuration:u}=l;this.calculatedDuration=u,this.resolvedDuration=u+r,this.totalDuration=this.resolvedDuration*(i+1)-r,this.generator=l}updateTime(e){let t=Math.round(e-this.startTime)*this.playbackSpeed;this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=t}tick(e,t=!1){let{generator:i,totalDuration:r,mixKeyframes:s,mirroredGenerator:o,resolvedDuration:a,calculatedDuration:c}=this;if(this.startTime===null)return i.next(0);let{delay:l=0,keyframes:u,repeat:h,repeatType:p,repeatDelay:d,type:g,onUpdate:x,finalKeyframe:m}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,e):this.speed<0&&(this.startTime=Math.min(e-r/this.speed,this.startTime)),t?this.currentTime=e:this.updateTime(e);let f=this.currentTime-l*(this.playbackSpeed>=0?1:-1),T=this.playbackSpeed>=0?f<0:f>r;this.currentTime=Math.max(f,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=r);let S=this.currentTime,_=i;if(h){let I=Math.min(this.currentTime,r)/a,M=Math.floor(I),y=I%1;!y&&I>=1&&(y=1),y===1&&M--,M=Math.min(M,h+1),!!(M%2)&&(p==="reverse"?(y=1-y,d&&(y-=d/a)):p==="mirror"&&(_=o)),S=vt(0,1,y)*a}let E;T?(this.delayState.value=u[0],E=this.delayState):E=_.next(S),s&&!T&&(E.value=s(E.value));let{done:C}=E;!T&&c!==null&&(C=this.playbackSpeed>=0?this.currentTime>=r:this.currentTime<=0);let R=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&C);return R&&g!==Is&&(E.value=ai(u,this.options,m,this.speed)),x&&x(E.value),R&&this.finish(),E}then(e,t){return this.finished.then(e,t)}get duration(){return pt(this.calculatedDuration)}get iterationDuration(){let{delay:e=0}=this.options||{};return this.duration+pt(e)}get time(){return pt(this.currentTime)}set time(e){e=st(e),this.currentTime=e,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=e:this.driver&&(this.startTime=this.driver.now()-e/this.playbackSpeed),this.driver?this.driver.start(!1):(this.startTime=0,this.state="paused",this.holdTime=e,this.tick(e))}getGeneratorVelocity(){let e=this.currentTime;if(e<=0)return this.options.velocity||0;if(this.generator.velocity)return this.generator.velocity(e);let t=this.generator.next(e).value;return ia(i=>this.generator.next(i).value,e,t)}get speed(){return this.playbackSpeed}set speed(e){let t=this.playbackSpeed!==e;t&&this.driver&&this.updateTime(bt.now()),this.playbackSpeed=e,t&&this.driver&&(this.time=pt(this.currentTime))}play(){if(this.isStopped)return;let{driver:e=mf,startTime:t}=this.options;this.driver||(this.driver=e(r=>this.tick(r))),this.options.onPlay?.();let i=this.driver.now();this.state==="finished"?(this.updateFinished(),this.startTime=i):this.holdTime!==null?this.startTime=i-this.holdTime:this.startTime||(this.startTime=t??i),this.state==="finished"&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()}pause(){this.state="paused",this.updateTime(bt.now()),this.holdTime=this.currentTime}complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null}finish(){this.notifyFinished(),this.teardown(),this.state="finished",this.options.onComplete?.()}cancel(){this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),this.options.onCancel?.()}teardown(){this.state="idle",this.stopDriver(),this.startTime=this.holdTime=null}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(e){return this.startTime=0,this.tick(e,!0)}attachTimeline(e){return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),this.driver?.stop(),e.observe(this)}};function yf(n){for(let e=1;e<n.length;e++)n[e]??(n[e]=n[e-1])}var Bi=n=>n*180/Math.PI,qc=n=>{let e=Bi(Math.atan2(n[1],n[0]));return Yc(e)},r0={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:n=>(Math.abs(n[0])+Math.abs(n[3]))/2,rotate:qc,rotateZ:qc,skewX:n=>Bi(Math.atan(n[1])),skewY:n=>Bi(Math.atan(n[2])),skew:n=>(Math.abs(n[1])+Math.abs(n[2]))/2},Yc=n=>(n=n%360,n<0&&(n+=360),n),vf=qc,Mf=n=>Math.sqrt(n[0]*n[0]+n[1]*n[1]),Sf=n=>Math.sqrt(n[4]*n[4]+n[5]*n[5]),s0={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:Mf,scaleY:Sf,scale:n=>(Mf(n)+Sf(n))/2,rotateX:n=>Yc(Bi(Math.atan2(n[6],n[5]))),rotateY:n=>Yc(Bi(Math.atan2(-n[2],n[0]))),rotateZ:vf,rotate:vf,skewX:n=>Bi(Math.atan(n[4])),skewY:n=>Bi(Math.atan(n[1])),skew:n=>(Math.abs(n[1])+Math.abs(n[4]))/2};function sa(n){return n.includes("scale")?1:0}function oa(n,e){if(!n||n==="none")return sa(e);let t=n.match(/^matrix3d\(([-\d.e\s,]+)\)$/u),i,r;if(t)i=s0,r=t;else{let a=n.match(/^matrix\(([-\d.e\s,]+)\)$/u);i=r0,r=a}if(!r)return sa(e);let s=i[e],o=r[1].split(",").map(o0);return typeof s=="function"?s(o):o[s]}var bf=(n,e)=>{let{transform:t="none"}=getComputedStyle(n);return oa(t,e)};function o0(n){return parseFloat(n.trim())}var Cn=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],ln=new Set([...Cn,"pathRotation"]);var $c=n=>n===En||n===Me,a0=new Set(["x","y","z"]),l0=Cn.filter(n=>!a0.has(n));function Tf(n){let e=[];return l0.forEach(t=>{let i=n.getValue(t);i!==void 0&&(e.push([t,i.get()]),i.set(t.startsWith("scale")?1:0))}),e}var Vn={width:({x:n},{paddingLeft:e="0",paddingRight:t="0",boxSizing:i})=>{let r=n.max-n.min;return i==="border-box"?r:r-parseFloat(e)-parseFloat(t)},height:({y:n},{paddingTop:e="0",paddingBottom:t="0",boxSizing:i})=>{let r=n.max-n.min;return i==="border-box"?r:r-parseFloat(e)-parseFloat(t)},top:(n,{top:e})=>parseFloat(e),left:(n,{left:e})=>parseFloat(e),bottom:({y:n},{top:e})=>parseFloat(e)+(n.max-n.min),right:({x:n},{left:e})=>parseFloat(e)+(n.max-n.min),x:(n,{transform:e})=>oa(e,"x"),y:(n,{transform:e})=>oa(e,"y")};Vn.translateX=Vn.x;Vn.translateY=Vn.y;var Vi=new Set,Kc=!1,Zc=!1,Jc=!1;function Af(){if(Zc){let n=Array.from(Vi).filter(i=>i.needsMeasurement),e=new Set(n.map(i=>i.element)),t=new Map;e.forEach(i=>{let r=Tf(i);r.length&&(t.set(i,r),i.render())}),n.forEach(i=>i.measureInitialState()),e.forEach(i=>{i.render();let r=t.get(i);r&&r.forEach(([s,o])=>{i.getValue(s)?.set(o)})}),n.forEach(i=>i.measureEndState()),n.forEach(i=>{i.suspendedScrollY!==void 0&&window.scrollTo(0,i.suspendedScrollY)})}Zc=!1,Kc=!1,Vi.forEach(n=>n.complete(Jc)),Vi.clear()}function Ef(){Vi.forEach(n=>{n.readKeyframes(),n.needsMeasurement&&(Zc=!0)})}function wf(){Jc=!0,Ef(),Af(),Jc=!1}var ci=class{constructor(e,t,i,r,s,o=!1){this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...e],this.onComplete=t,this.name=i,this.motionValue=r,this.element=s,this.isAsync=o}scheduleResolve(){this.state="scheduled",this.isAsync?(Vi.add(this),Kc||(Kc=!0,Lt.read(Ef),Lt.resolveKeyframes(Af))):(this.readKeyframes(),this.complete())}readKeyframes(){let{unresolvedKeyframes:e,name:t,element:i,motionValue:r}=this;if(e[0]===null){let s=r?.get(),o=e[e.length-1];if(s!==void 0)e[0]=s;else if(i&&t){let a=i.readValue(t,o);a!=null&&(e[0]=a)}e[0]===void 0&&(e[0]=o),r&&s===void 0&&r.set(e[0])}yf(e)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(e=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,e),Vi.delete(this)}cancel(){this.state==="scheduled"&&(Vi.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}};var Cf=n=>n.startsWith("--");function aa(n,e,t){Cf(e)?n.style.setProperty(e,t):n.style[e]=t}var Rf={};function la(n,e){let t=ms(n);return()=>Rf[e]??t()}var If=la(()=>window.ScrollTimeline!==void 0,"scrollTimeline");var ca=la(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing");var zi=([n,e,t,i])=>`cubic-bezier(${n}, ${e}, ${t}, ${i})`;var jc={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:zi([0,.65,.55,1]),circOut:zi([.55,0,1,.45]),backIn:zi([.31,.01,.66,-.59]),backOut:zi([.33,1.53,.69,.99])};function Qc(n,e){if(n)return typeof n=="function"?ca()?na(n,e):"ease-out":bs(n)?zi(n):Array.isArray(n)?n.map(t=>Qc(t,e)||jc.easeOut):jc[n]}function Pf(n,e,t,{delay:i=0,duration:r=300,repeat:s=0,repeatType:o="loop",ease:a="easeOut",times:c}={},l=void 0){let u={[e]:t};c&&(u.offset=c);let h=Qc(a,r);Array.isArray(h)&&(u.easing=h);let p={delay:i,duration:r,easing:Array.isArray(h)?"linear":h,fill:"both",iterations:s+1,direction:o==="reverse"?"alternate":"normal"};return l&&(p.pseudoElement=l),n.animate(u,p)}function ki(n){return typeof n=="function"&&"applyToOptions"in n}function Df({type:n,...e}){return ki(n)&&ca()?n.applyToOptions(e):(e.duration??(e.duration=300),e.ease??(e.ease="easeOut"),e)}var Mr=class extends li{constructor(e){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!e)return;let{element:t,name:i,keyframes:r,pseudoElement:s,allowFlatten:o=!1,finalKeyframe:a,onComplete:c}=e;this.isPseudoElement=!!s,this.allowFlatten=o,this.options=e,Wt(typeof e.type!="string",`Mini animate() doesn't support "type" as a string.`,"mini-spring");let l=Df(e);this.animation=Pf(t,i,r,l,s),l.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!s){let u=ai(r,this.options,a,this.speed);this.updateMotionValue&&this.updateMotionValue(u),aa(t,i,u),this.animation.cancel()}c?.(),this.notifyFinished()}}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){this.animation.finish?.()}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;let{state:e}=this;e==="idle"||e==="finished"||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){let e=this.options?.element;!this.isPseudoElement&&e?.isConnected&&this.animation.commitStyles?.()}get duration(){let e=this.animation.effect?.getComputedTiming?.().duration||0;return pt(Number(e))}get iterationDuration(){let{delay:e=0}=this.options||{};return this.duration+pt(e)}get time(){return pt(Number(this.animation.currentTime)||0)}set time(e){let t=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=st(e),t&&this.animation.pause()}get speed(){return this.animation.playbackRate}set speed(e){e<0&&(this.finishedTime=null),this.animation.playbackRate=e}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(e){this.manualStartTime=this.animation.startTime=e}attachTimeline({timeline:e,rangeStart:t,rangeEnd:i,observe:r}){return this.allowFlatten&&this.animation.effect?.updateTiming({easing:"linear"}),this.animation.onfinish=null,e&&If()?(this.animation.timeline=e,t&&(this.animation.rangeStart=t),i&&(this.animation.rangeEnd=i),jt):r(this)}};var Lf={anticipate:xs,backInOut:gs,circInOut:ys};function c0(n){return n in Lf}function Uf(n){typeof n.ease=="string"&&c0(n.ease)&&(n.ease=Lf[n.ease])}var eu=10,ua=class extends Mr{constructor(e){Uf(e),ra(e),super(e),e.startTime!==void 0&&e.autoplay!==!1&&(this.startTime=e.startTime),this.options=e}updateMotionValue(e){let{motionValue:t,onUpdate:i,onComplete:r,element:s,...o}=this.options;if(!t)return;if(e!==void 0){t.set(e);return}let a=new Bn({...o,autoplay:!1}),c=Math.max(eu,bt.now()-this.startTime),l=vt(0,eu,c-eu),u=a.sample(c).value,{name:h}=this.options;s&&h&&aa(s,h,u),t.setWithVelocity(a.sample(Math.max(0,c-l)).value,u,l),a.stop()}};var tu=(n,e)=>e==="zIndex"?!1:!!(typeof n=="number"||Array.isArray(n)||typeof n=="string"&&(Tt.test(n)||n==="0")&&!n.startsWith("url("));function u0(n){let e=n[0];if(n.length===1)return!0;for(let t=0;t<n.length;t++)if(n[t]!==e)return!0}function Nf(n,e,t,i){let r=n[0];if(r===null)return!1;if(e==="display"||e==="visibility")return!0;let s=n[n.length-1],o=tu(r,e),a=tu(s,e);return Jt(o===a,`You are trying to animate ${e} from "${r}" to "${s}". "${o?s:r}" is not an animatable value.`,"value-not-animatable"),!o||!a?!1:u0(n)||(t==="spring"||ki(t))&&i}function Ls(n){n.duration=0,n.type="keyframes"}var ha=new Set(["opacity","clipPath","filter","transform","backgroundColor"]);var h0=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;function Ff(n){for(let e=0;e<n.length;e++)if(typeof n[e]=="string"&&h0.test(n[e]))return!0;return!1}var f0=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),d0=ms(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));function Of(n){let{motionValue:e,name:t,repeatDelay:i,repeatType:r,damping:s,type:o,keyframes:a}=n,c=e?.owner?.current;if(!(c instanceof HTMLElement)&&!(c instanceof SVGElement))return!1;let{onUpdate:l,transformTemplate:u}=e.owner.getProps();return d0()&&t&&(ha.has(t)||f0.has(t)&&Ff(a))&&(t!=="transform"||!u)&&!l&&!i&&r!=="mirror"&&s!==0&&o!=="inertia"}var p0=40,fa=class extends li{constructor({autoplay:e=!0,delay:t=0,type:i="keyframes",repeat:r=0,repeatDelay:s=0,repeatType:o="loop",keyframes:a,name:c,motionValue:l,element:u,...h}){super(),this.stop=()=>{this._animation&&(this._animation.stop(),this.stopTimeline?.()),this.keyframeResolver?.cancel()},this.createdAt=bt.now();let p={autoplay:e,delay:t,type:i,repeat:r,repeatDelay:s,repeatType:o,name:c,motionValue:l,element:u,...h},d=u?.KeyframeResolver||ci;this.keyframeResolver=new d(a,(g,x,m)=>this.onKeyframesResolved(g,x,p,!m),c,l,u),this.keyframeResolver?.scheduleResolve()}onKeyframesResolved(e,t,i,r){this.keyframeResolver=void 0;let{name:s,type:o,velocity:a,delay:c,isHandoff:l,onUpdate:u}=i;this.resolvedAt=bt.now();let h=!0;Nf(e,s,o,a)||(h=!1,(zt.instantAnimations||!c)&&u?.(ai(e,i,t)),e[0]=e[e.length-1],Ls(i),i.repeat=0);let d={startTime:r?this.resolvedAt?this.resolvedAt-this.createdAt>p0?this.resolvedAt:this.createdAt:this.createdAt:void 0,finalKeyframe:t,...i,keyframes:e},g=h&&!l&&Of(d),x=d.motionValue?.owner?.current,m;if(g)try{m=new ua({...d,element:x})}catch{m=new Bn(d)}else m=new Bn(d);m.finished.then(()=>{this.notifyFinished()}).catch(jt),this.pendingTimeline&&(this.stopTimeline=m.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=m}get finished(){return this._animation?this.animation.finished:this._finished}then(e,t){return this.finished.finally(e).then(()=>{})}get animation(){return this._animation||(this.keyframeResolver?.resume(),wf()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(e){this.animation.time=e}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(e){this.animation.speed=e}get startTime(){return this.animation.startTime}attachTimeline(e){return this._animation?this.stopTimeline=this.animation.attachTimeline(e):this.pendingTimeline=e,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){this._animation&&this.animation.cancel(),this.keyframeResolver?.cancel()}};var da=class{constructor(e){this.stop=()=>this.runAll("stop"),this.animations=e.filter(Boolean)}get finished(){return Promise.all(this.animations.map(e=>e.finished))}getAll(e){return this.animations[0][e]}setAll(e,t){for(let i=0;i<this.animations.length;i++)this.animations[i][e]=t}attachTimeline(e){let t=this.animations.map(i=>i.attachTimeline(e));return()=>{t.forEach((i,r)=>{i&&i(),this.animations[r].stop()})}}get time(){return this.getAll("time")}set time(e){this.setAll("time",e)}get speed(){return this.getAll("speed")}set speed(e){this.setAll("speed",e)}get state(){return this.getAll("state")}get startTime(){return this.getAll("startTime")}get duration(){return Bf(this.animations,"duration")}get iterationDuration(){return Bf(this.animations,"iterationDuration")}runAll(e){this.animations.forEach(t=>t[e]())}play(){this.runAll("play")}pause(){this.runAll("pause")}cancel(){this.runAll("cancel")}complete(){this.runAll("complete")}};function Bf(n,e){let t=0;for(let i=0;i<n.length;i++){let r=n[i][e];r!==null&&r>t&&(t=r)}return t}var Us=class extends da{then(e,t){return this.finished.finally(e).then(()=>{})}};var Vf=30,m0=n=>!isNaN(parseFloat(n)),nu={current:void 0},pa=class{constructor(e,t={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=i=>{let r=bt.now();if(this.updatedAt!==r&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(i),this.current!==this.prev&&(this.events.change?.notify(this.current),this.dependents))for(let s of this.dependents)s.dirty()},this.hasAnimated=!1,this.setCurrent(e),this.owner=t.owner}setCurrent(e){this.current=e,this.updatedAt=bt.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=m0(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on("change",e)}on(e,t){this.events[e]||(this.events[e]=new Ui);let i=this.events[e].add(t);return e==="change"?()=>{i(),Lt.read(()=>{this.events.change.getSize()||this.stop()})}:i}clearListeners(){for(let e in this.events)this.events[e].clear()}attach(e,t){this.passiveEffect=e,this.stopPassiveEffect=t}set(e){this.passiveEffect?this.passiveEffect(e,this.updateAndNotify):this.updateAndNotify(e)}setWithVelocity(e,t,i){this.set(t),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-i}jump(e,t=!0){this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,t&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){this.events.change?.notify(this.current)}addDependent(e){this.dependents||(this.dependents=new Set),this.dependents.add(e)}removeDependent(e){this.dependents&&this.dependents.delete(e)}get(){return nu.current&&nu.current.push(this),this.current}getPrevious(){return this.prev}getVelocity(){let e=bt.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>Vf)return 0;let t=Math.min(this.updatedAt-this.prevUpdatedAt,Vf);return Ni(parseFloat(this.current)-parseFloat(this.prevFrameValue),t)}start(e){return this.stop(),new Promise(t=>{this.hasAnimated=!0,this.animation=e(t),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.dependents?.clear(),this.events.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}};function cn(n,e){return new pa(n,e)}function ma(n,e){if(n?.inherit&&e){let{inherit:t,...i}=n;return{...e,...i}}return n}function ga(n,e){let t=n?.[e]??n?.default??n;return t!==n?ma(t,n):t}var g0={type:"spring",stiffness:500,damping:25,restSpeed:10},x0=n=>({type:"spring",stiffness:550,damping:n===0?2*Math.sqrt(550):30,restSpeed:10}),_0={type:"keyframes",duration:.8},y0={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},zf=(n,{keyframes:e})=>e.length>2?_0:ln.has(n)?n.startsWith("scale")?x0(e[1]):g0:y0;var v0=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed"]);function kf(n){for(let e in n)if(!v0.has(e))return!0;return!1}var xa=(n,e,t,i={},r,s)=>o=>{let a=ga(i,n)||{},c=a.delay||i.delay||0,{elapsed:l=0}=i;l=l-st(c);let u={keyframes:Array.isArray(t)?t:[null,t],ease:"easeOut",velocity:e.getVelocity(),...a,delay:-l,onUpdate:p=>{e.set(p),a.onUpdate&&a.onUpdate(p)},onComplete:()=>{o(),a.onComplete&&a.onComplete()},name:n,motionValue:e,element:s?void 0:r};kf(a)||Object.assign(u,zf(n,u)),u.duration&&(u.duration=st(u.duration)),u.repeatDelay&&(u.repeatDelay=st(u.repeatDelay)),u.from!==void 0&&(u.keyframes[0]=u.from);let h=!1;if((u.type===!1||u.duration===0&&!u.repeatDelay)&&(Ls(u),u.delay===0&&(h=!0)),(zt.instantAnimations||zt.skipAnimations||r?.shouldSkipAnimations||a.skipAnimations)&&(h=!0,Ls(u),u.delay=0),u.allowFlatten=!a.type&&!a.ease,h&&!s&&e.get()!==void 0){let p=ai(u.keyframes,a);if(p!==void 0){Lt.update(()=>{u.onUpdate(p),u.onComplete()});return}}return a.isSync?new Bn(u):new fa(u)};var M0=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function S0(n){let e=M0.exec(n);if(!e)return[,];let[,t,i,r]=e;return[`--${t??i}`,r]}var b0=4;function iu(n,e,t=1){Wt(t<=b0,`Max CSS variable fallback depth detected in property "${n}". This may indicate a circular fallback dependency.`,"max-css-var-depth");let[i,r]=S0(n);if(!i)return;let s=window.getComputedStyle(e).getPropertyValue(i);if(s){let o=s.trim();return ds(o)?parseFloat(o):o}return gr(r)?iu(r,e,t+1):r}function Gf(n){let e=[{},{}];return n?.values.forEach((t,i)=>{e[0][i]=t.get(),e[1][i]=t.getVelocity()}),e}function _a(n,e,t,i){if(typeof e=="function"){let[r,s]=Gf(i);e=e(t!==void 0?t:n.custom,r,s)}if(typeof e=="string"&&(e=n.variants&&n.variants[e]),typeof e=="function"){let[r,s]=Gf(i);e=e(t!==void 0?t:n.custom,r,s)}return e}function Hf(n,e,t){let i=n.getProps();return _a(i,e,t!==void 0?t:i.custom,n)}var ya=new Set(["width","height","top","left","right","bottom",...Cn]);var Wf=n=>Array.isArray(n);function T0(n,e,t){n.hasValue(e)?n.getValue(e).set(t):n.addValue(e,cn(t))}function A0(n){return Wf(n)?n[n.length-1]||0:n}function Xf(n,e){let t=Hf(n,e),{transitionEnd:i={},transition:r={},...s}=t||{};s={...s,...i};for(let o in s){let a=A0(s[o]);T0(n,o,a)}}var at=n=>!!(n&&n.getVelocity);function qf(n){return!!(at(n)&&n.add)}function Yf(n,e){let t=n.getValue("willChange");if(qf(t))return t.add(e);if(!t&&zt.WillChange){let i=new zt.WillChange("auto");n.addValue("willChange",i),i.add(e)}}function Sr(n){return n.replace(/([A-Z])/g,e=>`-${e.toLowerCase()}`)}var E0="framerAppearId",$f="data-"+Sr(E0);function Kf(n){return n.props[$f]}function w0({protectedKeys:n,needsAnimating:e},t){let i=n.hasOwnProperty(t)&&e[t]!==!0;return e[t]=!1,i}function ru(n,e,{delay:t=0,transitionOverride:i,type:r}={}){let{transition:s,transitionEnd:o,...a}=e,c=n.getDefaultTransition();s=s?ma(s,c):c;let l=s?.reduceMotion,u=s?.skipAnimations;i&&(s=i);let h=[],p=r&&n.animationState&&n.animationState.getState()[r],d=s?.path;d&&d.animateVisualElement(n,a,s,t,h);for(let g in a){let x=n.getValue(g,n.latestValues[g]??null),m=a[g];if(m===void 0||p&&w0(p,g))continue;let f={delay:t,...ga(s||{},g)};u&&(f.skipAnimations=!0);let T=x.get();if(T!==void 0&&!x.isAnimating()&&!Array.isArray(m)&&m===T&&!f.velocity){Lt.update(()=>x.set(m));continue}let S=!1;if(window.MotionHandoffAnimation){let C=Kf(n);if(C){let R=window.MotionHandoffAnimation(C,g,Lt);R!==null&&(f.startTime=R,S=!0)}}Yf(n,g);let _=l??n.shouldReduceMotion;x.start(xa(g,x,m,_&&ya.has(g)?{type:!1}:f,n,S));let E=x.animation;E&&h.push(E)}if(o){let g=()=>Lt.update(()=>{o&&Xf(n,o)});h.length?Promise.all(h).then(g):g()}return h}var Zf={test:n=>n==="auto",parse:n=>n};var va=n=>e=>e.test(n);var su=[En,Me,ri,mn,sf,rf,Zf],ou=n=>su.find(va(n));function Jf(n){return typeof n=="number"?n===0:n!==null?n==="none"||n==="0"||ps(n):!0}var C0=new Set(["brightness","contrast","saturate","opacity"]);function R0(n){let[e,t]=n.slice(0,-1).split("(");if(e==="drop-shadow")return n;let[i]=t.match(xr)||[];if(!i)return n;let r=t.replace(i,""),s=C0.has(e)?1:0;return i!==t&&(s*=100),e+"("+s+r+")"}var I0=/\b([a-z-]*)\(.*?\)/gu,Ns={...Tt,getAnimatableNone:n=>{let e=n.match(I0);return e?e.map(R0).join(" "):n}};var Fs={...Tt,getAnimatableNone:n=>{let e=Tt.parse(n);return Tt.createTransformer(n)(e.map(i=>typeof i=="number"?0:typeof i=="object"?{...i,alpha:1}:i))}};var au={...En,transform:Math.round};var jf={rotate:mn,pathRotation:mn,rotateX:mn,rotateY:mn,rotateZ:mn,scale:Es,scaleX:Es,scaleY:Es,scaleZ:Es,skew:mn,skewX:mn,skewY:mn,distance:Me,translateX:Me,translateY:Me,translateZ:Me,x:Me,y:Me,z:Me,perspective:Me,transformPerspective:Me,opacity:Fn,originX:Vc,originY:Vc,originZ:Me};var Gi={borderWidth:Me,borderTopWidth:Me,borderRightWidth:Me,borderBottomWidth:Me,borderLeftWidth:Me,borderRadius:Me,borderTopLeftRadius:Me,borderTopRightRadius:Me,borderBottomRightRadius:Me,borderBottomLeftRadius:Me,width:Me,maxWidth:Me,height:Me,maxHeight:Me,top:Me,right:Me,bottom:Me,left:Me,inset:Me,insetBlock:Me,insetBlockStart:Me,insetBlockEnd:Me,insetInline:Me,insetInlineStart:Me,insetInlineEnd:Me,padding:Me,paddingTop:Me,paddingRight:Me,paddingBottom:Me,paddingLeft:Me,paddingBlock:Me,paddingBlockStart:Me,paddingBlockEnd:Me,paddingInline:Me,paddingInlineStart:Me,paddingInlineEnd:Me,margin:Me,marginTop:Me,marginRight:Me,marginBottom:Me,marginLeft:Me,marginBlock:Me,marginBlockStart:Me,marginBlockEnd:Me,marginInline:Me,marginInlineStart:Me,marginInlineEnd:Me,fontSize:Me,backgroundPositionX:Me,backgroundPositionY:Me,...jf,zIndex:au,fillOpacity:Fn,strokeOpacity:Fn,numOctaves:au};var P0={...Gi,color:ut,backgroundColor:ut,outlineColor:ut,fill:ut,stroke:ut,borderColor:ut,borderTopColor:ut,borderRightColor:ut,borderBottomColor:ut,borderLeftColor:ut,filter:Ns,WebkitFilter:Ns,mask:Fs,WebkitMask:Fs},Ma=n=>P0[n];var D0=new Set([Ns,Fs]);function Sa(n,e){let t=Ma(n);return D0.has(t)||(t=Tt),t.getAnimatableNone?t.getAnimatableNone(e):void 0}var L0=new Set(["auto","none","0"]);function Qf(n,e,t){let i=0,r;for(;i<n.length&&!r;){let s=n[i];typeof s=="string"&&!L0.has(s)&&oi(s).values.length&&(r=n[i]),i++}if(r&&t)for(let s of e)n[s]=Sa(t,r)}var ba=class extends ci{constructor(e,t,i,r,s){super(e,t,i,r,s,!0)}readKeyframes(){let{unresolvedKeyframes:e,element:t,name:i}=this;if(!t||!t.current)return;super.readKeyframes();for(let u=0;u<e.length;u++){let h=e[u];if(typeof h=="string"&&(h=h.trim(),gr(h))){let p=iu(h,t.current);p!==void 0&&(e[u]=p),u===e.length-1&&(this.finalKeyframe=h)}}if(this.resolveNoneKeyframes(),!ya.has(i)||e.length!==2)return;let[r,s]=e,o=ou(r),a=ou(s),c=Oc(r),l=Oc(s);if(c!==l&&Vn[i]){this.needsMeasurement=!0;return}if(o!==a)if($c(o)&&$c(a))for(let u=0;u<e.length;u++){let h=e[u];typeof h=="string"&&(e[u]=parseFloat(h))}else Vn[i]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){let{unresolvedKeyframes:e,name:t}=this,i=[];for(let r=0;r<e.length;r++)(e[r]===null||Jf(e[r]))&&i.push(r);i.length&&Qf(e,i,t)}measureInitialState(){let{element:e,unresolvedKeyframes:t,name:i}=this;if(!e||!e.current)return;i==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=Vn[i](e.measureViewportBox(),window.getComputedStyle(e.current)),t[0]=this.measuredOrigin;let r=t[t.length-1];r!==void 0&&e.getValue(i,r).jump(r,!1)}measureEndState(){let{element:e,name:t,unresolvedKeyframes:i}=this;if(!e||!e.current)return;let r=e.getValue(t);r&&r.jump(this.measuredOrigin,!1);let s=i.length-1,o=i[s];i[s]=Vn[t](e.measureViewportBox(),window.getComputedStyle(e.current)),o!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=o),this.removedTransforms?.length&&this.removedTransforms.forEach(([a,c])=>{e.getValue(a).set(c)}),this.resolveNoneKeyframes()}};var ed=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"];function lu(n,e,t){if(n==null)return[];if(n instanceof EventTarget)return[n];if(typeof n=="string"){let i=document;e&&(i=e.current);let r=t?.[n]??i.querySelectorAll(n);return r?Array.from(r):[]}return Array.from(n).filter(i=>i!=null)}var Os=(n,e)=>e&&typeof n=="number"?e.transform(n):n;var{schedule:td,cancel:eR}=Ko(queueMicrotask,!1);function Bs(n){return Lc(n)&&"ownerSVGElement"in n}function cu(n){return Bs(n)&&n.tagName==="svg"}var U0=[...su,ut,Tt],nd=n=>U0.find(va(n));var id=()=>({min:0,max:0}),br=()=>({x:id(),y:id()});var zn=new WeakMap;function rd(n){return n!==null&&typeof n=="object"&&typeof n.start=="function"}function sd(n){return typeof n=="string"||Array.isArray(n)}var N0=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],od=["initial",...N0];function uu(n){return rd(n.animate)||od.some(e=>sd(n[e]))}function ad(n){return!!(uu(n)||n.variants)}function ld(n,e,t){for(let i in e){let r=e[i],s=t[i];if(at(r))n.addValue(i,r);else if(at(s))n.addValue(i,cn(r,{owner:n}));else if(s!==r)if(n.hasValue(i)){let o=n.getValue(i);o.liveStyle===!0?o.jump(r):o.hasAnimated||o.set(r)}else{let o=n.getStaticValue(i);n.addValue(i,cn(o!==void 0?o:r,{owner:n}))}}for(let i in t)e[i]===void 0&&n.removeValue(i);return e}var Vs={current:null},Ta={current:!1};var F0=typeof window<"u";function cd(){if(Ta.current=!0,!!F0)if(window.matchMedia){let n=window.matchMedia("(prefers-reduced-motion)"),e=()=>Vs.current=n.matches;n.addEventListener("change",e),e()}else Vs.current=!1}var ud=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"],hd={};var Tr=class{scrapeMotionValuesFromProps(e,t,i){return{}}constructor({parent:e,props:t,presenceContext:i,reducedMotionConfig:r,skipAnimations:s,blockInitialAnimation:o,visualState:a},c={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=ci,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{let d=bt.now();this.renderScheduledAt<d&&(this.renderScheduledAt=d,Lt.render(this.render,!1,!0))};let{latestValues:l,renderState:u}=a;this.latestValues=l,this.baseTarget={...l},this.initialValues=t.initial?{...l}:{},this.renderState=u,this.parent=e,this.props=t,this.presenceContext=i,this.depth=e?e.depth+1:0,this.reducedMotionConfig=r,this.skipAnimationsConfig=s,this.options=c,this.blockInitialAnimation=!!o,this.isControllingVariants=uu(t),this.isVariantNode=ad(t),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(e&&e.current);let{willChange:h,...p}=this.scrapeMotionValuesFromProps(t,{},this);for(let d in p){let g=p[d];l[d]!==void 0&&at(g)&&g.set(l[d])}}mount(e){if(this.hasBeenMounted)for(let t in this.initialValues)this.values.get(t)?.jump(this.initialValues[t]),this.latestValues[t]=this.initialValues[t];this.current=e,zn.set(e,this),this.projection&&!this.projection.instance&&this.projection.mount(e),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((t,i)=>this.bindToMotionValue(i,t)),this.reducedMotionConfig==="never"?this.shouldReduceMotion=!1:this.reducedMotionConfig==="always"?this.shouldReduceMotion=!0:(Ta.current||cd(),this.shouldReduceMotion=Vs.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,this.parent?.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){this.projection&&this.projection.unmount(),As(this.notifyUpdate),As(this.render),this.valueSubscriptions.forEach(e=>e()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent?.removeChild(this);for(let e in this.events)this.events[e].clear();for(let e in this.features){let t=this.features[e];t&&(t.unmount(),t.isMounted=!1)}this.current=null}addChild(e){this.children.add(e),this.enteringChildren??(this.enteringChildren=new Set),this.enteringChildren.add(e)}removeChild(e){this.children.delete(e),this.enteringChildren&&this.enteringChildren.delete(e)}bindToMotionValue(e,t){if(this.valueSubscriptions.has(e)&&this.valueSubscriptions.get(e)(),t.accelerate&&ha.has(e)&&this.current instanceof HTMLElement){let{factory:o,keyframes:a,times:c,ease:l,duration:u}=t.accelerate,h=new Mr({element:this.current,name:e,keyframes:a,times:c,ease:l,duration:st(u)}),p=o(h);this.valueSubscriptions.set(e,()=>{p(),h.cancel()});return}let i=ln.has(e);i&&this.onBindTransform&&this.onBindTransform();let r=t.on("change",o=>{this.latestValues[e]=o,this.props.onUpdate&&Lt.preRender(this.notifyUpdate),i&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()}),s;typeof window<"u"&&window.MotionCheckAppearSync&&(s=window.MotionCheckAppearSync(this,e,t)),this.valueSubscriptions.set(e,()=>{r(),s&&s()})}sortNodePosition(e){return!this.current||!this.sortInstanceNodePosition||this.type!==e.type?0:this.sortInstanceNodePosition(this.current,e.current)}updateFeatures(){let e="animation";for(e in hd){let t=hd[e];if(!t)continue;let{isEnabled:i,Feature:r}=t;if(!this.features[e]&&r&&i(this.props)&&(this.features[e]=new r(this)),this.features[e]){let s=this.features[e];s.isMounted?s.update():(s.mount(),s.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):br()}getStaticValue(e){return this.latestValues[e]}setStaticValue(e,t){this.latestValues[e]=t}update(e,t){(e.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=e,this.prevPresenceContext=this.presenceContext,this.presenceContext=t;for(let i=0;i<ud.length;i++){let r=ud[i];this.propEventSubscriptions[r]&&(this.propEventSubscriptions[r](),delete this.propEventSubscriptions[r]);let s="on"+r,o=e[s];o&&(this.propEventSubscriptions[r]=this.on(r,o))}this.prevMotionValues=ld(this,this.scrapeMotionValuesFromProps(e,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(e){return this.props.variants?this.props.variants[e]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(e){let t=this.getClosestVariantNode();if(t)return t.variantChildren&&t.variantChildren.add(e),()=>t.variantChildren.delete(e)}addValue(e,t){let i=this.values.get(e);t!==i&&(i&&this.removeValue(e),this.bindToMotionValue(e,t),this.values.set(e,t),this.latestValues[e]=t.get())}removeValue(e){this.values.delete(e);let t=this.valueSubscriptions.get(e);t&&(t(),this.valueSubscriptions.delete(e)),delete this.latestValues[e],this.removeValueFromRenderState(e,this.renderState)}hasValue(e){return this.values.has(e)}getValue(e,t){if(this.props.values&&this.props.values[e])return this.props.values[e];let i=this.values.get(e);return i===void 0&&t!==void 0&&(i=cn(t===null?void 0:t,{owner:this}),this.addValue(e,i)),i}readValue(e,t){let i=this.latestValues[e]!==void 0||!this.current?this.latestValues[e]:this.getBaseTargetFromProps(this.props,e)??this.readValueFromInstance(this.current,e,this.options);return i!=null&&(typeof i=="string"&&(ds(i)||ps(i))?i=parseFloat(i):!nd(i)&&Tt.test(t)&&(i=Sa(e,t)),this.setBaseTarget(e,at(i)?i.get():i)),at(i)?i.get():i}setBaseTarget(e,t){this.baseTarget[e]=t}getBaseTarget(e){let{initial:t}=this.props,i;if(typeof t=="string"||typeof t=="object"){let s=_a(this.props,t,this.presenceContext?.custom);s&&(i=s[e])}if(t&&i!==void 0)return i;let r=this.getBaseTargetFromProps(this.props,e);return r!==void 0&&!at(r)?r:this.initialValues[e]!==void 0&&i===void 0?void 0:this.baseTarget[e]}on(e,t){return this.events[e]||(this.events[e]=new Ui),this.events[e].add(t)}notify(e,...t){this.events[e]&&this.events[e].notify(...t)}scheduleRenderMicrotask(){td.render(this.render)}};var Ar=class extends Tr{constructor(){super(...arguments),this.KeyframeResolver=ba}sortInstanceNodePosition(e,t){return e.compareDocumentPosition(t)&2?1:-1}getBaseTargetFromProps(e,t){let i=e.style;return i?i[t]:void 0}removeValueFromRenderState(e,{vars:t,style:i}){delete t[e],delete i[e]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);let{children:e}=this.props;at(e)&&(this.childSubscription=e.on("change",t=>{this.current&&(this.current.textContent=`${t}`)}))}};function fd({top:n,left:e,right:t,bottom:i}){return{x:{min:e,max:t},y:{min:n,max:i}}}function dd(n,e){if(!e)return n;let t=e({x:n.left,y:n.top}),i=e({x:n.right,y:n.bottom});return{top:t.y,left:t.x,bottom:i.y,right:i.x}}function pd(n,e){return fd(dd(n.getBoundingClientRect(),e))}var O0={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},B0=Cn.length;function md(n,e,t){let i="",r=!0;for(let o=0;o<B0;o++){let a=Cn[o],c=n[a];if(c===void 0)continue;let l=!0;if(typeof c=="number")l=c===(a.startsWith("scale")?1:0);else{let u=parseFloat(c);l=a.startsWith("scale")?u===1:u===0}if(!l||t){let u=Os(c,Gi[a]);if(!l){r=!1;let h=O0[a]||a;i+=`${h}(${u}) `}t&&(e[a]=u)}}let s=n.pathRotation;return s&&(r=!1,i+=`rotate(${Os(s,Gi.pathRotation)}) `),i=i.trim(),t?i=t(e,r?"":i):r&&(i="none"),i}function Aa(n,e,t){let{style:i,vars:r,transformOrigin:s}=n,o=!1,a=!1;for(let c in e){let l=e[c];if(ln.has(c)){o=!0;continue}else if(Jo(c)){r[c]=l;continue}else{let u=Os(l,Gi[c]);c.startsWith("origin")?(a=!0,s[c]=u):i[c]=u}}if(e.transform||(o||t?i.transform=md(e,n.transform,t):i.transform&&(i.transform="none")),a){let{originX:c="50%",originY:l="50%",originZ:u=0}=s;i.transformOrigin=`${c} ${l} ${u}`}}function Ea(n,{style:e,vars:t},i,r){let s=n.style,o;for(o in e)s[o]=e[o];r?.applyProjectionStyles(s,i);for(o in t)s.setProperty(o,t[o])}function gd(n,e){return e.max===e.min?0:n/(e.max-e.min)*100}var Er={correct:(n,e)=>{if(!e.target)return n;if(typeof n=="string")if(Me.test(n))n=parseFloat(n);else return n;let t=gd(n,e.target.x),i=gd(n,e.target.y);return`${t}% ${i}%`}};var xd={correct:(n,{treeScale:e,projectionDelta:t})=>{let i=n,r=Tt.parse(n);if(r.length>5)return i;let s=Tt.createTransformer(n),o=typeof r[0]!="number"?1:0,a=t.x.scale*e.x,c=t.y.scale*e.y;r[0+o]/=a,r[1+o]/=c;let l=Qt(a,c,.5);return typeof r[2+o]=="number"&&(r[2+o]/=l),typeof r[3+o]=="number"&&(r[3+o]/=l),s(r)}};var _d={borderRadius:{...Er,applyTo:[...ed]},borderTopLeftRadius:Er,borderTopRightRadius:Er,borderBottomLeftRadius:Er,borderBottomRightRadius:Er,boxShadow:xd};function yd(n,{layout:e,layoutId:t}){return ln.has(n)||n.startsWith("origin")||(e||t!==void 0)&&(!!_d[n]||n==="opacity")}function wa(n,e,t){let i=n.style,r=e?.style,s={};if(!i)return s;for(let o in i)(at(i[o])||r&&at(r[o])||yd(o,n)||t?.getValue(o)?.liveStyle!==void 0)&&(s[o]=i[o]);return s}function V0(n){return window.getComputedStyle(n)}var zs=class extends Ar{constructor(){super(...arguments),this.type="html",this.renderInstance=Ea}mount(e){Wt(!!e.style,"motion.create() components must forward their ref to a HTML or SVG element","custom-component-ref"),super.mount(e)}readValueFromInstance(e,t){if(ln.has(t))return this.projection?.isProjecting?sa(t):bf(e,t);{let i=V0(e),r=(Jo(t)?i.getPropertyValue(t):i[t])||0;return typeof r=="string"?r.trim():r}}measureInstanceViewportBox(e,{transformPagePoint:t}){return pd(e,t)}build(e,t,i){Aa(e,t,i.transformTemplate)}scrapeMotionValuesFromProps(e,t,i){return wa(e,t,i)}};function z0(n,e){return n in e}var ks=class extends Tr{constructor(){super(...arguments),this.type="object"}readValueFromInstance(e,t){if(z0(t,e)){let i=e[t];if(typeof i=="string"||typeof i=="number")return i}}getBaseTargetFromProps(){}removeValueFromRenderState(e,t){delete t.output[e]}measureInstanceViewportBox(){return br()}build(e,t){Object.assign(e.output,t)}renderInstance(e,{output:t}){Object.assign(e,t)}sortInstanceNodePosition(){return 0}};var k0={offset:"stroke-dashoffset",array:"stroke-dasharray"},G0={offset:"strokeDashoffset",array:"strokeDasharray"};function vd(n,e,t=1,i=0,r=!0){n.pathLength=1;let s=r?k0:G0;n[s.offset]=`${-i}`,n[s.array]=`${e} ${t}`}var H0=["offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function Md(n,{attrX:e,attrY:t,attrScale:i,pathLength:r,pathSpacing:s=1,pathOffset:o=0,...a},c,l,u){if(Aa(n,a,l),c){n.style.viewBox&&(n.attrs.viewBox=n.style.viewBox);return}n.attrs=n.style,n.style={};let{attrs:h,style:p}=n;h.transform&&(p.transform=h.transform,delete h.transform),(p.transform||h.transformOrigin)&&(p.transformOrigin=h.transformOrigin??"50% 50%",delete h.transformOrigin),p.transform&&(p.transformBox=u?.transformBox??"fill-box",delete h.transformBox);for(let d of H0)h[d]!==void 0&&(p[d]=h[d],delete h[d]);e!==void 0&&(h.x=e),t!==void 0&&(h.y=t),i!==void 0&&(h.scale=i),r!==void 0&&vd(h,r,s,o,!1)}var Ca=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]);var Sd=n=>typeof n=="string"&&n.toLowerCase()==="svg";function bd(n,e,t,i){Ea(n,e,void 0,i);for(let r in e.attrs)n.setAttribute(Ca.has(r)?r:Sr(r),e.attrs[r])}function Td(n,e,t){let i=wa(n,e,t);for(let r in n)if(at(n[r])||at(e[r])){let s=Cn.indexOf(r)!==-1?"attr"+r.charAt(0).toUpperCase()+r.substring(1):r;i[s]=n[r]}return i}var Gs=class extends Ar{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=br}getBaseTargetFromProps(e,t){return e[t]}readValueFromInstance(e,t){if(ln.has(t)){let i=Ma(t);return i&&i.default||0}return t=Ca.has(t)?t:Sr(t),e.getAttribute(t)}scrapeMotionValuesFromProps(e,t,i){return Td(e,t,i)}build(e,t,i){Md(e,t,this.isSVGTag,i.transformTemplate,i.style)}renderInstance(e,t,i,r){bd(e,t,i,r)}mount(e){this.isSVGTag=Sd(e.tagName),super.mount(e)}};function hu(n,e,t){let i=at(n)?n:cn(n);return i.start(xa("",i,e,t)),i.animation}function Hs(n){return typeof n=="object"&&!Array.isArray(n)}function Ra(n,e,t,i){return n==null?[]:typeof n=="string"&&Hs(e)?lu(n,t,i):n instanceof NodeList?Array.from(n):Array.isArray(n)?n.filter(r=>r!=null):[n]}function Ad(n,e,t){return n*(e+1)+t*e}function fu(n,e,t,i){return typeof e=="number"?e:e.startsWith("-")||e.startsWith("+")?Math.max(0,n+parseFloat(e)):e==="<"?t:e.startsWith("<")?Math.max(0,t+parseFloat(e.slice(1))):i.get(e)??n}function W0(n,e,t){for(let i=0;i<n.length;i++){let r=n[i];r.at>e&&r.at<t&&(Pi(n,r),i--)}}function Ed(n,e,t,i,r,s){W0(n,r,s);for(let o=0;o<e.length;o++)n.push({value:e[o],at:Qt(r,s,i[o]),easing:Ss(t,o)})}function wd(n,e,t=0){let i=e+1+e*t;for(let r=0;r<n.length;r++)n[r]=n[r]/i}function Cd(n,e){return n.at===e.at?n.value===null?1:e.value===null?-1:0:n.at-e.at}var X0="easeInOut",du=20;function Pd(n,{defaultTransition:e={},...t}={},i,r){let s=e.duration||.3,o=new Map,a=new Map,c={},l=new Map,u=0,h=0,p=0;for(let d=0;d<n.length;d++){let g=n[d];if(typeof g=="string"){l.set(g,h);continue}else if(!Array.isArray(g)){l.set(g.name,fu(h,g.at,u,l));continue}let[x,m,f={}]=g;f.at!==void 0&&(h=fu(h,f.at,u,l));let T=0,S=(_,E,C,R=0,I=0)=>{let M=q0(_),{delay:y=0,times:w=Ds(M),type:z=e.type||"keyframes",repeat:B,repeatType:V,repeatDelay:Y=0,...G}=E,{ease:Q=e.ease||"easeOut",duration:k}=E,oe=typeof y=="function"?y(R,I):y,pe=M.length,W=ki(z)?z:r?.[z||"keyframes"];if(pe<=2&&W){let K=100;if(pe===2&&K0(M)){let we=M[1]-M[0];K=Math.abs(we)}let ae={...e,...G};k!==void 0&&(ae.duration=st(k));let ue=Rs(ae,K,W);Q=ue.ease,k=ue.duration}k??(k=s);let ne=h+oe;w.length===1&&w[0]===0&&(w[1]=1);let Se=w.length-M.length;if(Se>0&&Ps(w,Se),M.length===1&&M.unshift(null),B&&Jt(B<du,`Sequence segments can't repeat ${B} times \u2014 ignoring repeat option. Use a value below ${du} or apply repeat at the sequence level instead.`),B&&B<du){let K=k>0?Y/k:0;k=Ad(k,B,Y);let ae=[...M],ue=[...w];Q=Array.isArray(Q)?[...Q]:[Q];let we=[...Q],be=V==="reverse"||V==="mirror",Ue=ae,je=we;be&&(Ue=[...ae].reverse(),V==="reverse"&&(je=[...we].reverse().map(Le=>typeof Le=="function"?Fi(Le):Le)));for(let Le=0;Le<B;Le++){let P=be&&Le%2===0,te=P?Ue:ae,J=P?je:we,ie=(Le+1)*(1+K);K>0&&(M.push(M[M.length-1]),w.push(ie),Q.push("linear")),M.push(...te);for(let N=0;N<te.length;N++)w.push(ue[N]+ie),Q.push(N===0?"linear":Ss(J,N-1))}wd(w,B,K)}let Fe=ne+k;Ed(C,M,Q,w,ne,Fe),T=Math.max(oe+k,T),p=Math.max(Fe,p)};if(at(x)){let _=Rd(x,a);S(m,f,Id("default",_))}else{let _=Ra(x,m,i,c),E=_.length;for(let C=0;C<E;C++){m=m,f=f;let R=_[C],I=Rd(R,a);for(let M in m)S(m[M],Y0(f,M),Id(M,I),C,E)}}u=h,h+=T}return a.forEach((d,g)=>{for(let x in d){let m=d[x];m.sort(Cd);let f=[],T=[],S=[];for(let R=0;R<m.length;R++){let{at:I,value:M,easing:y}=m[R];f.push(M),T.push(Li(0,p,I)),S.push(y||"easeOut")}T[0]!==0&&(T.unshift(0),f.unshift(f[0]),S.unshift(X0)),T[T.length-1]!==1&&(T.push(1),f.push(null)),o.has(g)||o.set(g,{keyframes:{},transition:{}});let _=o.get(g);_.keyframes[x]=f;let{type:E,...C}=e;_.transition[x]={...C,duration:p,ease:S,times:T,...t}}}),o}function Rd(n,e){return!e.has(n)&&e.set(n,{}),e.get(n)}function Id(n,e){return e[n]||(e[n]=[]),e[n]}function q0(n){return Array.isArray(n)?n:[n]}function Y0(n,e){return n&&n[e]?{...n,...n[e]}:{...n}}var $0=n=>typeof n=="number",K0=n=>n.every($0);function Dd(n){let e={presenceContext:null,props:{},visualState:{renderState:{transform:{},transformOrigin:{},style:{},vars:{},attrs:{}},latestValues:{}}},t=Bs(n)&&!cu(n)?new Gs(e):new zs(e);t.mount(n),zn.set(n,t)}function Ld(n){let e={presenceContext:null,props:{},visualState:{renderState:{output:{}},latestValues:{}}},t=new ks(e);t.mount(n),zn.set(n,t)}function Z0(n,e){return at(n)||typeof n=="number"||typeof n=="string"&&!Hs(e)}function Ia(n,e,t,i){let r=[];if(Z0(n,e))r.push(hu(n,Hs(e)&&e.default||e,t&&(t.default||t)));else{if(n==null)return r;let s=Ra(n,e,i),o=s.length;Wt(!!o,"No valid elements provided.","no-valid-elements");for(let a=0;a<o;a++){let c=s[a],l=c instanceof Element?Dd:Ld;zn.has(c)||l(c);let u=zn.get(c),h={...t};"delay"in h&&typeof h.delay=="function"&&(h.delay=h.delay(a,o)),r.push(...ru(u,{...e,transition:h},{}))}}return r}function Ud(n,e,t){let i=[],r=n.map(o=>{if(Array.isArray(o)&&typeof o[0]=="function"){let a=o[0],c=cn(0);return c.on("change",a),o.length===1?[c,[0,1]]:o.length===2?[c,[0,1],o[1]]:[c,o[1],o[2]]}return o});return Pd(r,e,t,{spring:On}).forEach(({keyframes:o,transition:a},c)=>{i.push(...Ia(c,o,a))}),i}function J0(n){return Array.isArray(n)&&n.some(Array.isArray)}function Nd(n={}){let{scope:e,reduceMotion:t,skipAnimations:i}=n;function r(s,o,a){let c=[],l,u={};if(t!==void 0&&(u.reduceMotion=t),i!==void 0&&(u.skipAnimations=i),J0(s)){let{onComplete:p,...d}=o||{};typeof p=="function"&&(l=p),c=Ud(s,{...u,...d},e)}else{let{onComplete:p,...d}=a||{};typeof p=="function"&&(l=p),c=Ia(s,o,{...u,...d},e)}let h=new Us(c);return l&&h.finished.then(l),e&&(e.animations.push(h),h.finished.then(()=>{Pi(e.animations,h)})),h}return r}var Ws=Nd();var Fd=(n,e,t=10)=>{let i="",r=Math.max(Math.round(e/t),2);for(let s=0;s<r;s++)i+=Math.round(n(s/(r-1))*1e4)/1e4+", ";return`linear(${i.substring(0,i.length-2)})`};var wr=2e4;function Pa(n){let e=0,t=50,i=n.next(e);for(;!i.done&&e<wr;)e+=t,i=n.next(e);return e>=wr?1/0:e}function Od(n,e=100,t){let i=t({...n,keyframes:[0,e]}),r=Math.min(Pa(i),wr);return{type:"keyframes",ease:s=>i.next(r*s).value/e,duration:pt(r)}}var j0=5;function Bd(n,e,t){let i=Math.max(e-j0,0);return Ni(t-n(i),e-i)}var lt={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1};var pu=.001;function Vd({duration:n=lt.duration,bounce:e=lt.bounce,velocity:t=lt.velocity,mass:i=lt.mass}){let r,s;Jt(n<=st(lt.maxDuration),"Spring duration must be 10 seconds or less","spring-duration-limit");let o=1-e;o=vt(lt.minDamping,lt.maxDamping,o),n=vt(lt.minDuration,lt.maxDuration,pt(n)),o<1?(r=l=>{let u=l*o,h=u*n,p=u-t,d=Da(l,o),g=Math.exp(-h);return pu-p/d*g},s=l=>{let h=l*o*n,p=h*t+t,d=Math.pow(o,2)*Math.pow(l,2)*n,g=Math.exp(-h),x=Da(Math.pow(l,2),o);return(-r(l)+pu>0?-1:1)*((p-d)*g)/x}):(r=l=>{let u=Math.exp(-l*n),h=(l-t)*n+1;return-pu+u*h},s=l=>{let u=Math.exp(-l*n),h=(t-l)*(n*n);return u*h});let a=5/n,c=ex(r,s,a);if(n=st(n),isNaN(c))return{stiffness:lt.stiffness,damping:lt.damping,duration:n};{let l=Math.pow(c,2)*i;return{stiffness:l,damping:o*2*Math.sqrt(i*l),duration:n}}}var Q0=12;function ex(n,e,t){let i=t;for(let r=1;r<Q0;r++)i=i-n(i)/e(i);return i}function Da(n,e){return n*Math.sqrt(1-e*e)}var tx=["duration","bounce"],nx=["stiffness","damping","mass"];function zd(n,e){return e.some(t=>n[t]!==void 0)}function ix(n){let e={velocity:lt.velocity,stiffness:lt.stiffness,damping:lt.damping,mass:lt.mass,isResolvedFromDuration:!1,...n};if(!zd(n,nx)&&zd(n,tx))if(n.visualDuration){let t=n.visualDuration,i=2*Math.PI/(t*1.2),r=i*i,s=2*vt(.05,1,1-(n.bounce||0))*Math.sqrt(r);e={...e,mass:lt.mass,stiffness:r,damping:s}}else{let t=Vd(n);e={...e,...t,mass:lt.mass},e.isResolvedFromDuration=!0}return e}function La(n=lt.visualDuration,e=lt.bounce){let t=typeof n!="object"?{visualDuration:n,keyframes:[0,1],bounce:e}:n,{restSpeed:i,restDelta:r}=t,s=t.keyframes[0],o=t.keyframes[t.keyframes.length-1],a={done:!1,value:s},{stiffness:c,damping:l,mass:u,duration:h,velocity:p,isResolvedFromDuration:d}=ix({...t,velocity:-pt(t.velocity||0)}),g=p||0,x=l/(2*Math.sqrt(c*u)),m=o-s,f=pt(Math.sqrt(c/u)),T=Math.abs(m)<5;i||(i=T?lt.restSpeed.granular:lt.restSpeed.default),r||(r=T?lt.restDelta.granular:lt.restDelta.default);let S;if(x<1){let E=Da(f,x);S=C=>{let R=Math.exp(-x*f*C);return o-R*((g+x*f*m)/E*Math.sin(E*C)+m*Math.cos(E*C))}}else if(x===1)S=E=>o-Math.exp(-f*E)*(m+(g+f*m)*E);else{let E=f*Math.sqrt(x*x-1);S=C=>{let R=Math.exp(-x*f*C),I=Math.min(E*C,300);return o-R*((g+x*f*m)*Math.sinh(I)+E*m*Math.cosh(I))/E}}let _={calculatedDuration:d&&h||null,next:E=>{let C=S(E);if(d)a.done=E>=h;else{let R=E===0?g:0;x<1&&(R=E===0?st(g):Bd(S,E,C));let I=Math.abs(R)<=i,M=Math.abs(o-C)<=r;a.done=I&&M}return a.value=a.done?o:C,a},toString:()=>{let E=Math.min(Pa(_),wr),C=Fd(R=>_.next(E*R).value,E,30);return E+"ms "+C},toTransition:()=>{}};return _}La.applyToOptions=n=>{let e=Od(n,100,La);return n.ease=e.ease,n.duration=st(e.duration),n.type="keyframes",n};var Ua=438,mu=24,rx=La({keyframes:[0,1],duration:Ua,bounce:.18}),kd=Array.from({length:mu+1},(n,e)=>e===mu?1:rx.next(Ua*e/mu).value),gu=n=>[n.left+n.width*.5,n.top+n.height*.5],sx=(n,e,t,i,r)=>"translate3d("+n*(1-r)+"px,"+e*(1-r)+"px,0) scale("+(t+(1-t)*r)+","+(i+(1-i)*r)+")";function Gd(n,e,t){let i=n.getBoundingClientRect(),[r,s]=gu(i),o=e[0]-r,a=e[1]-s;return c=>sx(o,a,t[0],t[1],c)}function Hd(n,e,t,i,r){if(i.matches||!Element.prototype.animate)return null;let s=n.querySelector(r?".box":".sheet"),o=e.querySelector(".pocket"),a=(o||e).getBoundingClientRect(),c=e.matches(".object")&&t.detail?[t.clientX,t.clientY]:gu(a),l=s.getBoundingClientRect(),u=o?[a.width,a.height]:[Math.min(83,a.width),38],h=r?[]:[...n.querySelectorAll(".emblem")],p=r?[]:n.querySelectorAll("header,.caption,.note:not(:empty)"),d=!r&&o?[...o.querySelectorAll(".gem")].map(R=>R.getBoundingClientRect()):[],g=u[0]/l.width,x=Gd(s,c,[g,r?g:u[1]/l.height]),m=h.map((R,I)=>{let M=d[I],y=M?gu(M):[c[0]+(I%3-1)*20,c[1]+(h.length>3?I<3?-8:8:0)],w=(M?M.width:16)/R.offsetWidth;return Gd(R,y,[w,w])}),f=[];function T(R,I,M,y=0,w="linear"){let z=R.animate(I,{duration:M,delay:y,easing:w,fill:"both"});return f.push(z),z}let S=(R,I,M=0)=>T(R,kd.map(y=>({transform:I(y)})),Ua,M),_=T(s,kd.map((R,I)=>({transform:x(R),opacity:Math.min(1,.25+I*.18)})),Ua);h.forEach((R,I)=>{S(R,m[I],I*9),o||T(R,[{opacity:0},{opacity:1}],80)});for(let R of p)T(R,[{opacity:0,transform:"translateY(6px)"},{opacity:1,transform:"none"}],169,140,"ease-out");let E=!1;function C(){for(let R of f)R.cancel();f.length=0}return Promise.allSettled(f.map(R=>R.finished)).then(()=>{E||C()}),{async close(){if(E=!0,i.matches)return;if(f.length&&_.currentTime!=null&&_.currentTime<200){let I=[];for(let M of f)M.currentTime>0?(M.playbackRate=-1.3,M.play(),I.push(M.finished)):M.cancel();await Promise.allSettled(I);return}C();let R=(I,M)=>T(I,[{transform:M(1)},{transform:M(0)}],285,0,"cubic-bezier(.38,.01,.32,1)");R(s,x),h.forEach((I,M)=>{R(I,m[M]),o||T(I,[{opacity:1},{opacity:0}],88,196)});for(let I of p)T(I,[{opacity:1},{opacity:0}],107);T(s,[{opacity:1},{opacity:0}],110,175),await Promise.allSettled(f.map(I=>I.finished))},dispose(){E=!0,C()}}}var Na=globalThis.AudioContext||globalThis.webkitAudioContext,Wd="ekonometri.ses",Rr=!0,Ct;try{Rr=localStorage.getItem(Wd)!=="off"}catch{}var Xs=new Map,Cr=new Set,ui=24e3,ox=2*Math.PI,Xd={scene:.3,open:.34,press:.09,close:.21,select:.14,paper:.27,toggle:.185};function qd(n){let e=Math.ceil(ui*Xd[n]),t=Ct?Ct.createBuffer(1,e,ui):new AudioBuffer({numberOfChannels:1,length:e,sampleRate:ui}),i=t.getChannelData(0),r=4129;function s(c,l,u,h,p,d,g=.002){let x=0;for(let m=Math.round(c*ui),f=0;m<i.length;m++,f++){let T=f/ui;x+=ox/ui*(h+(u-h)*Math.exp(-T/d)),i[m]+=l*Math.sin(x)*(1-Math.exp(-T/g))*Math.exp(-T/p)}}function o(c,l,u,h,p,d=.44){let g=Math.round(ui*l),x=Math.round(ui*c),m=0,f=0,T=0;for(let S=0;S<g&&x+S<i.length;S++){let _=S/g,E=Math.sin(Math.PI*.5*(_<d?_/d:(1-_)/(1-d)))**2;r=Math.imul(r,1664525)+1013904223>>>0;let C=r/2147483648-1;m+=h*(C-m),f+=p*(.52+.48*E)*(C-f),T+=.38*(f-m-T),i[x+S]+=u*T*E}}function a(c,l){o(c,.021,.21*l,.15,.85,.08),s(c,.14*l,840,287,.011,.002,6e-4),s(c,.055*l,1850,1120,.006,.001,4e-4),s(c+.007,.064*l,296,167,.019,.004)}n==="scene"?(o(0,.26,.29,.015,.108,.22),o(.015,.21,.061,.12,.52,.3),s(.02,.058,152,63,.05,.045,.012)):n==="press"?a(0,1):n==="open"?(o(0,.215,.115,.017,.22,.29),s(0,.114,158,392,.055,.019),s(.054,.06,492,587,.063,.012,.006),s(.057,.023,1120,1175,.046,.011)):n==="close"?(o(0,.18,.115,.022,.18),s(0,.074,465,202,.042,.031),a(.089,.46)):n==="paper"?(o(0,.22,.14,.072,.45,.32),o(.071,.19,.085,.042,.62,.41),o(.153,.07,.21,.02,.17,.16)):n==="toggle"?(a(0,.39),s(.011,.065,480,740,.039,.016)):(a(0,.74),s(.01,.061,403,523,.029,.009));for(let c=0;c<320;c++)i[i.length-1-c]*=c/320;return t}function un(){return!!(Rr&&Na)}if(un()){let n=globalThis.requestIdleCallback||(t=>setTimeout(t,80)),e=["open","scene","press","close","select","paper","toggle"];setTimeout(()=>n(function t(){if(!(!Rr||document.hidden)){try{if(!Ct)Ct=new Na;else{let i=e.shift();Xs.has(i)||Xs.set(i,qd(i))}}catch{return}e.length&&n(t)}}),900)}function Yd(){if(un())try{(!Ct||Ct.state==="closed")&&(Ct=new Na),Ct.state!=="running"&&Ct.resume().catch(()=>{})}catch{}}function $d(n){let e=Ct.currentTime;n.gain.gain.setTargetAtTime(0,e,.003),n.source.stop(e+.018),Cr.delete(n)}function Kd(n){Rr=!!n;try{localStorage.setItem(Wd,Rr?"on":"off")}catch{}if(!Rr)for(let e of Cr)$d(e)}function kn(n){if(!(!un()||!Object.prototype.hasOwnProperty.call(Xd,n)||document.hidden))try{(!Ct||Ct.state==="closed")&&(Ct=new Na),Ct.state!=="running"&&Ct.resume().catch(()=>{}),Xs.has(n)||Xs.set(n,qd(n));let e=Ct.createBufferSource(),t=Ct.createGain();e.buffer=Xs.get(n),e.connect(t),t.connect(Ct.destination);for(let r of Cr)(r.name===n||Cr.size>=3)&&$d(r);let i={name:n,source:e,gain:t};e.onended=()=>{Cr.delete(i),e.disconnect(),t.disconnect()},e.start(),Cr.add(i)}catch{}}var bp=0,nh=1,Tp=2;var ih=1,Ap=2,Dn=3,$n=0,Gt=1,Ln=2,jn=0,Ki=1,rh=2,sh=3,oh=4,Ep=5,yi=100,wp=101,Cp=102,Rp=103,Ip=104,Pp=200,Dp=201,Lp=202,Up=203,sl=204,ol=205,Np=206,Fp=207,Op=208,Bp=209,Vp=210,zp=211,kp=212,Gp=213,Hp=214,Ll=0,Ul=1,Nl=2,Zi=3,Fl=4,Ol=5,Bl=6,Vl=7,ah=0,Wp=1,Xp=2,Qn=0,qp=1,Yp=2,$p=3,Kp=4,Zp=5,Jp=6,jp=7;var lh=300,rr=301,sr=302,es=303,zl=304,Uo=306,al=1e3,_i=1001,ll=1002,Yt=1003,Qp=1004;var No=1005;var vn=1006,kl=1007;var wi=1008;var bn=1009,ch=1010,uh=1011,ts=1012,Gl=1013,Ci=1014,Tn=1015,ns=1016,Hl=1017,Wl=1018,is=1020,hh=35902,fh=1021,dh=1022,dn=1023,Wr=1026,rs=1027,Xl=1028,ql=1029,ph=1030,Yl=1031;var $l=1033,Fo=33776,Oo=33777,Bo=33778,Vo=33779,Kl=35840,Zl=35841,Jl=35842,jl=35843,Ql=36196,ec=37492,tc=37496,nc=37808,ic=37809,rc=37810,sc=37811,oc=37812,ac=37813,lc=37814,cc=37815,uc=37816,hc=37817,fc=37818,dc=37819,pc=37820,mc=37821,zo=36492,gc=36494,xc=36495,mh=36283,_c=36284,yc=36285,vc=36286;var no=2300,cl=2301,rl=2302,Wu=2400,Xu=2401,qu=2402;var em=3200,tm=3201;var gh=0,nm=1,ei="",It="srgb",Ji="srgb-linear",io="linear",et="srgb";var Yi=7680;var Yu=519,im=512,rm=513,sm=514,xh=515,om=516,am=517,lm=518,cm=519,$u=35044;var _h="300 es",yn=2e3,ro=2001;var Kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xu=Math.PI/180,ul=180/Math.PI;function ss(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[i&255]+Ut[i>>8&255]+Ut[i>>16&255]+Ut[i>>24&255]).toLowerCase()}function Ye(n,e,t){return Math.max(e,Math.min(t,n))}function ax(n,e){return(n%e+e)%e}function _u(n,e,t){return(1-t)*n+t*e}function qs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Xt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ge=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],h=i[r+3],p=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=p,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(h!==x||c!==p||l!==d||u!==g){let m=1-a,f=c*p+l*d+u*g+h*x,T=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){let E=Math.sqrt(S),C=Math.atan2(E,f*T);m=Math.sin(m*C)/E,a=Math.sin(a*C)/E}let _=a*T;if(c=c*m+p*_,l=l*m+d*_,u=u*m+g*_,h=h*m+x*_,m===1-a){let E=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=E,l*=E,u*=E,h*=E}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],h=s[o],p=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+u*h+c*d-l*p,e[t+1]=c*g+u*p+l*h-a*d,e[t+2]=l*g+u*d+a*p-c*h,e[t+3]=u*g-a*h-c*p-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),h=a(s/2),p=c(i/2),d=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=p*u*h+l*d*g,this._y=l*d*h-p*u*g,this._z=l*u*g+p*d*h,this._w=l*u*h-p*d*g;break;case"YXZ":this._x=p*u*h+l*d*g,this._y=l*d*h-p*u*g,this._z=l*u*g-p*d*h,this._w=l*u*h+p*d*g;break;case"ZXY":this._x=p*u*h-l*d*g,this._y=l*d*h+p*u*g,this._z=l*u*g+p*d*h,this._w=l*u*h-p*d*g;break;case"ZYX":this._x=p*u*h-l*d*g,this._y=l*d*h+p*u*g,this._z=l*u*g-p*d*h,this._w=l*u*h+p*d*g;break;case"YZX":this._x=p*u*h+l*d*g,this._y=l*d*h+p*u*g,this._z=l*u*g-p*d*h,this._w=l*u*h-p*d*g;break;case"XZY":this._x=p*u*h-l*d*g,this._y=l*d*h-p*u*g,this._z=l*u*g+p*d*h,this._w=l*u*h+p*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],p=i+a+h;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,p=Math.sin(t*u)/l;return this._w=o*h+this._w*p,this._x=i*h+this._x*p,this._y=r*h+this._y*p,this._z=s*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return yu.copy(this).projectOnVector(e),this.sub(yu)}reflect(e){return this.sub(yu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yu=new L,Zd=new Zn,We=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],p=i[2],d=i[5],g=i[8],x=r[0],m=r[3],f=r[6],T=r[1],S=r[4],_=r[7],E=r[2],C=r[5],R=r[8];return s[0]=o*x+a*T+c*E,s[3]=o*m+a*S+c*C,s[6]=o*f+a*_+c*R,s[1]=l*x+u*T+h*E,s[4]=l*m+u*S+h*C,s[7]=l*f+u*_+h*R,s[2]=p*x+d*T+g*E,s[5]=p*m+d*S+g*C,s[8]=p*f+d*_+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,p=a*c-u*s,d=l*s-o*c,g=t*h+i*p+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(r*l-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=p*x,e[4]=(u*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=d*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(vu.makeScale(e,t)),this}rotate(e){return this.premultiply(vu.makeRotation(-e)),this}translate(e,t){return this.premultiply(vu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vu=new We;function yh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function so(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function um(){let n=so("canvas");return n.style.display="block",n}var Jd={};function ji(n){n in Jd||(Jd[n]=!0,console.warn(n))}function hm(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var jd=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qd=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lx(){let n={enabled:!0,workingColorSpace:Ji,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===et&&(r.r=Yn(r.r),r.g=Yn(r.g),r.b=Yn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===et&&(r.r=Hr(r.r),r.g=Hr(r.g),r.b=Hr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ei?io:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ji("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ji("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ji]:{primaries:e,whitePoint:i,transfer:io,toXYZ:jd,fromXYZ:Qd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:i,transfer:et,toXYZ:jd,fromXYZ:Qd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),n}var Ze=lx();function Yn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ir,hl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ir===void 0&&(Ir=so("canvas")),Ir.width=e.width,Ir.height=e.height;let r=Ir.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ir}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=so("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Yn(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Yn(t[i]/255)*255):t[i]=Yn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cx=0,Xr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cx++}),this.uuid=ss(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Mu(r[o].image)):s.push(Mu(r[o]))}else s=Mu(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Mu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?hl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ux=0,Su=new L,kt=class n extends Kn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=_i,r=_i,s=vn,o=wi,a=dn,c=bn,l=n.DEFAULT_ANISOTROPY,u=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=ss(),this.name="",this.source=new Xr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Su).x}get height(){return this.source.getSize(Su).y}get depth(){return this.source.getSize(Su).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case al:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case ll:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case al:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case ll:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=lh;kt.DEFAULT_ANISOTROPY=1;var xt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],p=c[1],d=c[5],g=c[9],x=c[2],m=c[6],f=c[10];if(Math.abs(u-p)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,_=(d+1)/2,E=(f+1)/2,C=(u+p)/4,R=(h+x)/4,I=(g+m)/4;return S>_&&S>E?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=C/i,s=R/i):_>E?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=C/r,s=I/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=R/s,r=I/s),this.set(i,r,s,t),this}let T=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(p-u)*(p-u));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(h-x)/T,this.z=(p-u)/T,this.w=Math.acos((l+d+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fl=class extends Kn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new kt(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Xr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends fl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},oo=class extends kt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var dl=class extends kt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,gn):gn.fromBufferAttribute(s,o),gn.applyMatrix4(e.matrixWorld),this.expandByPoint(gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fa.copy(i.boundingBox)),Fa.applyMatrix4(e.matrixWorld),this.union(Fa)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gn),gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ys),Oa.subVectors(this.max,Ys),Pr.subVectors(e.a,Ys),Dr.subVectors(e.b,Ys),Lr.subVectors(e.c,Ys),hi.subVectors(Dr,Pr),fi.subVectors(Lr,Dr),Hi.subVectors(Pr,Lr);let t=[0,-hi.z,hi.y,0,-fi.z,fi.y,0,-Hi.z,Hi.y,hi.z,0,-hi.x,fi.z,0,-fi.x,Hi.z,0,-Hi.x,-hi.y,hi.x,0,-fi.y,fi.x,0,-Hi.y,Hi.x,0];return!bu(t,Pr,Dr,Lr,Oa)||(t=[1,0,0,0,1,0,0,0,1],!bu(t,Pr,Dr,Lr,Oa))?!1:(Ba.crossVectors(hi,fi),t=[Ba.x,Ba.y,Ba.z],bu(t,Pr,Dr,Lr,Oa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gn=[new L,new L,new L,new L,new L,new L,new L,new L],gn=new L,Fa=new fn,Pr=new L,Dr=new L,Lr=new L,hi=new L,fi=new L,Hi=new L,Ys=new L,Oa=new L,Ba=new L,Wi=new L;function bu(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Wi.fromArray(n,s);let a=r.x*Math.abs(Wi.x)+r.y*Math.abs(Wi.y)+r.z*Math.abs(Wi.z),c=e.dot(Wi),l=t.dot(Wi),u=i.dot(Wi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var hx=new fn,$s=new L,Tu=new L,vi=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):hx.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$s.subVectors(e,this.center);let t=$s.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector($s,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($s.copy(e.center).add(Tu)),this.expandByPoint($s.copy(e.center).sub(Tu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hn=new L,Au=new L,Va=new L,di=new L,Eu=new L,za=new L,wu=new L,ao=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hn.copy(this.origin).addScaledVector(this.direction,t),Hn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Au.copy(e).add(t).multiplyScalar(.5),Va.copy(t).sub(e).normalize(),di.copy(this.origin).sub(Au);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Va),a=di.dot(this.direction),c=-di.dot(Va),l=di.lengthSq(),u=Math.abs(1-o*o),h,p,d,g;if(u>0)if(h=o*c-a,p=o*a-c,g=s*u,h>=0)if(p>=-g)if(p<=g){let x=1/u;h*=x,p*=x,d=h*(h+o*p+2*a)+p*(o*h+p+2*c)+l}else p=s,h=Math.max(0,-(o*p+a)),d=-h*h+p*(p+2*c)+l;else p=-s,h=Math.max(0,-(o*p+a)),d=-h*h+p*(p+2*c)+l;else p<=-g?(h=Math.max(0,-(-o*s+a)),p=h>0?-s:Math.min(Math.max(-s,-c),s),d=-h*h+p*(p+2*c)+l):p<=g?(h=0,p=Math.min(Math.max(-s,-c),s),d=p*(p+2*c)+l):(h=Math.max(0,-(o*s+a)),p=h>0?s:Math.min(Math.max(-s,-c),s),d=-h*h+p*(p+2*c)+l);else p=o>0?-s:s,h=Math.max(0,-(o*p+a)),d=-h*h+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Au).addScaledVector(Va,p),d}intersectSphere(e,t){Hn.subVectors(e.center,this.origin);let i=Hn.dot(this.direction),r=Hn.dot(Hn)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,r=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,r=(e.min.x-p.x)*l),u>=0?(s=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(s=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-p.z)*h,c=(e.max.z-p.z)*h):(a=(e.max.z-p.z)*h,c=(e.min.z-p.z)*h),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Hn)!==null}intersectTriangle(e,t,i,r,s){Eu.subVectors(t,e),za.subVectors(i,e),wu.crossVectors(Eu,za);let o=this.direction.dot(wu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;di.subVectors(this.origin,e);let c=a*this.direction.dot(za.crossVectors(di,za));if(c<0)return null;let l=a*this.direction.dot(Eu.cross(di));if(l<0||c+l>o)return null;let u=-a*di.dot(wu);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nt=class n{constructor(e,t,i,r,s,o,a,c,l,u,h,p,d,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,h,p,d,g,x,m)}set(e,t,i,r,s,o,a,c,l,u,h,p,d,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=p,f[3]=d,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Ur.setFromMatrixColumn(e,0).length(),s=1/Ur.setFromMatrixColumn(e,1).length(),o=1/Ur.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let p=o*u,d=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=p-x*l,t[9]=-a*c,t[2]=x-p*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let p=c*u,d=c*h,g=l*u,x=l*h;t[0]=p+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=x+p*a,t[10]=o*c}else if(e.order==="ZXY"){let p=c*u,d=c*h,g=l*u,x=l*h;t[0]=p-x*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=x-p*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let p=o*u,d=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=g*l-d,t[8]=p*l+x,t[1]=c*h,t[5]=x*l+p,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let p=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-p*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+g,t[10]=p-x*h}else if(e.order==="XZY"){let p=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=p*h+x,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=x*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fx,e,dx)}lookAt(e,t,i){let r=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),pi.crossVectors(i,en),pi.lengthSq()===0&&(Math.abs(i.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),pi.crossVectors(i,en)),pi.normalize(),ka.crossVectors(en,pi),r[0]=pi.x,r[4]=ka.x,r[8]=en.x,r[1]=pi.y,r[5]=ka.y,r[9]=en.y,r[2]=pi.z,r[6]=ka.z,r[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],p=i[9],d=i[13],g=i[2],x=i[6],m=i[10],f=i[14],T=i[3],S=i[7],_=i[11],E=i[15],C=r[0],R=r[4],I=r[8],M=r[12],y=r[1],w=r[5],z=r[9],B=r[13],V=r[2],Y=r[6],G=r[10],Q=r[14],k=r[3],oe=r[7],pe=r[11],W=r[15];return s[0]=o*C+a*y+c*V+l*k,s[4]=o*R+a*w+c*Y+l*oe,s[8]=o*I+a*z+c*G+l*pe,s[12]=o*M+a*B+c*Q+l*W,s[1]=u*C+h*y+p*V+d*k,s[5]=u*R+h*w+p*Y+d*oe,s[9]=u*I+h*z+p*G+d*pe,s[13]=u*M+h*B+p*Q+d*W,s[2]=g*C+x*y+m*V+f*k,s[6]=g*R+x*w+m*Y+f*oe,s[10]=g*I+x*z+m*G+f*pe,s[14]=g*M+x*B+m*Q+f*W,s[3]=T*C+S*y+_*V+E*k,s[7]=T*R+S*w+_*Y+E*oe,s[11]=T*I+S*z+_*G+E*pe,s[15]=T*M+S*B+_*Q+E*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],p=e[10],d=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+s*c*h-r*l*h-s*a*p+i*l*p+r*a*d-i*c*d)+x*(+t*c*d-t*l*p+s*o*p-r*o*d+r*l*u-s*c*u)+m*(+t*l*h-t*a*d-s*o*h+i*o*d+s*a*u-i*l*u)+f*(-r*a*u-t*c*h+t*a*p+r*o*h-i*o*p+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],p=e[10],d=e[11],g=e[12],x=e[13],m=e[14],f=e[15],T=h*m*l-x*p*l+x*c*d-a*m*d-h*c*f+a*p*f,S=g*p*l-u*m*l-g*c*d+o*m*d+u*c*f-o*p*f,_=u*x*l-g*h*l+g*a*d-o*x*d-u*a*f+o*h*f,E=g*h*c-u*x*c-g*a*p+o*x*p+u*a*m-o*h*m,C=t*T+i*S+r*_+s*E;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return e[0]=T*R,e[1]=(x*p*s-h*m*s-x*r*d+i*m*d+h*r*f-i*p*f)*R,e[2]=(a*m*s-x*c*s+x*r*l-i*m*l-a*r*f+i*c*f)*R,e[3]=(h*c*s-a*p*s-h*r*l+i*p*l+a*r*d-i*c*d)*R,e[4]=S*R,e[5]=(u*m*s-g*p*s+g*r*d-t*m*d-u*r*f+t*p*f)*R,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*f-t*c*f)*R,e[7]=(o*p*s-u*c*s+u*r*l-t*p*l-o*r*d+t*c*d)*R,e[8]=_*R,e[9]=(g*h*s-u*x*s-g*i*d+t*x*d+u*i*f-t*h*f)*R,e[10]=(o*x*s-g*a*s+g*i*l-t*x*l-o*i*f+t*a*f)*R,e[11]=(u*a*s-o*h*s-u*i*l+t*h*l+o*i*d-t*a*d)*R,e[12]=E*R,e[13]=(u*x*r-g*h*r+g*i*p-t*x*p-u*i*m+t*h*m)*R,e[14]=(g*a*r-o*x*r-g*i*c+t*x*c+o*i*m-t*a*m)*R,e[15]=(o*h*r-u*a*r+u*i*c-t*h*c-o*i*p+t*a*p)*R,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,p=s*l,d=s*u,g=s*h,x=o*u,m=o*h,f=a*h,T=c*l,S=c*u,_=c*h,E=i.x,C=i.y,R=i.z;return r[0]=(1-(x+f))*E,r[1]=(d+_)*E,r[2]=(g-S)*E,r[3]=0,r[4]=(d-_)*C,r[5]=(1-(p+f))*C,r[6]=(m+T)*C,r[7]=0,r[8]=(g+S)*R,r[9]=(m-T)*R,r[10]=(1-(p+x))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Ur.set(r[0],r[1],r[2]).length(),o=Ur.set(r[4],r[5],r[6]).length(),a=Ur.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],xn.copy(this);let l=1/s,u=1/o,h=1/a;return xn.elements[0]*=l,xn.elements[1]*=l,xn.elements[2]*=l,xn.elements[4]*=u,xn.elements[5]*=u,xn.elements[6]*=u,xn.elements[8]*=h,xn.elements[9]*=h,xn.elements[10]*=h,t.setFromRotationMatrix(xn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=yn,c=!1){let l=this.elements,u=2*s/(t-e),h=2*s/(i-r),p=(t+e)/(t-e),d=(i+r)/(i-r),g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===yn)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===ro)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=yn,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-r),p=-(t+e)/(t-e),d=-(i+r)/(i-r),g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===yn)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===ro)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ur=new L,xn=new nt,fx=new L(0,0,0),dx=new L(1,1,1),pi=new L,ka=new L,en=new L,ep=new nt,tp=new Zn,Mn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],p=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ep.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ep,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tp.setFromEuler(this),this.setFromQuaternion(tp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},px=0,np=new L,Nr=new Zn,Wn=new nt,Ga=new L,Ks=new L,mx=new L,gx=new Zn,ip=new L(1,0,0),rp=new L(0,1,0),sp=new L(0,0,1),op={type:"added"},xx={type:"removed"},Fr={type:"childadded",child:null},Cu={type:"childremoved",child:null},Ot=class n extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new Mn,i=new Zn,r=new L(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new nt},normalMatrix:{value:new We}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Nr.setFromAxisAngle(e,t),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(e,t){return Nr.setFromAxisAngle(e,t),this.quaternion.premultiply(Nr),this}rotateX(e){return this.rotateOnAxis(ip,e)}rotateY(e){return this.rotateOnAxis(rp,e)}rotateZ(e){return this.rotateOnAxis(sp,e)}translateOnAxis(e,t){return np.copy(e).applyQuaternion(this.quaternion),this.position.add(np.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ip,e)}translateY(e){return this.translateOnAxis(rp,e)}translateZ(e){return this.translateOnAxis(sp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ga.copy(e):Ga.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Ks,Ga,this.up):Wn.lookAt(Ga,Ks,this.up),this.quaternion.setFromRotationMatrix(Wn),r&&(Wn.extractRotation(r.matrixWorld),Nr.setFromRotationMatrix(Wn),this.quaternion.premultiply(Nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(op),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xx),Cu.child=e,this.dispatchEvent(Cu),Cu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(op),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,e,mx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,gx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),p=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Ot.DEFAULT_UP=new L(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=new L,Xn=new L,Ru=new L,qn=new L,Or=new L,Br=new L,ap=new L,Iu=new L,Pu=new L,Du=new L,Lu=new xt,Uu=new xt,Nu=new xt,xi=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),_n.subVectors(e,t),r.cross(_n);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){_n.subVectors(r,t),Xn.subVectors(i,t),Ru.subVectors(e,t);let o=_n.dot(_n),a=_n.dot(Xn),c=_n.dot(Ru),l=Xn.dot(Xn),u=Xn.dot(Ru),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let p=1/h,d=(l*c-a*u)*p,g=(o*u-a*c)*p;return s.set(1-d-g,g,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,qn.x),c.addScaledVector(o,qn.y),c.addScaledVector(a,qn.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Lu.setScalar(0),Uu.setScalar(0),Nu.setScalar(0),Lu.fromBufferAttribute(e,t),Uu.fromBufferAttribute(e,i),Nu.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Lu,s.x),o.addScaledVector(Uu,s.y),o.addScaledVector(Nu,s.z),o}static isFrontFacing(e,t,i,r){return _n.subVectors(i,t),Xn.subVectors(e,t),_n.cross(Xn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),_n.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Or.subVectors(r,i),Br.subVectors(s,i),Iu.subVectors(e,i);let c=Or.dot(Iu),l=Br.dot(Iu);if(c<=0&&l<=0)return t.copy(i);Pu.subVectors(e,r);let u=Or.dot(Pu),h=Br.dot(Pu);if(u>=0&&h<=u)return t.copy(r);let p=c*h-u*l;if(p<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Or,o);Du.subVectors(e,s);let d=Or.dot(Du),g=Br.dot(Du);if(g>=0&&d<=g)return t.copy(s);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Br,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return ap.subVectors(s,r),a=(h-u)/(h-u+(d-g)),t.copy(r).addScaledVector(ap,a);let f=1/(m+x+p);return o=x*f,a=p*f,t.copy(i).addScaledVector(Or,o).addScaledVector(Br,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Ha={h:0,s:0,l:0};function Fu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Ze.workingColorSpace){if(e=ax(e,1),t=Ye(t,0,1),i=Ye(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Fu(o,s,e+1/3),this.g=Fu(o,s,e),this.b=Fu(o,s,e-1/3)}return Ze.colorSpaceToWorking(this,r),this}setStyle(e,t=It){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let i=fm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yn(e.r),this.g=Yn(e.g),this.b=Yn(e.b),this}copyLinearToSRGB(e){return this.r=Hr(e.r),this.g=Hr(e.g),this.b=Hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return Ze.workingToColorSpace(Nt.copy(this),e),Math.round(Ye(Nt.r*255,0,255))*65536+Math.round(Ye(Nt.g*255,0,255))*256+Math.round(Ye(Nt.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Nt.copy(this),t);let i=Nt.r,r=Nt.g,s=Nt.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Nt.copy(this),t),e.r=Nt.r,e.g=Nt.g,e.b=Nt.b,e}getStyle(e=It){Ze.workingToColorSpace(Nt.copy(this),e);let t=Nt.r,i=Nt.g,r=Nt.b;return e!==It?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(Ha);let i=_u(mi.h,Ha.h,t),r=_u(mi.s,Ha.s,t),s=_u(mi.l,Ha.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nt=new Ke;Ke.NAMES=fm;var _x=0,Mi=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_x++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=Ki,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sl,this.blendDst=ol,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(i.blending=this.blending),this.side!==$n&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==sl&&(i.blendSrc=this.blendSrc),this.blendDst!==ol&&(i.blendDst=this.blendDst),this.blendEquation!==yi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Zi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Qi=class extends Mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Mt=new L,Wa=new ge,yx=0,qt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=$u,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Wa.fromBufferAttribute(this,t),Wa.applyMatrix3(e),this.setXY(t,Wa.x,Wa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=qs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Xt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array),r=Xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array),r=Xt(r,this.array),s=Xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$u&&(e.usage=this.usage),e}};var lo=class extends qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var co=class extends qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ht=class extends qt{constructor(e,t,i){super(new Float32Array(e),t,i)}},vx=0,hn=new nt,Ou=new Ot,Vr=new L,tn=new fn,Zs=new fn,Rt=new L,nn=class n extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vx++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yh(e)?co:lo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new We().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,i){return hn.makeTranslation(e,t,i),this.applyMatrix4(hn),this}scale(e,t,i){return hn.makeScale(e,t,i),this.applyMatrix4(hn),this}lookAt(e){return Ou.lookAt(e),Ou.updateMatrix(),this.applyMatrix4(Ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ht(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Zs.setFromBufferAttribute(a),this.morphTargetsRelative?(Rt.addVectors(tn.min,Zs.min),tn.expandByPoint(Rt),Rt.addVectors(tn.max,Zs.max),tn.expandByPoint(Rt)):(tn.expandByPoint(Zs.min),tn.expandByPoint(Zs.max))}tn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Rt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Rt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Rt.fromBufferAttribute(a,l),c&&(Vr.fromBufferAttribute(e,l),Rt.add(Vr)),r=Math.max(r,i.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<i.count;I++)a[I]=new L,c[I]=new L;let l=new L,u=new L,h=new L,p=new ge,d=new ge,g=new ge,x=new L,m=new L;function f(I,M,y){l.fromBufferAttribute(i,I),u.fromBufferAttribute(i,M),h.fromBufferAttribute(i,y),p.fromBufferAttribute(s,I),d.fromBufferAttribute(s,M),g.fromBufferAttribute(s,y),u.sub(l),h.sub(l),d.sub(p),g.sub(p);let w=1/(d.x*g.y-g.x*d.y);isFinite(w)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(w),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(w),a[I].add(x),a[M].add(x),a[y].add(x),c[I].add(m),c[M].add(m),c[y].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let I=0,M=T.length;I<M;++I){let y=T[I],w=y.start,z=y.count;for(let B=w,V=w+z;B<V;B+=3)f(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let S=new L,_=new L,E=new L,C=new L;function R(I){E.fromBufferAttribute(r,I),C.copy(E);let M=a[I];S.copy(M),S.sub(E.multiplyScalar(E.dot(M))).normalize(),_.crossVectors(C,M);let w=_.dot(c[I])<0?-1:1;o.setXYZW(I,S.x,S.y,S.z,w)}for(let I=0,M=T.length;I<M;++I){let y=T[I],w=y.start,z=y.count;for(let B=w,V=w+z;B<V;B+=3)R(e.getX(B+0)),R(e.getX(B+1)),R(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);let r=new L,s=new L,o=new L,a=new L,c=new L,l=new L,u=new L,h=new L;if(e)for(let p=0,d=e.count;p<d;p+=3){let g=e.getX(p+0),x=e.getX(p+1),m=e.getX(p+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,d=t.count;p<d;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,p=new l.constructor(c.length*u),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let f=0;f<u;f++)p[g++]=l[d++]}return new qt(p,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let p=l[u],d=e(p,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,p=l.length;h<p;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let p=0,d=h.length;p<d;p++)u.push(h[p].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},lp=new nt,Xi=new ao,Xa=new vi,cp=new L,qa=new L,Ya=new L,$a=new L,Bu=new L,Ka=new L,up=new L,Za=new L,At=class extends Ot{constructor(e=new nn,t=new Qi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ka.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],h=s[c];u!==0&&(Bu.fromBufferAttribute(h,e),o?Ka.addScaledVector(Bu,u):Ka.addScaledVector(Bu.sub(t),u))}t.add(Ka)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xa.copy(i.boundingSphere),Xa.applyMatrix4(s),Xi.copy(e.ray).recast(e.near),!(Xa.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(Xa,cp)===null||Xi.origin.distanceToSquared(cp)>(e.far-e.near)**2))&&(lp.copy(s).invert(),Xi.copy(e.ray).applyMatrix4(lp),!(i.boundingBox!==null&&Xi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,p=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let m=p[g],f=o[m.materialIndex],T=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=T,E=S;_<E;_+=3){let C=a.getX(_),R=a.getX(_+1),I=a.getX(_+2);r=Ja(this,f,e,i,l,u,h,C,R,I),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,f=x;m<f;m+=3){let T=a.getX(m),S=a.getX(m+1),_=a.getX(m+2);r=Ja(this,o,e,i,l,u,h,T,S,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let m=p[g],f=o[m.materialIndex],T=Math.max(m.start,d.start),S=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=T,E=S;_<E;_+=3){let C=_,R=_+1,I=_+2;r=Ja(this,f,e,i,l,u,h,C,R,I),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,f=x;m<f;m+=3){let T=m,S=m+1,_=m+2;r=Ja(this,o,e,i,l,u,h,T,S,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Mx(n,e,t,i,r,s,o,a){let c;if(e.side===Gt?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===$n,a),c===null)return null;Za.copy(a),Za.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Za);return l<t.near||l>t.far?null:{distance:l,point:Za.clone(),object:n}}function Ja(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,qa),n.getVertexPosition(c,Ya),n.getVertexPosition(l,$a);let u=Mx(n,e,t,i,qa,Ya,$a,up);if(u){let h=new L;xi.getBarycoord(up,qa,Ya,$a,h),r&&(u.uv=xi.getInterpolatedAttribute(r,a,c,l,h,new ge)),s&&(u.uv1=xi.getInterpolatedAttribute(s,a,c,l,h,new ge)),o&&(u.normal=xi.getInterpolatedAttribute(o,a,c,l,h,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new L,materialIndex:0};xi.getNormal(qa,Ya,$a,p.normal),u.face=p,u.barycoord=h}return u}var Pn=class n extends nn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],p=0,d=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(h,2));function g(x,m,f,T,S,_,E,C,R,I,M){let y=_/R,w=E/I,z=_/2,B=E/2,V=C/2,Y=R+1,G=I+1,Q=0,k=0,oe=new L;for(let pe=0;pe<G;pe++){let W=pe*w-B;for(let ne=0;ne<Y;ne++){let Se=ne*y-z;oe[x]=Se*T,oe[m]=W*S,oe[f]=V,l.push(oe.x,oe.y,oe.z),oe[x]=0,oe[m]=0,oe[f]=C>0?1:-1,u.push(oe.x,oe.y,oe.z),h.push(ne/R),h.push(1-pe/I),Q+=1}}for(let pe=0;pe<I;pe++)for(let W=0;W<R;W++){let ne=p+W+Y*pe,Se=p+W+Y*(pe+1),Fe=p+(W+1)+Y*(pe+1),K=p+(W+1)+Y*pe;c.push(ne,Se,K),c.push(Se,Fe,K),k+=6}a.addGroup(d,k,M),d+=k,p+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function or(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Bt(n){let e={};for(let t=0;t<n.length;t++){let i=or(n[t]);for(let r in i)e[r]=i[r]}return e}function Sx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function vh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var dm={clone:or,merge:Bt},bx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sn=class extends Mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bx,this.fragmentShader=Tx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=or(e.uniforms),this.uniformsGroups=Sx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},uo=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gi=new L,hp=new ge,fp=new ge,Ft=class extends uo{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ul*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ul*2*Math.atan(Math.tan(xu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gi.x,gi.y).multiplyScalar(-e/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gi.x,gi.y).multiplyScalar(-e/gi.z)}getViewSize(e,t){return this.getViewBounds(e,hp,fp),t.subVectors(fp,hp)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xu*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},zr=-90,kr=1,pl=class extends Ot{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ft(zr,kr,e,t);r.layers=this.layers,this.add(r);let s=new Ft(zr,kr,e,t);s.layers=this.layers,this.add(s);let o=new Ft(zr,kr,e,t);o.layers=this.layers,this.add(o);let a=new Ft(zr,kr,e,t);a.layers=this.layers,this.add(a);let c=new Ft(zr,kr,e,t);c.layers=this.layers,this.add(c);let l=new Ft(zr,kr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===yn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ro)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,p,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ho=class extends kt{constructor(e=[],t=rr,i,r,s,o,a,c,l,u){super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ml=class extends In{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ho(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Pn(5,5,5),s=new Sn({name:"CubemapFromEquirect",uniforms:or(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gt,blending:jn});s.uniforms.tEquirect.value=t;let o=new At(r,s),a=t.minFilter;return t.minFilter===wi&&(t.minFilter=vn),new pl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},St=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ax={type:"move"},Yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),f=this._getHandJoint(l,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],p=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&p>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ax)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new St;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var fo=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var gl=class extends kt{constructor(e=null,t=1,i=1,r,s,o,a,c,l=Yt,u=Yt,h,p){super(null,o,a,c,l,u,r,s,h,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var po=class extends qt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Gr=new nt,dp=new nt,ja=[],pp=new fn,Ex=new nt,Js=new At,js=new vi,mo=class extends At{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new po(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Ex)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gr),pp.copy(e.boundingBox).applyMatrix4(Gr),this.boundingBox.union(pp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gr),js.copy(e.boundingSphere).applyMatrix4(Gr),this.boundingSphere.union(js)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Js.geometry=this.geometry,Js.material=this.material,Js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),js.copy(this.boundingSphere),js.applyMatrix4(i),e.ray.intersectsSphere(js)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Gr),dp.multiplyMatrices(i,Gr),Js.matrixWorld=dp,Js.raycast(e,ja);for(let o=0,a=ja.length;o<a;o++){let c=ja[o];c.instanceId=s,c.object=this,t.push(c)}ja.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new po(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new gl(new Float32Array(r*this.count),r,this.count,Xl,Tn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vu=new L,wx=new L,Cx=new We,Rn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Vu.subVectors(i,t).cross(wx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Vu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Cx.getNormalMatrix(e),r=this.coplanarPoint(Vu).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},qi=new vi,Rx=new ge(.5,.5),Qa=new L,$r=class{constructor(e=new Rn,t=new Rn,i=new Rn,r=new Rn,s=new Rn,o=new Rn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=yn,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],h=s[5],p=s[6],d=s[7],g=s[8],x=s[9],m=s[10],f=s[11],T=s[12],S=s[13],_=s[14],E=s[15];if(r[0].setComponents(l-o,d-u,f-g,E-T).normalize(),r[1].setComponents(l+o,d+u,f+g,E+T).normalize(),r[2].setComponents(l+a,d+h,f+x,E+S).normalize(),r[3].setComponents(l-a,d-h,f-x,E-S).normalize(),i)r[4].setComponents(c,p,m,_).normalize(),r[5].setComponents(l-c,d-p,f-m,E-_).normalize();else if(r[4].setComponents(l-c,d-p,f-m,E-_).normalize(),t===yn)r[5].setComponents(l+c,d+p,f+m,E+_).normalize();else if(t===ro)r[5].setComponents(c,p,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);let t=Rx.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Qa.x=r.normal.x>0?e.max.x:e.min.x,Qa.y=r.normal.y>0?e.max.y:e.min.y,Qa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Si=class extends kt{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},go=class extends kt{constructor(e,t,i=Ci,r,s,o,a=Yt,c=Yt,l,u=Wr,h=1){if(u!==Wr&&u!==rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:h};super(p,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var xo=class n extends nn{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new L,u=new ge;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,p=3;h<=t;h++,p+=3){let d=i+h/t*r;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[p]/e+1)/2,u.y=(o[p+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(a,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Kr=class n extends nn{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],p=[],d=[],g=0,x=[],m=i/2,f=0;T(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new ht(h,3)),this.setAttribute("normal",new ht(p,3)),this.setAttribute("uv",new ht(d,2));function T(){let _=new L,E=new L,C=0,R=(t-e)/i;for(let I=0;I<=s;I++){let M=[],y=I/s,w=y*(t-e)+e;for(let z=0;z<=r;z++){let B=z/r,V=B*c+a,Y=Math.sin(V),G=Math.cos(V);E.x=w*Y,E.y=-y*i+m,E.z=w*G,h.push(E.x,E.y,E.z),_.set(Y,R,G).normalize(),p.push(_.x,_.y,_.z),d.push(B,1-y),M.push(g++)}x.push(M)}for(let I=0;I<r;I++)for(let M=0;M<s;M++){let y=x[M][I],w=x[M+1][I],z=x[M+1][I+1],B=x[M][I+1];(e>0||M!==0)&&(u.push(y,w,B),C+=3),(t>0||M!==s-1)&&(u.push(w,z,B),C+=3)}l.addGroup(f,C,0),f+=C}function S(_){let E=g,C=new ge,R=new L,I=0,M=_===!0?e:t,y=_===!0?1:-1;for(let z=1;z<=r;z++)h.push(0,m*y,0),p.push(0,y,0),d.push(.5,.5),g++;let w=g;for(let z=0;z<=r;z++){let V=z/r*c+a,Y=Math.cos(V),G=Math.sin(V);R.x=M*G,R.y=m*y,R.z=M*Y,h.push(R.x,R.y,R.z),p.push(0,y,0),C.x=Y*.5+.5,C.y=G*.5*y+.5,d.push(C.x,C.y),g++}for(let z=0;z<r;z++){let B=E+z,V=w+z;_===!0?u.push(V,V+1,B):u.push(V+1,V,B),I+=3}l.addGroup(f,I,_===!0?1:2),f+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let u=i[r],p=i[r+1]-u,d=(o-u)/p;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new ge:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new L,r=[],s=[],o=[],a=new L,c=new nt;for(let d=0;d<=e;d++){let g=d/e;r[d]=this.getTangentAt(g,new L)}s[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),p=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),p<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ye(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(Ye(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Zr=class extends rn{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ge){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=c-this.aX,d=l-this.aY;c=p*u-d*h+this.aX,l=p*h+d*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},xl=class extends Zr{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Mh(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let p=(o-s)/l-(a-s)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;p*=u,d*=u,r(o,a,p,d)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var el=new L,zu=new Mh,ku=new Mh,Gu=new Mh,_l=class extends rn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new L){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(el.subVectors(r[0],r[1]).add(r[0]),l=el);let h=r[a%s],p=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(el.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=el),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),zu.initNonuniformCatmullRom(l.x,h.x,p.x,u.x,g,x,m),ku.initNonuniformCatmullRom(l.y,h.y,p.y,u.y,g,x,m),Gu.initNonuniformCatmullRom(l.z,h.z,p.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(zu.initCatmullRom(l.x,h.x,p.x,u.x,this.tension),ku.initCatmullRom(l.y,h.y,p.y,u.y,this.tension),Gu.initCatmullRom(l.z,h.z,p.z,u.z,this.tension));return i.set(zu.calc(c),ku.calc(c),Gu.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function mp(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*n+t}function Ix(n,e){let t=1-n;return t*t*e}function Px(n,e){return 2*(1-n)*n*e}function Dx(n,e){return n*n*e}function eo(n,e,t,i){return Ix(n,e)+Px(n,t)+Dx(n,i)}function Lx(n,e){let t=1-n;return t*t*t*e}function Ux(n,e){let t=1-n;return 3*t*t*n*e}function Nx(n,e){return 3*(1-n)*n*n*e}function Fx(n,e){return n*n*n*e}function to(n,e,t,i,r){return Lx(n,e)+Ux(n,t)+Nx(n,i)+Fx(n,r)}var _o=class extends rn{constructor(e=new ge,t=new ge,i=new ge,r=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ge){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(to(e,r.x,s.x,o.x,a.x),to(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yl=class extends rn{constructor(e=new L,t=new L,i=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new L){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(to(e,r.x,s.x,o.x,a.x),to(e,r.y,s.y,o.y,a.y),to(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yo=class extends rn{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jr=class extends rn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vo=class extends rn{constructor(e=new ge,t=new ge,i=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ge){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(eo(e,r.x,s.x,o.x),eo(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},er=class extends rn{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(eo(e,r.x,s.x,o.x),eo(e,r.y,s.y,o.y),eo(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mo=class extends rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(mp(a,c.x,l.x,u.x,h.x),mp(a,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ge().fromArray(r))}return this}},vl=Object.freeze({__proto__:null,ArcCurve:xl,CatmullRomCurve3:_l,CubicBezierCurve:_o,CubicBezierCurve3:yl,EllipseCurve:Zr,LineCurve:yo,LineCurve3:Jr,QuadraticBezierCurve:vo,QuadraticBezierCurve3:er,SplineCurve:Mo}),jr=class extends rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new vl[r.type]().fromJSON(r))}return this}},So=class extends jr{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new yo(this.currentPoint.clone(),new ge(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new vo(this.currentPoint.clone(),new ge(e,t),new ge(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new _o(this.currentPoint.clone(),new ge(e,t),new ge(i,r),new ge(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Mo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,r,s,o,a,c),this}absellipse(e,t,i,r,s,o,a,c){let l=new Zr(e,t,i,r,s,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},bi=class extends So{constructor(e){super(e),this.uuid=ss(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new So().fromJSON(r))}return this}};function Ox(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=pm(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=Gx(n,e,s,t)),n.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let p=t;p<r;p+=t){let d=n[p],g=n[p+1];d<a&&(a=d),g<c&&(c=g),d>u&&(u=d),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return bo(s,o,t,a,c,l,0),o}function pm(n,e,t,i,r){let s;if(r===Qx(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=gp(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=gp(o/i|0,n[o],n[o+1],s);return s&&Qr(s,s.next)&&(Ao(s),s=s.next),s}function tr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Qr(t,t.next)||gt(t.prev,t,t.next)===0)){if(Ao(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function bo(n,e,t,i,r,s,o){if(!n)return;!o&&s&&Yx(n,i,r,s);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(s?Vx(n,i,r,s):Bx(n)){e.push(c.i,n.i,l.i),Ao(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=zx(tr(n),e),bo(n,e,t,i,r,s,2)):o===2&&kx(n,e,t,i,r,s):bo(tr(n),e,t,i,r,s,1);break}}}function Bx(n){let e=n.prev,t=n,i=n.next;if(gt(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(r,s,o),h=Math.min(a,c,l),p=Math.max(r,s,o),d=Math.max(a,c,l),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=p&&g.y>=h&&g.y<=d&&Qs(r,a,s,c,o,l,g.x,g.y)&&gt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Vx(n,e,t,i){let r=n.prev,s=n,o=n.next;if(gt(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,u=r.y,h=s.y,p=o.y,d=Math.min(a,c,l),g=Math.min(u,h,p),x=Math.max(a,c,l),m=Math.max(u,h,p),f=Ku(d,g,e,t,i),T=Ku(x,m,e,t,i),S=n.prevZ,_=n.nextZ;for(;S&&S.z>=f&&_&&_.z<=T;){if(S.x>=d&&S.x<=x&&S.y>=g&&S.y<=m&&S!==r&&S!==o&&Qs(a,u,c,h,l,p,S.x,S.y)&&gt(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&Qs(a,u,c,h,l,p,_.x,_.y)&&gt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=f;){if(S.x>=d&&S.x<=x&&S.y>=g&&S.y<=m&&S!==r&&S!==o&&Qs(a,u,c,h,l,p,S.x,S.y)&&gt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=T;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&Qs(a,u,c,h,l,p,_.x,_.y)&&gt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function zx(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Qr(i,r)&&gm(i,t,t.next,r)&&To(i,r)&&To(r,i)&&(e.push(i.i,t.i,r.i),Ao(t),Ao(t.next),t=n=r),t=t.next}while(t!==n);return tr(t)}function kx(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Zx(o,a)){let c=xm(o,a);o=tr(o,o.next),c=tr(c,c.next),bo(o,e,t,i,r,s,0),bo(c,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Gx(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=pm(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(Kx(l))}r.sort(Hx);for(let s=0;s<r.length;s++)t=Wx(r[s],t);return t}function Hx(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function Wx(n,e){let t=Xx(n,e);if(!t)return e;let i=xm(t,n);return tr(i,i.next),tr(t,t.next)}function Xx(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(Qr(n,t))return t;do{if(Qr(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&mm(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){let h=Math.abs(r-t.y)/(i-t.x);To(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&qx(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function qx(n,e){return gt(n.prev,n,e.prev)<0&&gt(e.next,n,n.next)<0}function Yx(n,e,t,i){let r=n;do r.z===0&&(r.z=Ku(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,$x(r)}function $x(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Ku(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Kx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function mm(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Qs(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&mm(n,e,t,i,r,s,o,a)}function Zx(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Jx(n,e)&&(To(n,e)&&To(e,n)&&jx(n,e)&&(gt(n.prev,n,e.prev)||gt(n,e.prev,e))||Qr(n,e)&&gt(n.prev,n,n.next)>0&&gt(e.prev,e,e.next)>0)}function gt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Qr(n,e){return n.x===e.x&&n.y===e.y}function gm(n,e,t,i){let r=nl(gt(n,e,t)),s=nl(gt(n,e,i)),o=nl(gt(t,i,n)),a=nl(gt(t,i,e));return!!(r!==s&&o!==a||r===0&&tl(n,t,e)||s===0&&tl(n,i,e)||o===0&&tl(t,n,i)||a===0&&tl(t,e,i))}function tl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function nl(n){return n>0?1:n<0?-1:0}function Jx(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&gm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function To(n,e){return gt(n.prev,n,n.next)<0?gt(n,e,n.next)>=0&&gt(n,n.prev,e)>=0:gt(n,e,n.prev)<0||gt(n,n.next,e)<0}function jx(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function xm(n,e){let t=Zu(n.i,n.x,n.y),i=Zu(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function gp(n,e,t,i){let r=Zu(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ao(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Zu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qx(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var Ju=class{static triangulate(e,t,i=2){return Ox(e,t,i)}},$i=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];xp(e),_p(i,e);let o=e.length;t.forEach(xp);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,_p(i,t[c]);let a=Ju.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function xp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function _p(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var nr=class n extends nn{constructor(e=new bi([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new ht(r,3)),this.setAttribute("uv",new ht(s,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,T=t.UVGenerator!==void 0?t.UVGenerator:e_,S,_=!1,E,C,R,I;f&&(S=f.getSpacedPoints(u),_=!0,p=!1,E=f.computeFrenetFrames(u,!1),C=new L,R=new L,I=new L),p||(m=0,d=0,g=0,x=0);let M=a.extractPoints(l),y=M.shape,w=M.holes;if(!$i.isClockWise(y)){y=y.reverse();for(let te=0,J=w.length;te<J;te++){let ie=w[te];$i.isClockWise(ie)&&(w[te]=ie.reverse())}}function B(te){let ie=10000000000000001e-36,N=te[0];for(let j=1;j<=te.length;j++){let q=j%te.length,re=te[q],Ve=re.x-N.x,Oe=re.y-N.y,A=Ve*Ve+Oe*Oe,v=Math.max(Math.abs(re.x),Math.abs(re.y),Math.abs(N.x),Math.abs(N.y)),O=ie*v*v;if(A<=O){te.splice(q,1),j--;continue}N=re}}B(y),w.forEach(B);let V=w.length,Y=y;for(let te=0;te<V;te++){let J=w[te];y=y.concat(J)}function G(te,J,ie){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(J,ie)}let Q=y.length;function k(te,J,ie){let N,j,q,re=te.x-J.x,Ve=te.y-J.y,Oe=ie.x-te.x,A=ie.y-te.y,v=re*re+Ve*Ve,O=re*A-Ve*Oe;if(Math.abs(O)>Number.EPSILON){let $=Math.sqrt(v),se=Math.sqrt(Oe*Oe+A*A),Z=J.x-Ve/$,Pe=J.y+re/$,de=ie.x-A/se,Ce=ie.y+Oe/se,Re=((de-Z)*A-(Ce-Pe)*Oe)/(re*A-Ve*Oe);N=Z+re*Re-te.x,j=Pe+Ve*Re-te.y;let le=N*N+j*j;if(le<=2)return new ge(N,j);q=Math.sqrt(le/2)}else{let $=!1;re>Number.EPSILON?Oe>Number.EPSILON&&($=!0):re<-Number.EPSILON?Oe<-Number.EPSILON&&($=!0):Math.sign(Ve)===Math.sign(A)&&($=!0),$?(N=-Ve,j=re,q=Math.sqrt(v)):(N=re,j=Ve,q=Math.sqrt(v/2))}return new ge(N/q,j/q)}let oe=[];for(let te=0,J=Y.length,ie=J-1,N=te+1;te<J;te++,ie++,N++)ie===J&&(ie=0),N===J&&(N=0),oe[te]=k(Y[te],Y[ie],Y[N]);let pe=[],W,ne=oe.concat();for(let te=0,J=V;te<J;te++){let ie=w[te];W=[];for(let N=0,j=ie.length,q=j-1,re=N+1;N<j;N++,q++,re++)q===j&&(q=0),re===j&&(re=0),W[N]=k(ie[N],ie[q],ie[re]);pe.push(W),ne=ne.concat(W)}let Se;if(m===0)Se=$i.triangulateShape(Y,w);else{let te=[],J=[];for(let ie=0;ie<m;ie++){let N=ie/m,j=d*Math.cos(N*Math.PI/2),q=g*Math.sin(N*Math.PI/2)+x;for(let re=0,Ve=Y.length;re<Ve;re++){let Oe=G(Y[re],oe[re],q);be(Oe.x,Oe.y,-j),N===0&&te.push(Oe)}for(let re=0,Ve=V;re<Ve;re++){let Oe=w[re];W=pe[re];let A=[];for(let v=0,O=Oe.length;v<O;v++){let $=G(Oe[v],W[v],q);be($.x,$.y,-j),N===0&&A.push($)}N===0&&J.push(A)}}Se=$i.triangulateShape(te,J)}let Fe=Se.length,K=g+x;for(let te=0;te<Q;te++){let J=p?G(y[te],ne[te],K):y[te];_?(R.copy(E.normals[0]).multiplyScalar(J.x),C.copy(E.binormals[0]).multiplyScalar(J.y),I.copy(S[0]).add(R).add(C),be(I.x,I.y,I.z)):be(J.x,J.y,0)}for(let te=1;te<=u;te++)for(let J=0;J<Q;J++){let ie=p?G(y[J],ne[J],K):y[J];_?(R.copy(E.normals[te]).multiplyScalar(ie.x),C.copy(E.binormals[te]).multiplyScalar(ie.y),I.copy(S[te]).add(R).add(C),be(I.x,I.y,I.z)):be(ie.x,ie.y,h/u*te)}for(let te=m-1;te>=0;te--){let J=te/m,ie=d*Math.cos(J*Math.PI/2),N=g*Math.sin(J*Math.PI/2)+x;for(let j=0,q=Y.length;j<q;j++){let re=G(Y[j],oe[j],N);be(re.x,re.y,h+ie)}for(let j=0,q=w.length;j<q;j++){let re=w[j];W=pe[j];for(let Ve=0,Oe=re.length;Ve<Oe;Ve++){let A=G(re[Ve],W[Ve],N);_?be(A.x,A.y+S[u-1].y,S[u-1].x+ie):be(A.x,A.y,h+ie)}}}ae(),ue();function ae(){let te=r.length/3;if(p){let J=0,ie=Q*J;for(let N=0;N<Fe;N++){let j=Se[N];Ue(j[2]+ie,j[1]+ie,j[0]+ie)}J=u+m*2,ie=Q*J;for(let N=0;N<Fe;N++){let j=Se[N];Ue(j[0]+ie,j[1]+ie,j[2]+ie)}}else{for(let J=0;J<Fe;J++){let ie=Se[J];Ue(ie[2],ie[1],ie[0])}for(let J=0;J<Fe;J++){let ie=Se[J];Ue(ie[0]+Q*u,ie[1]+Q*u,ie[2]+Q*u)}}i.addGroup(te,r.length/3-te,0)}function ue(){let te=r.length/3,J=0;we(Y,J),J+=Y.length;for(let ie=0,N=w.length;ie<N;ie++){let j=w[ie];we(j,J),J+=j.length}i.addGroup(te,r.length/3-te,1)}function we(te,J){let ie=te.length;for(;--ie>=0;){let N=ie,j=ie-1;j<0&&(j=te.length-1);for(let q=0,re=u+m*2;q<re;q++){let Ve=Q*q,Oe=Q*(q+1),A=J+N+Ve,v=J+j+Ve,O=J+j+Oe,$=J+N+Oe;je(A,v,O,$)}}}function be(te,J,ie){c.push(te),c.push(J),c.push(ie)}function Ue(te,J,ie){Le(te),Le(J),Le(ie);let N=r.length/3,j=T.generateTopUV(i,r,N-3,N-2,N-1);P(j[0]),P(j[1]),P(j[2])}function je(te,J,ie,N){Le(te),Le(J),Le(N),Le(J),Le(ie),Le(N);let j=r.length/3,q=T.generateSideWallUV(i,r,j-6,j-3,j-2,j-1);P(q[0]),P(q[1]),P(q[3]),P(q[1]),P(q[2]),P(q[3])}function Le(te){r.push(c[te*3+0]),r.push(c[te*3+1]),r.push(c[te*3+2])}function P(te){s.push(te.x),s.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return t_(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new vl[r.type]().fromJSON(r)),new n(i,e.options)}},e_={generateTopUV:function(n,e,t,i,r){let s=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[r*3],u=e[r*3+1];return[new ge(s,o),new ge(a,c),new ge(l,u)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],h=e[i*3+2],p=e[r*3],d=e[r*3+1],g=e[r*3+2],x=e[s*3],m=e[s*3+1],f=e[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new ge(o,1-c),new ge(l,1-h),new ge(p,1-g),new ge(x,1-f)]:[new ge(a,1-c),new ge(u,1-h),new ge(d,1-g),new ge(m,1-f)]}};function t_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Jn=class n extends nn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,h=e/a,p=t/c,d=[],g=[],x=[],m=[];for(let f=0;f<u;f++){let T=f*p-o;for(let S=0;S<l;S++){let _=S*h-s;g.push(_,-T,0),x.push(0,0,1),m.push(S/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let T=0;T<a;T++){let S=T+l*f,_=T+l*(f+1),E=T+1+l*(f+1),C=T+1+l*f;d.push(S,_,C),d.push(_,E,C)}this.setIndex(d),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Eo=class n extends nn{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],c=[],l=[],u=new L,h=new L,p=new L;for(let d=0;d<=i;d++)for(let g=0;g<=r;g++){let x=g/r*s,m=d/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),p.subVectors(h,u).normalize(),c.push(p.x,p.y,p.z),l.push(g/r),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=r;g++){let x=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,f=(r+1)*(d-1)+g,T=(r+1)*d+g;o.push(x,m,T),o.push(m,f,T)}this.setIndex(o),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var wo=class n extends nn{constructor(e=new er(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new ge,u=new L,h=[],p=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ht(h,3)),this.setAttribute("normal",new ht(p,3)),this.setAttribute("uv",new ht(d,2));function x(){for(let S=0;S<t;S++)m(S);m(s===!1?t:0),T(),f()}function m(S){u=e.getPointAt(S/t,u);let _=o.normals[S],E=o.binormals[S];for(let C=0;C<=r;C++){let R=C/r*Math.PI*2,I=Math.sin(R),M=-Math.cos(R);c.x=M*_.x+I*E.x,c.y=M*_.y+I*E.y,c.z=M*_.z+I*E.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,h.push(a.x,a.y,a.z)}}function f(){for(let S=1;S<=t;S++)for(let _=1;_<=r;_++){let E=(r+1)*(S-1)+(_-1),C=(r+1)*S+(_-1),R=(r+1)*S+_,I=(r+1)*(S-1)+_;g.push(E,C,I),g.push(C,R,I)}}function T(){for(let S=0;S<=t;S++)for(let _=0;_<=r;_++)l.x=S/t,l.y=_/r,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new vl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ti=class extends Mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gh,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ml=class extends Mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=em,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sl=class extends Mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function il(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function n_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ir=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bl=class extends ir{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wu,endingEnd:Wu}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xu:s=e,a=2*t-i;break;case qu:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Xu:o=e,c=2*i-t;break;case qu:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,d=this._weightNext,g=(i-t)/(r-t),x=g*g,m=x*g,f=-p*m+2*p*x-p*g,T=(1+p)*m+(-1.5-2*p)*x+(-.5+p)*g+1,S=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let E=0;E!==a;++E)s[E]=f*o[u+E]+T*o[l+E]+S*o[c+E]+_*o[h+E];return s}},Tl=class extends ir{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),h=1-u;for(let p=0;p!==a;++p)s[p]=o[l+p]*h+o[c+p]*u;return s}},Al=class extends ir{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},sn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=il(t,this.TimeBufferType),this.values=il(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:il(e.times,Array),values:il(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case no:t=this.InterpolantFactoryMethodDiscrete;break;case cl:t=this.InterpolantFactoryMethodLinear;break;case rl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return no;case this.InterpolantFactoryMethodLinear:return cl;case this.InterpolantFactoryMethodSmooth:return rl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&n_(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===rl,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let h=a*i,p=h-i,d=h+i;for(let g=0;g!==i;++g){let x=t[h+g];if(x!==t[p+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,p=o*i;for(let d=0;d!==i;++d)t[p+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};sn.prototype.ValueTypeName="";sn.prototype.TimeBufferType=Float32Array;sn.prototype.ValueBufferType=Float32Array;sn.prototype.DefaultInterpolation=cl;var Ai=class extends sn{constructor(e,t,i){super(e,t,i)}};Ai.prototype.ValueTypeName="bool";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=no;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends sn{constructor(e,t,i,r){super(e,t,i,r)}};El.prototype.ValueTypeName="color";var wl=class extends sn{constructor(e,t,i,r){super(e,t,i,r)}};wl.prototype.ValueTypeName="number";var Cl=class extends ir{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)Zn.slerpFlat(s,0,o,l-a,o,l,c);return s}},Co=class extends sn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Cl(this.times,this.values,this.getValueSize(),e)}};Co.prototype.ValueTypeName="quaternion";Co.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends sn{constructor(e,t,i){super(e,t,i)}};Ei.prototype.ValueTypeName="string";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=no;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends sn{constructor(e,t,i,r){super(e,t,i,r)}};Rl.prototype.ValueTypeName="vector";var Il=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=l.length;h<p;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},_m=new Il,Pl=class{constructor(e){this.manager=e!==void 0?e:_m,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ro=class extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Io=class extends Ro{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Hu=new nt,yp=new L,vp=new L,ju=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $r,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;yp.setFromMatrixPosition(e.matrixWorld),t.position.copy(yp),vp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vp),t.updateMatrixWorld(),Hu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Hu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Po=class extends uo{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qu=class extends ju{constructor(){super(new Po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Do=class extends Ro{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new Qu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Dl=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Sh="\\[\\]\\.:\\/",i_=new RegExp("["+Sh+"]","g"),bh="[^"+Sh+"]",r_="[^"+Sh.replace("\\.","")+"]",s_=/((?:WC+[\/:])*)/.source.replace("WC",bh),o_=/(WCOD+)?/.source.replace("WCOD",r_),a_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bh),l_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bh),c_=new RegExp("^"+s_+o_+a_+l_+"$"),u_=["material","materials","bones","map"],eh=class{constructor(e,t,i){let r=i||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(i_,"")}static parseTrackName(e){let t=c_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);u_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=eh;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var XP=new Float32Array(1);var Mp=new nt,Lo=class{constructor(e,t,i=0,r=1/0){this.ray=new ao(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Mp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mp),this}intersectObject(e,t=!0,i=[]){return th(e,this,i,t),i.sort(Sp),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)th(e[r],this,i,t);return i.sort(Sp),i}};function Sp(n,e){return n.distance-e.distance}function th(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)th(s[o],e,t,!0)}}function Th(n,e,t,i){let r=h_(i);switch(t){case fh:return n*e;case Xl:return n*e/r.components*r.byteLength;case ql:return n*e/r.components*r.byteLength;case ph:return n*e*2/r.components*r.byteLength;case Yl:return n*e*2/r.components*r.byteLength;case dh:return n*e*3/r.components*r.byteLength;case dn:return n*e*4/r.components*r.byteLength;case $l:return n*e*4/r.components*r.byteLength;case Fo:case Oo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Bo:case Vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zl:case jl:return Math.max(n,16)*Math.max(e,8)/4;case Kl:case Jl:return Math.max(n,8)*Math.max(e,8)/2;case Ql:case ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ic:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case rc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case sc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case oc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ac:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case lc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case cc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case uc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case hc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case fc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case dc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case pc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case mc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case zo:case gc:case xc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case mh:case _c:return Math.ceil(n/4)*Math.ceil(e/4)*8;case yc:case vc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function h_(n){switch(n){case bn:case ch:return{byteLength:1,components:1};case ts:case uh:case ns:return{byteLength:2,components:1};case Hl:case Wl:return{byteLength:2,components:4};case Ci:case Gl:case Tn:return{byteLength:4,components:1};case hh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"179"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="179");function Gm(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function d_(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<h.length;d++){let g=h[p],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,h[p]=x)}h.length=p+1;for(let d=0,g=h.length;d<g;d++){let x=h[d];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var p_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m_=`#ifdef USE_ALPHAHASH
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
#endif`,g_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,x_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,__=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v_=`#ifdef USE_AOMAP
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
#endif`,M_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S_=`#ifdef USE_BATCHING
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
#endif`,b_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,w_=`#ifdef USE_IRIDESCENCE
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
#endif`,C_=`#ifdef USE_BUMPMAP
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
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,I_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,D_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,U_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,N_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,F_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,O_=`#define PI 3.141592653589793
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
} // validated`,B_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,V_=`vec3 transformedNormal = objectNormal;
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
#endif`,z_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,G_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,W_="gl_FragColor = linearToOutputTexel( gl_FragColor );",X_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,q_=`#ifdef USE_ENVMAP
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
#endif`,Y_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$_=`#ifdef USE_ENVMAP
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
#endif`,K_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z_=`#ifdef USE_ENVMAP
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
#endif`,J_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ey=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ty=`#ifdef USE_GRADIENTMAP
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
}`,ny=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,iy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sy=`uniform bool receiveShadow;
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
#endif`,oy=`#ifdef USE_ENVMAP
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
#endif`,ay=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ly=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hy=`PhysicalMaterial material;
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
#endif`,fy=`struct PhysicalMaterial {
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
}`,dy=`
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
#endif`,py=`#if defined( RE_IndirectDiffuse )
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
#endif`,my=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_y=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,My=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,by=`#if defined( USE_POINTS_UV )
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
#endif`,Ty=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ay=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ey=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ry=`#ifdef USE_MORPHTARGETS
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
#endif`,Iy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Py=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ly=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ny=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fy=`#ifdef USE_NORMALMAP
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
#endif`,Oy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,By=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ky=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$y=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ky=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jy=`float getShadowMask() {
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
}`,Qy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ev=`#ifdef USE_SKINNING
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
#endif`,tv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nv=`#ifdef USE_SKINNING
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
#endif`,iv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ov=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,av=`#ifdef USE_TRANSMISSION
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
#endif`,lv=`#ifdef USE_TRANSMISSION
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
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pv=`uniform sampler2D t2D;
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
}`,mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_v=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yv=`#include <common>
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
}`,vv=`#if DEPTH_PACKING == 3200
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
}`,Mv=`#define DISTANCE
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
}`,Sv=`#define DISTANCE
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
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Av=`uniform float scale;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,wv=`#include <common>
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
}`,Cv=`uniform vec3 diffuse;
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
}`,Rv=`#define LAMBERT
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
}`,Iv=`#define LAMBERT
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
}`,Pv=`#define MATCAP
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
}`,Dv=`#define MATCAP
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
}`,Lv=`#define NORMAL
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
}`,Uv=`#define NORMAL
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
}`,Nv=`#define PHONG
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
}`,Fv=`#define PHONG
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
}`,Ov=`#define STANDARD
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
}`,Bv=`#define STANDARD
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
}`,Vv=`#define TOON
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
}`,zv=`#define TOON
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
}`,kv=`uniform float size;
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
}`,Gv=`uniform vec3 diffuse;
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
}`,Hv=`#include <common>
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
}`,Wv=`uniform vec3 color;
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
}`,Xv=`uniform float rotation;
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
}`,qv=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:p_,alphahash_pars_fragment:m_,alphamap_fragment:g_,alphamap_pars_fragment:x_,alphatest_fragment:__,alphatest_pars_fragment:y_,aomap_fragment:v_,aomap_pars_fragment:M_,batching_pars_vertex:S_,batching_vertex:b_,begin_vertex:T_,beginnormal_vertex:A_,bsdfs:E_,iridescence_fragment:w_,bumpmap_pars_fragment:C_,clipping_planes_fragment:R_,clipping_planes_pars_fragment:I_,clipping_planes_pars_vertex:P_,clipping_planes_vertex:D_,color_fragment:L_,color_pars_fragment:U_,color_pars_vertex:N_,color_vertex:F_,common:O_,cube_uv_reflection_fragment:B_,defaultnormal_vertex:V_,displacementmap_pars_vertex:z_,displacementmap_vertex:k_,emissivemap_fragment:G_,emissivemap_pars_fragment:H_,colorspace_fragment:W_,colorspace_pars_fragment:X_,envmap_fragment:q_,envmap_common_pars_fragment:Y_,envmap_pars_fragment:$_,envmap_pars_vertex:K_,envmap_physical_pars_fragment:oy,envmap_vertex:Z_,fog_vertex:J_,fog_pars_vertex:j_,fog_fragment:Q_,fog_pars_fragment:ey,gradientmap_pars_fragment:ty,lightmap_pars_fragment:ny,lights_lambert_fragment:iy,lights_lambert_pars_fragment:ry,lights_pars_begin:sy,lights_toon_fragment:ay,lights_toon_pars_fragment:ly,lights_phong_fragment:cy,lights_phong_pars_fragment:uy,lights_physical_fragment:hy,lights_physical_pars_fragment:fy,lights_fragment_begin:dy,lights_fragment_maps:py,lights_fragment_end:my,logdepthbuf_fragment:gy,logdepthbuf_pars_fragment:xy,logdepthbuf_pars_vertex:_y,logdepthbuf_vertex:yy,map_fragment:vy,map_pars_fragment:My,map_particle_fragment:Sy,map_particle_pars_fragment:by,metalnessmap_fragment:Ty,metalnessmap_pars_fragment:Ay,morphinstance_vertex:Ey,morphcolor_vertex:wy,morphnormal_vertex:Cy,morphtarget_pars_vertex:Ry,morphtarget_vertex:Iy,normal_fragment_begin:Py,normal_fragment_maps:Dy,normal_pars_fragment:Ly,normal_pars_vertex:Uy,normal_vertex:Ny,normalmap_pars_fragment:Fy,clearcoat_normal_fragment_begin:Oy,clearcoat_normal_fragment_maps:By,clearcoat_pars_fragment:Vy,iridescence_pars_fragment:zy,opaque_fragment:ky,packing:Gy,premultiplied_alpha_fragment:Hy,project_vertex:Wy,dithering_fragment:Xy,dithering_pars_fragment:qy,roughnessmap_fragment:Yy,roughnessmap_pars_fragment:$y,shadowmap_pars_fragment:Ky,shadowmap_pars_vertex:Zy,shadowmap_vertex:Jy,shadowmask_pars_fragment:jy,skinbase_vertex:Qy,skinning_pars_vertex:ev,skinning_vertex:tv,skinnormal_vertex:nv,specularmap_fragment:iv,specularmap_pars_fragment:rv,tonemapping_fragment:sv,tonemapping_pars_fragment:ov,transmission_fragment:av,transmission_pars_fragment:lv,uv_pars_fragment:cv,uv_pars_vertex:uv,uv_vertex:hv,worldpos_vertex:fv,background_vert:dv,background_frag:pv,backgroundCube_vert:mv,backgroundCube_frag:gv,cube_vert:xv,cube_frag:_v,depth_vert:yv,depth_frag:vv,distanceRGBA_vert:Mv,distanceRGBA_frag:Sv,equirect_vert:bv,equirect_frag:Tv,linedashed_vert:Av,linedashed_frag:Ev,meshbasic_vert:wv,meshbasic_frag:Cv,meshlambert_vert:Rv,meshlambert_frag:Iv,meshmatcap_vert:Pv,meshmatcap_frag:Dv,meshnormal_vert:Lv,meshnormal_frag:Uv,meshphong_vert:Nv,meshphong_frag:Fv,meshphysical_vert:Ov,meshphysical_frag:Bv,meshtoon_vert:Vv,meshtoon_frag:zv,points_vert:kv,points_frag:Gv,shadow_vert:Hv,shadow_frag:Wv,sprite_vert:Xv,sprite_frag:qv},xe={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Un={basic:{uniforms:Bt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Bt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ke(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Bt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Bt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Bt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Ke(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Bt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Bt([xe.points,xe.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Bt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Bt([xe.common,xe.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Bt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Bt([xe.sprite,xe.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:Bt([xe.common,xe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:Bt([xe.lights,xe.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Un.physical={uniforms:Bt([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var Mc={r:0,b:0,g:0},ar=new Mn,Yv=new nt;function $v(n,e,t,i,r,s,o){let a=new Ke(0),c=s===!0?0:1,l,u,h=null,p=0,d=null;function g(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?t:e).get(_)),_}function x(S){let _=!1,E=g(S);E===null?f(a,c):E&&E.isColor&&(f(E,1),_=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,_){let E=g(_);E&&(E.isCubeTexture||E.mapping===Uo)?(u===void 0&&(u=new At(new Pn(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:or(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ar.copy(_.backgroundRotation),ar.x*=-1,ar.y*=-1,ar.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Yv.makeRotationFromEuler(ar)),u.material.toneMapped=Ze.getTransfer(E.colorSpace)!==et,(h!==E||p!==E.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=E,p=E.version,d=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new At(new Jn(2,2),new Sn({name:"BackgroundMaterial",uniforms:or(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(E.colorSpace)!==et,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||p!==E.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=E,p=E.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function f(S,_){S.getRGB(Mc,vh(n)),i.buffers.color.setClear(Mc.r,Mc.g,Mc.b,_,o)}function T(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,_=1){a.set(S),c=_,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,f(a,c)},render:x,addToRenderList:m,dispose:T}}function Kv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=p(null),s=r,o=!1;function a(y,w,z,B,V){let Y=!1,G=h(B,z,w);s!==G&&(s=G,l(s.object)),Y=d(y,B,z,V),Y&&g(y,B,z,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,_(y,w,z,B),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function u(y){return n.deleteVertexArray(y)}function h(y,w,z){let B=z.wireframe===!0,V=i[y.id];V===void 0&&(V={},i[y.id]=V);let Y=V[w.id];Y===void 0&&(Y={},V[w.id]=Y);let G=Y[B];return G===void 0&&(G=p(c()),Y[B]=G),G}function p(y){let w=[],z=[],B=[];for(let V=0;V<t;V++)w[V]=0,z[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:z,attributeDivisors:B,object:y,attributes:{},index:null}}function d(y,w,z,B){let V=s.attributes,Y=w.attributes,G=0,Q=z.getAttributes();for(let k in Q)if(Q[k].location>=0){let pe=V[k],W=Y[k];if(W===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(W=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(W=y.instanceColor)),pe===void 0||pe.attribute!==W||W&&pe.data!==W.data)return!0;G++}return s.attributesNum!==G||s.index!==B}function g(y,w,z,B){let V={},Y=w.attributes,G=0,Q=z.getAttributes();for(let k in Q)if(Q[k].location>=0){let pe=Y[k];pe===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(pe=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(pe=y.instanceColor));let W={};W.attribute=pe,pe&&pe.data&&(W.data=pe.data),V[k]=W,G++}s.attributes=V,s.attributesNum=G,s.index=B}function x(){let y=s.newAttributes;for(let w=0,z=y.length;w<z;w++)y[w]=0}function m(y){f(y,0)}function f(y,w){let z=s.newAttributes,B=s.enabledAttributes,V=s.attributeDivisors;z[y]=1,B[y]===0&&(n.enableVertexAttribArray(y),B[y]=1),V[y]!==w&&(n.vertexAttribDivisor(y,w),V[y]=w)}function T(){let y=s.newAttributes,w=s.enabledAttributes;for(let z=0,B=w.length;z<B;z++)w[z]!==y[z]&&(n.disableVertexAttribArray(z),w[z]=0)}function S(y,w,z,B,V,Y,G){G===!0?n.vertexAttribIPointer(y,w,z,V,Y):n.vertexAttribPointer(y,w,z,B,V,Y)}function _(y,w,z,B){x();let V=B.attributes,Y=z.getAttributes(),G=w.defaultAttributeValues;for(let Q in Y){let k=Y[Q];if(k.location>=0){let oe=V[Q];if(oe===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(oe=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(oe=y.instanceColor)),oe!==void 0){let pe=oe.normalized,W=oe.itemSize,ne=e.get(oe);if(ne===void 0)continue;let Se=ne.buffer,Fe=ne.type,K=ne.bytesPerElement,ae=Fe===n.INT||Fe===n.UNSIGNED_INT||oe.gpuType===Gl;if(oe.isInterleavedBufferAttribute){let ue=oe.data,we=ue.stride,be=oe.offset;if(ue.isInstancedInterleavedBuffer){for(let Ue=0;Ue<k.locationSize;Ue++)f(k.location+Ue,ue.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Ue=0;Ue<k.locationSize;Ue++)m(k.location+Ue);n.bindBuffer(n.ARRAY_BUFFER,Se);for(let Ue=0;Ue<k.locationSize;Ue++)S(k.location+Ue,W/k.locationSize,Fe,pe,we*K,(be+W/k.locationSize*Ue)*K,ae)}else{if(oe.isInstancedBufferAttribute){for(let ue=0;ue<k.locationSize;ue++)f(k.location+ue,oe.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ue=0;ue<k.locationSize;ue++)m(k.location+ue);n.bindBuffer(n.ARRAY_BUFFER,Se);for(let ue=0;ue<k.locationSize;ue++)S(k.location+ue,W/k.locationSize,Fe,pe,W*K,W/k.locationSize*ue*K,ae)}}else if(G!==void 0){let pe=G[Q];if(pe!==void 0)switch(pe.length){case 2:n.vertexAttrib2fv(k.location,pe);break;case 3:n.vertexAttrib3fv(k.location,pe);break;case 4:n.vertexAttrib4fv(k.location,pe);break;default:n.vertexAttrib1fv(k.location,pe)}}}}T()}function E(){I();for(let y in i){let w=i[y];for(let z in w){let B=w[z];for(let V in B)u(B[V].object),delete B[V];delete w[z]}delete i[y]}}function C(y){if(i[y.id]===void 0)return;let w=i[y.id];for(let z in w){let B=w[z];for(let V in B)u(B[V].object),delete B[V];delete w[z]}delete i[y.id]}function R(y){for(let w in i){let z=i[w];if(z[y.id]===void 0)continue;let B=z[y.id];for(let V in B)u(B[V].object),delete B[V];delete z[y.id]}}function I(){M(),o=!0,s!==r&&(s=r,l(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:I,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:T}}function Zv(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,i,1)}function c(l,u,h,p){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],p[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,p,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*p[x];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Jv(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==dn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let I=R===ns&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==bn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Tn&&!I)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:T,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:E,maxSamples:C}}function jv(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Rn,a=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let d=h.length!==0||p||i!==0||r;return r=p,i=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,p){t=u(h,p,0)},this.setState=function(h,p,d){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,f=n.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{let T=s?0:i,S=T*4,_=f.clippingState||null;c.value=_,_=u(g,p,S,d);for(let E=0;E!==S;++E)_[E]=t[E];f.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,p,d,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let f=d+x*4,T=p.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,_=d;S!==x;++S,_+=4)o.copy(h[S]).applyMatrix4(T,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Qv(n){let e=new WeakMap;function t(o,a){return a===es?o.mapping=rr:a===zl&&(o.mapping=sr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===es||a===zl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ml(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var as=4,ym=[.125,.215,.35,.446,.526,.582],ur=20,Ah=new Po,vm=new Ke,Eh=null,wh=0,Ch=0,Rh=!1,cr=(1+Math.sqrt(5))/2,os=1/cr,Mm=[new L(-cr,os,0),new L(cr,os,0),new L(-os,0,cr),new L(os,0,cr),new L(0,cr,-os),new L(0,cr,os),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],eM=new L,Tc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=eM}=s;Eh=this._renderer.getRenderTarget(),wh=this._renderer.getActiveCubeFace(),Ch=this._renderer.getActiveMipmapLevel(),Rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Eh,wh,Ch),this._renderer.xr.enabled=Rh,e.scissorTest=!1,Sc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===rr||e.mapping===sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Eh=this._renderer.getRenderTarget(),wh=this._renderer.getActiveCubeFace(),Ch=this._renderer.getActiveMipmapLevel(),Rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:ns,format:dn,colorSpace:Ji,depthBuffer:!1},r=Sm(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sm(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tM(s)),this._blurMaterial=nM(s,e,t)}return r}_compileMaterial(e){let t=new At(this._lodPlanes[0],e);this._renderer.compile(t,Ah)}_sceneToCubeUV(e,t,i,r,s){let c=new Ft(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,d=h.toneMapping;h.getClearColor(vm),h.toneMapping=Qn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let x=new Qi({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),m=new At(new Pn,x),f=!1,T=e.background;T?T.isColor&&(x.color.copy(T),e.background=null,f=!0):(x.color.copy(vm),f=!0);for(let S=0;S<6;S++){let _=S%3;_===0?(c.up.set(0,l[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[S],s.y,s.z)):_===1?(c.up.set(0,0,l[S]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[S],s.z)):(c.up.set(0,l[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[S]));let E=this._cubeSize;Sc(r,_*E,S>2?E:0,E,E),h.setRenderTarget(r),f&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=p,e.background=T}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===rr||e.mapping===sr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bm());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new At(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Sc(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Ah)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Mm[(r-s-1)%Mm.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new At(this._lodPlanes[r],l),p=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*ur-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):ur;m>ur&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ur}`);let f=[],T=0;for(let R=0;R<ur;++R){let I=R/x,M=Math.exp(-I*I/2);f.push(M),R===0?T+=M:R<m&&(T+=2*M)}for(let R=0;R<f.length;R++)f[R]=f[R]/T;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:S}=this;p.dTheta.value=g,p.mipInt.value=S-i;let _=this._sizeLods[r],E=3*_*(r>S-as?r-S+as:0),C=4*(this._cubeSize-_);Sc(t,E,C,3*_,2*_),c.setRenderTarget(t),c.render(h,Ah)}};function tM(n){let e=[],t=[],i=[],r=n,s=n-as+1+ym.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-as?c=ym[o-n+as-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,p=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,m=2,f=1,T=new Float32Array(x*g*d),S=new Float32Array(m*g*d),_=new Float32Array(f*g*d);for(let C=0;C<d;C++){let R=C%3*2/3-1,I=C>2?0:-1,M=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];T.set(M,x*g*C),S.set(p,m*g*C);let y=[C,C,C,C,C,C];_.set(y,f*g*C)}let E=new nn;E.setAttribute("position",new qt(T,x)),E.setAttribute("uv",new qt(S,m)),E.setAttribute("faceIndex",new qt(_,f)),e.push(E),r>as&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Sm(n,e,t){let i=new In(n,e,t);return i.texture.mapping=Uo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Sc(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function nM(n,e,t){let i=new Float32Array(ur),r=new L(0,1,0);return new Sn({name:"SphericalGaussianBlur",defines:{n:ur,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Vh(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function bm(){return new Sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vh(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Tm(){return new Sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Vh(){return`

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
	`}function iM(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===es||c===zl,u=c===rr||c===sr;if(l||u){let h=e.get(a),p=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Tc(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new Tc(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function rM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ji("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function sM(n,e,t,i){let r={},s=new WeakMap;function o(h){let p=h.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete r[p.id];let d=s.get(p);d&&(e.remove(d),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(h,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,t.memory.geometries++),p}function c(h){let p=h.attributes;for(let d in p)e.update(p[d],n.ARRAY_BUFFER)}function l(h){let p=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let T=d.array;x=d.version;for(let S=0,_=T.length;S<_;S+=3){let E=T[S+0],C=T[S+1],R=T[S+2];p.push(E,C,C,R,R,E)}}else if(g!==void 0){let T=g.array;x=g.version;for(let S=0,_=T.length/3-1;S<_;S+=3){let E=S+0,C=S+1,R=S+2;p.push(E,C,C,R,R,E)}}else return;let m=new(yh(p)?co:lo)(p,1);m.version=x;let f=s.get(h);f&&e.remove(f),s.set(h,m)}function u(h){let p=s.get(h);if(p){let d=h.index;d!==null&&p.version<d.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function oM(n,e,t){let i;function r(p){i=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function c(p,d){n.drawElements(i,d,s,p*o),t.update(d,i,1)}function l(p,d,g){g!==0&&(n.drawElementsInstanced(i,d,s,p*o,g),t.update(d,i,g))}function u(p,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,p,0,g);let m=0;for(let f=0;f<g;f++)m+=d[f];t.update(m,i,1)}function h(p,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)l(p[f]/o,d[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,p,0,x,0,g);let f=0;for(let T=0;T<g;T++)f+=d[T]*x[T];t.update(f,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function aM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function lM(n,e,t){let i=new WeakMap,r=new xt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,p=i.get(a);if(p===void 0||p.count!==h){let M=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",M)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let _=a.attributes.position.count*S,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let C=new Float32Array(_*E*4*h),R=new oo(C,_,E,h);R.type=Tn,R.needsUpdate=!0;let I=S*4;for(let y=0;y<h;y++){let w=m[y],z=f[y],B=T[y],V=_*E*4*y;for(let Y=0;Y<w.count;Y++){let G=Y*I;d===!0&&(r.fromBufferAttribute(w,Y),C[V+G+0]=r.x,C[V+G+1]=r.y,C[V+G+2]=r.z,C[V+G+3]=0),g===!0&&(r.fromBufferAttribute(z,Y),C[V+G+4]=r.x,C[V+G+5]=r.y,C[V+G+6]=r.z,C[V+G+7]=0),x===!0&&(r.fromBufferAttribute(B,Y),C[V+G+8]=r.x,C[V+G+9]=r.y,C[V+G+10]=r.z,C[V+G+11]=B.itemSize===4?r.w:1)}}p={count:h,texture:R,size:new ge(_,E)},i.set(a,p),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:s}}function cM(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==l&&(p.update(),r.set(p,l))}return h}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var Hm=new kt,Am=new go(1,1),Wm=new oo,Xm=new dl,qm=new ho,Em=[],wm=[],Cm=new Float32Array(16),Rm=new Float32Array(9),Im=new Float32Array(4);function cs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Em[r];if(s===void 0&&(s=new Float32Array(r),Em[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Et(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function wc(n,e){let t=wm[e];t===void 0&&(t=new Int32Array(e),wm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function uM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function hM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2fv(this.addr,e),wt(t,e)}}function fM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;n.uniform3fv(this.addr,e),wt(t,e)}}function dM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4fv(this.addr,e),wt(t,e)}}function pM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;Im.set(i),n.uniformMatrix2fv(this.addr,!1,Im),wt(t,i)}}function mM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;Rm.set(i),n.uniformMatrix3fv(this.addr,!1,Rm),wt(t,i)}}function gM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,i))return;Cm.set(i),n.uniformMatrix4fv(this.addr,!1,Cm),wt(t,i)}}function xM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function _M(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2iv(this.addr,e),wt(t,e)}}function yM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3iv(this.addr,e),wt(t,e)}}function vM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4iv(this.addr,e),wt(t,e)}}function MM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function SM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2uiv(this.addr,e),wt(t,e)}}function bM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3uiv(this.addr,e),wt(t,e)}}function TM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4uiv(this.addr,e),wt(t,e)}}function AM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Am.compareFunction=xh,s=Am):s=Hm,t.setTexture2D(e||s,r)}function EM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Xm,r)}function wM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||qm,r)}function CM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Wm,r)}function RM(n){switch(n){case 5126:return uM;case 35664:return hM;case 35665:return fM;case 35666:return dM;case 35674:return pM;case 35675:return mM;case 35676:return gM;case 5124:case 35670:return xM;case 35667:case 35671:return _M;case 35668:case 35672:return yM;case 35669:case 35673:return vM;case 5125:return MM;case 36294:return SM;case 36295:return bM;case 36296:return TM;case 35678:case 36198:case 36298:case 36306:case 35682:return AM;case 35679:case 36299:case 36307:return EM;case 35680:case 36300:case 36308:case 36293:return wM;case 36289:case 36303:case 36311:case 36292:return CM}}function IM(n,e){n.uniform1fv(this.addr,e)}function PM(n,e){let t=cs(e,this.size,2);n.uniform2fv(this.addr,t)}function DM(n,e){let t=cs(e,this.size,3);n.uniform3fv(this.addr,t)}function LM(n,e){let t=cs(e,this.size,4);n.uniform4fv(this.addr,t)}function UM(n,e){let t=cs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function NM(n,e){let t=cs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function FM(n,e){let t=cs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function OM(n,e){n.uniform1iv(this.addr,e)}function BM(n,e){n.uniform2iv(this.addr,e)}function VM(n,e){n.uniform3iv(this.addr,e)}function zM(n,e){n.uniform4iv(this.addr,e)}function kM(n,e){n.uniform1uiv(this.addr,e)}function GM(n,e){n.uniform2uiv(this.addr,e)}function HM(n,e){n.uniform3uiv(this.addr,e)}function WM(n,e){n.uniform4uiv(this.addr,e)}function XM(n,e,t){let i=this.cache,r=e.length,s=wc(t,r);Et(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Hm,s[o])}function qM(n,e,t){let i=this.cache,r=e.length,s=wc(t,r);Et(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Xm,s[o])}function YM(n,e,t){let i=this.cache,r=e.length,s=wc(t,r);Et(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||qm,s[o])}function $M(n,e,t){let i=this.cache,r=e.length,s=wc(t,r);Et(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Wm,s[o])}function KM(n){switch(n){case 5126:return IM;case 35664:return PM;case 35665:return DM;case 35666:return LM;case 35674:return UM;case 35675:return NM;case 35676:return FM;case 5124:case 35670:return OM;case 35667:case 35671:return BM;case 35668:case 35672:return VM;case 35669:case 35673:return zM;case 5125:return kM;case 36294:return GM;case 36295:return HM;case 36296:return WM;case 35678:case 36198:case 36298:case 36306:case 35682:return XM;case 35679:case 36299:case 36307:return qM;case 35680:case 36300:case 36308:case 36293:return YM;case 36289:case 36303:case 36311:case 36292:return $M}}var Ph=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=RM(t.type)}},Dh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=KM(t.type)}},Lh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Ih=/(\w+)(\])?(\[|\.)?/g;function Pm(n,e){n.seq.push(e),n.map[e.id]=e}function ZM(n,e,t){let i=n.name,r=i.length;for(Ih.lastIndex=0;;){let s=Ih.exec(i),o=Ih.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Pm(t,l===void 0?new Ph(a,n,e):new Dh(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Lh(a),Pm(t,h)),t=h}}}var ls=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);ZM(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Dm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var JM=37297,jM=0;function QM(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Lm=new We;function eS(n){Ze._getMatrix(Lm,Ze.workingColorSpace,n);let e=`mat3( ${Lm.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(n)){case io:return[e,"LinearTransferOETF"];case et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Um(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+QM(n.getShaderSource(e),a)}else return s}function tS(n,e){let t=eS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function nS(n,e){let t;switch(e){case qp:t="Linear";break;case Yp:t="Reinhard";break;case $p:t="Cineon";break;case Kp:t="ACESFilmic";break;case Jp:t="AgX";break;case jp:t="Neutral";break;case Zp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bc=new L;function iS(){Ze.getLuminanceCoefficients(bc);let n=bc.x.toFixed(4),e=bc.y.toFixed(4),t=bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function sS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function oS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ko(n){return n!==""}function Nm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var aS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uh(n){return n.replace(aS,cS)}var lS=new Map;function cS(n,e){let t=qe[e];if(t===void 0){let i=lS.get(e);if(i!==void 0)t=qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Uh(t)}var uS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Om(n){return n.replace(uS,hS)}function hS(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Bm(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function fS(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ih?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ap?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Dn&&(e="SHADOWMAP_TYPE_VSM"),e}function dS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case rr:case sr:e="ENVMAP_TYPE_CUBE";break;case Uo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function pS(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case sr:e="ENVMAP_MODE_REFRACTION";break}return e}function mS(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ah:e="ENVMAP_BLENDING_MULTIPLY";break;case Wp:e="ENVMAP_BLENDING_MIX";break;case Xp:e="ENVMAP_BLENDING_ADD";break}return e}function gS(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function xS(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=fS(t),l=dS(t),u=pS(t),h=mS(t),p=gS(t),d=rS(t),g=sS(s),x=r.createProgram(),m,f,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ko).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ko).join(`
`),f.length>0&&(f+=`
`)):(m=[Bm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),f=[Bm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?qe.tonemapping_pars_fragment:"",t.toneMapping!==Qn?nS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,tS("linearToOutputTexel",t.outputColorSpace),iS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ko).join(`
`)),o=Uh(o),o=Nm(o,t),o=Fm(o,t),a=Uh(a),a=Nm(a,t),a=Fm(a,t),o=Om(o),a=Om(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=T+m+o,_=T+f+a,E=Dm(r,r.VERTEX_SHADER,S),C=Dm(r,r.FRAGMENT_SHADER,_);r.attachShader(x,E),r.attachShader(x,C),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function R(w){if(n.debug.checkShaderErrors){let z=r.getProgramInfoLog(x)||"",B=r.getShaderInfoLog(E)||"",V=r.getShaderInfoLog(C)||"",Y=z.trim(),G=B.trim(),Q=V.trim(),k=!0,oe=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,E,C);else{let pe=Um(r,E,"vertex"),W=Um(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+Y+`
`+pe+`
`+W)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(G===""||Q==="")&&(oe=!1);oe&&(w.diagnostics={runnable:k,programLog:Y,vertexShader:{log:G,prefix:m},fragmentShader:{log:Q,prefix:f}})}r.deleteShader(E),r.deleteShader(C),I=new ls(r,x),M=oS(r,x)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(x,JM)),y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=C,this}var _S=0,Nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Fh(e),t.set(e,i)),i}},Fh=class{constructor(e){this.id=_S++,this.code=e,this.usedTimes=0}};function yS(n,e,t,i,r,s,o){let a=new qr,c=new Nh,l=new Set,u=[],h=r.logarithmicDepthBuffer,p=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,y,w,z,B){let V=z.fog,Y=B.geometry,G=M.isMeshStandardMaterial?z.environment:null,Q=(M.isMeshStandardMaterial?t:e).get(M.envMap||G),k=Q&&Q.mapping===Uo?Q.image.height:null,oe=g[M.type];M.precision!==null&&(d=r.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let pe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,W=pe!==void 0?pe.length:0,ne=0;Y.morphAttributes.position!==void 0&&(ne=1),Y.morphAttributes.normal!==void 0&&(ne=2),Y.morphAttributes.color!==void 0&&(ne=3);let Se,Fe,K,ae;if(oe){let Qe=Un[oe];Se=Qe.vertexShader,Fe=Qe.fragmentShader}else Se=M.vertexShader,Fe=M.fragmentShader,c.update(M),K=c.getVertexShaderID(M),ae=c.getFragmentShaderID(M);let ue=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),be=B.isInstancedMesh===!0,Ue=B.isBatchedMesh===!0,je=!!M.map,Le=!!M.matcap,P=!!Q,te=!!M.aoMap,J=!!M.lightMap,ie=!!M.bumpMap,N=!!M.normalMap,j=!!M.displacementMap,q=!!M.emissiveMap,re=!!M.metalnessMap,Ve=!!M.roughnessMap,Oe=M.anisotropy>0,A=M.clearcoat>0,v=M.dispersion>0,O=M.iridescence>0,$=M.sheen>0,se=M.transmission>0,Z=Oe&&!!M.anisotropyMap,Pe=A&&!!M.clearcoatMap,de=A&&!!M.clearcoatNormalMap,Ce=A&&!!M.clearcoatRoughnessMap,Re=O&&!!M.iridescenceMap,le=O&&!!M.iridescenceThicknessMap,ve=$&&!!M.sheenColorMap,ke=$&&!!M.sheenRoughnessMap,De=!!M.specularMap,_e=!!M.specularColorMap,Xe=!!M.specularIntensityMap,D=se&&!!M.transmissionMap,fe=se&&!!M.thicknessMap,me=!!M.gradientMap,Ae=!!M.alphaMap,ce=M.alphaTest>0,ee=!!M.alphaHash,Ie=!!M.extensions,He=Qn;M.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(He=n.toneMapping);let rt={shaderID:oe,shaderType:M.type,shaderName:M.name,vertexShader:Se,fragmentShader:Fe,defines:M.defines,customVertexShaderID:K,customFragmentShaderID:ae,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Ue,batchingColor:Ue&&B._colorsTexture!==null,instancing:be,instancingColor:be&&B.instanceColor!==null,instancingMorph:be&&B.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ue===null?n.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Ji,alphaToCoverage:!!M.alphaToCoverage,map:je,matcap:Le,envMap:P,envMapMode:P&&Q.mapping,envMapCubeUVHeight:k,aoMap:te,lightMap:J,bumpMap:ie,normalMap:N,displacementMap:p&&j,emissiveMap:q,normalMapObjectSpace:N&&M.normalMapType===nm,normalMapTangentSpace:N&&M.normalMapType===gh,metalnessMap:re,roughnessMap:Ve,anisotropy:Oe,anisotropyMap:Z,clearcoat:A,clearcoatMap:Pe,clearcoatNormalMap:de,clearcoatRoughnessMap:Ce,dispersion:v,iridescence:O,iridescenceMap:Re,iridescenceThicknessMap:le,sheen:$,sheenColorMap:ve,sheenRoughnessMap:ke,specularMap:De,specularColorMap:_e,specularIntensityMap:Xe,transmission:se,transmissionMap:D,thicknessMap:fe,gradientMap:me,opaque:M.transparent===!1&&M.blending===Ki&&M.alphaToCoverage===!1,alphaMap:Ae,alphaTest:ce,alphaHash:ee,combine:M.combine,mapUv:je&&x(M.map.channel),aoMapUv:te&&x(M.aoMap.channel),lightMapUv:J&&x(M.lightMap.channel),bumpMapUv:ie&&x(M.bumpMap.channel),normalMapUv:N&&x(M.normalMap.channel),displacementMapUv:j&&x(M.displacementMap.channel),emissiveMapUv:q&&x(M.emissiveMap.channel),metalnessMapUv:re&&x(M.metalnessMap.channel),roughnessMapUv:Ve&&x(M.roughnessMap.channel),anisotropyMapUv:Z&&x(M.anisotropyMap.channel),clearcoatMapUv:Pe&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:de&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:le&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:ke&&x(M.sheenRoughnessMap.channel),specularMapUv:De&&x(M.specularMap.channel),specularColorMapUv:_e&&x(M.specularColorMap.channel),specularIntensityMapUv:Xe&&x(M.specularIntensityMap.channel),transmissionMapUv:D&&x(M.transmissionMap.channel),thicknessMapUv:fe&&x(M.thicknessMap.channel),alphaMapUv:Ae&&x(M.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(N||Oe),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Y.attributes.uv&&(je||Ae),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:we,skinning:B.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:ne,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:He,decodeVideoTexture:je&&M.map.isVideoTexture===!0&&Ze.getTransfer(M.map.colorSpace)===et,decodeVideoTextureEmissive:q&&M.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(M.emissiveMap.colorSpace)===et,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ln,flipSided:M.side===Gt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ie&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&M.extensions.multiDraw===!0||Ue)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return rt.vertexUv1s=l.has(1),rt.vertexUv2s=l.has(2),rt.vertexUv3s=l.has(3),l.clear(),rt}function f(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let w in M.defines)y.push(w),y.push(M.defines[w]);return M.isRawShaderMaterial===!1&&(T(y,M),S(y,M),y.push(n.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function T(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function S(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let y=g[M.type],w;if(y){let z=Un[y];w=dm.clone(z.uniforms)}else w=M.uniforms;return w}function E(M,y){let w;for(let z=0,B=u.length;z<B;z++){let V=u[z];if(V.cacheKey===y){w=V,++w.usedTimes;break}}return w===void 0&&(w=new xS(n,y,M,s),u.push(w)),w}function C(M){if(--M.usedTimes===0){let y=u.indexOf(M);u[y]=u[u.length-1],u.pop(),M.destroy()}}function R(M){c.remove(M)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:E,releaseProgram:C,releaseShaderCache:R,programs:u,dispose:I}}function vS(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function MS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Vm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function zm(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,p,d,g,x,m){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:p,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},n[e]=f):(f.id=h.id,f.object=h,f.geometry=p,f.material=d,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=x,f.group=m),e++,f}function a(h,p,d,g,x,m){let f=o(h,p,d,g,x,m);d.transmission>0?i.push(f):d.transparent===!0?r.push(f):t.push(f)}function c(h,p,d,g,x,m){let f=o(h,p,d,g,x,m);d.transmission>0?i.unshift(f):d.transparent===!0?r.unshift(f):t.unshift(f)}function l(h,p){t.length>1&&t.sort(h||MS),i.length>1&&i.sort(p||Vm),r.length>1&&r.sort(p||Vm)}function u(){for(let h=e,p=n.length;h<p;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function SS(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new zm,n.set(i,[o])):r>=s.length?(o=new zm,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function bS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ke};break;case"SpotLight":t={position:new L,direction:new L,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function TS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var AS=0;function ES(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function wS(n){let e=new bS,t=TS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);let r=new L,s=new nt,o=new nt;function a(l){let u=0,h=0,p=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let d=0,g=0,x=0,m=0,f=0,T=0,S=0,_=0,E=0,C=0,R=0;l.sort(ES);for(let M=0,y=l.length;M<y;M++){let w=l[M],z=w.color,B=w.intensity,V=w.distance,Y=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=z.r*B,h+=z.g*B,p+=z.b*B;else if(w.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(w.sh.coefficients[G],B);R++}else if(w.isDirectionalLight){let G=e.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let Q=w.shadow,k=t.get(w);k.shadowIntensity=Q.intensity,k.shadowBias=Q.bias,k.shadowNormalBias=Q.normalBias,k.shadowRadius=Q.radius,k.shadowMapSize=Q.mapSize,i.directionalShadow[d]=k,i.directionalShadowMap[d]=Y,i.directionalShadowMatrix[d]=w.shadow.matrix,T++}i.directional[d]=G,d++}else if(w.isSpotLight){let G=e.get(w);G.position.setFromMatrixPosition(w.matrixWorld),G.color.copy(z).multiplyScalar(B),G.distance=V,G.coneCos=Math.cos(w.angle),G.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),G.decay=w.decay,i.spot[x]=G;let Q=w.shadow;if(w.map&&(i.spotLightMap[E]=w.map,E++,Q.updateMatrices(w),w.castShadow&&C++),i.spotLightMatrix[x]=Q.matrix,w.castShadow){let k=t.get(w);k.shadowIntensity=Q.intensity,k.shadowBias=Q.bias,k.shadowNormalBias=Q.normalBias,k.shadowRadius=Q.radius,k.shadowMapSize=Q.mapSize,i.spotShadow[x]=k,i.spotShadowMap[x]=Y,_++}x++}else if(w.isRectAreaLight){let G=e.get(w);G.color.copy(z).multiplyScalar(B),G.halfWidth.set(w.width*.5,0,0),G.halfHeight.set(0,w.height*.5,0),i.rectArea[m]=G,m++}else if(w.isPointLight){let G=e.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),G.distance=w.distance,G.decay=w.decay,w.castShadow){let Q=w.shadow,k=t.get(w);k.shadowIntensity=Q.intensity,k.shadowBias=Q.bias,k.shadowNormalBias=Q.normalBias,k.shadowRadius=Q.radius,k.shadowMapSize=Q.mapSize,k.shadowCameraNear=Q.camera.near,k.shadowCameraFar=Q.camera.far,i.pointShadow[g]=k,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=w.shadow.matrix,S++}i.point[g]=G,g++}else if(w.isHemisphereLight){let G=e.get(w);G.skyColor.copy(w.color).multiplyScalar(B),G.groundColor.copy(w.groundColor).multiplyScalar(B),i.hemi[f]=G,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=p;let I=i.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==f||I.numDirectionalShadows!==T||I.numPointShadows!==S||I.numSpotShadows!==_||I.numSpotMaps!==E||I.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=_+E-C,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,I.directionalLength=d,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=f,I.numDirectionalShadows=T,I.numPointShadows=S,I.numSpotShadows=_,I.numSpotMaps=E,I.numLightProbes=R,i.version=AS++)}function c(l,u){let h=0,p=0,d=0,g=0,x=0,m=u.matrixWorldInverse;for(let f=0,T=l.length;f<T;f++){let S=l[f];if(S.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),h++}else if(S.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),d++}else if(S.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(S.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let _=i.point[p];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),p++}else if(S.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function km(n){let e=new wS(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function CS(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new km(n),e.set(r,[a])):s>=o.length?(a=new km(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var RS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,IS=`uniform sampler2D shadow_pass;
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
}`;function PS(n,e,t){let i=new $r,r=new ge,s=new ge,o=new xt,a=new Ml({depthPacking:tm}),c=new Sl,l={},u=t.maxTextureSize,h={[$n]:Gt,[Gt]:$n,[Ln]:Ln},p=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:RS,fragmentShader:IS}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let g=new nn;g.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new At(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ih;let f=this.type;this.render=function(C,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let M=n.getRenderTarget(),y=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),z=n.state;z.setBlending(jn),z.buffers.depth.getReversed()?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let B=f!==Dn&&this.type===Dn,V=f===Dn&&this.type!==Dn;for(let Y=0,G=C.length;Y<G;Y++){let Q=C[Y],k=Q.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let oe=k.getFrameExtents();if(r.multiply(oe),s.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/oe.x),r.x=s.x*oe.x,k.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/oe.y),r.y=s.y*oe.y,k.mapSize.y=s.y)),k.map===null||B===!0||V===!0){let W=this.type!==Dn?{minFilter:Yt,magFilter:Yt}:{};k.map!==null&&k.map.dispose(),k.map=new In(r.x,r.y,W),k.map.texture.name=Q.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let pe=k.getViewportCount();for(let W=0;W<pe;W++){let ne=k.getViewport(W);o.set(s.x*ne.x,s.y*ne.y,s.x*ne.z,s.y*ne.w),z.viewport(o),k.updateMatrices(Q,W),i=k.getFrustum(),_(R,I,k.camera,Q,this.type)}k.isPointLightShadow!==!0&&this.type===Dn&&T(k,I),k.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(M,y,w)};function T(C,R){let I=e.update(x);p.defines.VSM_SAMPLES!==C.blurSamples&&(p.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new In(r.x,r.y)),p.uniforms.shadow_pass.value=C.map.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(R,null,I,p,x,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(R,null,I,d,x,null)}function S(C,R,I,M){let y=null,w=I.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(w!==void 0)y=w;else if(y=I.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let z=y.uuid,B=R.uuid,V=l[z];V===void 0&&(V={},l[z]=V);let Y=V[B];Y===void 0&&(Y=y.clone(),V[B]=Y,R.addEventListener("dispose",E)),y=Y}if(y.visible=R.visible,y.wireframe=R.wireframe,M===Dn?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:h[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let z=n.properties.get(y);z.light=I}return y}function _(C,R,I,M,y){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===Dn)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,C.matrixWorld);let B=e.update(C),V=C.material;if(Array.isArray(V)){let Y=B.groups;for(let G=0,Q=Y.length;G<Q;G++){let k=Y[G],oe=V[k.materialIndex];if(oe&&oe.visible){let pe=S(C,oe,M,y);C.onBeforeShadow(n,C,R,I,B,pe,k),n.renderBufferDirect(I,null,B,pe,C,k),C.onAfterShadow(n,C,R,I,B,pe,k)}}}else if(V.visible){let Y=S(C,V,M,y);C.onBeforeShadow(n,C,R,I,B,Y,null),n.renderBufferDirect(I,null,B,Y,C,null),C.onAfterShadow(n,C,R,I,B,Y,null)}}let z=C.children;for(let B=0,V=z.length;B<V;B++)_(z[B],R,I,M,y)}function E(C){C.target.removeEventListener("dispose",E);for(let I in l){let M=l[I],y=C.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var DS={[Ll]:Ul,[Nl]:Bl,[Fl]:Vl,[Zi]:Ol,[Ul]:Ll,[Bl]:Nl,[Vl]:Fl,[Ol]:Zi};function LS(n,e){function t(){let D=!1,fe=new xt,me=null,Ae=new xt(0,0,0,0);return{setMask:function(ce){me!==ce&&!D&&(n.colorMask(ce,ce,ce,ce),me=ce)},setLocked:function(ce){D=ce},setClear:function(ce,ee,Ie,He,rt){rt===!0&&(ce*=He,ee*=He,Ie*=He),fe.set(ce,ee,Ie,He),Ae.equals(fe)===!1&&(n.clearColor(ce,ee,Ie,He),Ae.copy(fe))},reset:function(){D=!1,me=null,Ae.set(-1,0,0,0)}}}function i(){let D=!1,fe=!1,me=null,Ae=null,ce=null;return{setReversed:function(ee){if(fe!==ee){let Ie=e.get("EXT_clip_control");ee?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),fe=ee;let He=ce;ce=null,this.setClear(He)}},getReversed:function(){return fe},setTest:function(ee){ee?ue(n.DEPTH_TEST):we(n.DEPTH_TEST)},setMask:function(ee){me!==ee&&!D&&(n.depthMask(ee),me=ee)},setFunc:function(ee){if(fe&&(ee=DS[ee]),Ae!==ee){switch(ee){case Ll:n.depthFunc(n.NEVER);break;case Ul:n.depthFunc(n.ALWAYS);break;case Nl:n.depthFunc(n.LESS);break;case Zi:n.depthFunc(n.LEQUAL);break;case Fl:n.depthFunc(n.EQUAL);break;case Ol:n.depthFunc(n.GEQUAL);break;case Bl:n.depthFunc(n.GREATER);break;case Vl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ae=ee}},setLocked:function(ee){D=ee},setClear:function(ee){ce!==ee&&(fe&&(ee=1-ee),n.clearDepth(ee),ce=ee)},reset:function(){D=!1,me=null,Ae=null,ce=null,fe=!1}}}function r(){let D=!1,fe=null,me=null,Ae=null,ce=null,ee=null,Ie=null,He=null,rt=null;return{setTest:function(Qe){D||(Qe?ue(n.STENCIL_TEST):we(n.STENCIL_TEST))},setMask:function(Qe){fe!==Qe&&!D&&(n.stencilMask(Qe),fe=Qe)},setFunc:function(Qe,Nn,An){(me!==Qe||Ae!==Nn||ce!==An)&&(n.stencilFunc(Qe,Nn,An),me=Qe,Ae=Nn,ce=An)},setOp:function(Qe,Nn,An){(ee!==Qe||Ie!==Nn||He!==An)&&(n.stencilOp(Qe,Nn,An),ee=Qe,Ie=Nn,He=An)},setLocked:function(Qe){D=Qe},setClear:function(Qe){rt!==Qe&&(n.clearStencil(Qe),rt=Qe)},reset:function(){D=!1,fe=null,me=null,Ae=null,ce=null,ee=null,Ie=null,He=null,rt=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,u={},h={},p=new WeakMap,d=[],g=null,x=!1,m=null,f=null,T=null,S=null,_=null,E=null,C=null,R=new Ke(0,0,0),I=0,M=!1,y=null,w=null,z=null,B=null,V=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Q=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(k)[1]),G=Q>=1):k.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),G=Q>=2);let oe=null,pe={},W=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),Se=new xt().fromArray(W),Fe=new xt().fromArray(ne);function K(D,fe,me,Ae){let ce=new Uint8Array(4),ee=n.createTexture();n.bindTexture(D,ee),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<me;Ie++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(fe,0,n.RGBA,1,1,Ae,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(fe+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return ee}let ae={};ae[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),ae[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ae[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(n.DEPTH_TEST),o.setFunc(Zi),ie(!1),N(nh),ue(n.CULL_FACE),te(jn);function ue(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function we(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function be(D,fe){return h[D]!==fe?(n.bindFramebuffer(D,fe),h[D]=fe,D===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=fe),D===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=fe),!0):!1}function Ue(D,fe){let me=d,Ae=!1;if(D){me=p.get(fe),me===void 0&&(me=[],p.set(fe,me));let ce=D.textures;if(me.length!==ce.length||me[0]!==n.COLOR_ATTACHMENT0){for(let ee=0,Ie=ce.length;ee<Ie;ee++)me[ee]=n.COLOR_ATTACHMENT0+ee;me.length=ce.length,Ae=!0}}else me[0]!==n.BACK&&(me[0]=n.BACK,Ae=!0);Ae&&n.drawBuffers(me)}function je(D){return g!==D?(n.useProgram(D),g=D,!0):!1}let Le={[yi]:n.FUNC_ADD,[wp]:n.FUNC_SUBTRACT,[Cp]:n.FUNC_REVERSE_SUBTRACT};Le[Rp]=n.MIN,Le[Ip]=n.MAX;let P={[Pp]:n.ZERO,[Dp]:n.ONE,[Lp]:n.SRC_COLOR,[sl]:n.SRC_ALPHA,[Vp]:n.SRC_ALPHA_SATURATE,[Op]:n.DST_COLOR,[Np]:n.DST_ALPHA,[Up]:n.ONE_MINUS_SRC_COLOR,[ol]:n.ONE_MINUS_SRC_ALPHA,[Bp]:n.ONE_MINUS_DST_COLOR,[Fp]:n.ONE_MINUS_DST_ALPHA,[zp]:n.CONSTANT_COLOR,[kp]:n.ONE_MINUS_CONSTANT_COLOR,[Gp]:n.CONSTANT_ALPHA,[Hp]:n.ONE_MINUS_CONSTANT_ALPHA};function te(D,fe,me,Ae,ce,ee,Ie,He,rt,Qe){if(D===jn){x===!0&&(we(n.BLEND),x=!1);return}if(x===!1&&(ue(n.BLEND),x=!0),D!==Ep){if(D!==m||Qe!==M){if((f!==yi||_!==yi)&&(n.blendEquation(n.FUNC_ADD),f=yi,_=yi),Qe)switch(D){case Ki:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rh:n.blendFunc(n.ONE,n.ONE);break;case sh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case oh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ki:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case sh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}T=null,S=null,E=null,C=null,R.set(0,0,0),I=0,m=D,M=Qe}return}ce=ce||fe,ee=ee||me,Ie=Ie||Ae,(fe!==f||ce!==_)&&(n.blendEquationSeparate(Le[fe],Le[ce]),f=fe,_=ce),(me!==T||Ae!==S||ee!==E||Ie!==C)&&(n.blendFuncSeparate(P[me],P[Ae],P[ee],P[Ie]),T=me,S=Ae,E=ee,C=Ie),(He.equals(R)===!1||rt!==I)&&(n.blendColor(He.r,He.g,He.b,rt),R.copy(He),I=rt),m=D,M=!1}function J(D,fe){D.side===Ln?we(n.CULL_FACE):ue(n.CULL_FACE);let me=D.side===Gt;fe&&(me=!me),ie(me),D.blending===Ki&&D.transparent===!1?te(jn):te(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);let Ae=D.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),q(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ue(n.SAMPLE_ALPHA_TO_COVERAGE):we(n.SAMPLE_ALPHA_TO_COVERAGE)}function ie(D){y!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),y=D)}function N(D){D!==bp?(ue(n.CULL_FACE),D!==w&&(D===nh?n.cullFace(n.BACK):D===Tp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):we(n.CULL_FACE),w=D}function j(D){D!==z&&(G&&n.lineWidth(D),z=D)}function q(D,fe,me){D?(ue(n.POLYGON_OFFSET_FILL),(B!==fe||V!==me)&&(n.polygonOffset(fe,me),B=fe,V=me)):we(n.POLYGON_OFFSET_FILL)}function re(D){D?ue(n.SCISSOR_TEST):we(n.SCISSOR_TEST)}function Ve(D){D===void 0&&(D=n.TEXTURE0+Y-1),oe!==D&&(n.activeTexture(D),oe=D)}function Oe(D,fe,me){me===void 0&&(oe===null?me=n.TEXTURE0+Y-1:me=oe);let Ae=pe[me];Ae===void 0&&(Ae={type:void 0,texture:void 0},pe[me]=Ae),(Ae.type!==D||Ae.texture!==fe)&&(oe!==me&&(n.activeTexture(me),oe=me),n.bindTexture(D,fe||ae[D]),Ae.type=D,Ae.texture=fe)}function A(){let D=pe[oe];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function O(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function se(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pe(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function de(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ce(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Re(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function le(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ve(D){Se.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Se.copy(D))}function ke(D){Fe.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Fe.copy(D))}function De(D,fe){let me=l.get(fe);me===void 0&&(me=new WeakMap,l.set(fe,me));let Ae=me.get(D);Ae===void 0&&(Ae=n.getUniformBlockIndex(fe,D.name),me.set(D,Ae))}function _e(D,fe){let Ae=l.get(fe).get(D);c.get(fe)!==Ae&&(n.uniformBlockBinding(fe,Ae,D.__bindingPointIndex),c.set(fe,Ae))}function Xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},oe=null,pe={},h={},p=new WeakMap,d=[],g=null,x=!1,m=null,f=null,T=null,S=null,_=null,E=null,C=null,R=new Ke(0,0,0),I=0,M=!1,y=null,w=null,z=null,B=null,V=null,Se.set(0,0,n.canvas.width,n.canvas.height),Fe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ue,disable:we,bindFramebuffer:be,drawBuffers:Ue,useProgram:je,setBlending:te,setMaterial:J,setFlipSided:ie,setCullFace:N,setLineWidth:j,setPolygonOffset:q,setScissorTest:re,activeTexture:Ve,bindTexture:Oe,unbindTexture:A,compressedTexImage2D:v,compressedTexImage3D:O,texImage2D:Re,texImage3D:le,updateUBOMapping:De,uniformBlockBinding:_e,texStorage2D:de,texStorage3D:Ce,texSubImage2D:$,texSubImage3D:se,compressedTexSubImage2D:Z,compressedTexSubImage3D:Pe,scissor:ve,viewport:ke,reset:Xe}}function US(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ge,u=new WeakMap,h,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,v){return d?new OffscreenCanvas(A,v):so("canvas")}function x(A,v,O){let $=1,se=Oe(A);if((se.width>O||se.height>O)&&($=O/Math.max(se.width,se.height)),$<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Z=Math.floor($*se.width),Pe=Math.floor($*se.height);h===void 0&&(h=g(Z,Pe));let de=v?g(Z,Pe):h;return de.width=Z,de.height=Pe,de.getContext("2d").drawImage(A,0,0,Z,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Z+"x"+Pe+")."),de}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){n.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(A,v,O,$,se=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Z=v;if(v===n.RED&&(O===n.FLOAT&&(Z=n.R32F),O===n.HALF_FLOAT&&(Z=n.R16F),O===n.UNSIGNED_BYTE&&(Z=n.R8)),v===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(Z=n.R8UI),O===n.UNSIGNED_SHORT&&(Z=n.R16UI),O===n.UNSIGNED_INT&&(Z=n.R32UI),O===n.BYTE&&(Z=n.R8I),O===n.SHORT&&(Z=n.R16I),O===n.INT&&(Z=n.R32I)),v===n.RG&&(O===n.FLOAT&&(Z=n.RG32F),O===n.HALF_FLOAT&&(Z=n.RG16F),O===n.UNSIGNED_BYTE&&(Z=n.RG8)),v===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(Z=n.RG8UI),O===n.UNSIGNED_SHORT&&(Z=n.RG16UI),O===n.UNSIGNED_INT&&(Z=n.RG32UI),O===n.BYTE&&(Z=n.RG8I),O===n.SHORT&&(Z=n.RG16I),O===n.INT&&(Z=n.RG32I)),v===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),O===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),O===n.UNSIGNED_INT&&(Z=n.RGB32UI),O===n.BYTE&&(Z=n.RGB8I),O===n.SHORT&&(Z=n.RGB16I),O===n.INT&&(Z=n.RGB32I)),v===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),O===n.UNSIGNED_INT&&(Z=n.RGBA32UI),O===n.BYTE&&(Z=n.RGBA8I),O===n.SHORT&&(Z=n.RGBA16I),O===n.INT&&(Z=n.RGBA32I)),v===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),v===n.RGBA){let Pe=se?io:Ze.getTransfer($);O===n.FLOAT&&(Z=n.RGBA32F),O===n.HALF_FLOAT&&(Z=n.RGBA16F),O===n.UNSIGNED_BYTE&&(Z=Pe===et?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(A,v){let O;return A?v===null||v===Ci||v===is?O=n.DEPTH24_STENCIL8:v===Tn?O=n.DEPTH32F_STENCIL8:v===ts&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ci||v===is?O=n.DEPTH_COMPONENT24:v===Tn?O=n.DEPTH_COMPONENT32F:v===ts&&(O=n.DEPTH_COMPONENT16),O}function E(A,v){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Yt&&A.minFilter!==vn?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function C(A){let v=A.target;v.removeEventListener("dispose",C),I(v),v.isVideoTexture&&u.delete(v)}function R(A){let v=A.target;v.removeEventListener("dispose",R),y(v)}function I(A){let v=i.get(A);if(v.__webglInit===void 0)return;let O=A.source,$=p.get(O);if($){let se=$[v.__cacheKey];se.usedTimes--,se.usedTimes===0&&M(A),Object.keys($).length===0&&p.delete(O)}i.remove(A)}function M(A){let v=i.get(A);n.deleteTexture(v.__webglTexture);let O=A.source,$=p.get(O);delete $[v.__cacheKey],o.memory.textures--}function y(A){let v=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(v.__webglFramebuffer[$]))for(let se=0;se<v.__webglFramebuffer[$].length;se++)n.deleteFramebuffer(v.__webglFramebuffer[$][se]);else n.deleteFramebuffer(v.__webglFramebuffer[$]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[$])}else{if(Array.isArray(v.__webglFramebuffer))for(let $=0;$<v.__webglFramebuffer.length;$++)n.deleteFramebuffer(v.__webglFramebuffer[$]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let $=0;$<v.__webglColorRenderbuffer.length;$++)v.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[$]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let O=A.textures;for(let $=0,se=O.length;$<se;$++){let Z=i.get(O[$]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(O[$])}i.remove(A)}let w=0;function z(){w=0}function B(){let A=w;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),w+=1,A}function V(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function Y(A,v){let O=i.get(A);if(A.isVideoTexture&&re(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){let $=A.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ae(O,A,v);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+v)}function G(A,v){let O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){ae(O,A,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+v)}function Q(A,v){let O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){ae(O,A,v);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+v)}function k(A,v){let O=i.get(A);if(A.version>0&&O.__version!==A.version){ue(O,A,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+v)}let oe={[al]:n.REPEAT,[_i]:n.CLAMP_TO_EDGE,[ll]:n.MIRRORED_REPEAT},pe={[Yt]:n.NEAREST,[Qp]:n.NEAREST_MIPMAP_NEAREST,[No]:n.NEAREST_MIPMAP_LINEAR,[vn]:n.LINEAR,[kl]:n.LINEAR_MIPMAP_NEAREST,[wi]:n.LINEAR_MIPMAP_LINEAR},W={[im]:n.NEVER,[cm]:n.ALWAYS,[rm]:n.LESS,[xh]:n.LEQUAL,[sm]:n.EQUAL,[lm]:n.GEQUAL,[om]:n.GREATER,[am]:n.NOTEQUAL};function ne(A,v){if(v.type===Tn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===vn||v.magFilter===kl||v.magFilter===No||v.magFilter===wi||v.minFilter===vn||v.minFilter===kl||v.minFilter===No||v.minFilter===wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,oe[v.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,oe[v.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,oe[v.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,pe[v.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,pe[v.minFilter]),v.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,W[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Yt||v.minFilter!==No&&v.minFilter!==wi||v.type===Tn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Se(A,v){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",C));let $=v.source,se=p.get($);se===void 0&&(se={},p.set($,se));let Z=V(v);if(Z!==A.__cacheKey){se[Z]===void 0&&(se[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),se[Z].usedTimes++;let Pe=se[A.__cacheKey];Pe!==void 0&&(se[A.__cacheKey].usedTimes--,Pe.usedTimes===0&&M(v)),A.__cacheKey=Z,A.__webglTexture=se[Z].texture}return O}function Fe(A,v,O){return Math.floor(Math.floor(A/O)/v)}function K(A,v,O,$){let Z=A.updateRanges;if(Z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,O,$,v.data);else{Z.sort((le,ve)=>le.start-ve.start);let Pe=0;for(let le=1;le<Z.length;le++){let ve=Z[Pe],ke=Z[le],De=ve.start+ve.count,_e=Fe(ke.start,v.width,4),Xe=Fe(ve.start,v.width,4);ke.start<=De+1&&_e===Xe&&Fe(ke.start+ke.count-1,v.width,4)===_e?ve.count=Math.max(ve.count,ke.start+ke.count-ve.start):(++Pe,Z[Pe]=ke)}Z.length=Pe+1;let de=n.getParameter(n.UNPACK_ROW_LENGTH),Ce=n.getParameter(n.UNPACK_SKIP_PIXELS),Re=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let le=0,ve=Z.length;le<ve;le++){let ke=Z[le],De=Math.floor(ke.start/4),_e=Math.ceil(ke.count/4),Xe=De%v.width,D=Math.floor(De/v.width),fe=_e,me=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Xe),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),t.texSubImage2D(n.TEXTURE_2D,0,Xe,D,fe,me,O,$,v.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,de),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ce),n.pixelStorei(n.UNPACK_SKIP_ROWS,Re)}}function ae(A,v,O){let $=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&($=n.TEXTURE_3D);let se=Se(A,v),Z=v.source;t.bindTexture($,A.__webglTexture,n.TEXTURE0+O);let Pe=i.get(Z);if(Z.version!==Pe.__version||se===!0){t.activeTexture(n.TEXTURE0+O);let de=Ze.getPrimaries(Ze.workingColorSpace),Ce=v.colorSpace===ei?null:Ze.getPrimaries(v.colorSpace),Re=v.colorSpace===ei||de===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let le=x(v.image,!1,r.maxTextureSize);le=Ve(v,le);let ve=s.convert(v.format,v.colorSpace),ke=s.convert(v.type),De=S(v.internalFormat,ve,ke,v.colorSpace,v.isVideoTexture);ne($,v);let _e,Xe=v.mipmaps,D=v.isVideoTexture!==!0,fe=Pe.__version===void 0||se===!0,me=Z.dataReady,Ae=E(v,le);if(v.isDepthTexture)De=_(v.format===rs,v.type),fe&&(D?t.texStorage2D(n.TEXTURE_2D,1,De,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,De,le.width,le.height,0,ve,ke,null));else if(v.isDataTexture)if(Xe.length>0){D&&fe&&t.texStorage2D(n.TEXTURE_2D,Ae,De,Xe[0].width,Xe[0].height);for(let ce=0,ee=Xe.length;ce<ee;ce++)_e=Xe[ce],D?me&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,_e.width,_e.height,ve,ke,_e.data):t.texImage2D(n.TEXTURE_2D,ce,De,_e.width,_e.height,0,ve,ke,_e.data);v.generateMipmaps=!1}else D?(fe&&t.texStorage2D(n.TEXTURE_2D,Ae,De,le.width,le.height),me&&K(v,le,ve,ke)):t.texImage2D(n.TEXTURE_2D,0,De,le.width,le.height,0,ve,ke,le.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){D&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,De,Xe[0].width,Xe[0].height,le.depth);for(let ce=0,ee=Xe.length;ce<ee;ce++)if(_e=Xe[ce],v.format!==dn)if(ve!==null)if(D){if(me)if(v.layerUpdates.size>0){let Ie=Th(_e.width,_e.height,v.format,v.type);for(let He of v.layerUpdates){let rt=_e.data.subarray(He*Ie/_e.data.BYTES_PER_ELEMENT,(He+1)*Ie/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,He,_e.width,_e.height,1,ve,rt)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,_e.width,_e.height,le.depth,ve,_e.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,De,_e.width,_e.height,le.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,_e.width,_e.height,le.depth,ve,ke,_e.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,De,_e.width,_e.height,le.depth,0,ve,ke,_e.data)}else{D&&fe&&t.texStorage2D(n.TEXTURE_2D,Ae,De,Xe[0].width,Xe[0].height);for(let ce=0,ee=Xe.length;ce<ee;ce++)_e=Xe[ce],v.format!==dn?ve!==null?D?me&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,_e.width,_e.height,ve,_e.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,De,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?me&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,_e.width,_e.height,ve,ke,_e.data):t.texImage2D(n.TEXTURE_2D,ce,De,_e.width,_e.height,0,ve,ke,_e.data)}else if(v.isDataArrayTexture)if(D){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,De,le.width,le.height,le.depth),me)if(v.layerUpdates.size>0){let ce=Th(le.width,le.height,v.format,v.type);for(let ee of v.layerUpdates){let Ie=le.data.subarray(ee*ce/le.data.BYTES_PER_ELEMENT,(ee+1)*ce/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,le.width,le.height,1,ve,ke,Ie)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,ve,ke,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,De,le.width,le.height,le.depth,0,ve,ke,le.data);else if(v.isData3DTexture)D?(fe&&t.texStorage3D(n.TEXTURE_3D,Ae,De,le.width,le.height,le.depth),me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,ve,ke,le.data)):t.texImage3D(n.TEXTURE_3D,0,De,le.width,le.height,le.depth,0,ve,ke,le.data);else if(v.isFramebufferTexture){if(fe)if(D)t.texStorage2D(n.TEXTURE_2D,Ae,De,le.width,le.height);else{let ce=le.width,ee=le.height;for(let Ie=0;Ie<Ae;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,De,ce,ee,0,ve,ke,null),ce>>=1,ee>>=1}}else if(Xe.length>0){if(D&&fe){let ce=Oe(Xe[0]);t.texStorage2D(n.TEXTURE_2D,Ae,De,ce.width,ce.height)}for(let ce=0,ee=Xe.length;ce<ee;ce++)_e=Xe[ce],D?me&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ve,ke,_e):t.texImage2D(n.TEXTURE_2D,ce,De,ve,ke,_e);v.generateMipmaps=!1}else if(D){if(fe){let ce=Oe(le);t.texStorage2D(n.TEXTURE_2D,Ae,De,ce.width,ce.height)}me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,ke,le)}else t.texImage2D(n.TEXTURE_2D,0,De,ve,ke,le);m(v)&&f($),Pe.__version=Z.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function ue(A,v,O){if(v.image.length!==6)return;let $=Se(A,v),se=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+O);let Z=i.get(se);if(se.version!==Z.__version||$===!0){t.activeTexture(n.TEXTURE0+O);let Pe=Ze.getPrimaries(Ze.workingColorSpace),de=v.colorSpace===ei?null:Ze.getPrimaries(v.colorSpace),Ce=v.colorSpace===ei||Pe===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Re=v.isCompressedTexture||v.image[0].isCompressedTexture,le=v.image[0]&&v.image[0].isDataTexture,ve=[];for(let ee=0;ee<6;ee++)!Re&&!le?ve[ee]=x(v.image[ee],!0,r.maxCubemapSize):ve[ee]=le?v.image[ee].image:v.image[ee],ve[ee]=Ve(v,ve[ee]);let ke=ve[0],De=s.convert(v.format,v.colorSpace),_e=s.convert(v.type),Xe=S(v.internalFormat,De,_e,v.colorSpace),D=v.isVideoTexture!==!0,fe=Z.__version===void 0||$===!0,me=se.dataReady,Ae=E(v,ke);ne(n.TEXTURE_CUBE_MAP,v);let ce;if(Re){D&&fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,Xe,ke.width,ke.height);for(let ee=0;ee<6;ee++){ce=ve[ee].mipmaps;for(let Ie=0;Ie<ce.length;Ie++){let He=ce[Ie];v.format!==dn?De!==null?D?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie,0,0,He.width,He.height,De,He.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie,Xe,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie,0,0,He.width,He.height,De,_e,He.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie,Xe,He.width,He.height,0,De,_e,He.data)}}}else{if(ce=v.mipmaps,D&&fe){ce.length>0&&Ae++;let ee=Oe(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,Xe,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(le){D?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ve[ee].width,ve[ee].height,De,_e,ve[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Xe,ve[ee].width,ve[ee].height,0,De,_e,ve[ee].data);for(let Ie=0;Ie<ce.length;Ie++){let rt=ce[Ie].image[ee].image;D?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie+1,0,0,rt.width,rt.height,De,_e,rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie+1,Xe,rt.width,rt.height,0,De,_e,rt.data)}}else{D?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,De,_e,ve[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Xe,De,_e,ve[ee]);for(let Ie=0;Ie<ce.length;Ie++){let He=ce[Ie];D?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie+1,0,0,De,_e,He.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ie+1,Xe,De,_e,He.image[ee])}}}m(v)&&f(n.TEXTURE_CUBE_MAP),Z.__version=se.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function we(A,v,O,$,se,Z){let Pe=s.convert(O.format,O.colorSpace),de=s.convert(O.type),Ce=S(O.internalFormat,Pe,de,O.colorSpace),Re=i.get(v),le=i.get(O);if(le.__renderTarget=v,!Re.__hasExternalTextures){let ve=Math.max(1,v.width>>Z),ke=Math.max(1,v.height>>Z);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,Z,Ce,ve,ke,v.depth,0,Pe,de,null):t.texImage2D(se,Z,Ce,ve,ke,0,Pe,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),q(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,se,le.__webglTexture,0,j(v)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,se,le.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function be(A,v,O){if(n.bindRenderbuffer(n.RENDERBUFFER,A),v.depthBuffer){let $=v.depthTexture,se=$&&$.isDepthTexture?$.type:null,Z=_(v.stencilBuffer,se),Pe=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=j(v);q(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de,Z,v.width,v.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,de,Z,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Z,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,A)}else{let $=v.textures;for(let se=0;se<$.length;se++){let Z=$[se],Pe=s.convert(Z.format,Z.colorSpace),de=s.convert(Z.type),Ce=S(Z.internalFormat,Pe,de,Z.colorSpace),Re=j(v);O&&q(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,Ce,v.width,v.height):q(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re,Ce,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ue(A,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(v.depthTexture);$.__renderTarget=v,(!$.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Y(v.depthTexture,0);let se=$.__webglTexture,Z=j(v);if(v.depthTexture.format===Wr)q(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0);else if(v.depthTexture.format===rs)q(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function je(A){let v=i.get(A),O=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let $=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),$){let se=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,$.removeEventListener("dispose",se)};$.addEventListener("dispose",se),v.__depthDisposeCallback=se}v.__boundDepthTexture=$}if(A.depthTexture&&!v.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let $=A.texture.mipmaps;$&&$.length>0?Ue(v.__webglFramebuffer[0],A):Ue(v.__webglFramebuffer,A)}else if(O){v.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[$]),v.__webglDepthbuffer[$]===void 0)v.__webglDepthbuffer[$]=n.createRenderbuffer(),be(v.__webglDepthbuffer[$],A,!1);else{let se=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=v.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,Z)}}else{let $=A.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),be(v.__webglDepthbuffer,A,!1);else{let se=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,Z)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Le(A,v,O){let $=i.get(A);v!==void 0&&we($.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&je(A)}function P(A){let v=A.texture,O=i.get(A),$=i.get(v);A.addEventListener("dispose",R);let se=A.textures,Z=A.isWebGLCubeRenderTarget===!0,Pe=se.length>1;if(Pe||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=v.version,o.memory.textures++),Z){O.__webglFramebuffer=[];for(let de=0;de<6;de++)if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer[de]=[];for(let Ce=0;Ce<v.mipmaps.length;Ce++)O.__webglFramebuffer[de][Ce]=n.createFramebuffer()}else O.__webglFramebuffer[de]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer=[];for(let de=0;de<v.mipmaps.length;de++)O.__webglFramebuffer[de]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let de=0,Ce=se.length;de<Ce;de++){let Re=i.get(se[de]);Re.__webglTexture===void 0&&(Re.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&q(A)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let de=0;de<se.length;de++){let Ce=se[de];O.__webglColorRenderbuffer[de]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[de]);let Re=s.convert(Ce.format,Ce.colorSpace),le=s.convert(Ce.type),ve=S(Ce.internalFormat,Re,le,Ce.colorSpace,A.isXRRenderTarget===!0),ke=j(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,ke,ve,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,O.__webglColorRenderbuffer[de])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),be(O.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),ne(n.TEXTURE_CUBE_MAP,v);for(let de=0;de<6;de++)if(v.mipmaps&&v.mipmaps.length>0)for(let Ce=0;Ce<v.mipmaps.length;Ce++)we(O.__webglFramebuffer[de][Ce],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ce);else we(O.__webglFramebuffer[de],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(v)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let de=0,Ce=se.length;de<Ce;de++){let Re=se[de],le=i.get(Re),ve=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ve=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,le.__webglTexture),ne(ve,Re),we(O.__webglFramebuffer,A,Re,n.COLOR_ATTACHMENT0+de,ve,0),m(Re)&&f(ve)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(de=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,$.__webglTexture),ne(de,v),v.mipmaps&&v.mipmaps.length>0)for(let Ce=0;Ce<v.mipmaps.length;Ce++)we(O.__webglFramebuffer[Ce],A,v,n.COLOR_ATTACHMENT0,de,Ce);else we(O.__webglFramebuffer,A,v,n.COLOR_ATTACHMENT0,de,0);m(v)&&f(de),t.unbindTexture()}A.depthBuffer&&je(A)}function te(A){let v=A.textures;for(let O=0,$=v.length;O<$;O++){let se=v[O];if(m(se)){let Z=T(A),Pe=i.get(se).__webglTexture;t.bindTexture(Z,Pe),f(Z),t.unbindTexture()}}}let J=[],ie=[];function N(A){if(A.samples>0){if(q(A)===!1){let v=A.textures,O=A.width,$=A.height,se=n.COLOR_BUFFER_BIT,Z=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(A),de=v.length>1;if(de)for(let Re=0;Re<v.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);let Ce=A.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Re=0;Re<v.length;Re++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),de){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);let le=i.get(v[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,le,0)}n.blitFramebuffer(0,0,O,$,0,0,O,$,se,n.NEAREST),c===!0&&(J.length=0,ie.length=0,J.push(n.COLOR_ATTACHMENT0+Re),A.depthBuffer&&A.resolveDepthBuffer===!1&&(J.push(Z),ie.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ie)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,J))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),de)for(let Re=0;Re<v.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);let le=i.get(v[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,le,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let v=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function j(A){return Math.min(r.maxSamples,A.samples)}function q(A){let v=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function re(A){let v=o.render.frame;u.get(A)!==v&&(u.set(A,v),A.update())}function Ve(A,v){let O=A.colorSpace,$=A.format,se=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==Ji&&O!==ei&&(Ze.getTransfer(O)===et?($!==dn||se!==bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),v}function Oe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=z,this.setTexture2D=Y,this.setTexture2DArray=G,this.setTexture3D=Q,this.setTextureCube=k,this.rebindTextures=Le,this.setupRenderTarget=P,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=N,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=we,this.useMultisampledRTT=q}function NS(n,e){function t(i,r=ei){let s,o=Ze.getTransfer(r);if(i===bn)return n.UNSIGNED_BYTE;if(i===Hl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ch)return n.BYTE;if(i===uh)return n.SHORT;if(i===ts)return n.UNSIGNED_SHORT;if(i===Gl)return n.INT;if(i===Ci)return n.UNSIGNED_INT;if(i===Tn)return n.FLOAT;if(i===ns)return n.HALF_FLOAT;if(i===fh)return n.ALPHA;if(i===dh)return n.RGB;if(i===dn)return n.RGBA;if(i===Wr)return n.DEPTH_COMPONENT;if(i===rs)return n.DEPTH_STENCIL;if(i===Xl)return n.RED;if(i===ql)return n.RED_INTEGER;if(i===ph)return n.RG;if(i===Yl)return n.RG_INTEGER;if(i===$l)return n.RGBA_INTEGER;if(i===Fo||i===Oo||i===Bo||i===Vo)if(o===et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Fo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Bo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Fo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Bo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Kl||i===Zl||i===Jl||i===jl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Kl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ql||i===ec||i===tc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ql||i===ec)return o===et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===tc)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===nc||i===ic||i===rc||i===sc||i===oc||i===ac||i===lc||i===cc||i===uc||i===hc||i===fc||i===dc||i===pc||i===mc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===nc)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ic)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===rc)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sc)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===oc)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ac)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lc)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cc)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uc)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hc)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fc)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dc)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pc)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===mc)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zo||i===gc||i===xc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===zo)return o===et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===mh||i===_c||i===yc||i===vc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===zo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===_c)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===is?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Ac=class extends kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}},FS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,OS=`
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

}`,Oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ac(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Sn({vertexShader:FS,fragmentShader:OS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new Jn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bh=class extends Kn{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,p=null,d=null,g=null,x=new Oh,m={},f=t.getContextAttributes(),T=null,S=null,_=[],E=[],C=new ge,R=null,I=new Ft;I.viewport=new xt;let M=new Ft;M.viewport=new xt;let y=[I,M],w=new Dl,z=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ae=_[K];return ae===void 0&&(ae=new Yr,_[K]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(K){let ae=_[K];return ae===void 0&&(ae=new Yr,_[K]=ae),ae.getGripSpace()},this.getHand=function(K){let ae=_[K];return ae===void 0&&(ae=new Yr,_[K]=ae),ae.getHandSpace()};function V(K){let ae=E.indexOf(K.inputSource);if(ae===-1)return;let ue=_[ae];ue!==void 0&&(ue.update(K.inputSource,K.frame,l||o),ue.dispatchEvent({type:K.type,data:K.inputSource}))}function Y(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",G);for(let K=0;K<_.length;K++){let ae=E[K];ae!==null&&(E[K]=null,_[K].disconnect(ae))}z=null,B=null,x.reset();for(let K in m)delete m[K];e.setRenderTarget(T),d=null,p=null,h=null,r=null,S=null,Fe.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",G),f.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(C),typeof XRWebGLBinding<"u"&&(h=new XRWebGLBinding(r,t)),h!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,we=null,be=null;f.depth&&(be=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=f.stencil?rs:Wr,we=f.stencil?is:Ci);let Ue={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:s};p=h.createProjectionLayer(Ue),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),S=new In(p.textureWidth,p.textureHeight,{format:dn,type:bn,depthTexture:new go(p.textureWidth,p.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let ue={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ue),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new In(d.framebufferWidth,d.framebufferHeight,{format:dn,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Fe.setContext(r),Fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(K){for(let ae=0;ae<K.removed.length;ae++){let ue=K.removed[ae],we=E.indexOf(ue);we>=0&&(E[we]=null,_[we].disconnect(ue))}for(let ae=0;ae<K.added.length;ae++){let ue=K.added[ae],we=E.indexOf(ue);if(we===-1){for(let Ue=0;Ue<_.length;Ue++)if(Ue>=E.length){E.push(ue),we=Ue;break}else if(E[Ue]===null){E[Ue]=ue,we=Ue;break}if(we===-1)break}let be=_[we];be&&be.connect(ue)}}let Q=new L,k=new L;function oe(K,ae,ue){Q.setFromMatrixPosition(ae.matrixWorld),k.setFromMatrixPosition(ue.matrixWorld);let we=Q.distanceTo(k),be=ae.projectionMatrix.elements,Ue=ue.projectionMatrix.elements,je=be[14]/(be[10]-1),Le=be[14]/(be[10]+1),P=(be[9]+1)/be[5],te=(be[9]-1)/be[5],J=(be[8]-1)/be[0],ie=(Ue[8]+1)/Ue[0],N=je*J,j=je*ie,q=we/(-J+ie),re=q*-J;if(ae.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(re),K.translateZ(q),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),be[10]===-1)K.projectionMatrix.copy(ae.projectionMatrix),K.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{let Ve=je+q,Oe=Le+q,A=N-re,v=j+(we-re),O=P*Le/Oe*Ve,$=te*Le/Oe*Ve;K.projectionMatrix.makePerspective(A,v,O,$,Ve,Oe),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function pe(K,ae){ae===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ae.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let ae=K.near,ue=K.far;x.texture!==null&&(x.depthNear>0&&(ae=x.depthNear),x.depthFar>0&&(ue=x.depthFar)),w.near=M.near=I.near=ae,w.far=M.far=I.far=ue,(z!==w.near||B!==w.far)&&(r.updateRenderState({depthNear:w.near,depthFar:w.far}),z=w.near,B=w.far),w.layers.mask=K.layers.mask|6,I.layers.mask=w.layers.mask&3,M.layers.mask=w.layers.mask&5;let we=K.parent,be=w.cameras;pe(w,we);for(let Ue=0;Ue<be.length;Ue++)pe(be[Ue],we);be.length===2?oe(w,I,M):w.projectionMatrix.copy(I.projectionMatrix),W(K,w,we)};function W(K,ae,ue){ue===null?K.matrix.copy(ae.matrixWorld):(K.matrix.copy(ue.matrixWorld),K.matrix.invert(),K.matrix.multiply(ae.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ae.projectionMatrix),K.projectionMatrixInverse.copy(ae.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ul*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function(K){c=K,p!==null&&(p.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(w)},this.getCameraTexture=function(K){return m[K]};let ne=null;function Se(K,ae){if(u=ae.getViewerPose(l||o),g=ae,u!==null){let ue=u.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let we=!1;ue.length!==w.cameras.length&&(w.cameras.length=0,we=!0);for(let Le=0;Le<ue.length;Le++){let P=ue[Le],te=null;if(d!==null)te=d.getViewport(P);else{let ie=h.getViewSubImage(p,P);te=ie.viewport,Le===0&&(e.setRenderTargetTextures(S,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(S))}let J=y[Le];J===void 0&&(J=new Ft,J.layers.enable(Le),J.viewport=new xt,y[Le]=J),J.matrix.fromArray(P.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(P.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(te.x,te.y,te.width,te.height),Le===0&&(w.matrix.copy(J.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),we===!0&&w.cameras.push(J)}let be=r.enabledFeatures;if(be&&be.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&h){let Le=h.getDepthInformation(ue[0]);Le&&Le.isValid&&Le.texture&&x.init(Le,r.renderState)}if(be&&be.includes("camera-access")&&(e.state.unbindTexture(),h))for(let Le=0;Le<ue.length;Le++){let P=ue[Le].camera;if(P){let te=m[P];te||(te=new Ac,m[P]=te);let J=h.getCameraImage(P);te.sourceTexture=J}}}for(let ue=0;ue<_.length;ue++){let we=E[ue],be=_[ue];we!==null&&be!==void 0&&be.update(we,ae,l||o)}ne&&ne(K,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),g=null}let Fe=new Gm;Fe.setAnimationLoop(Se),this.setAnimationLoop=function(K){ne=K},this.dispose=function(){}}},lr=new Mn,BS=new nt;function VS(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,vh(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,T,S,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),h(m,f)):f.isMeshPhongMaterial?(s(m,f),u(m,f)):f.isMeshStandardMaterial?(s(m,f),p(m,f),f.isMeshPhysicalMaterial&&d(m,f,_)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),x(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,T,S):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Gt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Gt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let T=e.get(f),S=T.envMap,_=T.envMapRotation;S&&(m.envMap.value=S,lr.copy(_),lr.x*=-1,lr.y*=-1,lr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),m.envMapRotation.value.setFromMatrix4(BS.makeRotationFromEuler(lr)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,T,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*T,m.scale.value=S*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function d(m,f,T){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Gt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let T=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function zS(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,S){let _=S.program;i.uniformBlockBinding(T,_)}function l(T,S){let _=r[T.id];_===void 0&&(g(T),_=u(T),r[T.id]=_,T.addEventListener("dispose",m));let E=S.program;i.updateUBOMapping(T,E);let C=e.render.frame;s[T.id]!==C&&(p(T),s[T.id]=C)}function u(T){let S=h();T.__bindingPointIndex=S;let _=n.createBuffer(),E=T.__size,C=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,E,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,_),_}function h(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(T){let S=r[T.id],_=T.uniforms,E=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let C=0,R=_.length;C<R;C++){let I=Array.isArray(_[C])?_[C]:[_[C]];for(let M=0,y=I.length;M<y;M++){let w=I[M];if(d(w,C,M,E)===!0){let z=w.__offset,B=Array.isArray(w.value)?w.value:[w.value],V=0;for(let Y=0;Y<B.length;Y++){let G=B[Y],Q=x(G);typeof G=="number"||typeof G=="boolean"?(w.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,z+V,w.__data)):G.isMatrix3?(w.__data[0]=G.elements[0],w.__data[1]=G.elements[1],w.__data[2]=G.elements[2],w.__data[3]=0,w.__data[4]=G.elements[3],w.__data[5]=G.elements[4],w.__data[6]=G.elements[5],w.__data[7]=0,w.__data[8]=G.elements[6],w.__data[9]=G.elements[7],w.__data[10]=G.elements[8],w.__data[11]=0):(G.toArray(w.__data,V),V+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(T,S,_,E){let C=T.value,R=S+"_"+_;if(E[R]===void 0)return typeof C=="number"||typeof C=="boolean"?E[R]=C:E[R]=C.clone(),!0;{let I=E[R];if(typeof C=="number"||typeof C=="boolean"){if(I!==C)return E[R]=C,!0}else if(I.equals(C)===!1)return I.copy(C),!0}return!1}function g(T){let S=T.uniforms,_=0,E=16;for(let R=0,I=S.length;R<I;R++){let M=Array.isArray(S[R])?S[R]:[S[R]];for(let y=0,w=M.length;y<w;y++){let z=M[y],B=Array.isArray(z.value)?z.value:[z.value];for(let V=0,Y=B.length;V<Y;V++){let G=B[V],Q=x(G),k=_%E,oe=k%Q.boundary,pe=k+oe;_+=oe,pe!==0&&E-pe<Q.storage&&(_+=E-pe),z.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=_,_+=Q.storage}}}let C=_%E;return C>0&&(_+=E-C),T.__size=_,T.__cache={},this}function x(T){let S={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(S.boundary=4,S.storage=4):T.isVector2?(S.boundary=8,S.storage=8):T.isVector3||T.isColor?(S.boundary=16,S.storage=12):T.isVector4?(S.boundary=16,S.storage=16):T.isMatrix3?(S.boundary=48,S.storage=48):T.isMatrix4?(S.boundary=64,S.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),S}function m(T){let S=T.target;S.removeEventListener("dispose",m);let _=o.indexOf(S.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function f(){for(let T in r)n.deleteBuffer(r[T]);o=[],r={},s={}}return{bind:c,update:l,dispose:f}}var Ec=class{constructor(e={}){let{canvas:t=um(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,T=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,E=!1;this._outputColorSpace=It;let C=0,R=0,I=null,M=-1,y=null,w=new xt,z=new xt,B=null,V=new Ke(0),Y=0,G=t.width,Q=t.height,k=1,oe=null,pe=null,W=new xt(0,0,G,Q),ne=new xt(0,0,G,Q),Se=!1,Fe=new $r,K=!1,ae=!1,ue=new nt,we=new L,be=new xt,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function Le(){return I===null?k:1}let P=i;function te(b,U){return t.getContext(b,U)}try{let b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"179"}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",ce,!1),P===null){let U="webgl2";if(P=te(U,b),P===null)throw te(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let J,ie,N,j,q,re,Ve,Oe,A,v,O,$,se,Z,Pe,de,Ce,Re,le,ve,ke,De,_e,Xe;function D(){J=new rM(P),J.init(),De=new NS(P,J),ie=new Jv(P,J,e,De),N=new LS(P,J),ie.reversedDepthBuffer&&p&&N.buffers.depth.setReversed(!0),j=new aM(P),q=new vS,re=new US(P,J,N,q,ie,De,j),Ve=new Qv(_),Oe=new iM(_),A=new d_(P),_e=new Kv(P,A),v=new sM(P,A,j,_e),O=new cM(P,v,A,j),le=new lM(P,ie,re),de=new jv(q),$=new yS(_,Ve,Oe,J,ie,_e,de),se=new VS(_,q),Z=new SS,Pe=new CS(J),Re=new $v(_,Ve,Oe,N,O,d,c),Ce=new PS(_,O,ie),Xe=new zS(P,j,ie,N),ve=new Zv(P,J,j),ke=new oM(P,J,j),j.programs=$.programs,_.capabilities=ie,_.extensions=J,_.properties=q,_.renderLists=Z,_.shadowMap=Ce,_.state=N,_.info=j}D();let fe=new Bh(_,P);this.xr=fe,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let b=J.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=J.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(b){b!==void 0&&(k=b,this.setSize(G,Q,!1))},this.getSize=function(b){return b.set(G,Q)},this.setSize=function(b,U,H=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=b,Q=U,t.width=Math.floor(b*k),t.height=Math.floor(U*k),H===!0&&(t.style.width=b+"px",t.style.height=U+"px"),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(G*k,Q*k).floor()},this.setDrawingBufferSize=function(b,U,H){G=b,Q=U,k=H,t.width=Math.floor(b*H),t.height=Math.floor(U*H),this.setViewport(0,0,b,U)},this.getCurrentViewport=function(b){return b.copy(w)},this.getViewport=function(b){return b.copy(W)},this.setViewport=function(b,U,H,X){b.isVector4?W.set(b.x,b.y,b.z,b.w):W.set(b,U,H,X),N.viewport(w.copy(W).multiplyScalar(k).round())},this.getScissor=function(b){return b.copy(ne)},this.setScissor=function(b,U,H,X){b.isVector4?ne.set(b.x,b.y,b.z,b.w):ne.set(b,U,H,X),N.scissor(z.copy(ne).multiplyScalar(k).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(b){N.setScissorTest(Se=b)},this.setOpaqueSort=function(b){oe=b},this.setTransparentSort=function(b){pe=b},this.getClearColor=function(b){return b.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(b=!0,U=!0,H=!0){let X=0;if(b){let F=!1;if(I!==null){let he=I.texture.format;F=he===$l||he===Yl||he===ql}if(F){let he=I.texture.type,ye=he===bn||he===Ci||he===ts||he===is||he===Hl||he===Wl,Ee=Re.getClearColor(),Te=Re.getClearAlpha(),ze=Ee.r,Ge=Ee.g,Ne=Ee.b;ye?(g[0]=ze,g[1]=Ge,g[2]=Ne,g[3]=Te,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=ze,x[1]=Ge,x[2]=Ne,x[3]=Te,P.clearBufferiv(P.COLOR,0,x))}else X|=P.COLOR_BUFFER_BIT}U&&(X|=P.DEPTH_BUFFER_BIT),H&&(X|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Re.dispose(),Z.dispose(),Pe.dispose(),q.dispose(),Ve.dispose(),Oe.dispose(),O.dispose(),_e.dispose(),Xe.dispose(),$.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",An),fe.removeEventListener("sessionend",Wh),Ri.stop()};function me(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let b=j.autoReset,U=Ce.enabled,H=Ce.autoUpdate,X=Ce.needsUpdate,F=Ce.type;D(),j.autoReset=b,Ce.enabled=U,Ce.autoUpdate=H,Ce.needsUpdate=X,Ce.type=F}function ce(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ee(b){let U=b.target;U.removeEventListener("dispose",ee),Ie(U)}function Ie(b){He(b),q.remove(b)}function He(b){let U=q.get(b).programs;U!==void 0&&(U.forEach(function(H){$.releaseProgram(H)}),b.isShaderMaterial&&$.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,H,X,F,he){U===null&&(U=Ue);let ye=F.isMesh&&F.matrixWorld.determinant()<0,Ee=cg(b,U,H,X,F);N.setMaterial(X,ye);let Te=H.index,ze=1;if(X.wireframe===!0){if(Te=v.getWireframeAttribute(H),Te===void 0)return;ze=2}let Ge=H.drawRange,Ne=H.attributes.position,$e=Ge.start*ze,tt=(Ge.start+Ge.count)*ze;he!==null&&($e=Math.max($e,he.start*ze),tt=Math.min(tt,(he.start+he.count)*ze)),Te!==null?($e=Math.max($e,0),tt=Math.min(tt,Te.count)):Ne!=null&&($e=Math.max($e,0),tt=Math.min(tt,Ne.count));let _t=tt-$e;if(_t<0||_t===1/0)return;_e.setup(F,X,Ee,H,Te);let ot,it=ve;if(Te!==null&&(ot=A.get(Te),it=ke,it.setIndex(ot)),F.isMesh)X.wireframe===!0?(N.setLineWidth(X.wireframeLinewidth*Le()),it.setMode(P.LINES)):it.setMode(P.TRIANGLES);else if(F.isLine){let Be=X.linewidth;Be===void 0&&(Be=1),N.setLineWidth(Be*Le()),F.isLineSegments?it.setMode(P.LINES):F.isLineLoop?it.setMode(P.LINE_LOOP):it.setMode(P.LINE_STRIP)}else F.isPoints?it.setMode(P.POINTS):F.isSprite&&it.setMode(P.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ji("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),it.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))it.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Be=F._multiDrawStarts,ft=F._multiDrawCounts,Je=F._multiDrawCount,Kt=Te?A.get(Te).bytesPerElement:1,dr=q.get(X).currentProgram.getUniforms();for(let Zt=0;Zt<Je;Zt++)dr.setValue(P,"_gl_DrawID",Zt),it.render(Be[Zt]/Kt,ft[Zt])}else if(F.isInstancedMesh)it.renderInstances($e,_t,F.count);else if(H.isInstancedBufferGeometry){let Be=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,ft=Math.min(H.instanceCount,Be);it.renderInstances($e,_t,ft)}else it.render($e,_t)};function rt(b,U,H){b.transparent===!0&&b.side===Ln&&b.forceSinglePass===!1?(b.side=Gt,b.needsUpdate=!0,Xo(b,U,H),b.side=$n,b.needsUpdate=!0,Xo(b,U,H),b.side=Ln):Xo(b,U,H)}this.compile=function(b,U,H=null){H===null&&(H=b),f=Pe.get(H),f.init(U),S.push(f),H.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),b!==H&&b.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),f.setupLights();let X=new Set;return b.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let he=F.material;if(he)if(Array.isArray(he))for(let ye=0;ye<he.length;ye++){let Ee=he[ye];rt(Ee,H,F),X.add(Ee)}else rt(he,H,F),X.add(he)}),f=S.pop(),X},this.compileAsync=function(b,U,H=null){let X=this.compile(b,U,H);return new Promise(F=>{function he(){if(X.forEach(function(ye){q.get(ye).currentProgram.isReady()&&X.delete(ye)}),X.size===0){F(b);return}setTimeout(he,10)}J.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Qe=null;function Nn(b){Qe&&Qe(b)}function An(){Ri.stop()}function Wh(){Ri.start()}let Ri=new Gm;Ri.setAnimationLoop(Nn),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(b){Qe=b,fe.setAnimationLoop(b),b===null?Ri.stop():Ri.start()},fe.addEventListener("sessionstart",An),fe.addEventListener("sessionend",Wh),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(U),U=fe.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,U,I),f=Pe.get(b,S.length),f.init(U),S.push(f),ue.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Fe.setFromProjectionMatrix(ue,yn,U.reversedDepth),ae=this.localClippingEnabled,K=de.init(this.clippingPlanes,ae),m=Z.get(b,T.length),m.init(),T.push(m),fe.enabled===!0&&fe.isPresenting===!0){let he=_.xr.getDepthSensingMesh();he!==null&&Rc(he,U,-1/0,_.sortObjects)}Rc(b,U,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(oe,pe),je=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,je&&Re.addToRenderList(m,b),this.info.render.frame++,K===!0&&de.beginShadows();let H=f.state.shadowsArray;Ce.render(H,b,U),K===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,F=m.transmissive;if(f.setupLights(),U.isArrayCamera){let he=U.cameras;if(F.length>0)for(let ye=0,Ee=he.length;ye<Ee;ye++){let Te=he[ye];qh(X,F,b,Te)}je&&Re.render(b);for(let ye=0,Ee=he.length;ye<Ee;ye++){let Te=he[ye];Xh(m,b,Te,Te.viewport)}}else F.length>0&&qh(X,F,b,U),je&&Re.render(b),Xh(m,b,U);I!==null&&R===0&&(re.updateMultisampleRenderTarget(I),re.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(_,b,U),_e.resetDefaultState(),M=-1,y=null,S.pop(),S.length>0?(f=S[S.length-1],K===!0&&de.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Rc(b,U,H,X){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)H=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)f.pushLight(b),b.castShadow&&f.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Fe.intersectsSprite(b)){X&&be.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ue);let ye=O.update(b),Ee=b.material;Ee.visible&&m.push(b,ye,Ee,H,be.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Fe.intersectsObject(b))){let ye=O.update(b),Ee=b.material;if(X&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),be.copy(b.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),be.copy(ye.boundingSphere.center)),be.applyMatrix4(b.matrixWorld).applyMatrix4(ue)),Array.isArray(Ee)){let Te=ye.groups;for(let ze=0,Ge=Te.length;ze<Ge;ze++){let Ne=Te[ze],$e=Ee[Ne.materialIndex];$e&&$e.visible&&m.push(b,ye,$e,H,be.z,Ne)}}else Ee.visible&&m.push(b,ye,Ee,H,be.z,null)}}let he=b.children;for(let ye=0,Ee=he.length;ye<Ee;ye++)Rc(he[ye],U,H,X)}function Xh(b,U,H,X){let F=b.opaque,he=b.transmissive,ye=b.transparent;f.setupLightsView(H),K===!0&&de.setGlobalState(_.clippingPlanes,H),X&&N.viewport(w.copy(X)),F.length>0&&Wo(F,U,H),he.length>0&&Wo(he,U,H),ye.length>0&&Wo(ye,U,H),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function qh(b,U,H,X){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[X.id]===void 0&&(f.state.transmissionRenderTarget[X.id]=new In(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?ns:bn,minFilter:wi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ze.workingColorSpace}));let he=f.state.transmissionRenderTarget[X.id],ye=X.viewport||w;he.setSize(ye.z*_.transmissionResolutionScale,ye.w*_.transmissionResolutionScale);let Ee=_.getRenderTarget(),Te=_.getActiveCubeFace(),ze=_.getActiveMipmapLevel();_.setRenderTarget(he),_.getClearColor(V),Y=_.getClearAlpha(),Y<1&&_.setClearColor(16777215,.5),_.clear(),je&&Re.render(H);let Ge=_.toneMapping;_.toneMapping=Qn;let Ne=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),f.setupLightsView(X),K===!0&&de.setGlobalState(_.clippingPlanes,X),Wo(b,H,X),re.updateMultisampleRenderTarget(he),re.updateRenderTargetMipmap(he),J.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let tt=0,_t=U.length;tt<_t;tt++){let ot=U[tt],it=ot.object,Be=ot.geometry,ft=ot.material,Je=ot.group;if(ft.side===Ln&&it.layers.test(X.layers)){let Kt=ft.side;ft.side=Gt,ft.needsUpdate=!0,Yh(it,H,X,Be,ft,Je),ft.side=Kt,ft.needsUpdate=!0,$e=!0}}$e===!0&&(re.updateMultisampleRenderTarget(he),re.updateRenderTargetMipmap(he))}_.setRenderTarget(Ee,Te,ze),_.setClearColor(V,Y),Ne!==void 0&&(X.viewport=Ne),_.toneMapping=Ge}function Wo(b,U,H){let X=U.isScene===!0?U.overrideMaterial:null;for(let F=0,he=b.length;F<he;F++){let ye=b[F],Ee=ye.object,Te=ye.geometry,ze=ye.group,Ge=ye.material;Ge.allowOverride===!0&&X!==null&&(Ge=X),Ee.layers.test(H.layers)&&Yh(Ee,U,H,Te,Ge,ze)}}function Yh(b,U,H,X,F,he){b.onBeforeRender(_,U,H,X,F,he),b.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),F.onBeforeRender(_,U,H,X,b,he),F.transparent===!0&&F.side===Ln&&F.forceSinglePass===!1?(F.side=Gt,F.needsUpdate=!0,_.renderBufferDirect(H,U,X,F,b,he),F.side=$n,F.needsUpdate=!0,_.renderBufferDirect(H,U,X,F,b,he),F.side=Ln):_.renderBufferDirect(H,U,X,F,b,he),b.onAfterRender(_,U,H,X,F,he)}function Xo(b,U,H){U.isScene!==!0&&(U=Ue);let X=q.get(b),F=f.state.lights,he=f.state.shadowsArray,ye=F.state.version,Ee=$.getParameters(b,F.state,he,U,H),Te=$.getProgramCacheKey(Ee),ze=X.programs;X.environment=b.isMeshStandardMaterial?U.environment:null,X.fog=U.fog,X.envMap=(b.isMeshStandardMaterial?Oe:Ve).get(b.envMap||X.environment),X.envMapRotation=X.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,ze===void 0&&(b.addEventListener("dispose",ee),ze=new Map,X.programs=ze);let Ge=ze.get(Te);if(Ge!==void 0){if(X.currentProgram===Ge&&X.lightsStateVersion===ye)return Kh(b,Ee),Ge}else Ee.uniforms=$.getUniforms(b),b.onBeforeCompile(Ee,_),Ge=$.acquireProgram(Ee,Te),ze.set(Te,Ge),X.uniforms=Ee.uniforms;let Ne=X.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ne.clippingPlanes=de.uniform),Kh(b,Ee),X.needsLights=hg(b),X.lightsStateVersion=ye,X.needsLights&&(Ne.ambientLightColor.value=F.state.ambient,Ne.lightProbe.value=F.state.probe,Ne.directionalLights.value=F.state.directional,Ne.directionalLightShadows.value=F.state.directionalShadow,Ne.spotLights.value=F.state.spot,Ne.spotLightShadows.value=F.state.spotShadow,Ne.rectAreaLights.value=F.state.rectArea,Ne.ltc_1.value=F.state.rectAreaLTC1,Ne.ltc_2.value=F.state.rectAreaLTC2,Ne.pointLights.value=F.state.point,Ne.pointLightShadows.value=F.state.pointShadow,Ne.hemisphereLights.value=F.state.hemi,Ne.directionalShadowMap.value=F.state.directionalShadowMap,Ne.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ne.spotShadowMap.value=F.state.spotShadowMap,Ne.spotLightMatrix.value=F.state.spotLightMatrix,Ne.spotLightMap.value=F.state.spotLightMap,Ne.pointShadowMap.value=F.state.pointShadowMap,Ne.pointShadowMatrix.value=F.state.pointShadowMatrix),X.currentProgram=Ge,X.uniformsList=null,Ge}function $h(b){if(b.uniformsList===null){let U=b.currentProgram.getUniforms();b.uniformsList=ls.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function Kh(b,U){let H=q.get(b);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function cg(b,U,H,X,F){U.isScene!==!0&&(U=Ue),re.resetTextureUnits();let he=U.fog,ye=X.isMeshStandardMaterial?U.environment:null,Ee=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ji,Te=(X.isMeshStandardMaterial?Oe:Ve).get(X.envMap||ye),ze=X.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ge=!!H.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ne=!!H.morphAttributes.position,$e=!!H.morphAttributes.normal,tt=!!H.morphAttributes.color,_t=Qn;X.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(_t=_.toneMapping);let ot=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,it=ot!==void 0?ot.length:0,Be=q.get(X),ft=f.state.lights;if(K===!0&&(ae===!0||b!==y)){let Vt=b===y&&X.id===M;de.setState(X,b,Vt)}let Je=!1;X.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==ft.state.version||Be.outputColorSpace!==Ee||F.isBatchedMesh&&Be.batching===!1||!F.isBatchedMesh&&Be.batching===!0||F.isBatchedMesh&&Be.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Be.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Be.instancing===!1||!F.isInstancedMesh&&Be.instancing===!0||F.isSkinnedMesh&&Be.skinning===!1||!F.isSkinnedMesh&&Be.skinning===!0||F.isInstancedMesh&&Be.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Be.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Be.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Be.instancingMorph===!1&&F.morphTexture!==null||Be.envMap!==Te||X.fog===!0&&Be.fog!==he||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==de.numPlanes||Be.numIntersection!==de.numIntersection)||Be.vertexAlphas!==ze||Be.vertexTangents!==Ge||Be.morphTargets!==Ne||Be.morphNormals!==$e||Be.morphColors!==tt||Be.toneMapping!==_t||Be.morphTargetsCount!==it)&&(Je=!0):(Je=!0,Be.__version=X.version);let Kt=Be.currentProgram;Je===!0&&(Kt=Xo(X,U,F));let dr=!1,Zt=!1,fs=!1,dt=Kt.getUniforms(),on=Be.uniforms;if(N.useProgram(Kt.program)&&(dr=!0,Zt=!0,fs=!0),X.id!==M&&(M=X.id,Zt=!0),dr||y!==b){N.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),dt.setValue(P,"projectionMatrix",b.projectionMatrix),dt.setValue(P,"viewMatrix",b.matrixWorldInverse);let Ht=dt.map.cameraPosition;Ht!==void 0&&Ht.setValue(P,we.setFromMatrixPosition(b.matrixWorld)),ie.logarithmicDepthBuffer&&dt.setValue(P,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&dt.setValue(P,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,Zt=!0,fs=!0)}if(F.isSkinnedMesh){dt.setOptional(P,F,"bindMatrix"),dt.setOptional(P,F,"bindMatrixInverse");let Vt=F.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),dt.setValue(P,"boneTexture",Vt.boneTexture,re))}F.isBatchedMesh&&(dt.setOptional(P,F,"batchingTexture"),dt.setValue(P,"batchingTexture",F._matricesTexture,re),dt.setOptional(P,F,"batchingIdTexture"),dt.setValue(P,"batchingIdTexture",F._indirectTexture,re),dt.setOptional(P,F,"batchingColorTexture"),F._colorsTexture!==null&&dt.setValue(P,"batchingColorTexture",F._colorsTexture,re));let an=H.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&le.update(F,H,Kt),(Zt||Be.receiveShadow!==F.receiveShadow)&&(Be.receiveShadow=F.receiveShadow,dt.setValue(P,"receiveShadow",F.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(on.envMap.value=Te,on.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&U.environment!==null&&(on.envMapIntensity.value=U.environmentIntensity),Zt&&(dt.setValue(P,"toneMappingExposure",_.toneMappingExposure),Be.needsLights&&ug(on,fs),he&&X.fog===!0&&se.refreshFogUniforms(on,he),se.refreshMaterialUniforms(on,X,k,Q,f.state.transmissionRenderTarget[b.id]),ls.upload(P,$h(Be),on,re)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ls.upload(P,$h(Be),on,re),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&dt.setValue(P,"center",F.center),dt.setValue(P,"modelViewMatrix",F.modelViewMatrix),dt.setValue(P,"normalMatrix",F.normalMatrix),dt.setValue(P,"modelMatrix",F.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Vt=X.uniformsGroups;for(let Ht=0,Ic=Vt.length;Ht<Ic;Ht++){let Ii=Vt[Ht];Xe.update(Ii,Kt),Xe.bind(Ii,Kt)}}return Kt}function ug(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function hg(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,U,H){let X=q.get(b);X.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),q.get(b.texture).__webglTexture=U,q.get(b.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:H,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,U){let H=q.get(b);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0};let fg=P.createFramebuffer();this.setRenderTarget=function(b,U=0,H=0){I=b,C=U,R=H;let X=!0,F=null,he=!1,ye=!1;if(b){let Te=q.get(b);if(Te.__useDefaultFramebuffer!==void 0)N.bindFramebuffer(P.FRAMEBUFFER,null),X=!1;else if(Te.__webglFramebuffer===void 0)re.setupRenderTarget(b);else if(Te.__hasExternalTextures)re.rebindTextures(b,q.get(b.texture).__webglTexture,q.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ne=b.depthTexture;if(Te.__boundDepthTexture!==Ne){if(Ne!==null&&q.has(Ne)&&(b.width!==Ne.image.width||b.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(b)}}let ze=b.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(ye=!0);let Ge=q.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ge[U])?F=Ge[U][H]:F=Ge[U],he=!0):b.samples>0&&re.useMultisampledRTT(b)===!1?F=q.get(b).__webglMultisampledFramebuffer:Array.isArray(Ge)?F=Ge[H]:F=Ge,w.copy(b.viewport),z.copy(b.scissor),B=b.scissorTest}else w.copy(W).multiplyScalar(k).floor(),z.copy(ne).multiplyScalar(k).floor(),B=Se;if(H!==0&&(F=fg),N.bindFramebuffer(P.FRAMEBUFFER,F)&&X&&N.drawBuffers(b,F),N.viewport(w),N.scissor(z),N.setScissorTest(B),he){let Te=q.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,Te.__webglTexture,H)}else if(ye){let Te=U;for(let ze=0;ze<b.textures.length;ze++){let Ge=q.get(b.textures[ze]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+ze,Ge.__webglTexture,H,Te)}}else if(b!==null&&H!==0){let Te=q.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Te.__webglTexture,H)}M=-1},this.readRenderTargetPixels=function(b,U,H,X,F,he,ye,Ee=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=q.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ye!==void 0&&(Te=Te[ye]),Te){N.bindFramebuffer(P.FRAMEBUFFER,Te);try{let ze=b.textures[Ee],Ge=ze.format,Ne=ze.type;if(!ie.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-X&&H>=0&&H<=b.height-F&&(b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ee),P.readPixels(U,H,X,F,De.convert(Ge),De.convert(Ne),he))}finally{let ze=I!==null?q.get(I).__webglFramebuffer:null;N.bindFramebuffer(P.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(b,U,H,X,F,he,ye,Ee=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=q.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ye!==void 0&&(Te=Te[ye]),Te)if(U>=0&&U<=b.width-X&&H>=0&&H<=b.height-F){N.bindFramebuffer(P.FRAMEBUFFER,Te);let ze=b.textures[Ee],Ge=ze.format,Ne=ze.type;if(!ie.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,$e),P.bufferData(P.PIXEL_PACK_BUFFER,he.byteLength,P.STREAM_READ),b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ee),P.readPixels(U,H,X,F,De.convert(Ge),De.convert(Ne),0);let tt=I!==null?q.get(I).__webglFramebuffer:null;N.bindFramebuffer(P.FRAMEBUFFER,tt);let _t=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await hm(P,_t,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,$e),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,he),P.deleteBuffer($e),P.deleteSync(_t),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,U=null,H=0){let X=Math.pow(2,-H),F=Math.floor(b.image.width*X),he=Math.floor(b.image.height*X),ye=U!==null?U.x:0,Ee=U!==null?U.y:0;re.setTexture2D(b,0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,ye,Ee,F,he),N.unbindTexture()};let dg=P.createFramebuffer(),pg=P.createFramebuffer();this.copyTextureToTexture=function(b,U,H=null,X=null,F=0,he=null){he===null&&(F!==0?(ji("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=F,F=0):he=0);let ye,Ee,Te,ze,Ge,Ne,$e,tt,_t,ot=b.isCompressedTexture?b.mipmaps[he]:b.image;if(H!==null)ye=H.max.x-H.min.x,Ee=H.max.y-H.min.y,Te=H.isBox3?H.max.z-H.min.z:1,ze=H.min.x,Ge=H.min.y,Ne=H.isBox3?H.min.z:0;else{let an=Math.pow(2,-F);ye=Math.floor(ot.width*an),Ee=Math.floor(ot.height*an),b.isDataArrayTexture?Te=ot.depth:b.isData3DTexture?Te=Math.floor(ot.depth*an):Te=1,ze=0,Ge=0,Ne=0}X!==null?($e=X.x,tt=X.y,_t=X.z):($e=0,tt=0,_t=0);let it=De.convert(U.format),Be=De.convert(U.type),ft;U.isData3DTexture?(re.setTexture3D(U,0),ft=P.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(re.setTexture2DArray(U,0),ft=P.TEXTURE_2D_ARRAY):(re.setTexture2D(U,0),ft=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);let Je=P.getParameter(P.UNPACK_ROW_LENGTH),Kt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),dr=P.getParameter(P.UNPACK_SKIP_PIXELS),Zt=P.getParameter(P.UNPACK_SKIP_ROWS),fs=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ot.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ot.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ze),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ge),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ne);let dt=b.isDataArrayTexture||b.isData3DTexture,on=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){let an=q.get(b),Vt=q.get(U),Ht=q.get(an.__renderTarget),Ic=q.get(Vt.__renderTarget);N.bindFramebuffer(P.READ_FRAMEBUFFER,Ht.__webglFramebuffer),N.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ic.__webglFramebuffer);for(let Ii=0;Ii<Te;Ii++)dt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,q.get(b).__webglTexture,F,Ne+Ii),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,q.get(U).__webglTexture,he,_t+Ii)),P.blitFramebuffer(ze,Ge,ye,Ee,$e,tt,ye,Ee,P.DEPTH_BUFFER_BIT,P.NEAREST);N.bindFramebuffer(P.READ_FRAMEBUFFER,null),N.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(F!==0||b.isRenderTargetTexture||q.has(b)){let an=q.get(b),Vt=q.get(U);N.bindFramebuffer(P.READ_FRAMEBUFFER,dg),N.bindFramebuffer(P.DRAW_FRAMEBUFFER,pg);for(let Ht=0;Ht<Te;Ht++)dt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,an.__webglTexture,F,Ne+Ht):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,an.__webglTexture,F),on?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Vt.__webglTexture,he,_t+Ht):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Vt.__webglTexture,he),F!==0?P.blitFramebuffer(ze,Ge,ye,Ee,$e,tt,ye,Ee,P.COLOR_BUFFER_BIT,P.NEAREST):on?P.copyTexSubImage3D(ft,he,$e,tt,_t+Ht,ze,Ge,ye,Ee):P.copyTexSubImage2D(ft,he,$e,tt,ze,Ge,ye,Ee);N.bindFramebuffer(P.READ_FRAMEBUFFER,null),N.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else on?b.isDataTexture||b.isData3DTexture?P.texSubImage3D(ft,he,$e,tt,_t,ye,Ee,Te,it,Be,ot.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(ft,he,$e,tt,_t,ye,Ee,Te,it,ot.data):P.texSubImage3D(ft,he,$e,tt,_t,ye,Ee,Te,it,Be,ot):b.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,he,$e,tt,ye,Ee,it,Be,ot.data):b.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,he,$e,tt,ot.width,ot.height,it,ot.data):P.texSubImage2D(P.TEXTURE_2D,he,$e,tt,ye,Ee,it,Be,ot);P.pixelStorei(P.UNPACK_ROW_LENGTH,Je),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Kt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,dr),P.pixelStorei(P.UNPACK_SKIP_ROWS,Zt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,fs),he===0&&U.generateMipmaps&&P.generateMipmap(ft),N.unbindTexture()},this.copyTextureToTexture3D=function(b,U,H=null,X=null,F=0){return ji('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,U,H,X,F)},this.initRenderTarget=function(b){q.get(b).__webglFramebuffer===void 0&&re.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?re.setTextureCube(b,0):b.isData3DTexture?re.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?re.setTexture2DArray(b,0):re.setTexture2D(b,0),N.unbindTexture()},this.resetState=function(){C=0,R=0,I=null,N.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};var Go=new L;function pn(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Go.copy(e),Go[i]=0,Go.normalize();let l=.5*o/(o+a),u=1-Go.angleTo(n)/c;return Math.sign(Go[t])===1?u*l:a/(o+a)+l+l*(1-u)}var hr=class n extends Pn{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new L,l=new L,u=new L(e,t,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,x=new L,m=.5/o;for(let f=0,T=0;f<h.length;f+=3,T+=2)switch(c.fromArray(h,f),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[f+0]=u.x*Math.sign(c.x)+l.x*s,h[f+1]=u.y*Math.sign(c.y)+l.y*s,h[f+2]=u.z*Math.sign(c.z)+l.z*s,p[f+0]=l.x,p[f+1]=l.y,p[f+2]=l.z,Math.floor(f/g)){case 0:x.set(1,0,0),d[T+0]=pn(x,l,"z","y",s,i),d[T+1]=1-pn(x,l,"y","z",s,t);break;case 1:x.set(-1,0,0),d[T+0]=1-pn(x,l,"z","y",s,i),d[T+1]=1-pn(x,l,"y","z",s,t);break;case 2:x.set(0,1,0),d[T+0]=1-pn(x,l,"x","z",s,e),d[T+1]=pn(x,l,"z","x",s,i);break;case 3:x.set(0,-1,0),d[T+0]=1-pn(x,l,"x","z",s,e),d[T+1]=1-pn(x,l,"z","x",s,i);break;case 4:x.set(0,0,1),d[T+0]=1-pn(x,l,"x","y",s,e),d[T+1]=1-pn(x,l,"y","x",s,t);break;case 5:x.set(0,0,-1),d[T+0]=pn(x,l,"x","y",s,e),d[T+1]=1-pn(x,l,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function $m(n){let e=new fn().setFromObject(n),t=e.getSize(new L);n.position.copy(e.getCenter(new L)).negate();let i=new St;return i.add(n),n.scale.setScalar(3.8/Math.max(t.x,t.y,t.z)),n.position.multiplyScalar(n.scale.x),i}var $t=(n,e=.48,t=0)=>new Ti({color:n,metalness:t,roughness:e});function us(n,e,t,i=0,r=0,s=0){let o=new At(e,t);return o.position.set(i,r,s),o.castShadow=o.receiveShadow=!0,n.add(o),o}function yt(n,e,t,i,r,s,o,a,c){return us(n,new hr(s,o,a,c>.045?4:2,c),e,t,i,r)}function fr(n,e,t,i){let r=new mo(e,t,i.length),s=new nt;return i.forEach(([o,a,c],l)=>r.setMatrixAt(l,s.makeTranslation(o,a,c))),r.castShadow=r.receiveShadow=!0,r.computeBoundingBox(),n.add(r),r}function kh(n,e,t,i=!1){let r=document.createElement("canvas");r.width=n,r.height=e;let s=r.getContext("2d");t(s);let o=new Si(r);return o.colorSpace=It,o.anisotropy=4,new Ti({map:o,roughness:i?.3:.68,metalness:i?.52:0})}function zh(n,e,t,i,r,s,o){let a=us(n,new Jn(s,o),e,t,i,r);return a.castShadow=!1,a}function kS(){return kh(1024,1440,n=>{let e="#101f3d",t="#104bdb";n.fillStyle="#fffaf0",n.fillRect(0,0,1024,1440),n.fillStyle=e,n.font="bold 168px Arial, sans-serif",n.fillText("Ekonometri",58,208,906),n.font="500 78px Arial, sans-serif",n.fillText("Ders k\u0131lavuzu",65,315),n.fillRect(68,369,888,5),n.textAlign="center",n.fillStyle=t,n.font='italic bold 872px Georgia, "Times New Roman", serif';let i=n.measureText("\u03B2"),r=835+(i.actualBoundingBoxAscent-i.actualBoundingBoxDescent)*.5;n.fillText("\u03B2",496,r),n.fillStyle=e,n.fillRect(68,1290,888,4),n.textAlign="right",n.font="bold 36px Menlo, monospace",n.fillText("ULA\u015E CEM BUDAK",952,1373),n.translate(76,1330),n.transform(1,0,-.38,1,0,0),["#ff5127","#ffa92d","#114dd7"].forEach((s,o)=>{n.fillStyle=s,n.fillRect(o*51,0,44,49)})})}function Km(){let n=new St,e=$t(1056312,.35),t=$t(462880,.42),i=$t(15001581,.22,.68),r=$t(16775920,.62),s=$t(14076852,.68),o=$t(16733211,.62);yt(n,e,0,0,-.237,2.72,3.5,.115,.055),yt(n,s,.014,0,-.046,2.59,3.377,.284,.038),yt(n,r,.012,0,.128,2.59,3.377,.083,.023),fr(n,new hr(2.6,3.383,.016,1,.005),$t(16445916,.82),Array.from({length:10},(m,f)=>[.013,0,-.162+f*.026]));let a=new bi;a.moveTo(0,0),a.lineTo(.318,0),a.lineTo(.318,-.69),a.lineTo(.159,-.58),a.lineTo(0,-.69),a.closePath(),us(n,new nr(a,{depth:.016,bevelSize:.008,bevelThickness:.008,bevelSegments:2}),o,.71,-1.37,.092).rotation.z=-.053,[16737837,16760377,3632373].forEach((m,f)=>{yt(n,$t(m,.36),1.34,1.13-f*.54,.047-f*.085,.43,.439,.077,.038)});let c=new St,l=new St;c.position.set(-1.116,0,.213),l.position.copy(c.position).negate(),c.add(l),n.add(c),yt(l,e,0,0,.213,2.72,3.5,.125,.054),yt(l,t,.191,0,.275,2.252,3.409,.033,.016),yt(l,r,.191,0,.288,2.233,3.39,.052,.025),zh(l,kS(),.191,0,.315,2.183,3.071);let u=new jr,h=(m,f)=>new L(m,0,f),p=(m,f,T,S)=>u.add(new Jr(h(m,f),h(T,S))),d=(m,f,T,S,_,E)=>u.add(new er(h(m,f),h(T,S),h(_,E)));p(-1.116,-.25,-1.116,.25),d(-1.116,.25,-1.116,.393,-1.25,.393),p(-1.25,.393,-1.425,.393),d(-1.425,.393,-1.55,.393,-1.55,.25),p(-1.55,.25,-1.55,-.25),d(-1.55,-.25,-1.55,-.393,-1.425,-.393),p(-1.425,-.393,-1.25,-.393),d(-1.25,-.393,-1.116,-.393,-1.116,-.25);let g=Array.from({length:11},(m,f)=>(f-5)*.302);fr(l,new Eo(.064,.011,6,20),$t(9214127,.3,.56),g.map(m=>[-1.116,m,.279])),fr(l,new xo(.06,18),t,g.map(m=>[-1.116,m,.278])),fr(n,new wo(u,52,.033,9,!0),i,g.map(m=>[0,m,0]));let x=$m(n);return x.userData.update=(m,f)=>{c.rotation.y=-.17*f},x}function GS(){return kh(1280,818,n=>{n.fillStyle="#fffdf3",n.fillRect(0,0,1280,818),n.fillStyle="#202632",n.font="bold 279px Arial, sans-serif",n.fillText("VER\u0130",64,336),n.font="bold 84px Menlo, monospace",n.fillText("CSV / XLSX",78,526),n.fillStyle="#8792a0",n.fillRect(78,403,1124,5),n.fillRect(78,576,1124,5),n.fillStyle="#292e36";let e=943;for(let t=0;t<34;t++){let i=[2,8,6,2,4,3,7][(t*t+3*t)%7];n.fillRect(e,456,i,83),e+=i+3}n.save(),n.transform(1,0,-.28,1,1021,119),["#ff4829","#ff822b","#ffbd36"].forEach((t,i)=>{n.fillStyle=t,n.fillRect(70*i,0,58,215)}),n.restore(),n.fillStyle="#ff562a",n.fillRect(0,653,1280,165),n.fillStyle="#fffdf3",n.font="bold 54px Menlo, monospace",n.fillText("EKONOMETR\u0130",77,755),n.textAlign="right",n.fillText("3\xBD\u2033",1205,755)})}function HS(){return kh(768,512,n=>{let e=n.createLinearGradient(0,0,768,65);["#a8afbd","#ebedf4","#c3c9d7","#f4f6fa","#a4adbc"].forEach((t,i)=>e.addColorStop(i*.25,t)),n.fillStyle=e,n.fillRect(0,0,768,512);for(let t=0;t<512;t++)n.fillStyle=t%2?"#111722":"white",n.globalAlpha=.055+.035*Math.sin(17.87*t),n.fillRect(0,t,768,1)},!0)}function Zm(){let n=new St,e=$t(2238516,.34,.08),t=$t(658968,.51),i=$t(3949908,.39,.14),r=$t(11582408,.29,.58),s=new bi;s.moveTo(-1.683,1.783),s.lineTo(1.409,1.783),s.lineTo(1.743,1.449),s.lineTo(1.743,-1.697),s.quadraticCurveTo(1.743,-1.78,1.65,-1.78),s.lineTo(-1.656,-1.78),s.quadraticCurveTo(-1.743,-1.78,-1.743,-1.69),s.lineTo(-1.743,1.706),s.quadraticCurveTo(-1.743,1.783,-1.683,1.783),s.closePath();let o=new nr(s,{depth:.066,bevelSize:.054,bevelThickness:.055,bevelSegments:5});us(n,o,e,0,0,-.12),us(n,o,e,0,0,.033),yt(n,t,-.08,1.181,.164,2.717,1.328,.057,.028),yt(n,i,-.09,1.19,.18,2.65,1.275,.03,.015);let a=new St;n.add(a),yt(a,r,-.122,1.208,.214,2.164,1.31,.106,.049),yt(a,r,-.122,1.802,.012,2.164,.122,.425,.053),yt(a,r,-.122,1.2,-.192,2.164,1.29,.086,.042);let c=HS();zh(a,c,-.122,1.208,.268,2.084,1.238),yt(a,r,.493,1.223,.268,.45,.975,.023,.011),yt(a,t,.493,1.223,.279,.401,.931,.018,.008),yt(a,i,.493,1.223,.292,.244,.849,.013,.006),yt(a,t,.493,1.223,.301,.055,.795,.01,.005),yt(n,t,-.041,-.608,.165,2.8,1.963,.065,.03),yt(n,$t(16775403,.76),-.041,-.608,.195,2.685,1.857,.042,.02),zh(n,GS(),-.041,-.608,.218,2.648,1.693);let l=[[-1.565,1.599,.164],[1.565,1.288,.164],[-1.565,-1.573,.164],[1.565,-1.573,.164]];fr(n,new Kr(.071,.085,.032,18).rotateX(Math.PI/2),t,l),fr(n,new Kr(.052,.058,.033,16).rotateX(Math.PI/2),r,l),fr(n,new Pn(.076,.015,.006).rotateZ(.54),t,l.map(([p,d])=>[p,d,.183])),[-1.596,1.533].forEach((p,d)=>{yt(n,i,p,-1.186,.16,.237,.343,.037,.018),yt(n,t,p,-1.186,.18,.193,.306,.024,.011),yt(n,d?i:r,p,d?-1.24:-1.115,.189,.144,.121,.026,.012)});let u=new bi;u.moveTo(-.1,0),u.lineTo(0,.129),u.lineTo(.1,0),u.lineTo(.037,0),u.lineTo(.037,-.161),u.lineTo(-.037,-.161),u.lineTo(-.037,0),u.lineTo(-.1,0),us(n,new nr(u,{depth:.009,bevelSize:.005,bevelThickness:.005,bevelSegments:2}),i,-1.58,.846,.157);let h=$m(n);return h.userData.update=(p,d)=>{a.position.x=.24*d},h}function Pt(n,e=.08,t=.36){return new Ti({color:n,metalness:e,roughness:t})}function Dt(n,e,t,i,r=.04){let s=new At(new hr(...e,3,r),i);return s.position.set(...t),n.add(s),s}function jm(n,e,t,i,r=512,s=512){let o=document.createElement("canvas");o.width=r,o.height=s;let a=o.getContext("2d");i(a,r,s);let c=new Si(o);c.colorSpace=It,c.anisotropy=4;let l=new At(new Jn(...e),new Qi({map:c,transparent:!0,depthWrite:!1}));return l.position.set(...t),n.add(l),l}function Cc(n,e,t,i,r,s,o,a,c="bold 94px Arial"){let l=t/i,u=Math.round(128*l);return jm(n,[t,i],[r,s,o],(h,p,d)=>{h.textAlign="center",h.textBaseline="middle",h.fillStyle=a,h.font=c,h.fillText(e,p/2,d*.54,p-3)},u,128)}function WS(){let n=new St,e=Pt(2697776,.38,.28),t=Pt(12172746,.78,.24),i=Pt(1052950,.21,.27),r=Pt(592656),s=Pt(16184040),o=Pt(4869204,.09,.47),a=Pt(16739096,.06,.45),c=Pt(11971327);Dt(n,[2.81,3.85,.47],[0,0,-.1],i,.217),Dt(n,[2.815,3.84,.249],[0,.006,.025],t,.12),Dt(n,[2.83,3.87,.42],[0,.015,.219],e,.19),Dt(n,[2.46,.758,.094],[0,1.355,.435],r,.047),Dt(n,[2.39,.693,.059],[0,1.355,.471],Pt(8492425,.15,.21),.029),jm(n,[2.3,.625],[0,1.355,.503],(d,g,x)=>{let m=d.createLinearGradient(0,0,0,x);m.addColorStop(0,"#a1b0a2"),m.addColorStop(1,"#ccddc6"),d.fillStyle=m,d.fillRect(0,0,g,x),d.font="bold 43px monospace",d.fillStyle="#385042",d.fillText("REG     01",30,56),d.fillRect(30,80,112,3),d.font="bold 167px monospace",d.textAlign="right",d.fillStyle="#172620",d.fillText("Y = \u03B2X + \u03B5",g-22,x-39,g*.86),d.fillStyle="#ffffff22",d.beginPath(),d.moveTo(50,0),d.lineTo(210,0),d.lineTo(390,x),d.lineTo(230,x),d.closePath(),d.fill()},1024,278),Cc(n,"EKONOMETR\u0130",1.05,.166,-.674,.838,.435,"#f1f1ec","bold 96px Arial"),[16739112,16750690,16767897].forEach((d,g)=>{Dt(n,[.102,.094,.011],[.882+g*.109,.838,.433],Pt(d),.005).rotation.z=.3});let l=[["OLS","ARDL","VECM","AC"],["7","8","9","\xF7"],["4","5","6","\xD7"],["1","2","3","\u2212"],["0",",","=","+"]],u=[];for(let d=0;d<l.length;d++)for(let g=0;g<4;g++){let x=(g-1.5)*.615,m=.427-d*.491,f=d===0,T=f?.605:.582,S=new St;S.position.set(x,m,.437),n.add(S),u.push(S);let _=g===3?a:f?o:d===4&&g===2?c:s;Dt(n,[T,.466,.052],[x,m-.013,.446],r,.03),Dt(S,[T-.058,.402,.184],[0,0,.094],_,.086),Cc(S,l[d][g],f?.406:.342,f?.185:.3,0,.002,.19,g===3||f?"#ffffff":"#191a21",f?"bold 95px Arial":"600 104px Arial")}let h=new Array(u.length).fill(0),p=n.userData;return Object.assign(p,{keys:u,over:-1,down:-1}),p.update=(d,g,x)=>{let m=!1;for(let f=0;f<u.length;f++){let T=0;p.over<0&&g>.01&&(T=Math.max(T,.07*g*Math.max(0,Math.cos(5*d-f*1.728))**8)),f===p.over&&(T=.05),f===p.down&&(T=.12),h[f]+=(T-h[f])*(1-Math.exp(-x/(T>h[f]?22:55))),Math.abs(T-h[f])>.002&&(m=!0),u[f].position.z=.437-h[f]}return m},n}function XS(){let n=new St,e=Pt(16743184,.07,.26),t=Pt(15094537,.16,.24);Dt(n,[3.78,2.61,.23],[0,-.16,-.31],t,.11),Dt(n,[1.64,.48,.225],[-1.07,1.17,-.311],t,.11),Dt(n,[3.75,.29,.84],[0,-1.355,0],t,.14);let i=[];for(let s=0;s<3;s++){let o=new St;n.add(o),i.push(o);let a=[-.125,.115,-.028][s];if(o.rotation.z=a,o.position.set([-.16,.18,.015][s],.275-s*.118,-.1+s*.19),Dt(o,[3.04,2.7,.065],[0,0,0],Pt([5391324,16764757,16644848][s]),.032),s===2){Cc(o,"VER\u0130   /   06",1.18,.23,-.7,1.06,.037,"#0e203a");for(let c=0;c<4;c++)Dt(o,[2.59,.018,.008],[0,.815-.145*c,.035],Pt(9541289),.002);for(let c=0;c<3;c++)Dt(o,[.015,.48,.008],[-.82+.8*c,.575,.035],Pt(9541289),.002)}}let r=new St;n.add(r),r.position.set(0,-1.39,.409),Dt(r,[3.85,2.205,.187],[0,1.056,0],e,.093),Dt(r,[1.782,.693,.054],[-.783,1.575,.103],Pt(16773069),.027),Cc(r,"DATA",.87,.413,-1.018,1.595,.135,"#29202b","bold 98px Arial");for(let s=0;s<12;s++)Dt(r,[.015+.009*(s%3),.327,.008],[-.472+.044*s,1.579,.14],Pt(2302763),.002);return r.rotation.x=.077,n.userData.update=(s,o)=>{r.rotation.x=.085+.138*o,i.forEach((a,c)=>{a.position.y=.275-c*.118+(.18+.03*c)*o,a.rotation.z=[-.125,.115,-.028][c]*(1+.62*o)})},n}var Jm=[WS,XS,Zm,Km],qS=[[-.33,-.31,-.135],[-.215,-.33,-.08],[-.28,.34,.145],[-.235,-.345,-.115]];function Qm(n,e,t){let i=n.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});if(!i)return null;let r=new Ec({canvas:n,context:i,alpha:!0,antialias:!0});r.setClearColor(0,0);let s=new fo,o=new Ft(26,1,.1,50);o.position.set(0,0,11.98);let a=new Io(16775930,9871834,1.14);s.add(a);for(let[N,j,q]of[[[-4,6,6],16774892,2.02],[[5,1,3],13489663,.73],[[3,4,-4],16775935,3.2]]){let re=new Do(j,q);re.position.set(...N),s.add(re)}let c=document.createElement("canvas");c.width=512,c.height=256;let l=c.getContext("2d");l.scale(.5,.5),l.fillStyle="#444551",l.fillRect(0,0,1024,512);for(let[N,j,q,re]of[[100,36,140,230],[10,260,320,20],[490,56,88,212],[675,80,120,110],[822,119,105,38],[924,55,100,188]])l.fillStyle="#fff",l.fillRect(N,j,q,re);let u=new Si(c);u.mapping=es,u.colorSpace=It,s.environment=u,s.environmentIntensity=.86;let h=[],p=0,d=0,g=0,x=1,m=0,f=0,T=0,S=0,_=0,E=0,C=0,R=!1,I,M=!1,y,w,z=1,B=0,V=0,Y=!1,G=0,Q=!1;function k(){let N=Math.round(x*Math.min(1016,n.clientWidth*Math.min(devicePixelRatio,1.55)));N>0&&n.width!==N&&(r.setSize(N,N,!1),Y||ne())}function oe(N,j,q=!1){pe(N,j,!q),q||(V=performance.now()-g,ne())}function pe(N,j,q){w&&(s.remove(w),w=null),y&&q&&s.remove(y),y&&!q&&(w=y),y=h[N]??(h[N]=Jm[N]()),y===w&&(w=null),g=w?590:820,s.add(y),f=N,z=j,V=performance.now(),Fe()}function W(N,j,q,re,Ve,Oe){let[A,v,O]=qS[j];N.rotation.set(A+S*.22+Math.sin(q*.9)*.026,v+T*.35+Math.sin(q*.72)*.068+re,O+T*.047+Math.sin(q*.64)*.019-re*.14),N.position.set(Oe,Math.sin(q*1.6)*.051+.018,0),N.scale.setScalar(Ve);let $=N.userData.update?.(q,C,G);N===y&&(Q=!!$)}function ne(N=performance.now()){if(!y)return;let j=e.matches,q=Math.max(0,Math.min(36,N-B)),re=j?0:d+=q/1e3;G=q;let Ve=j?1:1-Math.exp(-q*.011);T+=((j?0:_)-T)*Ve,S+=((j?0:E)-S)*Ve,C+=((R&&!j?1:0)-C)*Ve;let Oe=j?1:Math.max(0,Math.min(1,(N-V)/g)),A=(1-Math.cos(Oe*Math.PI))*.5;w&&(Oe>=1?(s.remove(w),w=null):W(w,h.indexOf(w),re,z*A*1.38,Math.max(.001,(1-A)*(1+C*.04)),-z*2.08*A));let v=1-(1-Oe)**4,O=w?Math.max(.001,A):.62+.38*v;W(y,f,re,w?-z*(1-A)*1.32:-(1-v)*1.35,O*(1+C*.04),w?z*2.08*(1-A):0),r.render(s,o),B=N}function Se(N){if(!n.isConnected||document.hidden||Y){M=!1;return}if(e.matches){ne(N),M=!1;return}if(N-B>=13){let re=N-B;x===1&&re>45&&re<210?m++:m=Math.max(0,m-1),m>=8?(x=.72,t(),k()):ne(N)}let j=Math.abs(_-T)+Math.abs(E-S)+Math.abs(Number(R)-C)>.006,q=Q||R&&y?.userData.keys;w||B-V<g||j||q?I=requestAnimationFrame(Se):M=!1}function Fe(){!M&&!Y&&(M=!0,I=requestAnimationFrame(Se))}function K(N){if(Y===N)return;Y=N;let j=performance.now();if(Y)cancelAnimationFrame(I),M=!1,p=j;else{let q=j-p;V+=q,B+=q,Fe()}}let ae=new Lo,ue=new ge;function we(N,j){let q=y?.userData.keys;if(!q||w)return-1;y.updateMatrixWorld(!0),ae.setFromCamera(ue.set(N,-j),o);let re=ae.intersectObjects(q,!0)[0]?.object;for(;re&&!q.includes(re);)re=re.parent;return q.indexOf(re)}function be(N,j){let q=y?.userData;q?.keys&&q[N]!==j&&(q[N]=j,Fe())}let Ue=new ResizeObserver(k);Ue.observe(n);let je=[1,3,2],Le=0,P=0;function te(N){s.add(N),r.setScissorTest(!0),r.setScissor(0,0,1,1),r.render(s,o),r.setScissorTest(!1),s.remove(N),ne()}function J(){if(!(!je.length||!n.isConnected)){if(!Y&&!document.hidden&&!M){let N=je.shift();h[N]||te(h[N]=Jm[N]())}je.length&&ie()}}function ie(){Le=setTimeout(()=>{window.requestIdleCallback?P=requestIdleCallback(J):J()},300)}return ie(),oe(0,1,!0),V-=g,k(),{keyAt:we,point:N=>be("over",N),press:N=>be("down",N),show:oe,move(N,j,q){q||(N=0,j=0),!(_===N&&E===j&&R===q&&!e.matches)&&(_=N,E=j,R=q,Fe())},pause:K,dispose(){Ue.disconnect(),cancelAnimationFrame(I),clearTimeout(Le),P&&window.cancelIdleCallback(P);for(let N of h)N?.traverse(j=>{j.geometry?.dispose();for(let q of[j.material].flat())q&&(q.map?.dispose(),q.dispose())});u.dispose(),r.dispose()}}}var ti=matchMedia("(prefers-reduced-motion: reduce)"),Gh=[.2,.85,.22,1],hs=n=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${n}"/></svg>`,eg=hs("M4 12h16m-7-7 7 7-7 7"),Hh=hs("M5 19 19 5M6 5h13v13"),YS=hs("M5 5l14 14M5 19 19 5"),ng=hs("M3 9h4l5-4v14l-5-4H3zM15.5 8.6a5 5 0 0 1 0 6.8M18 5a9.2 9.2 0 0 1 0 14"),ig=hs("M3 9h4l5-4v14l-5-4H3zM16 9l6 6M16 15l6-6");function rg(){return'<button type="button" class="speaker" title="'+(un()?"Sesi kapat":"Sesi a\xE7")+'" aria-label="Ses efektleri" aria-pressed="'+un()+'">'+(un()?ng:ig)+"</button>"}var Ho=[["Modeller","\xD6rnek verilerle OLS, ARDL veya VECM \xE7al\u0131\u015Ft\u0131r.","Model se\xE7"],["Veri setleri","Alt\u0131 \xF6rnekten birini se\xE7ip kendi denklemini kur.","Veri se\xE7"],["Dosya a\xE7","Excel veya CSV dosyan\u0131 buraya b\u0131rak. En fazla 10 MB.","Dosya se\xE7"],["K\u0131lavuz","EViews\u2019te kulland\u0131\u011F\u0131n i\u015Flemleri burada ad\u0131m ad\u0131m bul.","K\u0131lavuzu a\xE7"]],sg=[["ilk-model","OLS","T\xFCketim, gelir ve faiz","\u03B2","#4383ff"],["ilk-ardl","ARDL","K\u0131sa ve uzun d\xF6nem","\u03A3","#ff7436"],["ilk-vecm","VECM","Hata d\xFCzeltme","\u0394","#8552fa"]],og=[["tuketim","T\xFCketim","60 \xE7eyrek","M3 5h3l3 12h10l2-9H7M10 20h.1M18 20h.1","#fb7331"],["talep","Talep","60 \xE7eyrek","M4 4h8l9 9-8 8-9-9zM8 8h.1","#556dff"],["pwt","T\xFCrkiye","1950\u20132023","M2 9l10-6 10 6H2zm4 3v6m6-6v6m6-6v6M3 21h18","#f64660"],["mroz","Emek arz\u0131","753 g\xF6zlem","M8 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8m-6 9v-1a6 5 0 0 1 12 0v1m2-16a4 4 0 0 1 0 7m1 3q5 1 5 6","#8052ea"],["grunfeld","Yat\u0131r\u0131m","10 firma","M3 8h18v12H3zM8 8V4h8v4M3 12q9 4 18 0M12 13v3","#0e9d9d"],["getiri","Hisse getirisi","600 ay","M10 15h4a3 3 0 1 0 0-6h-4a2 2 0 0 1 0-4h5M12 2v16M5 3q-7 8 0 15m14-15q7 8 0 15M6 21h12","#1378de"]];function ag(n){return`<span class="gem" aria-hidden="true" style="--tone:${n[4]}">${n[3].length===1?n[3]:hs(n[3])}</span>`}function lg(n){return n>1?"":`<span class="pocket p${n}">${(n?og:sg).map(ag).join("")}</span>`}function tg(n){let e=(n?og:sg).map((t,i)=>`<button type="button" ${i?"":"autofocus"} class="app-item" data-e="${n?"ornek":t[0]}" ${n?'data-ornek="'+t[0]+'"':""}><span class="emblem">${ag(t)}</span><span class="caption"><b>${t[1]}</b><small>${t[2]}</small></span></button>`).join("");return`<dialog class="kit" aria-labelledby="folder${n}" id="apps${n}"><section class="box"><div class="sheet" aria-hidden="true"></div>
 <header>${rg()}<h2 id="folder${n}">${n?"Veri setleri":"Model se\xE7"}</h2><button class="dismiss" aria-label="Kapat">${YS}</button></header>
 <div class="tiles">${e}</div><p role="status" class="note"></p></section></dialog>`}function $S(n,e){return`<div class="giris gallery" id="birak" data-page="0">
 <header class="mast">
 <div class="word"><svg viewBox="0 0 36 32" fill="currentColor" aria-hidden="true"><path d="M8 2h27l-5 7H3zM5 12.5h25l-5 7H0zM4 23h20l-5 7H0z"/></svg>Ekonometri</div>
 <nav aria-label="H\u0131zl\u0131 eri\u015Fim">${Ho.map((t,i)=>`<button type="button" data-jump="${i}">${t[0]}${i===3?Hh:""}</button>`).join("")}<span class="tracker"></span></nav>
 </header>
 <div class="feature">
 <button class="object" tabindex="-1" aria-label="Modelleri a\xE7" type="button"><span class="pool"></span><span class="still" aria-hidden="true"></span><canvas aria-hidden="true"></canvas></button>
 <div class="legend"><div class="edition"><span>01</span> <em>/</em> 04</div>
 <div class="mask"><h1>Modeller</h1></div>
 <p class="desc">${Ho[0][1]}</p>
 <button type="button" class="go">${lg(0)}<span>Model se\xE7</span>${Hh}</button>
 <input type="file" id="dosya" hidden accept=".xlsx,.xlsm,.csv" aria-label="Dosya se\xE7">
 </div>
 </div>
 <div class="basement"><div class="message"><p class="alt" role="status"></p>${n?`<p class="oops" role="alert">${n} <a target="_blank" href="${e}#veri" rel="noopener">Aktar\u0131m k\u0131lavuzu</a></p>`:""}</div>
 <div class="advance">${rg()}<button type="button" aria-label="\xD6nceki sahne" data-step="-1">${eg}</button><button type="button" aria-label="Sonraki sahne" data-step="1">${eg}</button></div></div>
 <div class="droptext">Dosyan\u0131 buraya b\u0131rak</div>${tg(0)}${tg(1)}</div>`}function KS(n,e){let t=document.querySelector(".filigran");n.prepend(t);let i=new AbortController,r=(W,ne,Se)=>W.addEventListener(ne,Se,{signal:i.signal}),s=W=>n.querySelector(W),o=s(".object"),a=s("h1"),c=s(".go"),l=!1,u=null,h=0,p=!1,d=null,g=!1,x=!1,m,f=()=>{let W=s(".alt").textContent;for(let ne of n.querySelectorAll(".note"))ne.textContent=W},T=new MutationObserver(f);T.observe(s(".alt"),{childList:!0}),f();function S(){let W=s('[data-jump="'+h+'"]'),ne=s(".tracker");ne.style.transform="translateX("+W.offsetLeft+"px) scaleX("+W.offsetWidth+")",n.querySelectorAll("[data-jump]").forEach(Se=>Se.setAttribute("aria-current",Se===W?"page":"false"))}let _=new ResizeObserver(S);_.observe(s("nav")),S();function E(){if(ti.matches)return;let W=Ho[h][0].split(" ");a.setAttribute("aria-label",Ho[h][0]),a.replaceChildren(),W.forEach((ne,Se)=>{let Fe=document.createElement("span");Fe.textContent=ne,Se&&a.append(" "),a.append(Fe),Ws(Fe,{transform:["translate3d(0,106%,0) rotate(3deg)","translate3d(0,0,0) rotate(0deg)"]},{duration:.57,delay:Se*.06,ease:Gh})}),Ws(s(".desc"),{opacity:[0,1],transform:["translateY(16px)","translateY(0px)"]},{duration:.44,delay:.105,ease:Gh}),Ws(c,{opacity:[0,1],transform:["translateY(12px)","translateY(0px)"]},{duration:.44,delay:.135,ease:Gh})}let C;function R(W){C?.cancel(),C=s(".still").animate([{transform:"perspective(1000px) translateX("+W*9+"%) rotateY("+W*-27+"deg) scale(.83)",opacity:0},{transform:"perspective(1000px) translateX(0) rotateY(0deg) scale(1)",opacity:1}],{duration:480,easing:"cubic-bezier(.15,.8,.22,1)"})}function I(W,ne=1){if(kn("scene"),!ti.matches&&!l){s(".previous-scene")?.remove();let ae=document.createElement("div");ae.className="previous-scene",ae.dataset.page=h,n.prepend(ae),ae.animate({opacity:[1,0]},{duration:395,easing:"ease-in-out",fill:"both"}).onfinish=()=>ae.remove()}h=(W+4)%4,n.dataset.page=h;let[Se,Fe,K]=Ho[h];if(a.setAttribute("aria-label",Se),a.textContent=Se,s(".desc").textContent=Fe,s(".edition span").textContent="0"+(h+1),c.innerHTML=lg(h)+"<span>"+K+"</span>"+Hh,o.setAttribute("aria-label",["Modelleri a\xE7","Veri setlerini a\xE7","Disketten dosya se\xE7","Ders k\u0131lavuzunu a\xE7"][h]),S(),E(),ti.matches){u?.show(h,ne);return}u&&(n.classList.remove("three"),u.pause(!0)),R(ne)}let M,y;function w(){Kd(!un());for(let W of n.querySelectorAll(".speaker"))W.setAttribute("aria-pressed",String(un())),W.title=un()?"Sesi kapat":"Sesi a\xE7",W.innerHTML=un()?ng:ig;un()&&kn("toggle")}async function z(W){if(!(p||!W.open)){p=!0,kn("close");try{await y?.close()}finally{i.signal.aborted||(W.close(),y?.dispose(),y=null,M?.focus({preventScroll:!0}),u?.pause(document.hidden)),p=!1}}}function B(W,ne,Se=h){if(Se===2)return kn("select"),s("#dosya").click();if(Se===3){kn("paper"),window.open(e,"_blank","noopener");return}let Fe=s("#apps"+Se);p||s("dialog[open]")||(M=W===o?c:W,u?.pause(!0),kn("open"),Fe.showModal(),y=Hd(Fe,W,ne,ti,!1))}r(window,"resize",()=>{p||(y?.dispose(),y=null)}),r(n,"pointerdown",W=>{n.classList.add("by-pointer"),W.target.closest("button")&&Yd()}),r(n,"click",W=>{let ne=W.target.closest("button");if(W.target.matches("dialog"))return z(W.target);if(ne){if(ne.matches(".speaker"))return w();if(ne.matches(".app-item")){if(p){W.stopPropagation();return}kn("select")}if(ne.matches(".dismiss"))return z(ne.closest("dialog"));if(ne.matches("[data-step]")){let Se=Number(ne.dataset.step);I(h+Se,Se)}if(ne.matches("[data-jump]")&&B(ne,W,Number(ne.dataset.jump)),ne===c||ne===o){if(!g)if(clearTimeout(m),ne===o&&x){let Se=h;m=setTimeout(()=>{Se===h&&B(ne,W,Se)},130)}else B(ne,W);g=!1,x=!1}}});for(let W of n.querySelectorAll("dialog"))r(W,"cancel",ne=>{ne.preventDefault(),z(W)});r(window,"keydown",W=>{if(n.classList.remove("by-pointer"),W.metaKey||W.ctrlKey||W.altKey||s("dialog[open]")||W.repeat||!["ArrowLeft","ArrowRight"].includes(W.key))return;let ne=W.key==="ArrowLeft"?-1:1;W.preventDefault(),I(h+ne,ne)});let V=W=>{let ne=o.getBoundingClientRect(),Se=Fe=>Math.min(1,Math.max(-1,Fe));return[Se((W.clientX-ne.left)/ne.width*2-1),Se((W.clientY-ne.top)/ne.height*2-1)]};r(o,"pointerdown",W=>{if(g=!1,x=!1,d=W.clientX,o.setPointerCapture(W.pointerId),h||!u||!n.classList.contains("three"))return;let ne=u.keyAt(...V(W));ne>=0&&(x=!0,u.press(ne),kn("press"))}),r(o,"pointercancel",()=>{d=null,x=!1,u?.press(-1)}),r(o,"pointerup",W=>{if(u?.press(-1),d!==null&&Math.abs(W.clientX-d)>36){let ne=W.clientX<d?1:-1;g=!0,I(h+ne,ne),setTimeout(()=>g=!1,240)}d=null}),r(o,"pointermove",W=>{if(!u||W.pointerType!=="mouse"||ti.matches||s("dialog[open]"))return;n.classList.contains("three")||(u.pause(!1),u.show(h,1),n.classList.add("three"),s("canvas").animate([{opacity:0},{opacity:1}],{duration:180}));let[ne,Se]=V(W);u.move(ne,Se,!!W.target.closest(".object")),u.point(h?-1:u.keyAt(ne,Se))}),r(o,"pointerleave",()=>{u?.point(-1),u?.move(0,0,!1)}),r(n,"dragleave",W=>{W.relatedTarget&&n.contains(W.relatedTarget)&&W.stopPropagation()}),r(document,"visibilitychange",()=>u?.pause(document.hidden||!!s("dialog[open]"))),r(ti,"change",()=>u?.move(0,0,!1)),E();let Y,G=0,Q=0,k=[];function oe(){l=!0,n.classList.add("light")}function pe(W){if(n.isConnected){if(document.hidden||s("dialog[open]")||h||ti.matches)return oe();if(G||(G=W),Q&&k.push(W-Q),Q=W,W-G<600){Y=requestAnimationFrame(pe);return}if(k.sort((ne,Se)=>ne-Se)[k.length>>1]>50)return oe();try{if(u=Qm(s("canvas"),ti,oe),!u)return oe();n.classList.add("three"),s("canvas").animate([{opacity:0},{opacity:1}],{duration:180}),r(s("canvas"),"webglcontextlost",()=>{n.classList.remove("three"),u?.pause(!0),u?.dispose(),u=null,oe()})}catch(ne){oe(),console.warn("3B g\xF6r\xFCn\xFCm ba\u015Flat\u0131lamad\u0131.",ne)}}}return ti.matches||(R(1),Y=requestAnimationFrame(pe)),()=>{clearTimeout(m),C?.cancel(),y?.dispose(),document.body.prepend(t),cancelAnimationFrame(Y),_.disconnect(),T.disconnect(),i.abort(),u?.dispose()}}return vg(ZS);})();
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
