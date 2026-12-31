import{getItem as t}from'./cosmetics.js';import{PLAYER_R as e,COIN_R as l,HAZARD_HIT_R as o,COIN_PICKUP_R as n}from'./core.js'
;const a=2*Math.PI,i=100,r=Math.max(4,Number(e)||4),s=Math.max(2,Number(o)||3),c=1.5*r,f=Math.max(4,Number(n)||7.5),h=Math.max(11,Math.min((f-.3)/.4625,3.9*(Number(l)||4))),d=12.5,u=[255,70,95],g=[90,255,190],y=[255,255,255],m='-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif',b={dot:'dot-lime',sweeper:'sweeper-licorice',coin:'coin-drop',theme:'theme-candy',trail:'trail-none'
},p={rope:0,cane:1,worm:2,mint:3,swirl:4,taffy:5,gold:6},x={drop:0,lemon:1,wrapped:2,sprinkles:3,cherry:4},M={none:0,sparkle:1,goo:2,bubbles:3,fizz:4},S={m:[141,255,58],l:[230,255,194],d:[60,154,18],g:[196,255,107],chew:1,gloss:.95,grain:.08
},k=[['#3a2244','#8c6aa0','#150a1c'],['#ff2f55','#fff6f0','#a80f2b'],['#5fe06a','#fff27a','#b3243f'],['#2fd6b3','#eafff8','#0f7a68'],['#ff4f8b','#fff1f5','#b0174a'],['#4aa8ff','#ffd1e8','#2350b8'],['#ffc93c','#fff6c9','#a86a00']],P=[['#ff9f1c','#fff0a8','#c25e00'],['#ffe14a','#fffbd1','#c79a00'],['#b06bff','#f1dcff','#5f2bb8'],['#ff6fb5','#fff6fb','#a82a6b'],['#e01b3f','#ff9bb0','#7d0a24']],v={
m:[58,18,63],l:[255,122,184],d:[21,6,32],g:[255,209,102],grain:.25},T={m:[255,224,102],l:[255,255,255],d:[255,159,28],g:[255,246,176]};function w(t,e,l){return t<e?e:t>l?l:t}function C(t,e){return t+Math.random()*(e-t)}function R(t,e){return'rgba('+t[0]+','+t[1]+','+t[2]+','+e+')'}function F(t,e){
return[Math.min(255,Math.round(t[0]*e)),Math.min(255,Math.round(t[1]*e)),Math.min(255,Math.round(t[2]*e))]}function W(t,e,l){return[Math.round(t[0]+(e[0]-t[0])*l),Math.round(t[1]+(e[1]-t[1])*l),Math.round(t[2]+(e[2]-t[2])*l)]}function N(t,e){return W(t,y,e)}function A(t,e,l){t=(t%1+1)%1;const o=l<.5?l*(1+e):l+e-l*e,n=2*l-o,a=t=>(t=(t%1+1)%1)<1/6?n+6*(o-n)*t:t<.5?o:t<2/3?n+(o-n)*(2/3-t)*6:n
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
left:parseFloat(e.paddingLeft)||0};return t.parentNode.removeChild(t),l}catch(e){return t}}(),f=w(Math.min(t,l)/390,.8,1.3),h=l>=.95*t,d=Math.max(12,16*f),u=function(){try{if('undefined'==typeof document)return 0;const t=document.querySelector&&document.querySelector('.hud-top')||document.getElementById&&document.getElementById('hud-pot');if(t&&t.getBoundingClientRect){
const e=t.getBoundingClientRect();if(e&&e.height>4)return e.bottom}}catch(t){}return 0}(),g=u>0?u-n+80*f:c.top+108*f,y=u>0?u-n+9*f:c.top+12*f+11+3+w(.076*t,27,38)+10,m=h?c.bottom+136*f+24:Math.max(c.bottom,12)+18,b=Math.max(80,t-c.left-c.right-2*d),p=Math.max(80,l-g-m),x=Math.max(40,Math.min(b,p)/2);L={w:t,h:l,dpr:a,ox:o,oy:n,cx:c.left+d+b/2,cy:g+p/2,R:x,s:x/i,ui:f,ss:c,hudY:y},vt()}
function wt(t){if(!t)return n[7];const e=function(t){const e=t[0]/255,l=t[1]/255,o=t[2]/255,n=Math.max(e,l,o),a=Math.min(e,l,o),i=(n+a)/2,r=n-a;let s=0,c=0;return r&&(c=i>.5?r/(2-n-a):r/(n+a),s=n===e?(l-o)/r+(l<o?6:0):n===l?(o-e)/r+2:(e-l)/r+4,s/=6),[s,c,i]}(n[7]);return A(e[0]+.072*t,w(e[1]+.03*t,0,1),w(e[2]+.025*t,0,.72))}function Ct(){D=wt(V),J=G(D);try{const e=document.documentElement.style
;e.setProperty('--accent',function(t){let e='#';for(let l=0;l<3;l++)e+=w(Math.round(t[l]),0,255).toString(16).padStart(2,'0');return e}(D)),e.setProperty('--accent-rgb',(t=D)[0]+','+t[1]+','+t[2])}catch(t){}var t}function Rt(){let e=t(o.dot),l=e&&e.colors||{},a=e&&e.texture||{};const i=/rainbow/.test(o.dot)?1:/ghost/.test(o.dot)?2:0;r={m:B(l.main)||S.m,l:B(l.light)||S.l,d:B(l.dark)||S.d,
g:B(l.glow)||S.g,chew:null==a.chew?S.chew:a.chew,gloss:null==a.gloss?S.gloss:a.gloss,grain:null==a.grain?S.grain:a.grain,flag:i},e=t(o.sweeper),l=e&&e.colors||{},a=e&&e.texture||{};let s=e&&null!=p[e.shape]?p[e.shape]:0;f={kind:s,m:B(l.main)||B(k[s][0]),l:B(l.light)||B(k[s][1]),d:B(l.dark)||B(k[s][2]),g:B(l.glow)||B(k[s][1]),gloss:null==a.gloss?.8:a.gloss},e=t(o.coin),l=e&&e.colors||{},
















/*P2*/
















/*P3*/
















/*P4*/
















/*P5*/
