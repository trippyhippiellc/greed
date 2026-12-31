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
















/*F2*/
















/*F3*/
















/*F4*/
















/*F5*/
















/*F6*/
