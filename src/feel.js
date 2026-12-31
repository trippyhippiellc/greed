import{getItem as t}from"./cosmetics.js";import{PLAYER_R as e,COIN_R as a,HAZARD_HIT_R as o,COIN_PICKUP_R as l}from"./core.js"
;const n=2*Math.PI,r=100,i=Math.max(4,Number(e)||4),s=Math.max(2,Number(o)||3),c=1.5*i,d=Math.max(4,Number(l)||7.5),f=Math.max(11,Math.min((d-.3)/.4625,3.9*(Number(a)||4))),h=12.5,u=[255,110,54],g=[255,255,255],b='-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif',y=4.65,p=[7,6,5,5,4,3,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1],m=[]
;!function(){let t=0;for(let e=0;e<p.length;e++)m.push(t),t+=p[e]}();const S={x:62,y:92},x=-128.5,M={dot:"dot-lime",sweeper:"sweeper-licorice",coin:"coin-drop",theme:"theme-candy",trail:"trail-none"},v={rope:0,cane:1,worm:2,mint:3,swirl:4,taffy:5,gold:6},C={drop:0,lemon:1,wrapped:2,sprinkles:3,
cherry:4},P={none:0,sparkle:1,goo:2,bubbles:3,fizz:4},k={m:[141,255,58],l:[230,255,194],d:[60,154,18],g:[196,255,107],chew:1,gloss:.95,grain:.08
},T=[["#3a2244","#8c6aa0","#150a1c"],["#ff2f55","#fff6f0","#a80f2b"],["#5fe06a","#fff27a","#b3243f"],["#2fd6b3","#eafff8","#0f7a68"],["#ff4f8b","#fff1f5","#b0174a"],["#4aa8ff","#ffd1e8","#2350b8"],["#ffc93c","#fff6c9","#a86a00"]],w=[["#ff9f1c","#fff0a8","#c25e00"],["#ffe14a","#fffbd1","#c79a00"],["#b06bff","#f1dcff","#5f2bb8"],["#ff6fb5","#fff6fb","#a82a6b"],["#e01b3f","#ff9bb0","#7d0a24"]],R={
m:[255,224,102],l:[255,255,255],d:[255,159,28],g:[255,246,176]},W={brass:{hi:"#fff4c4",l:"#f0c862",m:"#bb8434",d:"#6b4316",e:"#382006"},copper:{hi:"#ffe0c2",l:"#ee9a5e",m:"#bc6129",d:"#74300f",e:"#371606"},iron:{hi:"#c8cdd2",l:"#8b949c",m:"#565e66",d:"#2a3036",e:"#111417"},steel:{hi:"#ffffff",
l:"#cfdbe2",m:"#8a9da9",d:"#46545f",e:"#1f2930"},gold:{hi:"#fff8cf",l:"#ffdc6a",m:"#e8a622",d:"#8f530b",e:"#4c2a04"},licorice:{hi:"#9674aa",l:"#5c3c6c",m:"#33203c",d:"#1b0f22",e:"#0c0611"}},A={};!function(){for(const t in W){const e=W[t],a={};for(const t in e)a[t]=X(e[t])||[128,128,128];A[t]=a}}()
;const N=["brass","copper","iron","steel","copper","licorice","gold"],F={"theme-candy":{woodTop:"#6b3f1d",woodMid:"#55301a",woodBot:"#2f180b",grainDark:"#1f0d05",grainLight:"#b98046",lamp:"#ffd28a",lampA:.42,innerTop:"#4e2c15",innerBot:"#28140a",glass:"#cfe8dc",accent:"#ffd166",
accentStrong:"#a86200"},"theme-bubblegum":{woodTop:"#66321f",woodMid:"#512619",woodBot:"#2c130c",grainDark:"#1d0a07",grainLight:"#c28070",lamp:"#ffb3c2",lampA:.36,innerTop:"#4a2418",innerBot:"#27100c",glass:"#f0d4e0",accent:"#ff8fbf",accentStrong:"#b51f68"},"theme-mint":{woodTop:"#5c4326",
woodMid:"#49341d",woodBot:"#281a0c",grainDark:"#1a1107",grainLight:"#c2a878",lamp:"#b8f0dc",lampA:.34,innerTop:"#3d3320",innerBot:"#1f170c",glass:"#c8ecdc",accent:"#52d6b4",accentStrong:"#0b7a63"},"theme-sunset":{woodTop:"#70401c",woodMid:"#5c2f14",woodBot:"#331608",grainDark:"#200c04",
grainLight:"#d99a58",lamp:"#ffa860",lampA:.44,innerTop:"#52301a",innerBot:"#2a1408",glass:"#f2dcc6",accent:"#ff9d5c",accentStrong:"#b8430c"},"theme-midnight":{woodTop:"#3a2a2a",woodMid:"#2c1e20",woodBot:"#150e10",grainDark:"#0c0708",grainLight:"#8c7c8c",lamp:"#a8b2ff",lampA:.34,innerTop:"#2c2026",
innerBot:"#150e13",glass:"#c4c6ee",accent:"#a58bff",accentStrong:"#5536c9"}},B=[24,12,7];function G(t){const e=F[t]||F["theme-candy"],a=(t,e)=>X(t)||e,o=a(e.accent,[255,209,102]);return{woodTop:a(e.woodTop,[107,63,29]),woodMid:a(e.woodMid,[85,48,26]),woodBot:a(e.woodBot,[47,24,11]),
grainDark:a(e.grainDark,[31,13,5]),grainLight:a(e.grainLight,[185,128,70]),lamp:a(e.lamp,[255,210,138]),lampA:Number(e.lampA)||.4,innerTop:a(e.innerTop,[78,44,21]),innerBot:a(e.innerBot,[40,20,10]),glass:a(e.glass,[207,232,220]),accent:o,accentStrong:a(e.accentStrong,[168,98,0]),shade:B}}const I={
status:"",fuse:8,fuseMax:8,t:0};let E=!1,L=!1,z=null;function q(){if(!L){L=!0;try{"undefined"!=typeof localStorage&&(E="1"===localStorage.getItem("greed.muted"))}catch(t){}}}function D(){try{
"undefined"!=typeof document&&document.documentElement&&document.documentElement.classList&&document.documentElement.classList.toggle("is-muted",!!E)}catch(t){}}function V(t){q(),E="boolean"==typeof t?t:!E;try{"undefined"!=typeof localStorage&&localStorage.setItem("greed.muted",E?"1":"0")}catch(t){}
if(D(),z&&z.applyMute)try{z.applyMute()}catch(t){}try{"undefined"!=typeof window&&window.dispatchEvent&&"function"==typeof CustomEvent&&window.dispatchEvent(new CustomEvent("greed-mute",{detail:{muted:E}}))}catch(t){}return E}try{q(),D(),"undefined"!=typeof window&&(window.greedSetMuted=V)
}catch(at){}function j(t,e,a){return t<e?e:t>a?a:t}function O(t,e){return t+Math.random()*(e-t)}function J(t,e){return"rgba("+t[0]+","+t[1]+","+t[2]+","+e+")"}function U(t,e){return[Math.min(255,Math.round(t[0]*e)),Math.min(255,Math.round(t[1]*e)),Math.min(255,Math.round(t[2]*e))]}function Y(t,e,a){
return[Math.round(t[0]+(e[0]-t[0])*a),Math.round(t[1]+(e[1]-t[1])*a),Math.round(t[2]+(e[2]-t[2])*a)]}function H(t,e){return Y(t,g,e)}function Q(t){let e="#";for(let a=0;a<3;a++)e+=j(Math.round(t[a]),0,255).toString(16).padStart(2,"0");return e}function $(t){
const e=t[0]/255,a=t[1]/255,o=t[2]/255,l=Math.max(e,a,o),n=Math.min(e,a,o),r=(l+n)/2,i=l-n;let s=0,c=0;return i&&(c=r>.5?i/(2-l-n):i/(l+n),s=l===e?(a-o)/i+(a<o?6:0):l===a?(o-e)/i+2:(e-a)/i+4,s/=6),[s,c,r]}function K(t,e,a){t=(t%1+1)%1
;const o=a<.5?a*(1+e):a+e-a*e,l=2*a-o,n=t=>(t=(t%1+1)%1)<1/6?l+6*(o-l)*t:t<.5?o:t<2/3?l+(o-l)*(2/3-t)*6:l;return[Math.round(255*n(t+1/3)),Math.round(255*n(t)),Math.round(255*n(t-1/3))]}function X(t){if("string"!=typeof t)return null;const e=/^#([0-9a-f]{6})$/i.exec(t.trim());if(!e)return null
;const a=parseInt(e[1],16);return[a>>16&255,a>>8&255,255&a]}function Z(t){const e=1.70158;return 1+(e+1)*Math.pow(t-1,3)+e*Math.pow(t-1,2)}function _(t,e,a,o,l,n){const r=Math.min(n,o/2,l/2);t.beginPath(),t.moveTo(e+r,a),t.lineTo(e+o-r,a),t.arcTo(e+o,a,e+o,a+r,r),t.lineTo(e+o,a+l-r),
t.arcTo(e+o,a+l,e+o-r,a+l,r),t.lineTo(e+r,a+l),t.arcTo(e,a+l,e,a+l-r,r),t.lineTo(e,a+r),t.arcTo(e,a,e+r,a,r),t.closePath()}function tt(t){let e=Math.abs(Math.floor(t))%2147483646+1;return function(){return e=16807*e%2147483647,(e-1)/2147483646}}function et(t){
if("undefined"==typeof document)return null;const e=document.createElement("canvas");e.width=128,e.height=128;const a=e.getContext("2d");if(!a)return null;const o=a.createRadialGradient(64,64,0,64,64,64);return o.addColorStop(0,J(t,.95)),o.addColorStop(.25,J(t,.5)),o.addColorStop(.55,J(t,.16)),
o.addColorStop(1,J(t,0)),a.fillStyle=o,a.fillRect(0,0,128,128),e}export function createRenderer(e){if(!e||"function"!=typeof e.getContext)throw new Error("createRenderer(canvas): canvas required");const a=e.getContext("2d",{alpha:!1});if(!a)throw new Error("createRenderer(canvas): no 2d context")
;try{e.style.cssText="position:fixed;inset:0;width:100%;height:100%;display:block;touch-action:none"}catch(t){}const o={dot:M.dot,sweeper:M.sweeper,coin:M.coin,theme:M.theme,trail:M.trail};let l=G(o.theme),i=k,d={kind:0,mat:0,m:X(T[0][0]),l:X(T[0][1]),d:X(T[0][2]),gloss:.8},W={kind:0,m:X(w[0][0]),
l:X(w[0][1]),d:X(w[0][2]),glow:X(w[0][1])},F={mode:0,m:R.m,l:R.l,g:R.g},B=null,E=null,L=l.accent,z=0,q=-1,D=null,V=null,at=null,ot=null,lt=-1,nt=0,rt=0,it=!1;const st=[],ct=[];let dt=0,ft=0,ht=0,ut=0,gt=0,bt=0,yt=0,pt=0,mt=0,St=0,xt=null,Mt=0,vt=0,Ct=!1,Pt=0,kt=0,Tt=0,wt=0;const Rt=[]
;let Wt=0,At=0,Nt=0,Ft=0,Bt=0,Gt=0,It=0;const Et=[],Lt=[];let zt=0,qt=null,Dt=0,Vt=0,jt=0,Ot=0,Jt=null,Ut=!1,Yt=null,Ht=null,Qt=!1;function $t(){if(E=null,"undefined"==typeof document||!B)return;const{w:t,h:e,dpr:a,cx:r,cy:i,R:s,ui:c}=B,d=document.createElement("canvas")

/*R7F2*/

/*R7F3*/

/*R7F4*/

/*R7F5*/

/*R7F6*/

/*R7F7*/

/*R7F8*/

/*R7F9*/