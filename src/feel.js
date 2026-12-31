import{getItem as t}from'./cosmetics.js';import{PLAYER_R as e,COIN_R as l,HAZARD_HIT_R as o,COIN_PICKUP_R as n}from'./core.js'
;const a=2*Math.PI,i=100,r=Math.max(4,Number(e)||4),s=Math.max(2,Number(o)||3),c=1.15*r,f=Math.max(4,Number(n)||7.5),h=Math.max(11,Math.min((f-.55)/.522,3.35*(Number(l)||4))),d=12.5,u=[255,70,95],g=[90,255,190],y=[255,255,255],m='-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif',b={dot:'dot-lime',sweeper:'sweeper-licorice',coin:'coin-drop',theme:'theme-candy',trail:'trail-none'
},p={rope:0,cane:1,worm:2,mint:3,swirl:4,taffy:5,gold:6},x={drop:0,lemon:1,wrapped:2,sprinkles:3,cherry:4},M={none:0,sparkle:1,goo:2,bubbles:3,fizz:4},S={m:[141,255,58],l:[230,255,194],d:[60,154,18],g:[196,255,107],chew:1,gloss:.95,grain:.08
},k=[['#3a2244','#8c6aa0','#150a1c'],['#ff2f55','#fff6f0','#a80f2b'],['#5fe06a','#fff27a','#b3243f'],['#2fd6b3','#eafff8','#0f7a68'],['#ff4f8b','#fff1f5','#b0174a'],['#4aa8ff','#ffd1e8','#2350b8'],['#ffc93c','#fff6c9','#a86a00']],P=[['#ff9f1c','#fff0a8','#c25e00'],['#ffe14a','#fffbd1','#c79a00'],['#b06bff','#f1dcff','#5f2bb8'],['#ff6fb5','#fff6fb','#a82a6b'],['#e01b3f','#ff9bb0','#7d0a24']],v={
m:[58,18,63],l:[255,122,184],d:[21,6,32],g:[255,209,102],grain:.25},T={m:[255,224,102],l:[255,255,255],d:[255,159,28],g:[255,246,176]};function C(t,e,l){return t<e?e:t>l?l:t}function w(t,e){return t+Math.random()*(e-t)}function R(t,e){return'rgba('+t[0]+','+t[1]+','+t[2]+','+e+')'}function F(t,e){
return[Math.min(255,Math.round(t[0]*e)),Math.min(255,Math.round(t[1]*e)),Math.min(255,Math.round(t[2]*e))]}function N(t,e,l){return[Math.round(t[0]+(e[0]-t[0])*l),Math.round(t[1]+(e[1]-t[1])*l),Math.round(t[2]+(e[2]-t[2])*l)]}function W(t,e){return N(t,y,e)}function A(t,e,l){t=(t%1+1)%1;const o=l<.5?l*(1+e):l+e-l*e,n=2*l-o,a=t=>(t=(t%1+1)%1)<1/6?n+6*(o-n)*t:t<.5?o:t<2/3?n+(o-n)*(2/3-t)*6:n
;return[Math.round(255*a(t+1/3)),Math.round(255*a(t)),Math.round(255*a(t-1/3))]}function B(t){if('string'!=typeof t)return null;const e=/^#([0-9a-f]{6})$/i.exec(t.trim());if(!e)return null;const l=parseInt(e[1],16);return[l>>16&255,l>>8&255,255&l]}function E(t){const e=1.70158;return 1+(e+1)*Math.pow(t-1,3)+e*Math.pow(t-1,2)}function I(t,e,l,o,n,a){const i=Math.min(a,o/2,n/2);t.beginPath(),
t.moveTo(e+i,l),t.lineTo(e+o-i,l),t.arcTo(e+o,l,e+o,l+i,i),t.lineTo(e+o,l+n-i),t.arcTo(e+o,l+n,e+o-i,l+n,i),t.lineTo(e+i,l+n),t.arcTo(e,l+n,e,l+n-i,i),t.lineTo(e,l+i),t.arcTo(e,l,e+i,l,i),t.closePath()}function G(t){if('undefined'==typeof document)return null;const e=document.createElement('canvas');e.width=128,e.height=128;const l=e.getContext('2d');if(!l)return null
;const o=l.createRadialGradient(64,64,0,64,64,64);return o.addColorStop(0,R(t,.95)),o.addColorStop(.25,R(t,.5)),o.addColorStop(.55,R(t,.16)),o.addColorStop(1,R(t,0)),l.fillStyle=o,l.fillRect(0,0,128,128),e}export function createRenderer(e){if(!e||'function'!=typeof e.getContext)throw new Error('createRenderer(canvas): canvas required');const l=e.getContext('2d',{alpha:!1})
;if(!l)throw new Error('createRenderer(canvas): no 2d context');try{e.style.cssText='position:fixed;inset:0;width:100%;height:100%;display:block;touch-action:none'}catch(t){}const o={dot:b.dot,sweeper:b.sweeper,coin:b.coin,theme:b.theme,trail:b.trail};let n=[0,[92,40,62],[46,18,32],[16,8,16],[110,42,80],[52,18,42],[255,130,190],[255,209,102],[255,209,102],.25],r=S,f={kind:0,m:B(k[0][0]),
l:B(k[0][1]),d:B(k[0][2]),g:B(k[0][1]),gloss:.8},q={kind:0,m:B(P[0][0]),l:B(P[0][1]),d:B(P[0][2]),glow:B(P[0][1])},z={mode:0,m:T.m,l:T.l,g:T.g},L=null,O=null,D=n[7],V=0,j=-1,J=null,U=null,Y=null,H=null,Q=-1,$=0,K=0,X=!1;const Z=[],_=[];let tt=0,et=0,lt=0,ot=0,nt=0,at=0,it=0,rt=0,st=0,ct=0,ft=null,ht=0,dt=0,ut=!1,gt=0,yt=0;const mt=[];let bt=0,pt=0,xt=0,Mt=0,St=0,kt=0,Pt=0;function vt(){if(O=null,
'undefined'==typeof document||!L)return;const{w:t,h:e,dpr:l,cx:i,cy:r,R:s}=L,c=document.createElement('canvas');c.width=Math.max(1,Math.round(t*l)),c.height=Math.max(1,Math.round(e*l));const f=c.getContext('2d');if(!f)return;f.setTransform(l,0,0,l,0,0),f.fillStyle=R(n[4],1),f.fillRect(0,0,t,e);let h=f.createRadialGradient(i,.82*r,0,i,r,.82*Math.max(t,e));h.addColorStop(0,R(n[1],1)),
h.addColorStop(.5,R(n[2],1)),h.addColorStop(1,R(n[3],1)),f.fillStyle=h,f.fillRect(0,0,t,e),h=f.createRadialGradient(i-.25*s,r-.3*s,.05*s,i,r,1.02*s),h.addColorStop(0,R(n[4],1)),h.addColorStop(.66,R(n[5],1)),h.addColorStop(1,R(F(n[5],.55),1)),f.beginPath(),f.arc(i,r,s,0,a),f.fillStyle=h,f.fill(),f.save(),f.beginPath(),f.arc(i,r,s,0,a),f.clip(),f.strokeStyle=R(n[6],.1),
f.lineWidth=Math.max(2,.075*s),f.lineCap='round';for(let t=0;t<2;t++)f.beginPath(),f.arc(i,r,s*(.52+.26*t),.5*t-2.7,.4*t-1),f.stroke();const d=function(t){let e=Math.abs(Math.floor(t))%2147483646+1;return function(){return e=16807*e%2147483647,(e-1)/2147483646}}(7+13*o.theme.length),u=[n[6],n[7],n[8],y],g=Math.round(8+28*(n[9]||0));for(let t=0;t<g;t++){const e=d()*a,l=Math.sqrt(d())*s*.9;f.save(),
f.translate(i+Math.cos(e)*l,r+Math.sin(e)*l),f.rotate(d()*a),f.fillStyle=R(u[t%4],.28),I(f,.024*-s,.009*-s,.048*s,.018*s,.009*s),f.fill(),f.restore()}h=f.createRadialGradient(i-.45*s,r-.55*s,0,i-.45*s,r-.55*s,.9*s),h.addColorStop(0,'rgba(255,255,255,0.10)'),h.addColorStop(1,'rgba(255,255,255,0)'),f.fillStyle=h,f.fillRect(i-s,r-s,2*s,2*s),f.restore(),O=c}function Tt(){
let t='undefined'!=typeof window&&window.innerWidth||360,l='undefined'!=typeof window&&window.innerHeight||640,o=0,n=0;try{const a=e.getBoundingClientRect();a&&a.width>0&&a.height>0&&(t=a.width,l=a.height,o=a.left||0,n=a.top||0)}catch(t){}t=Math.max(200,Math.round(t)),l=Math.max(200,Math.round(l))
;const a=Math.min(2,Math.max(1,'undefined'!=typeof window&&window.devicePixelRatio||1)),r=Math.round(t*a),s=Math.round(l*a);e.width!==r&&(e.width=r),e.height!==s&&(e.height=s);const c=function(){const t={top:0,right:0,bottom:0,left:0};if('undefined'==typeof document||!document.body)return t;try{const t=document.createElement('div')
;t.style.cssText='position:fixed;top:0;left:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);',document.body.appendChild(t);const e=getComputedStyle(t),l={top:parseFloat(e.paddingTop)||0,right:parseFloat(e.paddingRight)||0,bottom:parseFloat(e.paddingBottom)||0,
left:parseFloat(e.paddingLeft)||0};return t.parentNode.removeChild(t),l}catch(e){return t}}(),f=C(Math.min(t,l)/390,.8,1.3),h=l>=.95*t,d=Math.max(12,16*f),u=function(){try{if('undefined'==typeof document)return 0;const t=document.querySelector&&document.querySelector('.hud-top')||document.getElementById&&document.getElementById('hud-pot');if(t&&t.getBoundingClientRect){
const e=t.getBoundingClientRect();if(e&&e.height>4)return e.bottom}}catch(t){}return 0}(),g=u>0?u-n+80*f:c.top+108*f,y=u>0?u-n+9*f:c.top+12*f+11+3+C(.076*t,27,38)+10,m=h?c.bottom+136*f+24:Math.max(c.bottom,12)+18,b=Math.max(80,t-c.left-c.right-2*d),p=Math.max(80,l-g-m),x=Math.max(40,Math.min(b,p)/2);L={w:t,h:l,dpr:a,ox:o,oy:n,cx:c.left+d+b/2,cy:g+p/2,R:x,s:x/i,ui:f,ss:c,hudY:y},vt()}function Ct(){
D=function(t){if(!t)return n[7];const e=function(t){const e=t[0]/255,l=t[1]/255,o=t[2]/255,n=Math.max(e,l,o),a=Math.min(e,l,o),i=(n+a)/2,r=n-a;let s=0,c=0;return r&&(c=i>.5?r/(2-n-a):r/(n+a),s=n===e?(l-o)/r+(l<o?6:0):n===l?(o-e)/r+2:(e-l)/r+4,s/=6),[s,c,i]}(n[7]);return A(e[0]+.072*t,C(e[1]+.03*t,0,1),C(e[2]+.025*t,0,.72))}(V),J=G(D);try{const e=document.documentElement.style
;e.setProperty('--accent',function(t){let e='#';for(let l=0;l<3;l++)e+=C(Math.round(t[l]),0,255).toString(16).padStart(2,'0');return e}(D)),e.setProperty('--accent-rgb',(t=D)[0]+','+t[1]+','+t[2])}catch(t){}var t}function wt(){let e=t(o.dot),l=e&&e.colors||{},a=e&&e.texture||{};const i=/rainbow/.test(o.dot)?1:/ghost/.test(o.dot)?2:0;r={m:B(l.main)||S.m,l:B(l.light)||S.l,d:B(l.dark)||S.d,
g:B(l.glow)||S.g,chew:null==a.chew?S.chew:a.chew,gloss:null==a.gloss?S.gloss:a.gloss,grain:null==a.grain?S.grain:a.grain,flag:i},e=t(o.sweeper),l=e&&e.colors||{},a=e&&e.texture||{};let s=e&&null!=p[e.shape]?p[e.shape]:0;f={kind:s,m:B(l.main)||B(k[s][0]),l:B(l.light)||B(k[s][1]),d:B(l.dark)||B(k[s][2]),g:B(l.glow)||B(k[s][1]),gloss:null==a.gloss?.8:a.gloss},e=t(o.coin),l=e&&e.colors||{},
















s=e&&null!=x[e.shape]?x[e.shape]:0,q={kind:s,m:B(l.main)||B(P[s][0]),l:B(l.light)||B(P[s][1]),d:B(l.dark)||B(P[s][2]),glow:B(l.glow)||B(P[s][1])},e=t(o.theme),l=e&&e.colors||{},a=e&&e.texture||{};const c=B(l.main)||v.m,h=B(l.light)||v.l,d=B(l.dark)||v.d,u=B(l.glow)||v.g;n=[0,N(c,h,.3),N(d,c,.45),F(d,.5),N(c,h,.34),N(d,c,.25),h,u,u,null==a.grain?v.grain:a.grain],e=t(o.trail),l=e&&e.colors||{},
s=e&&null!=M[e.shape]?M[e.shape]:0,z={mode:s,m:B(l.main)||T.m,l:B(l.light)||T.l,g:B(l.glow)||T.g},U=G(r.g),Y=G(q.glow),H=null,Q=-1,L&&(vt(),Ct())}let Rt=!1;function Ft(){if(Rt)return;Rt=!0;const t=()=>{Rt=!1;try{Tt()}catch(t){}};'function'==typeof requestAnimationFrame?requestAnimationFrame(t):setTimeout(t,50)}if('undefined'!=typeof window&&window.addEventListener)try{
window.addEventListener('resize',Ft,{passive:!0}),window.addEventListener('orientationchange',Ft,{passive:!0})}catch(t){}function Nt(t){Z.length>=150&&Z.shift(),t.m=t.l,Z.push(t)}function Wt(t,e,l,o,n,i,r,s,c,f,h,d){for(let u=0;u<l;u++){const l=Math.random()*a,u=w(o,n);Nt({x:t,y:e,vx:Math.cos(l)*u,vy:Math.sin(l)*u,l:w(i,r),z:w(s,c),rgb:f,d:h,k:d||0})}}function At(t,e,l,o,n,a,i,r){_.push({x:t,y:e,
r0:l,r1:o,l:n,m:n,rgb:a,w:i,d:r||0})}function Bt(t,e){t>=(lt>0?tt*Math.pow(Math.max(0,1-et/lt),2):0)&&(tt=t,et=0,lt=e)}function Et(t){return 1===r.flag?A(.14*t%1,.95,.62):r.m}function It(t,e,l){const o=e.player||{},i=Number.isFinite(t.x)?t.x:Number(o.x)||0,r=Number.isFinite(t.y)?t.y:Number(o.y)||0,s=t.type,c=Et(l);if('coin'===s){At(i,r,2.4,18,.42,q.glow,2),At(i,r,1.6,11,.3,W(q.l,.5),1.2,.04),
At(i,r,1.2,6,.18,y,1.5),Wt(i,r,12,18,66,.26,.56,1.2,2.7,W(q.m,.12),.9,1),Wt(i,r,6,10,38,.3,.6,1.1,2.2,y,.9,1);for(let t=0;t<4;t++){const e=Math.random()*a,l=w(16,40);Nt({x:i,y:r,vx:Math.cos(e)*l,vy:Math.sin(e)*l,l:w(.38,.6),z:w(1.8,2.6),rgb:t%2?q.l:q.m,d:.9,k:2})}nt=1,it=1}else if('bank'===s){Bt(9,.36),Wt(i,r,18,20,82,.35,.75,1.2,2.7,D,.9,1),Wt(i,r,9,12,48,.3,.65,1,2.2,n[8],.9,1),
Wt(i,r,7,10,42,.3,.6,1,2,y,.9,1),At(i,r,4,28,.4,D,1.3),At(i,r,2,17,.3,y,.7);const t=function(){if(L&&'undefined'!=typeof document)try{const t=document.getElementById&&document.getElementById('hud-score')||document.querySelector&&document.querySelector('.hud-cell--left');if(t&&t.getBoundingClientRect){const e=t.getBoundingClientRect();if(e&&e.width>0&&e.height>4)return{
x:(e.left+.5*e.width-L.ox-L.cx)/L.s,y:(e.top+.5*e.height-L.oy-L.cy)/L.s}}}catch(t){}return L?{x:.7*-L.R/L.s,y:-(L.R+26*L.ui)/L.s}:{x:-60,y:-110}}(),e=8;for(let l=0;l<e;l++){const e=Math.random()*a,o=w(0,1.6),n=i+Math.cos(e)*o,s=r+Math.sin(e)*o,f=t.x+w(-2.6,2.6),h=t.y+w(-2.4,2.4),d=f-n,u=h-s,g=Math.hypot(d,u)||1;let y=-u/g,m=d/g;m>0&&(y=-y,m=-m);const b=.16*g,p=l%3==0?W(q.l,.3):l%3==1?q.m:l%2?D:c
;Nt({x:n,y:s,vx:0,vy:0,l:1,m:1,z:w(2,2.9),rgb:p,d:.95,k:5,sx:n,sy:s,tx:f,ty:h,bx:(n+f)/2+y*b,by:(s+h)/2+m*b,dl:.03*l,dur:w(.46,.64),age:0})}at=1,nt=0}else if('tierup'===s)xt=1,At(0,0,8,100,.66,D,1.9),At(0,0,4,70,.52,W(D,.4),1.1,.08),At(0,0,2,40,.4,y,.8,.16),Wt(i,r,14,18,70,.32,.7,1.1,2.4,D,.9,1),Wt(i,r,6,12,44,.3,.66,1.2,2.4,n[8],.9,1),at=1;else if('bounce'===s){yt=1;for(let t=0;t<4;t++){
const e=Math.random()*a,l=w(16,42);Nt({x:i,y:r,vx:Math.cos(e)*l,vy:Math.sin(e)*l,l:w(.26,.42),z:w(1.7,2.6),rgb:t%2?W(D,.5):y,d:.9,k:1})}}else if('grace'===s){let e=Number(t.ms);(!Number.isFinite(e)||e<=0)&&(e=1400),pt=C(e>25?e/1e3:e,.2,12),bt=pt,St=Math.min(.24,.45*pt),kt=i,Pt=r}else'hit'===s?(Bt(15,.25),bt=0,St=0,yt=0,Wt(i,r,26,18,96,.12,.25,1.2,3,u,.9,1),Wt(i,r,10,10,60,.1,.24,1,2.2,y,.9,1),
At(i,r,5,44,.25,u,1.8),At(i,r,2,26,.2,y,.9,.03),ot=.86):'fuseout'===s&&(Bt(8,.22),Wt(i,r,16,8,44,.12,.25,1,2.2,[255,150,80],.92,1),At(i,r,4,28,.25,[255,90,80],1.1),ot=Math.max(ot,.62))}const Gt=6.25;function qt(t,e,l){t.beginPath(),t.moveTo(e,0),t.lineTo(l,0),t.stroke()}function zt(t,e,l,o){const n=Math.max(.2,l-e),a=Math.min(o/2,n/2),i=-o/2;t.moveTo(e+a,i),t.lineTo(e+n-a,i),
t.arcTo(e+n,i,e+n,i+a,a),t.lineTo(e+n,i+o-a),t.arcTo(e+n,i+o,e+n-a,i+o,a),t.lineTo(e+a,i+o),t.arcTo(e,i+o,e,i+o-a,a),t.lineTo(e,i+a),t.arcTo(e,i,e+a,i,a),t.closePath()}function Lt(t,e,l,o){t.beginPath(),zt(t,e,l,o)}function Ot(t,e,l,o){const n=t.createLinearGradient(0,-Gt,0,Gt);return n.addColorStop(0,e),n.addColorStop(.45,l),n.addColorStop(1,o),n}function Dt(t,e,l,o,n,a,i){t.fillStyle=o
;const r=Gt;for(let o=e-Math.abs(i)-n;o<l+n;o+=n)t.beginPath(),t.moveTo(o,-r),t.lineTo(o+a,-r),t.lineTo(o+a+i,r),t.lineTo(o+i,r),t.closePath(),t.fill()}function Vt(t,e,l,o,n){t.fillStyle=n,t.beginPath();for(let n=0;n<8;n++){const a=n*Math.PI/4,i=n%2?.3*o:o;n?t.lineTo(e+Math.cos(a)*i,l+Math.sin(a)*i):t.moveTo(e+Math.cos(a)*i,l+Math.sin(a)*i)}t.closePath(),t.fill()}function jt(t,e,l,o){
const n=s,i=.74*n;t.lineCap='round',t.setLineDash([]),t.strokeStyle=R(u,.36),t.lineWidth=2*n,qt(t,e,l);const r=t.createLinearGradient(0,-i,0,i);r.addColorStop(0,'rgba(255,120,104,0.96)'),r.addColorStop(.28,'rgba(255,64,92,0.97)'),r.addColorStop(.7,'rgba(255,52,88,0.97)'),r.addColorStop(1,'rgba(212,24,70,0.96)'),t.strokeStyle=r,t.lineWidth=2*i,qt(t,e,l),t.strokeStyle='rgba(255,204,176,0.6)',
t.lineWidth=.5,t.beginPath(),t.moveTo(e+.4,-i),t.lineTo(l-.4,-i),t.moveTo(e+.4,i),t.lineTo(l-.4,i),t.stroke(),t.strokeStyle='rgba(255,250,242,0.97)',t.lineWidth=1.3,qt(t,e+.4,Math.max(e+.5,l-.4));const c=.6+.4*Math.sin(6*o+e);t.fillStyle='rgba(255,250,240,'+(.55+.35*c).toFixed(3)+')',t.beginPath(),t.arc(e,0,1,0,a),t.fill(),t.beginPath(),t.arc(l,0,1,0,a),t.fill()}function Jt(t,e,l,o,n,i){
const r=f.m,c=f.l,h=f.d,g=l-s,y=o+s,m=Math.max(.2,y-g);if(t.lineCap='round',t.lineJoin='round',t.setLineDash([]),t.fillStyle=R(u,.1),Lt(t,g-2.4,y+2.4,18.1),t.fill(),t.fillStyle='rgba(20,5,16,0.92)',Lt(t,g,y,15.2),t.fill(),4===e){const e=Gt+4.9,s=y-e,f=y-(e+1.35),d=y-(e+2.9),m=8.6;t.fillStyle=R(u,.1),t.beginPath(),t.arc(d,0,e+2.9,0,a),t.fill(),Lt(t,g-1.8,s+2,m+5.4),t.fill(),
t.fillStyle='rgba(20,5,16,0.92)',t.beginPath(),t.arc(f,0,e+1.35,0,a),t.fill(),s>g+3&&(Lt(t,g,s+1.5,m+2.7),t.fill()),t.save(),t.beginPath(),zt(t,g,s+1.5,m),t.clip(),t.fillStyle=Ot(t,R(W(c,.4),1),R(c,1),R(N(c,h,.25),1)),t.fillRect(g-2,-m,s-g+6,2*m),Dt(t,g,s+2,R(r,.85),5.2,2.1,6.2),t.fillStyle='rgba(255,255,255,0.42)',t.fillRect(g,-m/2+1,Math.max(1,s-g),.95),t.restore(),t.save(),t.beginPath(),
t.arc(s,0,e,0,a),t.clip();const b=t.createRadialGradient(s-.35*e,.4*-e,.06*e,s,0,1.06*e);b.addColorStop(0,R(W(c,.5),1)),b.addColorStop(.4,R(r,1)),b.addColorStop(.86,R(F(r,.82),1)),b.addColorStop(1,R(h,1)),t.fillStyle=b,t.fillRect(s-e-1,-e-1,2*e+2,2*e+2),t.save(),t.translate(s,0),t.rotate(.9*n+i),t.beginPath();for(let l=0;l<=44;l++){const o=.3*l,n=1.6+l*(e-2.4)/44,a=Math.cos(o)*n,i=Math.sin(o)*n
;l?t.lineTo(a,i):t.moveTo(a,i)}return t.strokeStyle=R(h,.55),t.lineWidth=2.7,t.stroke(),t.strokeStyle=R(W(c,.25),.96),t.lineWidth=1.8,t.stroke(),t.restore(),t.strokeStyle='rgba(255,255,255,0.5)',t.lineWidth=1.2,t.beginPath(),t.arc(s,0,.72*e,-2.55,-1.6),t.stroke(),t.fillStyle='rgba(255,255,255,0.7)',t.beginPath(),t.arc(s-.42*e,.46*-e,.13*e,0,a),t.fill(),t.restore(),t.save(),t.beginPath(),
s>g+3&&zt(t,g,s+1.5,m),t.moveTo(s+e,0),t.arc(s,0,e,0,a),t.closePath(),t.clip(),jt(t,l,o,n),void t.restore()}if(t.save(),Lt(t,g,y,d),t.clip(),t.fillStyle=Ot(t,R(W(c,.22),1),R(r,1),R(F(h,.9),1)),t.fillRect(g,-Gt,m,d),0===e){t.fillStyle=Ot(t,R(W(r,.3),1),R(N(r,c,.12),1),R(F(h,.9),1)),t.fillRect(g,-Gt,m,d);for(let e=g-d-4;e<y+4;e+=3.1)t.fillStyle=R(h,.9),t.beginPath(),t.moveTo(e,-Gt),
t.lineTo(e+1,-Gt),t.lineTo(e+3.6,Gt),t.lineTo(e+2.6,Gt),t.closePath(),t.fill(),t.fillStyle=R(W(c,.08),.78),t.beginPath(),t.moveTo(e+1.75,-Gt),t.lineTo(e+2.35,-Gt),t.lineTo(e+4.95,Gt),t.lineTo(e+4.35,Gt),t.closePath(),t.fill();t.fillStyle=R(c,.5);for(let e=0;e<26;e++){const l=g+37.7*e%m,o=.9*(13.3*e%10-5);t.beginPath(),t.arc(l,o,.26,0,a),t.fill()}
}else if(1===e||3===e)t.fillStyle=Ot(t,'#ffffff',R(c,1),R(N(c,h,.22),1)),t.fillRect(g,-Gt,m,d),1===e?(Dt(t,g,y,R(r,1),5.4,2.4,7.4),Dt(t,g,y,R(h,.45),5.4,.5,7.4)):(Dt(t,g,y,R(r,1),5.2,2.3,-7.2),Dt(t,g,y,R(h,.6),5.2,.55,-7.2));else if(2===e){t.fillStyle=R(F(h,.7),1),t.fillRect(g,-Gt,m,d);const e=Math.max(2,Math.round(m/8.6)),l=m/e;for(let o=0;o<e;o++){
















/*P3*/
















/*P4*/
















/*P5*/
