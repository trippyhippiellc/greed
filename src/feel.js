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















t.moveTo(a,-r),t.lineTo(a+l,-r),t.lineTo(a+l+i,r),t.lineTo(a+i,r),t.closePath(),t.fill()}function Yt(t,e,n,a,o){t.fillStyle=o,t.beginPath();for(let o=0;o<8;o++){const l=o*Math.PI/4,i=o%2?.3*a:a;o?t.lineTo(e+Math.cos(l)*i,n+Math.sin(l)*i):t.moveTo(e+Math.cos(l)*i,n+Math.sin(l)*i)}t.closePath(),t.fill()}function Ht(t,e,n,a,l){t.fillStyle=G(o.shade,.16),Ot(t,e-1.9,n+1.9,a+3.8),t.fill(),
t.fillStyle=G(l,.92),Ot(t,e-.7,n+.7,a+1.4),t.fill()}function Qt(t,e,n,a){const o=f,i=.72*o;t.lineCap='round',t.setLineDash([]);const r=.5+.5*Math.sin(6*a+e);t.strokeStyle=G(u,.13+.05*r),t.lineWidth=2*o+1.6,jt(t,e,n);const s=t.createLinearGradient(0,-i,0,i);s.addColorStop(0,'rgba(255,146,120,0.96)'),s.addColorStop(.3,'rgba(242,78,86,0.97)'),s.addColorStop(.72,'rgba(228,56,84,0.97)'),
s.addColorStop(1,'rgba(190,36,66,0.96)'),t.strokeStyle=s,t.lineWidth=2*i,jt(t,e,n),t.strokeStyle='rgba(255,246,226,0.88)',t.lineWidth=.95,jt(t,e+.4,Math.max(e+.5,n-.4));const c=1.05+.35*r;for(let a=0;a<2;a++){const o=a?n:e;t.fillStyle='rgba(255,240,226,0.9)',t.beginPath(),t.arc(o,0,c+.7,0,l),t.fill(),t.fillStyle=G(u,.96),t.beginPath(),t.arc(o,0,c,0,l),t.fill(),t.fillStyle='rgba(255,255,255,0.85)',
t.beginPath(),t.arc(o-.35,-.4,.34*c,0,l),t.fill()}}function $t(t,e,n){const a=E(null==c.gloss?.8:c.gloss,0,1),o=Math.max(1,n-e-4.6);t.fillStyle='rgba(255,255,255,'+(.34+.3*a).toFixed(3)+')',U(t,e+2,-5.1,o,1.45,.72),t.fill(),t.fillStyle='rgba(255,255,255,'+(.16+.16*a).toFixed(3)+')',U(t,e+5,-5.75,Math.max(1,o-6),.55,.26),t.fill(),t.fillStyle='rgba(255,255,255,0.2)',
U(t,e+3,4.05,Math.max(1,n-e-6),.8,.4),t.fill()}function Kt(t,e,n,a,i,r){const s=c.m,d=c.l,u=c.d,g=c.g||d,b=n-f,m=a+f,y=Math.max(.2,m-b);if(t.lineCap='round',t.lineJoin='round',t.setLineDash([]),4===e){const e=11.15,f=m-e,c=8.6;t.fillStyle=G(o.shade,.16),t.beginPath(),t.arc(f,0,e+3.2,0,l),t.fill(),Ot(t,b-1.9,f+2,c+5.4),t.fill(),t.fillStyle=G(q(u,s,.2),.92),t.beginPath(),t.arc(f,0,e+1.4,0,l),
t.fill(),f>b+3&&(Ot(t,b-.7,f+1.5,c+1.4),t.fill()),t.save(),t.beginPath(),Dt(t,b,f+1.5,c),t.clip(),t.fillStyle=Jt(t,G(L(d,.5),1),G(d,1),G(q(d,u,.25),1),-c,c),t.fillRect(b-2,-c,f-b+6,2*c),Ut(t,b,f+2,G(s,.9),5.2,2.1,6.2),t.fillStyle='rgba(255,255,255,0.5)',t.fillRect(b,-c/2+1,Math.max(1,f-b),1),t.restore(),t.save(),t.beginPath(),t.arc(f,0,e,0,l),t.clip()
;const h=t.createRadialGradient(f-.35*e,.4*-e,.06*e,f,0,1.06*e);h.addColorStop(0,G(L(d,.6),1)),h.addColorStop(.4,G(s,1)),h.addColorStop(.86,G(z(s,.86),1)),h.addColorStop(1,G(u,1)),t.fillStyle=h,t.fillRect(f-e-1,-e-1,2*e+2,2*e+2),t.save(),t.translate(f,0),t.rotate(.9*i+r),t.beginPath();for(let n=0;n<=44;n++){const a=.3*n,o=1.6+n*(e-2.4)/44,l=Math.cos(a)*o,i=Math.sin(a)*o
;n?t.lineTo(l,i):t.moveTo(l,i)}return t.strokeStyle=G(u,.5),t.lineWidth=2.7,t.stroke(),t.strokeStyle=G(L(d,.3),.96),t.lineWidth=1.8,t.stroke(),t.restore(),t.strokeStyle='rgba(255,255,255,0.6)',t.lineWidth=1.4,t.beginPath(),t.arc(f,0,.72*e,-2.55,-1.6),t.stroke(),t.fillStyle='rgba(255,255,255,0.8)',t.beginPath(),t.arc(f-.42*e,.46*-e,.14*e,0,l),t.fill(),t.restore(),t.save(),t.beginPath(),
f>b+3&&Dt(t,b,f+1.5,c),t.moveTo(f+e,0),t.arc(f,0,e,0,l),t.closePath(),t.clip(),Qt(t,n,a,i),void t.restore()}if(0===e||1===e||3===e||5===e){const l=[255,247,236];let r=s,f=u,c=5.4,p=2.5,x=7.2;if(0===e&&(r=g,f=z(s,1.15),c=5.6,p=2.6,x=7.4),3===e&&(r=s,f=u,c=5.2,p=2.4,x=-7.2),5===e&&(r=s,f=q(s,u,.4),c=6.6,p=2.8,x=5.4),Ht(t,b,m,h,q(q(f,o.shade,.2),r,.2)),t.save(),Ot(t,b,m,h),t.clip(),
t.fillStyle=Jt(t,'#ffffff',G(l,1),G(q(l,d,.3),1)),t.fillRect(b,-6.25,y,h),Ut(t,b,m,G(r,.94),c,p,x),Ut(t,b,m,G(f,.35),c,.45,x),5===e)for(let e=b-4;e<m+4;e+=13.2)t.fillStyle='rgba(255,255,255,0.34)',t.beginPath(),t.moveTo(e+1.6,-6.25),t.lineTo(e+4,-6.25),t.lineTo(e+3.4,0),t.lineTo(e+4.1,Vt),t.lineTo(e+1.7,Vt),t.lineTo(e+1,0),t.closePath(),t.fill();return $t(t,b,m),Qt(t,n,a,i),void t.restore()}
if(2===e){Ht(t,b,m,h,q(u,s,.35)),t.save(),Ot(t,b,m,h),t.clip(),t.fillStyle=G(z(u,.8),1),t.fillRect(b,-6.25,y,h);const e=Math.max(2,Math.round(y/8.6)),o=y/e;for(let n=0;n<e;n++){const e=b+n*o,a=.45*Math.sin(6.5*i+1.2*n+r),l=n%2?u:s,f=n%2?L(u,.42):L(s,.35);t.fillStyle=Jt(t,G(f,1),G(l,1),G(z(l,.76),1)),U(t,e+.55,-6.1+a,o-1.1,12.2,4.5),t.fill(),t.fillStyle=G(L(d,.4),.6),
U(t,e+1.9,-4.75+a,Math.max(.6,o-3.8),1.1,.55),t.fill()}t.fillStyle=G(d,.85);for(let e=0;e<34;e++){const n=b+29.3*e%y,a=.98*(17.1*e%10-5);t.beginPath(),t.arc(n,a,.3,0,l),t.fill()}return $t(t,b,m),Qt(t,n,a,i),void t.restore()}Ht(t,b,m,h,q(u,s,.2)),t.save(),Ot(t,b,m,h),t.clip(),t.fillStyle=Jt(t,G(L(d,.65),1),G(s,1),G(u,1)),t.fillRect(b,-6.25,y,h),t.fillStyle='rgba(255,255,255,0.45)',
t.fillRect(b,-4.7,y,.95),t.fillStyle=G(u,.45),t.fillRect(b,3.95,y,.6);for(let e=0;e<3;e++){Yt(t,b+5+(.35*i+.37*e+.21*r)%1*Math.max(1,y-10),4.5*(e%2?1:-1),2.1*(1.25+.55*Math.sin(7*i+2.1*e)),'rgba(255,255,255,0.85)')}$t(t,b,m),Qt(t,n,a,i),t.restore()}function Xt(t,e,n,a){const i=e+1.8,r=n-1.8;if(r-i<1.2)return;const f=Math.max(1,Math.min(9,Math.round((r-i)/5.4))),s=(r-i)/f;for(let e=0;e<=f;e++){
const n=i+s*e,a=0===e||e===f,r=a?1.15:.95;t.fillStyle=G(o.shade,.2),t.beginPath(),t.arc(n,.22,r+.35,0,l),t.fill(),t.fillStyle=a?'rgba(255,250,240,0.96)':G(L(o.rim[1],.45),.9),t.beginPath(),t.arc(n,0,r,0,l),t.fill()}}function Zt(){return X&&Z===w.kind||(Z=w.kind,X=function(t,e){if('undefined'==typeof document)return null;const n=document.createElement('canvas');n.width=128,n.height=128
;const a=n.getContext('2d');if(!a)return null;a.lineJoin='round',a.lineCap='round';const o=e.m,i=e.l,r=e.d,f=(t,e,n,o)=>{a.fillStyle='rgba(255,255,255,'+o+')',a.beginPath(),a.arc(t,e,n,0,l),a.fill()},s=(t,e,n,o,i)=>{a.save(),a.translate(t,e),i&&a.rotate(i),a.scale(1,o/n),a.beginPath(),a.arc(0,0,n,0,l),a.fill(),a.restore()},c=(t,e,n)=>{const l=a.createRadialGradient(t,e,3,64,68,n)
;return l.addColorStop(0,G(L(i,.8),1)),l.addColorStop(.17,G(i,1)),l.addColorStop(.46,G(o,1)),l.addColorStop(.84,G(z(o,.9),1)),l.addColorStop(1,G(r,1)),l},d=()=>G(q(r,o,.18),.95);if(0===t){const t=()=>{a.beginPath(),a.moveTo(64,13),a.bezierCurveTo(71,27,103,46,103,72),a.arc(64,72,39,0,Math.PI),a.bezierCurveTo(25,46,57,27,64,13),a.closePath()};a.fillStyle=c(46,44,62),t(),a.fill(),a.lineWidth=4.2,
a.strokeStyle=d(),t(),a.stroke(),a.lineWidth=1.9,a.strokeStyle=G(L(i,.55),.62),a.beginPath(),a.arc(64,72,34.5,.3,1.15),a.stroke(),a.fillStyle='rgba(255,255,255,0.92)',s(48,55,17.5,9,-.65),f(76,86,5.6,.6),f(39,78,3.8,.55)}else if(1===t){a.fillStyle=c(50,48,56),a.beginPath(),a.arc(64,64,42,0,l),a.fill(),a.lineWidth=4.2,a.strokeStyle=d(),a.beginPath(),a.arc(64,64,42,0,l),a.stroke(),a.lineWidth=4.6,
a.strokeStyle=G(L(i,.6),1),a.beginPath(),a.arc(64,64,32,0,l),a.stroke(),a.strokeStyle=G(L(o,.15),1),a.lineWidth=3;for(let t=0;t<8;t++){const e=t*Math.PI/4+.2;a.beginPath(),a.moveTo(64+8*Math.cos(e),64+8*Math.sin(e)),a.lineTo(64+28*Math.cos(e),64+28*Math.sin(e)),a.stroke()}a.fillStyle='rgba(255,255,255,0.93)',s(46,38,13.5,6.6,-.6),f(64,64,5.8,.85),f(82,82,3.6,.5)}else if(2===t){const t=t=>{
a.fillStyle=G(L(i,.12),1),a.beginPath(),a.moveTo(64+25*t,64),a.lineTo(64+46*t,44),a.lineTo(64+43*t,64),a.lineTo(64+46*t,84),a.closePath(),a.fill(),a.lineWidth=3.2,a.strokeStyle=d(),a.stroke()};t(-1),t(1);const e=()=>{a.save(),a.translate(64,64),a.scale(1,.84),a.beginPath(),a.arc(0,0,30.5,0,l),a.restore()};a.fillStyle=c(52,48,42),e(),a.fill(),a.lineWidth=4.2,a.strokeStyle=d(),e(),a.stroke(),
a.fillStyle='rgba(255,255,255,0.5)',a.beginPath(),a.moveTo(50,44),a.lineTo(58,40),a.lineTo(75,84),a.lineTo(67,88),a.closePath(),a.fill(),a.beginPath(),a.moveTo(66,40),a.lineTo(72,40),a.lineTo(88,78),a.lineTo(82,82),a.closePath(),a.fill(),a.fillStyle='rgba(255,255,255,0.92)',s(50,50,14.5,7.4,-.6),f(79,79,4.2,.55)}else if(3===t){a.save(),a.translate(64,65),a.rotate(-Math.PI/2),a.beginPath()
















;for(let t=0;t<10;t++){const e=t*Math.PI/5,n=t%2?23:44;t?a.lineTo(Math.cos(e)*n,Math.sin(e)*n):a.moveTo(Math.cos(e)*n,Math.sin(e)*n)}a.closePath(),a.restore(),a.fillStyle=c(52,50,52),a.fill(),a.lineWidth=4.2,a.strokeStyle=d(),a.stroke(),a.fillStyle='rgba(255,255,255,0.85)',s(51,46,12.5,6.4,-.6)
;const t=[[58,52,4.6,'#ff5c8a'],[76,58,4.2,'#6ee7ff'],[66,70,4.6,'#8dff6a'],[50,70,3.8,'#ff9a3c'],[74,82,4.2,'#c08bff'],[58,88,4,'#ff5c8a'],[82,74,3.2,'#6ee7ff']];for(let e=0;e<t.length;e++)a.fillStyle=t[e][3],a.beginPath(),a.arc(t[e][0],t[e][1],t[e][2],0,l),a.fill(),f(t[e][0]-1.2,t[e][1]-1.4,1.3,.65)}else{a.strokeStyle='#3fbf5e',a.lineWidth=5,a.beginPath(),a.moveTo(51,62),
a.quadraticCurveTo(57,32,69,24),a.stroke(),a.beginPath(),a.moveTo(85,60),a.quadraticCurveTo(77,34,69,24),a.stroke();const t=(t,e,n)=>{a.save(),a.translate(t,e),a.rotate(n),a.scale(1,.55),a.beginPath(),a.arc(0,0,15,0,l),a.restore()};a.fillStyle='#63e07c',t(82,33,.45),a.fill(),a.lineWidth=3,a.strokeStyle='rgba(30,120,60,0.7)',t(82,33,.45),a.stroke();const e=(t,e,n)=>{
const c=a.createRadialGradient(t-.36*n,e-.4*n,.1*n,t,e,n);c.addColorStop(0,G(L(i,.6),1)),c.addColorStop(.26,G(i,1)),c.addColorStop(.5,G(o,1)),c.addColorStop(.82,G(z(o,.86),1)),c.addColorStop(1,G(r,1)),a.fillStyle=c,a.beginPath(),a.arc(t,e,n,0,l),a.fill(),a.lineWidth=4.2,a.strokeStyle=d(),a.beginPath(),a.arc(t,e,n,0,l),a.stroke(),f(t-.34*n,e-.4*n,.32*n,.92),f(t+.32*n,e+.3*n,.13*n,.5),
a.fillStyle='rgba(255,255,255,0.85)',s(t-.36*n,e-.06*n,.36*n,.17*n,-.6)};e(49,85,23.5),e(85,80,19)}return n}(w.kind,w)),X}function _t(t){let e=Number(t.dir&&t.dir.x),n=Number(t.dir&&t.dir.y);if(!Number.isFinite(e)||!Number.isFinite(n)||0===e&&0===n){const a=Number(t.angle);Number.isFinite(a)&&0!==a?(e=Math.cos(a),n=Math.sin(a)):(e=1,n=0)}const a=Math.hypot(e,n)||1;return{x:e/a,y:n/a}}
function te(t,e,n,a){const i=e.player;if(!i||!Number.isFinite(i.x)||!Number.isFinite(i.y))return;const f=_t(i),c=Math.atan2(f.y,f.x);null===gt&&(gt=c,yt=!1);let d=c-gt;for(;d>Math.PI;)d-=l;for(;d<-Math.PI;)d+=l;gt+=d*Math.min(1,20*a);let h=0;if(yt&&'playing'===e.status){const t=E(f.x*bt+f.y*mt,-1,1);h=Math.abs(Math.atan2(bt*f.y-mt*f.x,t));const e=Math.hypot(Number(i.x)||0,Number(i.y)||0)
;t<.25&&e>93&&xt<.2&&(xt=1)}bt=f.x,mt=f.y,yt=!0,h/=Math.max(.02,9*a),pt=Math.max(E(h,0,1),Math.max(0,pt-5*a)),xt=Math.max(0,xt-4.4*a)
;const u=xt*Math.cos(15*(1-xt)),g='ready'===e.status?2.2:1,b=(.045*Math.sin(5.2*n)+.025*Math.sin(3.3*n+1))*g*(.35+.65*E(r.chew,0,1)),m=r.flag,y=qt(n),p=r.d,x=2===m,M=s,S=E(1-.2*pt-.36*u+.5*b,.55,1.5),P=E(1+.24*pt+.32*u-.45*b,.55,1.5),k=o.shade,v=1===m?Q:$,w=2.55*M*(1+.06*Math.sin(6.5*n))*(g>1?1.08:1);if(v&&(t.globalAlpha=x?.3:.62,t.drawImage(v,i.x-w,i.y-w,2*w,2*w),t.globalAlpha=1),
'playing'!==e.status||x)'playing'!==e.status&&(Mt.length=0);else{const e=Mt.length?Mt[Mt.length-1]:null;for((!e||Math.hypot(i.x-e.x,i.y-e.y)>.55)&&(Mt.push({x:i.x,y:i.y}),Mt.length>10&&Mt.shift());Mt.length>1&&Math.hypot(i.x-Mt[0].x,i.y-Mt[0].y)>2.6*M;)Mt.shift();for(let e=0;e<Mt.length;e++){const n=Mt[e],a=(e+1)/Mt.length;t.globalAlpha=.26*Math.pow(a,1.5),t.fillStyle=G(q(y,r.l,.35),1),
t.beginPath(),t.arc(n.x,n.y,M*(.4+.5*a),0,l),t.fill()}t.globalAlpha=1}t.fillStyle=G(k,.28),t.save(),t.translate(i.x+.08*M,i.y+.38*M),t.scale(1,.5),t.beginPath(),t.arc(0,0,1*M,0,l),t.fill(),t.restore(),t.save(),x&&(t.globalAlpha=.84),t.translate(i.x,i.y),t.rotate(gt),t.scale(S,P);const T=q(p,k,.16);t.fillStyle=G(T,.96),t.beginPath(),t.arc(0,0,M+1.85,0,l),t.fill()
;const C=t.createRadialGradient(.32*-M,.4*-M,.04*M,0,0,1.06*M);C.addColorStop(0,'#ffffff'),C.addColorStop(.16,G(q(y,r.l,.78),1)),C.addColorStop(.5,G(y,1)),C.addColorStop(.85,G(p,1)),C.addColorStop(1,G(z(p,.82),1)),t.fillStyle=C,t.beginPath(),t.arc(0,0,M,0,l),t.fill(),t.strokeStyle=G(L(r.l,.5),.55),t.lineWidth=.5,t.beginPath(),t.arc(0,0,M-.35,0,l),t.stroke()
;const R=t.createRadialGradient(.1*M,.16*M,0,.1*M,.16*M,.8*M);if(R.addColorStop(0,G(L(y,.5),.45)),R.addColorStop(1,G(y,0)),t.fillStyle=R,t.beginPath(),t.arc(0,0,.94*M,0,l),t.fill(),t.fillStyle='rgba(255,255,255,'+(.62+.34*E(r.gloss,0,1)).toFixed(3)+')',t.save(),t.translate(.3*-M,.44*-M),t.rotate(-.5),t.scale(1,.55),t.beginPath(),t.arc(0,0,.4*M,0,l),t.fill(),t.restore(),
t.fillStyle='rgba(255,255,255,0.9)',t.beginPath(),t.arc(.04*-M,.64*-M,.13*M,0,l),t.fill(),t.strokeStyle=G(L(y,.55),.5),t.lineWidth=.55,t.beginPath(),t.arc(0,0,.76*M,.38,1.3),t.stroke(),r.grain>.12){t.fillStyle=G(p,.4);const e=Math.round(6*r.grain);for(let n=0;n<e;n++){const e=.62*Math.PI+1.9*n,a=M*(.42+n%3*.1);t.beginPath(),t.arc(Math.cos(e)*a,Math.sin(e)*a,.08*M,0,l),t.fill()}}
const N=.26*M,F=.37*M,A=.265*M,B=.375*M;for(let e=-1;e<=1;e+=2)t.fillStyle='rgba(42,20,16,0.96)',t.save(),t.translate(N,e*F),t.scale(1,B/A),t.beginPath(),t.arc(0,0,A,0,l),t.fill(),t.restore(),t.fillStyle='rgba(255,255,255,0.97)',t.beginPath(),t.arc(N-.3*A,e*F-.42*B,.52*A,0,l),t.fill(),t.fillStyle='rgba(255,255,255,0.72)',t.beginPath(),t.arc(N+.32*A,e*F+.36*B,.22*A,0,l),t.fill()
;const I=M+.9+('playing'===e.status?.2*Math.sin(8*n):0),V=.36*M,j=.46*M;t.lineJoin='round',t.lineCap='round',t.beginPath(),t.moveTo(I,-V),t.lineTo(I+j,0),t.lineTo(I,V),t.strokeStyle=G(T,.9),t.lineWidth=.34*M,t.stroke(),t.strokeStyle='rgba(255,248,236,0.98)',t.lineWidth=.17*M,t.stroke(),t.restore(),function(t,e,n){const a=L(W,.55),i=L(W,.82);if(wt>0){const e=E(wt/.24,0,1),n=e*e,a=s+2.5+15*(1-e)
;t.save();const o=t.createRadialGradient(Tt,Ct,0,Tt,Ct,a);o.addColorStop(0,'rgba(255,252,244,'+(.8*n).toFixed(3)+')'),o.addColorStop(.55,G(i,(.45*n).toFixed(3))),o.addColorStop(1,G(i,0)),t.fillStyle=o,t.beginPath(),t.arc(Tt,Ct,a,0,l),t.fill(),t.strokeStyle='rgba(255,252,244,'+(.9*e).toFixed(3)+')',t.lineWidth=1.2+1.4*e,t.beginPath(),t.arc(Tt,Ct,s+1.6+8*(1-e),0,l),t.stroke(),t.restore()}
if(St<=0)return;const r=E(St/Pt,0,1),f=E((1-r)/.06,0,1)*E((r-.03)/.24,0,1);if(f<=.01)return;const c=s,d=c+4.4+.35*Math.sin(7*n);t.save(),t.translate(e.x,e.y);const h=t.createRadialGradient(0,0,.55*c,0,0,1.06*d);h.addColorStop(0,G(i,(.08*f).toFixed(3))),h.addColorStop(.78,G(i,(.28*f).toFixed(3))),h.addColorStop(.94,G(L(W,.75),(.55*f).toFixed(3))),h.addColorStop(1,G(i,0)),t.fillStyle=h,
t.beginPath(),t.arc(0,0,1.06*d,0,l),t.fill(),t.strokeStyle=G(o.shade,(.14*f).toFixed(3)),t.lineWidth=6.4,t.beginPath(),t.arc(0,0,d,0,l),t.stroke(),t.strokeStyle=G(a,.92*f+.04),t.lineWidth=3,t.beginPath(),t.arc(0,0,d,0,l),t.stroke(),t.strokeStyle='rgba(255,252,244,'+(.95*f+.03).toFixed(3)+')',t.lineWidth=1.05,t.beginPath(),t.arc(0,0,d,0,l),t.stroke(),
t.strokeStyle='rgba(255,255,255,'+(.9*f).toFixed(3)+')',t.lineWidth=.9,t.lineCap='round',t.beginPath(),t.arc(0,0,.74*d,-2.55,-1.65),t.stroke(),t.beginPath(),t.arc(0,0,.74*d,-1.42,-1.22),t.stroke(),t.fillStyle='rgba(255,255,255,'+(.7*f).toFixed(3)+')',t.beginPath(),t.arc(.48*-d,.56*-d,.8,0,l),t.fill(),t.restore()}(t,i,n)}let ee=null;function ne(t,e,n){const{w:a,ui:i,ss:r}=N,f=function(){
if(null===ee)try{ee=!('undefined'==typeof document||!document.getElementById||!document.getElementById('hud-pot'))}catch(t){ee=!1}return ee}(),s=r.left+18*i,c=a-r.right-18*i,d=(s+c)/2,h=G(b,.88),u=G(b,.72);t.save(),'over'===e.status&&(t.globalAlpha=.45);let g=N.hudY;if(!f){const n=r.top+10*i,a=Math.round(11*i),l=Math.round(26*i),f=Math.round(1.35*l);t.textBaseline='top',t.font='800 '+a+'px '+m,
t.fillStyle=u,t.textAlign='left',t.fillText('SCORE',s,n),t.textAlign='center',t.fillText('POT',d,n),t.textAlign='right',t.fillText('TIER',c,n);const h=n+a+5*i;t.save(),t.translate(s,h+l/2),t.scale(1+.14*st,1+.14*st),t.textAlign='left',t.textBaseline='middle',t.font='900 '+l+'px '+m,t.fillStyle=G(b,1),t.fillText(String(Math.round(ht)),0,0),t.restore(),t.save(),t.translate(d,h+f/2),
















/*F5*/
















/*F6*/
