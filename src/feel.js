import{getItem as t}from'./cosmetics.js';import{PLAYER_R as e,COIN_R as n,HAZARD_HIT_R as a,COIN_PICKUP_R as o}from'./core.js'
;const l=2*Math.PI,i=100,r=Math.max(4,Number(e)||4),f=Math.max(2,Number(a)||3),s=1.5*r,c=Math.max(4,Number(o)||7.5),d=Math.max(11,Math.min((c-.3)/.4625,3.9*(Number(n)||4))),h=12.5,u=[232,60,74],g=[255,255,255],b=[74,37,23],m='-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif',y={dot:'dot-lime',sweeper:'sweeper-licorice',coin:'coin-drop',theme:'theme-candy',trail:'trail-none'},p={
rope:0,cane:1,worm:2,mint:3,swirl:4,taffy:5,gold:6},x={drop:0,lemon:1,wrapped:2,sprinkles:3,cherry:4},M={none:0,sparkle:1,goo:2,bubbles:3,fizz:4},S={m:[141,255,58],l:[230,255,194],d:[60,154,18],g:[196,255,107],chew:1,gloss:.95,grain:.08
},P=[['#3a2244','#8c6aa0','#150a1c'],['#ff2f55','#fff6f0','#a80f2b'],['#5fe06a','#fff27a','#b3243f'],['#2fd6b3','#eafff8','#0f7a68'],['#ff4f8b','#fff1f5','#b0174a'],['#4aa8ff','#ffd1e8','#2350b8'],['#ffc93c','#fff6c9','#a86a00']],k=[['#ff9f1c','#fff0a8','#c25e00'],['#ffe14a','#fffbd1','#c79a00'],['#b06bff','#f1dcff','#5f2bb8'],['#ff6fb5','#fff6fb','#a82a6b'],['#e01b3f','#ff9bb0','#7d0a24']],v={
m:[255,224,102],l:[255,255,255],d:[255,159,28],g:[255,246,176]},w={'theme-candy':{bgTop:'#fff7ee',bgBot:'#ffdfc8',floor:['#ffedf2','#ffdbe5','#ffc9d8'],rim:['#ff6f9e','#ffb6cc','#d63a72'],accent:'#ffd166',accentStrong:'#a86200',spots:['#ff8fb3','#ffd166','#7fe0c8','#ffffff'],shade:'#7a3a2a',grain:.32},'theme-bubblegum':{bgTop:'#fff4f5',bgBot:'#ffd9e6',floor:['#ffe9f2','#ffd3e5','#ffbfd8'],
rim:['#ff7fb8','#ffc4de','#d94a92'],accent:'#ff8fbf',accentStrong:'#b51f68',spots:['#ff7fb8','#fff27a','#a6e3ff','#ffffff'],shade:'#7a3350',grain:.26},'theme-mint':{bgTop:'#fbfff8',bgBot:'#d8f3e6',floor:['#ecfbf4','#d8f4e8','#c3ebdb'],rim:['#35c7a2','#9beed8','#128a70'],accent:'#52d6b4',accentStrong:'#0b7a63',spots:['#7fe6c9','#fff3b0','#ffb3c7','#ffffff'],shade:'#2f5a4c',grain:.22},
'theme-sunset':{bgTop:'#fff9ea',bgBot:'#ffdcb2',floor:['#fff4d9','#ffe8bc','#ffdba0'],rim:['#ff8a5c','#ffc09f','#cf4f24'],accent:'#ff9d5c',accentStrong:'#b8430c',spots:['#ff8a5c','#ffd166','#ff6f9e','#ffffff'],shade:'#7a3f22',grain:.2},'theme-midnight':{bgTop:'#f8f4ff',bgBot:'#dbd2fb',floor:['#eee7ff','#dcd2fb','#c9bcf3'],rim:['#8a6ff0','#c3b3ff','#5a3fc4'],accent:'#a58bff',accentStrong:'#5536c9',
spots:['#a58bff','#ffd166','#ff9ecb','#ffffff'],shade:'#3f3568',grain:.3}};function T(t){const e=w[t]||w['theme-candy'],n=t=>t.map(t=>O(t)||g);return{bgTop:O(e.bgTop)||g,bgBot:O(e.bgBot)||g,floor:n(e.floor),rim:n(e.rim),spots:n(e.spots),accent:O(e.accent)||[255,209,102],accentStrong:O(e.accentStrong)||[168,98,0],shade:O(e.shade)||[122,66,42],grain:Number(e.grain)||.28}}const C={status:'',fuse:10,
fuseMax:10,t:0};let R=!1,N=!1,F=null;function W(){if(!N){N=!0;try{'undefined'!=typeof localStorage&&(R='1'===localStorage.getItem('greed.muted'))}catch(t){}}}function A(){try{'undefined'!=typeof document&&document.documentElement&&document.documentElement.classList&&document.documentElement.classList.toggle('is-muted',!!R)}catch(t){}}function B(t){W(),R='boolean'==typeof t?t:!R;try{
'undefined'!=typeof localStorage&&localStorage.setItem('greed.muted',R?'1':'0')}catch(t){}if(A(),F&&F.applyMute)try{F.applyMute()}catch(t){}try{'undefined'!=typeof window&&window.dispatchEvent&&'function'==typeof CustomEvent&&window.dispatchEvent(new CustomEvent('greed-mute',{detail:{muted:R}}))}catch(t){}return R}try{W(),A(),'undefined'!=typeof window&&(window.greedSetMuted=B)}catch(Q){}
function E(t,e,n){return t<e?e:t>n?n:t}function I(t,e){return t+Math.random()*(e-t)}function G(t,e){return'rgba('+t[0]+','+t[1]+','+t[2]+','+e+')'}function z(t,e){return[Math.min(255,Math.round(t[0]*e)),Math.min(255,Math.round(t[1]*e)),Math.min(255,Math.round(t[2]*e))]}function q(t,e,n){return[Math.round(t[0]+(e[0]-t[0])*n),Math.round(t[1]+(e[1]-t[1])*n),Math.round(t[2]+(e[2]-t[2])*n)]}
function L(t,e){return q(t,g,e)}function V(t){let e='#';for(let n=0;n<3;n++)e+=E(Math.round(t[n]),0,255).toString(16).padStart(2,'0');return e}function j(t){const e=t[0]/255,n=t[1]/255,a=t[2]/255,o=Math.max(e,n,a),l=Math.min(e,n,a),i=(o+l)/2,r=o-l;let f=0,s=0;return r&&(s=i>.5?r/(2-o-l):r/(o+l),f=o===e?(n-a)/r+(n<a?6:0):o===n?(a-e)/r+2:(e-n)/r+4,f/=6),[f,s,i]}function D(t,e,n){t=(t%1+1)%1
;const a=n<.5?n*(1+e):n+e-n*e,o=2*n-a,l=t=>(t=(t%1+1)%1)<1/6?o+6*(a-o)*t:t<.5?a:t<2/3?o+(a-o)*(2/3-t)*6:o;return[Math.round(255*l(t+1/3)),Math.round(255*l(t)),Math.round(255*l(t-1/3))]}function O(t){if('string'!=typeof t)return null;const e=/^#([0-9a-f]{6})$/i.exec(t.trim());if(!e)return null;const n=parseInt(e[1],16);return[n>>16&255,n>>8&255,255&n]}function J(t){const e=1.70158
;return 1+(e+1)*Math.pow(t-1,3)+e*Math.pow(t-1,2)}function U(t,e,n,a,o,l){const i=Math.min(l,a/2,o/2);t.beginPath(),t.moveTo(e+i,n),t.lineTo(e+a-i,n),t.arcTo(e+a,n,e+a,n+i,i),t.lineTo(e+a,n+o-i),t.arcTo(e+a,n+o,e+a-i,n+o,i),t.lineTo(e+i,n+o),t.arcTo(e,n+o,e,n+o-i,i),t.lineTo(e,n+i),t.arcTo(e,n,e+i,n,i),t.closePath()}function Y(t){let e=Math.abs(Math.floor(t))%2147483646+1;return function(){
return e=16807*e%2147483647,(e-1)/2147483646}}function H(t){if('undefined'==typeof document)return null;const e=document.createElement('canvas');e.width=128,e.height=128;const n=e.getContext('2d');if(!n)return null;const a=n.createRadialGradient(64,64,0,64,64,64);return a.addColorStop(0,G(t,.95)),a.addColorStop(.25,G(t,.5)),a.addColorStop(.55,G(t,.16)),a.addColorStop(1,G(t,0)),n.fillStyle=a,
n.fillRect(0,0,128,128),e}export function createRenderer(e){if(!e||'function'!=typeof e.getContext)throw new Error('createRenderer(canvas): canvas required');const n=e.getContext('2d',{alpha:!1});if(!n)throw new Error('createRenderer(canvas): no 2d context');try{e.style.cssText='position:fixed;inset:0;width:100%;height:100%;display:block;touch-action:none'}catch(t){}const a={dot:y.dot,
sweeper:y.sweeper,coin:y.coin,theme:y.theme,trail:y.trail};let o=T(a.theme),r=S,c={kind:0,m:O(P[0][0]),l:O(P[0][1]),d:O(P[0][2]),g:O(P[0][1]),gloss:.8},w={kind:0,m:O(k[0][0]),l:O(k[0][1]),d:O(k[0][2]),glow:O(k[0][1])},R={mode:0,m:v.m,l:v.l,g:v.g},N=null,F=null,W=o.accent,A=0,B=-1,Q=null,$=null,K=null,X=null,Z=-1,_=0,tt=0,et=!1;const nt=[],at=[]
;let ot=0,lt=0,it=0,rt=0,ft=0,st=0,ct=0,dt=0,ht=0,ut=0,gt=null,bt=0,mt=0,yt=!1,pt=0,xt=0;const Mt=[];let St=0,Pt=0,kt=0,vt=0,wt=0,Tt=0,Ct=0;function Rt(){if(F=null,'undefined'==typeof document||!N)return;const{w:t,h:e,dpr:n,cx:i,cy:r,R:f,ui:s}=N,c=document.createElement('canvas');c.width=Math.max(1,Math.round(t*n)),c.height=Math.max(1,Math.round(e*n));const d=c.getContext('2d');if(!d)return
;d.setTransform(n,0,0,n,0,0);const h=o.floor,u=o.rim,g=o.shade;let b=d.createLinearGradient(0,0,0,e);b.addColorStop(0,G(o.bgTop,1)),b.addColorStop(.58,G(q(o.bgTop,o.bgBot,.55),1)),b.addColorStop(1,G(o.bgBot,1)),d.fillStyle=b,d.fillRect(0,0,t,e),b=d.createRadialGradient(i,.14*e,0,i,.18*e,.8*Math.max(t,e)),b.addColorStop(0,'rgba(255,255,255,0.62)'),b.addColorStop(.55,'rgba(255,255,255,0.18)'),
b.addColorStop(1,'rgba(255,255,255,0)'),d.fillStyle=b,d.fillRect(0,0,t,e);const m=Y(11+7*a.theme.length);for(let n=0;n<30;n++){const a=m()*t,i=m()*e,r=(10+18*m())*s;d.fillStyle=G(o.spots[n%3],.16),d.beginPath(),d.arc(a,i,r,0,l),d.fill()}b=d.createRadialGradient(i,r+.05*f,.84*f,i,r+.05*f,1.1*f),b.addColorStop(0,G(g,.34)),b.addColorStop(.72,G(g,.2)),b.addColorStop(1,G(g,0)),d.fillStyle=b,
d.beginPath(),d.arc(i,r+.05*f,1.1*f,0,l),d.fill(),b=d.createRadialGradient(i-.28*f,r-.32*f,.04*f,i,r,1.04*f),b.addColorStop(0,G(h[0],1)),b.addColorStop(.62,G(h[1],1)),b.addColorStop(1,G(h[2],1)),d.beginPath(),d.arc(i,r,f,0,l),d.fillStyle=b,d.fill(),d.save(),d.beginPath(),d.arc(i,r,f,0,l),d.clip(),b=d.createRadialGradient(i,r,.66*f,i,r,1*f),b.addColorStop(0,G(g,0)),b.addColorStop(.82,G(g,.07)),















b.addColorStop(1,G(g,.2)),d.fillStyle=b,d.fillRect(i-f,r-f,2*f,2*f),d.lineCap='round',d.strokeStyle='rgba(255,255,255,0.34)',d.lineWidth=Math.max(2,.085*f);for(let t=0;t<2;t++)d.beginPath(),d.arc(i,r,f*(.56+.24*t),.5*t-2.7,.4*t-1.05),d.stroke();d.strokeStyle=G(u[1],.2),d.lineWidth=Math.max(2,.05*f);for(let t=0;t<2;t++)d.beginPath(),d.arc(i,r,f*(.44+.25*t),.45+.4*t,1.35+.3*t),d.stroke()
;const y=Y(7+13*a.theme.length),p=o.spots,x=Math.round(16+16*o.grain);for(let t=0;t<x;t++){const e=y()*l,n=Math.sqrt(y())*f*.9;d.save(),d.translate(i+Math.cos(e)*n,r+Math.sin(e)*n),d.rotate(y()*l),d.fillStyle=G(p[t%p.length],.62),t%3==0?(d.beginPath(),d.arc(0,0,.017*f,0,l),d.fill()):(U(d,.026*-f,.01*-f,.052*f,.02*f,.01*f),d.fill()),d.restore()}
b=d.createRadialGradient(i-.42*f,r-.5*f,0,i-.42*f,r-.5*f,.95*f),b.addColorStop(0,'rgba(255,255,255,0.42)'),b.addColorStop(.5,'rgba(255,255,255,0.1)'),b.addColorStop(1,'rgba(255,255,255,0)'),d.fillStyle=b,d.fillRect(i-f,r-f,2*f,2*f),d.restore(),F=c}function Nt(){let t='undefined'!=typeof window&&window.innerWidth||360,n='undefined'!=typeof window&&window.innerHeight||640,a=0,o=0;try{
const l=e.getBoundingClientRect();l&&l.width>0&&l.height>0&&(t=l.width,n=l.height,a=l.left||0,o=l.top||0)}catch(t){}t=Math.max(200,Math.round(t)),n=Math.max(200,Math.round(n));const l=Math.min(2,Math.max(1,'undefined'!=typeof window&&window.devicePixelRatio||1)),r=Math.round(t*l),f=Math.round(n*l);e.width!==r&&(e.width=r),e.height!==f&&(e.height=f);const s=function(){const t={top:0,right:0,
bottom:0,left:0};if('undefined'==typeof document||!document.body)return t;try{const t=document.createElement('div');t.style.cssText='position:fixed;top:0;left:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);',document.body.appendChild(t)
;const e=getComputedStyle(t),n={top:parseFloat(e.paddingTop)||0,right:parseFloat(e.paddingRight)||0,bottom:parseFloat(e.paddingBottom)||0,left:parseFloat(e.paddingLeft)||0};return t.parentNode.removeChild(t),n}catch(e){return t}}(),c=E(Math.min(t,n)/390,.8,1.3),d=n>=.95*t,h=Math.max(12,16*c),u=function(){try{if('undefined'==typeof document)return 0
;const t=document.querySelector&&document.querySelector('.hud-top')||document.getElementById&&document.getElementById('hud-pot');if(t&&t.getBoundingClientRect){const e=t.getBoundingClientRect();if(e&&e.height>4)return e.bottom}}catch(t){}return 0
}(),g=u>0?u-o+80*c:s.top+108*c,b=u>0?u-o+9*c:s.top+12*c+11+3+E(.076*t,27,38)+10,m=d?s.bottom+136*c+24:Math.max(s.bottom,12)+18,y=Math.max(80,t-s.left-s.right-2*h),p=Math.max(80,n-g-m),x=Math.max(40,Math.min(y,p)/2);N={w:t,h:n,dpr:l,ox:a,oy:o,cx:s.left+h+y/2,cy:g+p/2,R:x,s:x/i,ui:c,ss:s,hudY:b},Rt()}function Ft(){W=function(t){if(!t)return o.accent;const e=j(o.accent)
;return D(e[0]+.072*t,E(e[1]+.03*t,0,1),E(e[2]+.02*t,0,.72))}(A),Q=H(W);try{const e=document.documentElement.style;e.setProperty('--accent',V(W)),e.setProperty('--accent-rgb',(t=W)[0]+','+t[1]+','+t[2]),e.setProperty('--accent-strong',V(function(t){const e=j(t);return D(e[0],E(e[1]+.08,.55,1),.34)}(W)))}catch(t){}var t}function Wt(){let e=t(a.dot),n=e&&e.colors||{},l=e&&e.texture||{}
;const i=/rainbow/.test(a.dot)?1:/ghost/.test(a.dot)?2:0;r={m:O(n.main)||S.m,l:O(n.light)||S.l,d:O(n.dark)||S.d,g:O(n.glow)||S.g,chew:null==l.chew?S.chew:l.chew,gloss:null==l.gloss?S.gloss:l.gloss,grain:null==l.grain?S.grain:l.grain,flag:i},e=t(a.sweeper),n=e&&e.colors||{},l=e&&e.texture||{};let f=e&&null!=p[e.shape]?p[e.shape]:0;c={kind:f,m:O(n.main)||O(P[f][0]),l:O(n.light)||O(P[f][1]),
d:O(n.dark)||O(P[f][2]),g:O(n.glow)||O(P[f][1]),gloss:null==l.gloss?.8:l.gloss},e=t(a.coin),n=e&&e.colors||{},f=e&&null!=x[e.shape]?x[e.shape]:0,w={kind:f,m:O(n.main)||O(k[f][0]),l:O(n.light)||O(k[f][1]),d:O(n.dark)||O(k[f][2]),glow:O(n.glow)||O(k[f][1])},o=T(a.theme),e=t(a.trail),n=e&&e.colors||{},f=e&&null!=M[e.shape]?M[e.shape]:0,R={mode:f,m:O(n.main)||v.m,l:O(n.light)||v.l,g:O(n.glow)||v.g},
$=H(r.g),K=H(w.glow),X=null,Z=-1,N&&Rt(),Ft()}let At=!1;function Bt(){if(At)return;At=!0;const t=()=>{At=!1;try{Nt()}catch(t){}};'function'==typeof requestAnimationFrame?requestAnimationFrame(t):setTimeout(t,50)}if('undefined'!=typeof window&&window.addEventListener)try{window.addEventListener('resize',Bt,{passive:!0}),window.addEventListener('orientationchange',Bt,{passive:!0})}catch(t){}
function Et(t){nt.length>=150&&nt.shift(),t.m=t.l,nt.push(t)}function It(t,e,n,a,o,i,r,f,s,c,d,h){for(let u=0;u<n;u++){const n=Math.random()*l,u=I(a,o);Et({x:t,y:e,vx:Math.cos(n)*u,vy:Math.sin(n)*u,l:I(i,r),z:I(f,s),rgb:c,d:d,k:h||0})}}function Gt(t,e,n,a,o,l,i,r){at.push({x:t,y:e,r0:n,r1:a,l:o,m:o,rgb:l,w:i,d:r||0})}function zt(t,e){t>=(it>0?ot*Math.pow(Math.max(0,1-lt/it),2):0)&&(ot=t,lt=0,it=e)
}function qt(t){return 1===r.flag?D(.14*t%1,.95,.62):r.m}function Lt(t,e,n){const a=e.player||{},i=Number.isFinite(t.x)?t.x:Number(a.x)||0,r=Number.isFinite(t.y)?t.y:Number(a.y)||0,f=t.type,s=qt(n);if('coin'===f){Gt(i,r,2.4,18,.42,w.glow,2),Gt(i,r,1.6,11,.3,L(w.l,.5),1.2,.04),Gt(i,r,1.2,6,.18,g,1.5),It(i,r,12,18,66,.26,.56,1.2,2.7,L(w.m,.12),.9,1),It(i,r,6,10,38,.3,.6,1.1,2.2,g,.9,1)
;for(let t=0;t<4;t++){const e=Math.random()*l,n=I(16,40);Et({x:i,y:r,vx:Math.cos(e)*n,vy:Math.sin(e)*n,l:I(.38,.6),z:I(1.8,2.6),rgb:t%2?w.l:w.m,d:.9,k:2})}ft=1,ct=1}else if('bank'===f){zt(9,.36),It(i,r,18,20,82,.35,.75,1.2,2.7,W,.9,1),It(i,r,9,12,48,.3,.65,1,2.2,o.rim[1],.9,1),It(i,r,7,10,42,.3,.6,1,2,g,.9,1),Gt(i,r,4,28,.4,W,1.3),Gt(i,r,2,17,.3,g,.7);const t=function(){
if(N&&'undefined'!=typeof document)try{const t=document.getElementById&&document.getElementById('hud-score')||document.querySelector&&document.querySelector('.hud-cell--left');if(t&&t.getBoundingClientRect){const e=t.getBoundingClientRect();if(e&&e.width>0&&e.height>4)return{x:(e.left+.5*e.width-N.ox-N.cx)/N.s,y:(e.top+.5*e.height-N.oy-N.cy)/N.s}}}catch(t){}return N?{x:.7*-N.R/N.s,
y:-(N.R+26*N.ui)/N.s}:{x:-60,y:-110}}(),e=8;for(let n=0;n<e;n++){const e=Math.random()*l,a=I(0,1.6),o=i+Math.cos(e)*a,f=r+Math.sin(e)*a,c=t.x+I(-2.6,2.6),d=t.y+I(-2.4,2.4),h=c-o,u=d-f,g=Math.hypot(h,u)||1;let b=-u/g,m=h/g;m>0&&(b=-b,m=-m);const y=.16*g,p=n%3==0?L(w.l,.3):n%3==1?w.m:n%2?W:s;Et({x:o,y:f,vx:0,vy:0,l:1,m:1,z:I(2,2.9),rgb:p,d:.95,k:5,sx:o,sy:f,tx:c,ty:d,bx:(o+c)/2+b*y,by:(f+d)/2+m*y,
dl:.03*n,dur:I(.46,.64),age:0})}st=1,ft=0}else if('tierup'===f)kt=1,Gt(0,0,8,100,.66,W,1.9),Gt(0,0,4,70,.52,L(W,.4),1.1,.08),Gt(0,0,2,40,.4,g,.8,.16),It(i,r,14,18,70,.32,.7,1.1,2.4,W,.9,1),It(i,r,6,12,44,.3,.66,1.2,2.4,o.rim[1],.9,1),st=1;else if('bounce'===f){xt=1;for(let t=0;t<4;t++){const e=Math.random()*l,n=I(16,42);Et({x:i,y:r,vx:Math.cos(e)*n,vy:Math.sin(e)*n,l:I(.26,.42),z:I(1.7,2.6),
rgb:t%2?L(W,.5):g,d:.9,k:1})}}else if('grace'===f){let e=Number(t.ms);(!Number.isFinite(e)||e<=0)&&(e=1400),Pt=E(e>25?e/1e3:e,.2,12),St=Pt,wt=Math.min(.24,.45*Pt),Tt=i,Ct=r}else'hit'===f?(zt(15,.25),St=0,wt=0,xt=0,It(i,r,26,18,96,.12,.25,1.2,3,u,.9,1),It(i,r,10,10,60,.1,.24,1,2.2,g,.9,1),Gt(i,r,5,44,.25,u,1.8),Gt(i,r,2,26,.2,g,.9,.03),rt=.86):'fuseout'===f&&(zt(8,.22),
It(i,r,16,8,44,.12,.25,1,2.2,[255,150,80],.92,1),Gt(i,r,4,28,.25,[255,90,80],1.1),rt=Math.max(rt,.62))}const Vt=6.25;function jt(t,e,n){t.beginPath(),t.moveTo(e,0),t.lineTo(n,0),t.stroke()}function Dt(t,e,n,a){const o=Math.max(.2,n-e),l=Math.min(a/2,o/2),i=-a/2;t.moveTo(e+l,i),t.lineTo(e+o-l,i),t.arcTo(e+o,i,e+o,i+l,l),t.lineTo(e+o,i+a-l),t.arcTo(e+o,i+a,e+o-l,i+a,l),t.lineTo(e+l,i+a),
t.arcTo(e,i+a,e,i+a-l,l),t.lineTo(e,i+l),t.arcTo(e,i,e+l,i,l),t.closePath()}function Ot(t,e,n,a){t.beginPath(),Dt(t,e,n,a)}function Jt(t,e,n,a,o,l){const i=t.createLinearGradient(0,null==o?-6.25:o,0,null==l?Vt:l);return i.addColorStop(0,e),i.addColorStop(.45,n),i.addColorStop(1,a),i}function Ut(t,e,n,a,o,l,i){t.fillStyle=a;const r=Vt;for(let a=e-Math.abs(i)-o;a<n+o;a+=o)t.beginPath(),















/*F3*/
















/*F4*/
















/*F5*/
















/*F6*/
