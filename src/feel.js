import{getItem as t}from'./cosmetics.js';import{PLAYER_R as e,COIN_R as l,HAZARD_HIT_R as o}from'./core.js';const n=2*Math.PI,a=100,i=Math.max(4,Number(e)||4),r=Math.max(2,Number(o)||3),s=Math.max(17,4.6*(Number(l)||4)),c=12.5,f=[255,70,95],h=[90,255,190],d=[255,255,255],u='-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif',g={dot:'dot-lime',sweeper:'sweeper-licorice',
coin:'coin-drop',theme:'theme-candy',trail:'trail-none'},m={rope:0,cane:1,worm:2,mint:3,swirl:4,taffy:5,gold:6},y={drop:0,lemon:1,wrapped:2,sprinkles:3,cherry:4},b={none:0,sparkle:1,goo:2,bubbles:3,fizz:4},p={m:[141,255,58],l:[230,255,194],d:[60,154,18],g:[196,255,107],chew:1,gloss:.95,grain:.08
},x=[['#3a2244','#8c6aa0','#150a1c'],['#ff2f55','#fff6f0','#a80f2b'],['#5fe06a','#fff27a','#b3243f'],['#2fd6b3','#eafff8','#0f7a68'],['#ff4f8b','#fff1f5','#b0174a'],['#4aa8ff','#ffd1e8','#2350b8'],['#ffc93c','#fff6c9','#a86a00']],M=[['#ff9f1c','#fff0a8','#c25e00'],['#ffe14a','#fffbd1','#c79a00'],['#b06bff','#f1dcff','#5f2bb8'],['#ff6fb5','#fff6fb','#a82a6b'],['#e01b3f','#ff9bb0','#7d0a24']],S={
m:[58,18,63],l:[255,122,184],d:[21,6,32],g:[255,209,102],grain:.25},k={m:[255,224,102],l:[255,255,255],d:[255,159,28],g:[255,246,176]};function v(t,e,l){return t<e?e:t>l?l:t}function P(t,e){return t+Math.random()*(e-t)}function T(t,e){return'rgba('+t[0]+','+t[1]+','+t[2]+','+e+')'}function w(t,e){
return[Math.min(255,Math.round(t[0]*e)),Math.min(255,Math.round(t[1]*e)),Math.min(255,Math.round(t[2]*e))]}function C(t,e,l){return[Math.round(t[0]+(e[0]-t[0])*l),Math.round(t[1]+(e[1]-t[1])*l),Math.round(t[2]+(e[2]-t[2])*l)]}function R(t,e){return C(t,d,e)}function F(t,e,l){t=(t%1+1)%1;const o=l<.5?l*(1+e):l+e-l*e,n=2*l-o,a=t=>(t=(t%1+1)%1)<1/6?n+6*(o-n)*t:t<.5?o:t<2/3?n+(o-n)*(2/3-t)*6:n
;return[Math.round(255*a(t+1/3)),Math.round(255*a(t)),Math.round(255*a(t-1/3))]}function N(t){if('string'!=typeof t)return null;const e=/^#([0-9a-f]{6})$/i.exec(t.trim());if(!e)return null;const l=parseInt(e[1],16);return[l>>16&255,l>>8&255,255&l]}function A(t){const e=1.70158;return 1+(e+1)*Math.pow(t-1,3)+e*Math.pow(t-1,2)}function W(t,e,l,o,n,a){const i=Math.min(a,o/2,n/2);t.beginPath(),
t.moveTo(e+i,l),t.lineTo(e+o-i,l),t.arcTo(e+o,l,e+o,l+i,i),t.lineTo(e+o,l+n-i),t.arcTo(e+o,l+n,e+o-i,l+n,i),t.lineTo(e+i,l+n),t.arcTo(e,l+n,e,l+n-i,i),t.lineTo(e,l+i),t.arcTo(e,l,e+i,l,i),t.closePath()}function B(t){if('undefined'==typeof document)return null;const e=document.createElement('canvas');e.width=128,e.height=128;const l=e.getContext('2d');if(!l)return null
;const o=l.createRadialGradient(64,64,0,64,64,64);return o.addColorStop(0,T(t,.95)),o.addColorStop(.25,T(t,.5)),o.addColorStop(.55,T(t,.16)),o.addColorStop(1,T(t,0)),l.fillStyle=o,l.fillRect(0,0,128,128),e}export function createRenderer(e){if(!e||'function'!=typeof e.getContext)throw new Error('createRenderer(canvas): canvas required');const l=e.getContext('2d',{alpha:!1})
;if(!l)throw new Error('createRenderer(canvas): no 2d context');try{e.style.cssText='position:fixed;inset:0;width:100%;height:100%;display:block;touch-action:none'}catch(t){}const o={dot:g.dot,sweeper:g.sweeper,coin:g.coin,theme:g.theme,trail:g.trail};let E=[0,[92,40,62],[46,18,32],[16,8,16],[110,42,80],[52,18,42],[255,130,190],[255,209,102],[255,209,102],.25],I=p,q={kind:0,m:N(x[0][0]),
l:N(x[0][1]),d:N(x[0][2]),g:N(x[0][1]),gloss:.8},G={kind:0,m:N(M[0][0]),l:N(M[0][1]),d:N(M[0][2]),glow:N(M[0][1])},z={mode:0,m:k.m,l:k.l,g:k.g},L=null,D=null,O=E[7],V=0,j=-1,J=null,U=null,Y=null,H=null,Q=-1,$=0,K=0,X=!1;const Z=[],_=[];let tt=0,et=0,lt=0,ot=0,nt=0,at=0,it=0,rt=0,st=0,ct=0,ft=null,ht=0,dt=0,ut=!1,gt=0,mt=0;const yt=[];let bt=0,pt=0,xt=0,Mt=0,St=0,kt=null;function vt(t){
if('function'!=typeof requestAnimationFrame)return;const e='undefined'!=typeof performance&&performance.now?performance.now():Date.now();St=e+360,kt=t}function Pt(){if(D=null,'undefined'==typeof document||!L)return;const{w:t,h:e,dpr:l,cx:a,cy:i,R:r}=L,s=document.createElement('canvas');s.width=Math.max(1,Math.round(t*l)),s.height=Math.max(1,Math.round(e*l));const c=s.getContext('2d');if(!c)return
;c.setTransform(l,0,0,l,0,0),c.fillStyle=T(E[4],1),c.fillRect(0,0,t,e);let f=c.createRadialGradient(a,.82*i,0,a,i,.82*Math.max(t,e));f.addColorStop(0,T(E[1],1)),f.addColorStop(.5,T(E[2],1)),f.addColorStop(1,T(E[3],1)),c.fillStyle=f,c.fillRect(0,0,t,e),f=c.createRadialGradient(a-.25*r,i-.3*r,.05*r,a,i,1.02*r),f.addColorStop(0,T(E[4],1)),f.addColorStop(.66,T(E[5],1)),
f.addColorStop(1,T(w(E[5],.55),1)),c.beginPath(),c.arc(a,i,r,0,n),c.fillStyle=f,c.fill(),c.save(),c.beginPath(),c.arc(a,i,r,0,n),c.clip(),c.strokeStyle=T(E[6],.1),c.lineWidth=Math.max(2,.075*r),c.lineCap='round';for(let t=0;t<2;t++)c.beginPath(),c.arc(a,i,r*(.52+.26*t),.5*t-2.7,.4*t-1),c.stroke();const h=function(t){let e=Math.abs(Math.floor(t))%2147483646+1;return function(){
return e=16807*e%2147483647,(e-1)/2147483646}}(7+13*o.theme.length),u=[E[6],E[7],E[8],d],g=Math.round(8+28*(E[9]||0));for(let t=0;t<g;t++){const e=h()*n,l=Math.sqrt(h())*r*.9;c.save(),c.translate(a+Math.cos(e)*l,i+Math.sin(e)*l),c.rotate(h()*n),c.fillStyle=T(u[t%4],.28),W(c,.024*-r,.009*-r,.048*r,.018*r,.009*r),c.fill(),c.restore()}f=c.createRadialGradient(a-.45*r,i-.55*r,0,a-.45*r,i-.55*r,.9*r),
f.addColorStop(0,'rgba(255,255,255,0.10)'),f.addColorStop(1,'rgba(255,255,255,0)'),c.fillStyle=f,c.fillRect(a-r,i-r,2*r,2*r),c.restore(),D=s}function Tt(){let t='undefined'!=typeof window&&window.innerWidth||360,l='undefined'!=typeof window&&window.innerHeight||640,o=0,n=0;try{const a=e.getBoundingClientRect();a&&a.width>0&&a.height>0&&(t=a.width,l=a.height,o=a.left||0,n=a.top||0)}catch(t){}
t=Math.max(200,Math.round(t)),l=Math.max(200,Math.round(l));const i=Math.min(2,Math.max(1,'undefined'!=typeof window&&window.devicePixelRatio||1)),r=Math.round(t*i),s=Math.round(l*i);e.width!==r&&(e.width=r),e.height!==s&&(e.height=s);const c=function(){const t={top:0,right:0,bottom:0,left:0};if('undefined'==typeof document||!document.body)return t;try{const t=document.createElement('div')
;t.style.cssText='position:fixed;top:0;left:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);',document.body.appendChild(t);const e=getComputedStyle(t),l={top:parseFloat(e.paddingTop)||0,right:parseFloat(e.paddingRight)||0,bottom:parseFloat(e.paddingBottom)||0,
left:parseFloat(e.paddingLeft)||0};return t.parentNode.removeChild(t),l}catch(e){return t}}(),f=v(Math.min(t,l)/390,.8,1.3),h=l>=.95*t,d=Math.max(12,16*f),u=function(){try{if('undefined'==typeof document)return 0;const t=document.querySelector&&document.querySelector('.hud-top')||document.getElementById&&document.getElementById('hud-pot');if(t&&t.getBoundingClientRect){
const e=t.getBoundingClientRect();if(e&&e.height>4)return e.bottom}}catch(t){}return 0}(),g=u>0?u-n+80*f:c.top+108*f,m=u>0?u-n+9*f:c.top+12*f+11+3+v(.076*t,27,38)+10,y=h?c.bottom+136*f+24:Math.max(c.bottom,12)+18,b=Math.max(80,t-c.left-c.right-2*d),p=Math.max(80,l-g-y),x=Math.max(40,Math.min(b,p)/2);L={w:t,h:l,dpr:i,ox:o,oy:n,cx:c.left+d+b/2,cy:g+p/2,R:x,s:x/a,ui:f,ss:c,hudY:m},Pt()}function wt(){
O=function(t){if(!t)return E[7];const e=function(t){const e=t[0]/255,l=t[1]/255,o=t[2]/255,n=Math.max(e,l,o),a=Math.min(e,l,o),i=(n+a)/2,r=n-a;let s=0,c=0;return r&&(c=i>.5?r/(2-n-a):r/(n+a),s=n===e?(l-o)/r+(l<o?6:0):n===l?(o-e)/r+2:(e-l)/r+4,s/=6),[s,c,i]}(E[7]);return F(e[0]+.072*t,v(e[1]+.03*t,0,1),v(e[2]+.025*t,0,.72))}(V),J=B(O);try{const e=document.documentElement.style
;e.setProperty('--accent',function(t){let e='#';for(let l=0;l<3;l++)e+=v(Math.round(t[l]),0,255).toString(16).padStart(2,'0');return e}(O)),e.setProperty('--accent-rgb',(t=O)[0]+','+t[1]+','+t[2])}catch(t){}var t}function Ct(){let e=t(o.dot),l=e&&e.colors||{},n=e&&e.texture||{};const a=/rainbow/.test(o.dot)?1:/ghost/.test(o.dot)?2:0;I={m:N(l.main)||p.m,l:N(l.light)||p.l,d:N(l.dark)||p.d,
g:N(l.glow)||p.g,chew:null==n.chew?p.chew:n.chew,gloss:null==n.gloss?p.gloss:n.gloss,grain:null==n.grain?p.grain:n.grain,flag:a},e=t(o.sweeper),l=e&&e.colors||{},n=e&&e.texture||{};let i=e&&null!=m[e.shape]?m[e.shape]:0;q={kind:i,m:N(l.main)||N(x[i][0]),l:N(l.light)||N(x[i][1]),d:N(l.dark)||N(x[i][2]),g:N(l.glow)||N(x[i][1]),gloss:null==n.gloss?.8:n.gloss},e=t(o.coin),l=e&&e.colors||{},
i=e&&null!=y[e.shape]?y[e.shape]:0,G={kind:i,m:N(l.main)||N(M[i][0]),l:N(l.light)||N(M[i][1]),d:N(l.dark)||N(M[i][2]),glow:N(l.glow)||N(M[i][1])},e=t(o.theme),l=e&&e.colors||{},n=e&&e.texture||{};const r=N(l.main)||S.m,s=N(l.light)||S.l,c=N(l.dark)||S.d,f=N(l.glow)||S.g;E=[0,C(r,s,.3),C(c,r,.45),w(c,.5),C(r,s,.34),C(c,r,.25),s,f,f,null==n.grain?S.grain:n.grain],e=t(o.trail),l=e&&e.colors||{},
i=e&&null!=b[e.shape]?b[e.shape]:0,z={mode:i,m:N(l.main)||k.m,l:N(l.light)||k.l,g:N(l.glow)||k.g},U=B(I.g),Y=B(G.glow),H=null,Q=-1,L&&(Pt(),wt())}let Rt=!1;function Ft(){if(Rt)return;Rt=!0;const t=()=>{Rt=!1;try{Tt()}catch(t){}};'function'==typeof requestAnimationFrame?requestAnimationFrame(t):setTimeout(t,50)}if('undefined'!=typeof window&&window.addEventListener)try{
window.addEventListener('resize',Ft,{passive:!0}),window.addEventListener('orientationchange',Ft,{passive:!0})}catch(t){}function Nt(t){Z.length>=150&&Z.shift(),t.m=t.l,Z.push(t)}function At(t,e,l,o,a,i,r,s,c,f,h,d){for(let u=0;u<l;u++){const l=Math.random()*n,u=P(o,a);Nt({x:t,y:e,vx:Math.cos(l)*u,vy:Math.sin(l)*u,l:P(i,r),z:P(s,c),rgb:f,d:h,k:d||0})}}function Wt(t,e,l,o,n,a,i,r){_.push({x:t,y:e,
r0:l,r1:o,l:n,m:n,rgb:a,w:i,d:r||0})}function Bt(t,e){t>=(lt>0?tt*Math.pow(Math.max(0,1-et/lt),2):0)&&(tt=t,et=0,lt=e)}function Et(t){return 1===I.flag?F(.14*t%1,.95,.62):I.m}function It(t,e,l){const o=e.player||{},a=Number.isFinite(t.x)?t.x:Number(o.x)||0,i=Number.isFinite(t.y)?t.y:Number(o.y)||0,r=t.type,s=Et(l);if('coin'===r){Wt(a,i,2.4,18,.42,G.glow,2),Wt(a,i,1.6,11,.3,R(G.l,.5),1.2,.04),
Wt(a,i,1.2,6,.18,d,1.5),At(a,i,12,18,66,.26,.56,1.2,2.7,R(G.m,.12),.9,1),At(a,i,6,10,38,.3,.6,1.1,2.2,d,.9,1);for(let t=0;t<4;t++){const e=Math.random()*n,l=P(16,40);Nt({x:a,y:i,vx:Math.cos(e)*l,vy:Math.sin(e)*l,l:P(.38,.6),z:P(1.8,2.6),rgb:t%2?G.l:G.m,d:.9,k:2})}nt=1,it=1}else if('bank'===r){Bt(9,.36),At(a,i,18,20,82,.35,.75,1.2,2.7,O,.9,1),At(a,i,9,12,48,.3,.65,1,2.2,E[8],.9,1),
At(a,i,7,10,42,.3,.6,1,2,d,.9,1),Wt(a,i,4,28,.4,O,1.3),Wt(a,i,2,17,.3,d,.7);const t=function(){if(L&&'undefined'!=typeof document)try{const t=document.getElementById&&document.getElementById('hud-score')||document.querySelector&&document.querySelector('.hud-cell--left');if(t&&t.getBoundingClientRect){const e=t.getBoundingClientRect();if(e&&e.width>0&&e.height>4)return{
x:(e.left+.5*e.width-L.ox-L.cx)/L.s,y:(e.top+.5*e.height-L.oy-L.cy)/L.s}}}catch(t){}return L?{x:.7*-L.R/L.s,y:-(L.R+26*L.ui)/L.s}:{x:-60,y:-110}}(),e=8;for(let l=0;l<e;l++){const e=Math.random()*n,o=P(0,1.6),r=a+Math.cos(e)*o,c=i+Math.sin(e)*o,f=t.x+P(-2.6,2.6),h=t.y+P(-2.4,2.4),d=f-r,u=h-c,g=Math.hypot(d,u)||1;let m=-u/g,y=d/g;y>0&&(m=-m,y=-y);const b=.16*g,p=l%3==0?R(G.l,.3):l%3==1?G.m:l%2?O:s
;Nt({x:r,y:c,vx:0,vy:0,l:1,m:1,z:P(2,2.9),rgb:p,d:.95,k:5,sx:r,sy:c,tx:f,ty:h,bx:(r+f)/2+m*b,by:(c+h)/2+y*b,dl:.03*l,dur:P(.46,.64),age:0})}at=1,nt=0}else if('tierup'===r)xt=1,Wt(0,0,8,100,.66,O,1.9),Wt(0,0,4,70,.52,R(O,.4),1.1,.08),Wt(0,0,2,40,.4,d,.8,.16),At(a,i,14,18,70,.32,.7,1.1,2.4,O,.9,1),At(a,i,6,12,44,.3,.66,1.2,2.4,E[8],.9,1),at=1;else if('bounce'===r){mt=1;for(let t=0;t<4;t++){
const e=Math.random()*n,l=P(16,42);Nt({x:a,y:i,vx:Math.cos(e)*l,vy:Math.sin(e)*l,l:P(.26,.42),z:P(1.7,2.6),rgb:t%2?R(O,.5):d,d:.9,k:1})}}else if('grace'===r){let e=Number(t.ms);(!Number.isFinite(e)||e<=0)&&(e=1400),pt=v(e>25?e/1e3:e,.2,12),bt=pt}else'hit'===r?(Bt(16,.42),bt=0,mt=0,At(a,i,26,18,96,.35,.85,1.2,3,f,.9,1),At(a,i,10,10,60,.3,.7,1,2.2,d,.9,1),Wt(a,i,5,46,.46,f,1.7),
Wt(a,i,2,26,.32,d,.8,.03),ot=.85,vt(e)):'fuseout'===r&&(Bt(5,.28),At(a,i,16,8,44,.5,1.1,1,2.2,[255,150,80],.92,1),Wt(a,i,4,28,.55,[255,90,80],1.1),ot=Math.max(ot,.45),vt(e))}const qt=6.25;function Gt(t,e,l){t.beginPath(),t.moveTo(e,0),t.lineTo(l,0),t.stroke()}function zt(t,e,l,o){const n=Math.max(.2,l-e),a=Math.min(o/2,n/2),i=-o/2;t.moveTo(e+a,i),t.lineTo(e+n-a,i),t.arcTo(e+n,i,e+n,i+a,a),
t.lineTo(e+n,i+o-a),t.arcTo(e+n,i+o,e+n-a,i+o,a),t.lineTo(e+a,i+o),t.arcTo(e,i+o,e,i+o-a,a),t.lineTo(e,i+a),t.arcTo(e,i,e+a,i,a),t.closePath()}function Lt(t,e,l,o){t.beginPath(),zt(t,e,l,o)}function Dt(t,e,l,o){const n=t.createLinearGradient(0,-qt,0,qt);return n.addColorStop(0,e),n.addColorStop(.45,l),n.addColorStop(1,o),n}function Ot(t,e,l,o,n,a,i){t.fillStyle=o;const r=qt
;for(let o=e-Math.abs(i)-n;o<l+n;o+=n)t.beginPath(),t.moveTo(o,-r),t.lineTo(o+a,-r),t.lineTo(o+a+i,r),t.lineTo(o+i,r),t.closePath(),t.fill()}function Vt(t,e,l,o,n){t.fillStyle=n,t.beginPath();for(let n=0;n<8;n++){const a=n*Math.PI/4,i=n%2?.3*o:o;n?t.lineTo(e+Math.cos(a)*i,l+Math.sin(a)*i):t.moveTo(e+Math.cos(a)*i,l+Math.sin(a)*i)}t.closePath(),t.fill()}function jt(t,e,l,o){const a=r,i=.74*a
;t.lineCap='round',t.setLineDash([]),t.strokeStyle=T(f,.36),t.lineWidth=2*a,Gt(t,e,l);const s=t.createLinearGradient(0,-i,0,i);s.addColorStop(0,'rgba(255,120,104,0.96)'),s.addColorStop(.28,'rgba(255,64,92,0.97)'),s.addColorStop(.7,'rgba(255,52,88,0.97)'),s.addColorStop(1,'rgba(212,24,70,0.96)'),t.strokeStyle=s,t.lineWidth=2*i,Gt(t,e,l),t.strokeStyle='rgba(255,204,176,0.6)',t.lineWidth=.5,
















/*B*/
















/*C*/
