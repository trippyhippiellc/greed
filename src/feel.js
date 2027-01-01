import{getItem as t}from'./cosmetics.js';import{PLAYER_R as e,COIN_R as o,HAZARD_HIT_R as a,COIN_PICKUP_R as l}from'./core.js';const r=2*Math.PI,n=100,i=Math.max(4,Number(e)||4),d=Math.max(.001,Number(a)),c=1.5*i,f=Math.max(4,Number(l)||7.5),s=Math.max(11,Math.min((f-.3)/.4625,3.9*(Number(o)||4))),h=2*d,g=[255,110,54],u=[255,255,255],p='-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif',b=4.65,S=[7,9,11,12,12,9,4],m=[];!function(){let t=0;for(let e=0;e<S.length;e++)m.push(t),t+=S[e]
}
();
const y={x:62,y:92},C={dot:'dot-lime',sweeper:'sweeper-licorice',coin:'coin-drop',theme:'theme-candy',trail:'trail-none'},x={rope:0,cane:1,worm:2,mint:3,swirl:4,taffy:5,gold:6},M={drop:0,lemon:1,wrapped:2,sprinkles:3,cherry:4},k={none:0,sparkle:1,goo:2,bubbles:3,fizz:4},v={m:[141,255,58],l:[230,255,194],d:[60,154,18],g:[196,255,107],chew:1,gloss:.95,grain:.08},P=[['#3a2244','#8c6aa0','#150a1c'],['#ff2f55','#fff6f0','#a80f2b'],['#5fe06a','#fff27a','#b3243f'],['#2fd6b3','#eafff8','#0f7a68'],['#ff4f8b','#fff1f5','#b0174a'],['#4aa8ff','#ffd1e8','#2350b8'],['#ffc93c','#fff6c9','#a86a00']],w=[['#ff9f1c','#fff0a8','#c25e00'],['#ffe14a','#fffbd1','#c79a00'],['#b06bff','#f1dcff','#5f2bb8'],['#ff6fb5','#fff6fb','#a82a6b'],['#e01b3f','#ff9bb0','#7d0a24']],T={m:[255,224,102],l:[255,255,255],d:[255,159,28],g:[255,246,176]},R={brass:{hi:'#fff4c4',l:'#f0c862',m:'#bb8434',d:'#6b4316',e:'#382006'},copper:{hi:'#ffe0c2',l:'#ee9a5e',m:'#bc6129',d:'#74300f',e:'#371606'},iron:{hi:'#c8cdd2',l:'#8b949c',m:'#565e66',d:'#2a3036',e:'#111417'},steel:{hi:'#ffffff',l:'#cfdbe2',m:'#8a9da9',d:'#46545f',e:'#1f2930'},gold:{hi:'#fff8cf',l:'#ffdc6a',m:'#e8a622',d:'#8f530b',e:'#4c2a04'},licorice:{hi:'#9674aa',l:'#5c3c6c',m:'#33203c',d:'#1b0f22',e:'#0c0611'},royalGold:{hi:'#fffbe2',l:'#ffe27a',m:'#eeb32a',d:'#9a5d0a',e:'#4f2c03'},roseBrass:{hi:'#ffe6d8',l:'#f2ab90',m:'#c06f58',d:'#74382a',e:'#3a1912'},darkBronze:{hi:'#f8d69c',l:'#c08b4c',m:'#7a5128',d:'#3d2610',e:'#1a0e05'}},W={};!function(){for(const t in R){const e=R[t],o={};for(const t in e)o[t]=Z(e[t])||[128,128,128];
W[t]=o
}
}
();

const G={'theme-candy':{woodTop:'#6b3f1d',woodMid:'#55301a',woodBot:'#2f180b',grainDark:'#1f0d05',grainLight:'#b98046',lamp:'#ffd28a',lampA:.42,innerTop:'#4e2c15',innerBot:'#28140a',accent:'#ffd166',accentStrong:'#a86200',glow:'#ffd08c',rim:'brass',wax:['#fff0e2','#f0b8b4','#a85e6a'],flame:['#ffe2a6','#d97c2e','#ffb660','#c45c1e','#f08a3a','#a84014','#fff5d2','#ffc274']},'theme-bubblegum':{woodTop:'#66321f',woodMid:'#512619',woodBot:'#2c130c',grainDark:'#1d0a07',grainLight:'#c28070',lamp:'#ffb3c2',lampA:.36,innerTop:'#4a2418',innerBot:'#27100c',accent:'#ff8fbf',accentStrong:'#b51f68',glow:'#ffa6c2',rim:'roseBrass',wax:['#ffe6f2','#ee9cc8','#a04078'],flame:['#ffd6e2','#d8607e','#ffa2be','#c44668','#f07c9e','#a62e52','#fff0f6','#ffb8cc']},'theme-mint':{woodTop:'#5c4326',woodMid:'#49341d',woodBot:'#281a0c',grainDark:'#1a1107',grainLight:'#c2a878',lamp:'#b8f0dc',lampA:.34,innerTop:'#3d3320',innerBot:'#1f170c',accent:'#52d6b4',accentStrong:'#0b7a63',glow:'#a8f2d6',rim:'gold',wax:['#e6fff4','#98dcc4','#3f8672'],flame:['#dcfff2','#4fcaa8','#a8f2d8','#2fa888','#6ee0be','#187a62','#f2fff8','#c2ffe8']},'theme-sunset':{woodTop:'#70401c',woodMid:'#5c2f14',woodBot:'#331608',grainDark:'#200c04',grainLight:'#d99a58',lamp:'#ffa860',lampA:.44,innerTop:'#52301a',innerBot:'#2a1408',accent:'#ff9d5c',accentStrong:'#b8430c',glow:'#ffb26c',rim:'copper',wax:['#fff0d6','#f2b47e','#a85e30'],flame:['#ffd896','#d97a30','#ffac64','#c45a20','#f48c42','#a84416','#fff4d4','#ffc27c']},'theme-midnight':{woodTop:'#3a2a2a',woodMid:'#2c1e20',woodBot:'#150e10',grainDark:'#0c0708',grainLight:'#8c7c8c',lamp:'#a8b2ff',lampA:.34,innerTop:'#2c2026',innerBot:'#150e13',accent:'#a58bff',accentStrong:'#5536c9',glow:'#b4b8ff',rim:'darkBronze',wax:['#eae8ff','#a29adc','#514c8c'],flame:['#dde2ff','#7076da','#aeb6ff','#545abf','#868eee','#3c4094','#f1f3ff','#c4caff']},'gold-theme-royal':{woodTop:'#7d5018',woodMid:'#5c3810',woodBot:'#2a1806',grainDark:'#190c03',grainLight:'#ffd98a',lamp:'#ffe08a',lampA:.44,innerTop:'#6e4514',innerBot:'#2c1806',accent:'#ffd45c',accentStrong:'#a86a00',glow:'#ffe3a0',surface:'gilded',rim:'royalGold',wax:['#ffeeb0','#e7b64a','#9a6516'],flame:['#ffd066','#d6802a','#ffaa3c','#c45a1c','#f67a22','#a63a12','#fff4b6','#ffba5a']},'gold-theme-ruby':{woodTop:'#6e1422',woodMid:'#490c17',woodBot:'#1e0509',grainDark:'#100204',grainLight:'#e0707e',lamp:'#ff7a86',lampA:.4,innerTop:'#5c1424',innerBot:'#22060b',accent:'#ff4d6a',accentStrong:'#a31030',glow:'#ff8f9c',surface:'ruby',rim:'roseBrass',wax:['#ffdde4','#e87a8c','#972a3e'],flame:['#ff9a92','#d23a48','#ff6676','#b62438','#e83c58','#96102a','#ffe6de','#ff9a9a']},'gold-theme-emerald':{woodTop:'#156048',woodMid:'#0d4233',woodBot:'#051e17',grainDark:'#020f0b',grainLight:'#84e6c0',lamp:'#92f2c8',lampA:.4,innerTop:'#13523f',innerBot:'#06201a',accent:'#52e0aa',accentStrong:'#0b7a55',glow:'#92f6cc',surface:'jade',rim:'darkBronze',wax:['#e2ffec','#8ee2b4','#2f7d5c'],flame:['#a8ffd0','#26b882','#66f0b4','#149468','#3cd69a','#0a7052','#e6fff0','#9cffc4']}},A=[24,12,7],L=66;function B(t){const e=G[t]||G['theme-candy'],o=(t,e)=>Z(t)||e,a=o(e.accent,[255,209,102]),l=e.flame?e.flame.map(t=>Z(t)||[255,255,255]):null,r=e.wax?e.wax.map(t=>Z(t)||[255,255,255]):null;return{woodTop:o(e.woodTop,[107,63,29]),woodMid:o(e.woodMid,[85,48,26]),woodBot:o(e.woodBot,[47,24,11]),grainDark:o(e.grainDark,[31,13,5]),grainLight:o(e.grainLight,[185,128,70]),lamp:o(e.lamp,[255,210,138]),lampA:Number(e.lampA)||.4,innerTop:o(e.innerTop,[78,44,21]),innerBot:o(e.innerBot,[40,20,10]),accent:a,accentStrong:o(e.accentStrong,[168,98,0]),shade:A,surface:e.surface||'wood',premium:!!e.surface,metal:W[e.rim]||W.brass,glow:o(e.glow,[255,190,112]),wax:r,flame:l&&8===l.length?{top:l[0],topD:l[1],mid:l[2],midD:l[3],deep:l[4],deepD:l[5],inn:l[6],innD:l[7]}:null}
}
function F(t){return'string'==typeof t&&!!G[t]
}
const N={status:'',fuse:8,fuseMax:8,t:0};let I=!1,E=!1,D=null;function z(){if(!E){E=!0;
try{'undefined'!=typeof localStorage&&(I='1'===localStorage.getItem('greed.muted'))
}
catch(t){}
}
}
function q(){try{'undefined'!=typeof document&&document.documentElement&&document.documentElement.classList&&document.documentElement.classList.toggle('is-muted',!!I)
}
catch(t){}
}
function j(t){z(),I='boolean'==typeof t?t:!I;
try{'undefined'!=typeof localStorage&&localStorage.setItem('greed.muted',I?'1':'0')
}
catch(t){}
if(q(),D&&D.applyMute)try{D.applyMute()
}
catch(t){}
try{'undefined'!=typeof window&&window.dispatchEvent&&'function'==typeof CustomEvent&&window.dispatchEvent(new CustomEvent('greed-mute',{detail:{muted:I}}))
}
catch(t){}
return I
}
try{z(),q(),'undefined'!=typeof window&&(window.greedSetMuted=j)
}
catch(ot){}
function O(t,e,o){return t<e?e:t>o?o:t
}
function V(t,e){return t+Math.random()*(e-t)
}
function _(t,e){return'rgba('+t[0]+','+t[1]+','+t[2]+','+e+')'
}

function H(t,e){return[Math.min(255,Math.round(t[0]*e)),Math.min(255,Math.round(t[1]*e)),Math.min(255,Math.round(t[2]*e))]
}
function U(t,e,o){return[Math.round(t[0]+(e[0]-t[0])*o),Math.round(t[1]+(e[1]-t[1])*o),Math.round(t[2]+(e[2]-t[2])*o)]
}
function Y(t,e){return U(t,u,e)
}
function J(t){let e='#';for(let o=0;o<3;o++)e+=O(Math.round(t[o]),0,255).toString(16).padStart(2,'0');
return e
}
function K(t){const e=t[0]/255,o=t[1]/255,a=t[2]/255,l=Math.max(e,o,a),r=Math.min(e,o,a),n=(l+r)/2,i=l-r;let d=0,c=0;return i&&(c=n>.5?i/(2-l-r):i/(l+r),d=l===e?(o-a)/i+(o<a?6:0):l===o?(a-e)/i+2:(e-o)/i+4,d/=6),[d,c,n]
}
function Q(t,e,o){t=(t%1+1)%1;
const a=o<.5?o*(1+e):o+e-o*e,l=2*o-a,r=t=>(t=(t%1+1)%1)<1/6?l+6*(a-l)*t:t<.5?a:t<2/3?l+(a-l)*(2/3-t)*6:l;return[Math.round(255*r(t+1/3)),Math.round(255*r(t)),Math.round(255*r(t-1/3))]
}
function Z(t){if('string'!=typeof t)return null;
const e=/^#([0-9a-f]{6})$/i.exec(t.trim());if(!e)return null;
const o=parseInt(e[1],16);return[o>>16&255,o>>8&255,255&o]
}
function $(t){const e=1.70158;return 1+(e+1)*Math.pow(t-1,3)+e*Math.pow(t-1,2)
}
function X(t,e,o,a,l,r){const n=Math.min(r,a/2,l/2);t.beginPath(),t.moveTo(e+n,o),t.lineTo(e+a-n,o),t.arcTo(e+a,o,e+a,o+n,n),t.lineTo(e+a,o+l-n),t.arcTo(e+a,o+l,e+a-n,o+l,n),t.lineTo(e+n,o+l),t.arcTo(e,o+l,e,o+l-n,n),t.lineTo(e,o+n),t.arcTo(e,o,e+n,o,n),t.closePath()
}
function tt(t){let e=Math.abs(Math.floor(t))%2147483646+1;return function(){return e=16807*e%2147483647,(e-1)/2147483646
}
}
function et(t){if('undefined'==typeof document)return null;
const e=document.createElement('canvas');e.width=128,e.height=128;
const o=e.getContext('2d');if(!o)return null;
const a=o.createRadialGradient(64,64,0,64,64,64);return a.addColorStop(0,_(t,.95)),a.addColorStop(.25,_(t,.5)),a.addColorStop(.55,_(t,.16)),a.addColorStop(1,_(t,0)),o.fillStyle=a,o.fillRect(0,0,128,128),e
}
export function createRenderer(e){if(!e||'function'!=typeof e.getContext)throw new Error('createRenderer(canvas): canvas required');
const o=e.getContext('2d',{alpha:!1});if(!o)throw new Error('createRenderer(canvas): no 2d context');
try{e.style.cssText='position:fixed;inset:0;width:100%;height:100%;display:block;touch-action:none'
}
catch(t){}
const a={dot:C.dot,sweeper:C.sweeper,coin:C.coin,theme:C.theme,trail:C.trail};let l=B(a.theme),i=v,f={kind:0,mat:0,m:Z(P[0][0]),l:Z(P[0][1]),d:Z(P[0][2]),gloss:.8},R={kind:0,m:Z(w[0][0]),l:Z(w[0][1]),d:Z(w[0][2]),glow:Z(w[0][1])},G={mode:0,m:T.m,l:T.l,g:T.g},A=null,I=null,E=l.accent,D=0,z=-1,q=null,j=null,ot=null,at=null,lt=-1,rt=0,nt=0,it=!1;const dt=[],ct=[];let ft=0,st=0,ht=0,gt=0,ut=0,pt=0,bt=0,St=0,mt=0,yt=0,Ct=null,xt=0,Mt=0,kt=!1,vt=0,Pt=0,wt=0,Tt=0;const Rt=[];let Wt=0,Gt=0,At=0,Lt=0,Bt=0,Ft=0,Nt=0;const It=[],Et=[];let Dt=0,zt=null,qt=0,jt=0,Ot=0,Vt=0,_t=null,Ht=!1,Ut=null,Yt=null,Jt=!1;const Kt={floor:null,tray:null,rim:null,rod:null,gold:null,coin:null,gummy:null,rainbows:null,stud:null,halo:null,disc:null,ppu:1};function Qt(t){let e=2166136261;for(let o=0;o<t.length;o++)e^=t.charCodeAt(o),e=Math.imul(e,16777619);
return(e>>>0)%2147483646+1
}
function Zt(){const t=Math.max(.5,(A&&A.s?A.s:1)*Math.max(1,A&&A.dpr?A.dpr:1));return Math.min(8.5,Math.max(2,2*t))
}
function $t(t,e){if('undefined'==typeof document||!document.createElement)return null;
const o=document.createElement('canvas');o.width=Math.max(1,Math.round(t)),o.height=Math.max(1,Math.round(e));
const a=o.getContext('2d');return a?(a.lineJoin='round',a.lineCap='butt',{cv:o,cx:a}):null
}
function Xt(t,e,o,a,l){let r=Zt(),n=Math.max(1,Math.round((o-t)*r)),i=Math.max(1,Math.round((a-e)*r));const d=Math.max(n,i);if(d>1600){const t=1600/d;n=Math.max(1,Math.round(n*t)),i=Math.max(1,Math.round(i*t)),r*=t
}
const c=$t(n,i);if(!c)return null;
const f=n/(o-t),s=i/(a-e);return c.cx.setTransform(f,0,0,s,-t*f,-e*s),l(c.cx,r),c.x=t,c.y=e,c.w=o-t,c.h=a-e,c.ppu=r,c
}
function te(t,e,o,a){const l=$t(256,256);if(!l)return null;
const n=l.cx,i=256/19.2;n.translate(128,128),n.scale(i,i);

const d=U(t,[28,14,8],.26);let c=n.createRadialGradient(0,0,5.4,0,0,7.6);return c.addColorStop(0,_(d,.96)),c.addColorStop(.68,_(d,.9)),c.addColorStop(.86,_(d,.42)),c.addColorStop(1,_(d,0)),n.fillStyle=c,n.beginPath(),n.arc(0,0,7.6,0,r),n.fill(),n.fillStyle=_(U(t,[28,14,8],.12),.96),n.beginPath(),n.arc(0,0,7.25,0,r),n.fill(),n.lineWidth=.5,n.strokeStyle='rgba(18,9,4,0.6)',n.beginPath(),n.arc(0,0,7.5,0,r),n.stroke(),c=n.createRadialGradient(-2.2,-2.5,.4,0,0,6.15),c.addColorStop(0,_(Y(e,.88),1)),c.addColorStop(.17,_(U(e,t,.16),1)),c.addColorStop(.4,_(t,1)),c.addColorStop(.7,_(t,1)),c.addColorStop(.87,_(U(t,o,.52),1)),c.addColorStop(.97,_(H(o,.82),1)),c.addColorStop(1,_(o,.92)),n.fillStyle=c,n.beginPath(),n.arc(0,0,6,0,r),n.fill(),n.save(),n.beginPath(),n.arc(0,0,5.9,0,r),n.clip(),c=n.createRadialGradient(1.7,2.5,.2,1.2,2.1,4.5),c.addColorStop(0,_(Y(t,.35),.6)),c.addColorStop(.5,_(Y(t,.2),.24)),c.addColorStop(1,_(Y(t,.2),0)),n.fillStyle=c,n.fillRect(-6,-6,12,12),c=n.createRadialGradient(-2.6,2.9,.1,-2.4,2.8,2.6),c.addColorStop(0,_(Y(e,.5),.28)),c.addColorStop(1,_(e,0)),n.fillStyle=c,n.fillRect(-6,-1,7,7),n.restore(),c=n.createRadialGradient(-1.4,-1.6,4.3,0,0,6.05),c.addColorStop(0,_(o,0)),c.addColorStop(.7,_(o,.05)),c.addColorStop(1,_(o,.48)),n.fillStyle=c,n.beginPath(),n.arc(0,0,6,0,r),n.fill(),n.strokeStyle=_(Y(e,.55),.55),n.lineWidth=.5,n.beginPath(),n.arc(0,0,5.5,0,r),n.stroke(),n.save(),n.beginPath(),n.arc(0,0,5.9,0,r),n.clip(),c=n.createLinearGradient(-3,-4,2.4,5.2),c.addColorStop(0,_(o,0)),c.addColorStop(.6,_(o,0)),c.addColorStop(1,_(o,.3)),n.fillStyle=c,n.fillRect(-6,-6,12,12),n.restore(),n.fillStyle='rgba(255,255,255,'+(.58+.3*O(a,0,1)).toFixed(3)+')',n.save(),n.translate(-2.74,-2.28),n.rotate(-.9),n.scale(1,.4),n.beginPath(),n.arc(0,0,2.9,0,r),n.fill(),n.restore(),n.fillStyle='rgba(255,255,255,0.9)',n.beginPath(),n.arc(-3.84,.12,.72,0,r),n.fill(),n.fillStyle='rgba(255,255,255,0.35)',n.beginPath(),n.arc(2.5,-3.5,.45,0,r),n.fill(),n.strokeStyle=_(Y(t,.8),.55),n.lineWidth=.55,n.lineCap='round',n.beginPath(),n.arc(0,0,4.66,.5,1.25),n.stroke(),l
}
function ee(t,e,o,a){const l=Math.cos(e),r=Math.sin(e);for(let e=0;e<6;e++){const n=e/5,i=2-1.2*n,d=3.2-1.3*n,c=h+3.4-3*n,f=.1+.12*n+.28*n*n;t.strokeStyle='rgba(3,4,6,'+f.toFixed(3)+')',t.lineWidth=Math.max(.8,c),t.lineCap='round',t.beginPath(),t.moveTo(l*o+i,r*o+d),t.lineTo(l*a+i,r*a+d),t.stroke()
}
}
function oe(){if(!A)return void(Kt.ppu=2);
Kt.ppu=Zt(),Kt.dotSc=O(46/(6*Kt.ppu),1.05,1.5),Kt.floor=Xt(-100,-100,100,100,function(t){!function(t){const e=l,o=tt(Qt(String(a.theme)+'|tray-v1')),n=e.surface||'wood',i=e.grainDark,d=e.grainLight,c=function(t,e,o){const a=.3*t[0]+.59*t[1]+.11*t[2];return H(U(t,[a,a,a],e),o)
}
,f=c(e.innerTop,.56,.7),s=c(e.innerBot,.56,.62);t.save(),t.beginPath(),t.arc(0,0,100.2,0,r),t.clip();
let h=t.createLinearGradient(-64,-76,60,94);h.addColorStop(0,_(U(f,e.lamp,.1+.08*e.lampA/.42),1)),h.addColorStop(.36,_(f,1)),h.addColorStop(.74,_(s,1)),h.addColorStop(1,_(H(s,.7),1)),t.fillStyle=h,t.fillRect(-102,-102,204,204);
for(let e=0;e<170;e++){const e=190*o()-95,a=190*o()-95,l=o()*r,n=1.4+4*o(),i=o()<.46;t.strokeStyle=i?_(U(f,d,.5),.035+.05*o()):_([0,0,0],.045+.075*o()),t.lineWidth=.35+.3*o(),t.lineCap='round',t.beginPath(),t.moveTo(e,a),t.lineTo(e+Math.cos(l)*n,a+Math.sin(l)*n),t.stroke()
}
for(let e=0;e<240;e++){const e=190*o()-95,a=190*o()-95;t.fillStyle=o()<.5?_(U(f,d,.6),.035+.04*o()):_([0,0,0],.05+.065*o()),t.beginPath(),t.arc(e,a,.35+.55*o(),0,r),t.fill()
}
if('gilded'===n){for(let e=0;e<90;e++){const e=188*o()-94,a=188*o()-94;t.fillStyle=_([255,226,140],.2+.42*o()),t.beginPath(),t.arc(e,a,.35+.5*o(),0,r),t.fill()
}
h=t.createLinearGradient(-74,-84,48,78),h.addColorStop(0,_(d,.14)),h.addColorStop(.42,_(d,.04)),h.addColorStop(1,_(d,0)),t.fillStyle=h,t.fillRect(-102,-102,204,204)
}
else if('ruby'===n){for(let e=0;e<190;e++){const e=190*o()-95,a=186*o()-93,l=3.4+8*o();t.strokeStyle=o()<.5?_([255,150,164],.04+.06*o()):_(i,.08+.1*o()),t.lineWidth=.45+.5*o(),t.lineCap='round',t.beginPath(),t.moveTo(e,a),t.lineTo(e+1.4*(o()-.5),a+l),t.stroke()
}
h=t.createLinearGradient(-76,-84,48,78),h.addColorStop(0,_(e.lamp,.16)),h.addColorStop(.4,_(e.lamp,.05)),h.addColorStop(.74,_(e.lamp,.01)),h.addColorStop(1,_(i,.24)),t.fillStyle=h,t.fillRect(-102,-102,204,204)
}
else if('jade'===n){h=t.createLinearGradient(-90,-74,72,68),h.addColorStop(0,'rgba(214,255,236,0.13)'),h.addColorStop(.28,'rgba(214,255,236,0.02)'),h.addColorStop(.5,'rgba(214,255,236,0.09)'),h.addColorStop(.66,'rgba(214,255,236,0)'),h.addColorStop(1,'rgba(2,20,14,0.34)'),t.fillStyle=h,t.fillRect(-102,-102,204,204);
for(let e=0;e<7;e++){const a=25*e-82+9*o();t.strokeStyle=_([200,255,230],.05+.07*o()),t.lineWidth=1.6+2.8*o(),t.lineCap='round',t.beginPath(),t.moveTo(-88,a+10),t.bezierCurveTo(-40,a-6,30,a+8,88,a-8),t.stroke()
}
}

h=t.createLinearGradient(-86,-90,74,84),h.addColorStop(0,_(Y(e.lamp,.45),.09*(.6+e.lampA))),h.addColorStop(.4,_(e.lamp,.025)),h.addColorStop(.66,'rgba(0,0,0,0)'),h.addColorStop(1,'rgba(0,0,0,0.22)'),t.fillStyle=h,t.fillRect(-102,-102,204,204),h=t.createRadialGradient(-42,-54,2,-38,-48,128),h.addColorStop(0,_(e.lamp,.56*e.lampA)),h.addColorStop(.42,_(e.lamp,.13*e.lampA)),h.addColorStop(1,_(e.lamp,0)),t.fillStyle=h,t.fillRect(-102,-102,204,204),h=t.createRadialGradient(56,-82,0,50,-74,46),h.addColorStop(0,_(e.glow,.16*(.55+e.lampA))),h.addColorStop(.5,_(e.glow,.06*(.55+e.lampA))),h.addColorStop(1,_(e.glow,0)),t.fillStyle=h,t.fillRect(-102,-102,204,204),h=t.createRadialGradient(-10,-12,60,0,0,100.4),h.addColorStop(0,'rgba(6,3,2,0)'),h.addColorStop(.64,'rgba(6,3,2,0.10)'),h.addColorStop(.84,'rgba(5,3,1,0.26)'),h.addColorStop(.95,'rgba(4,2,1,0.44)'),h.addColorStop(1,'rgba(3,2,1,0.62)'),t.fillStyle=h,t.beginPath(),t.arc(0,0,100.4,0,r),t.fill(),t.restore()
}
(t)
}
),Kt.tray=Xt(-109.5,-109.5,109.5,109.5,function(t){!function(t){const e=l,o=e.metal||W.brass,n=e.woodTop,i=e.woodMid,d=e.woodBot,c=e.grainLight,f=e.grainDark,s=U(n,c,.55),h=U(i,n,.62),g=U(i,d,.16),u=U(d,f,.25),p=H(U(d,f,.5),.58),b=U([255,248,236],e.lamp,.32),S=106.6,m=98.2,y=tt(Qt(String(a.theme)+'|trayrim-v1'));t.save(),t.save(),t.beginPath(),t.arc(0,0,m,0,r),t.clip();
let C=t.createRadialGradient(-10,-12,62,0,0,m+.4);C.addColorStop(0,'rgba(5,3,1,0)'),C.addColorStop(.66,'rgba(5,3,1,0.08)'),C.addColorStop(.86,'rgba(4,2,1,0.28)'),C.addColorStop(1,'rgba(3,2,1,0.5)'),t.fillStyle=C,t.beginPath(),t.arc(0,0,m+.4,0,r),t.fill(),t.restore(),C=t.createLinearGradient(-64,-68,64,68),C.addColorStop(0,_(H(u,.58),1)),C.addColorStop(.3,_(H(u,.74),1)),C.addColorStop(.56,_(H(u,.9),1)),C.addColorStop(.82,_(U(u,n,.22),1)),C.addColorStop(1,_(U(u,n,.34),1)),t.strokeStyle=C,t.lineWidth=101-m+.3,t.beginPath(),t.arc(0,0,99.6,0,r),t.stroke(),t.lineCap='round',t.strokeStyle=_(U(g,n,.3),.46),t.lineWidth=1.5,t.beginPath(),t.arc(0,0,99.2,.34,1.5),t.stroke(),t.strokeStyle='rgba(4,2,1,0.42)',t.lineWidth=1.6,t.beginPath(),t.arc(0,0,99.2,-2.9,-1.45),t.stroke(),t.lineCap='butt',t.strokeStyle='rgba(4,2,1,0.72)',t.lineWidth=1.1,t.beginPath(),t.arc(0,0,98.25,0,r),t.stroke(),C=t.createLinearGradient(-66,-70,70,72),C.addColorStop(0,_(U(s,b,.18),1)),C.addColorStop(.2,_(s,1)),C.addColorStop(.44,_(h,1)),C.addColorStop(.66,_(g,1)),C.addColorStop(.86,_(U(g,u,.62),1)),C.addColorStop(1,_(U(g,u,.32),1)),t.strokeStyle=C,t.lineWidth=S-101,t.beginPath(),t.arc(0,0,103.8,0,r),t.stroke();
for(let e=0;e<16;e++){const e=101.6+4.4*y(),o=y()*r,a=.35+1.3*y(),l=y()<.42;t.strokeStyle=l?_(c,.08+.12*y()):_(f,.14+.18*y()),t.lineWidth=.35+.45*y(),t.beginPath(),t.arc(0,0,e,o,o+a),t.stroke()
}
C=t.createLinearGradient(-60,-64,62,66),C.addColorStop(0,_(o.hi,1)),C.addColorStop(.2,_(o.l,1)),C.addColorStop(.46,_(o.m,1)),C.addColorStop(.74,_(o.d,1)),C.addColorStop(1,_(U(o.d,o.m,.35),1)),t.strokeStyle=C,t.lineWidth=1.5,t.beginPath(),t.arc(0,0,103.8,0,r),t.stroke(),t.strokeStyle='rgba(6,3,2,0.58)',t.lineWidth=.34,t.beginPath(),t.arc(0,0,103.05-.12,0,r),t.stroke(),t.beginPath(),t.arc(0,0,104.67,0,r),t.stroke(),t.lineCap='round',t.strokeStyle=_(o.hi,.9),t.lineWidth=.72,t.beginPath(),t.arc(0,0,103.92,-2.72,-1.38),t.stroke(),t.strokeStyle=_(o.hi,.5),t.lineWidth=.42,t.beginPath(),t.arc(0,0,103.46,-2.5,-1.62),t.stroke(),t.strokeStyle='rgba(6,3,2,0.4)',t.lineWidth=.7,t.beginPath(),t.arc(0,0,103.64,.3,1.42),t.stroke(),t.lineCap='butt',t.lineCap='round',t.strokeStyle=_(b,.6),t.lineWidth=.7,t.beginPath(),t.arc(0,0,106.05,-2.96,-1.28),t.stroke(),t.strokeStyle=_(b,.5),t.lineWidth=.62,t.beginPath(),t.arc(0,0,101.52,-2.86,-1.5),t.stroke(),t.strokeStyle='rgba(6,3,2,0.42)',t.lineWidth=1.35,t.beginPath(),t.arc(0,0,106.1,.2,1.46),t.stroke(),t.strokeStyle='rgba(6,3,2,0.5)',t.lineWidth=.95,t.beginPath(),t.arc(0,0,101.46,.16,1.5),t.stroke(),t.lineCap='butt',t.lineCap='round',t.strokeStyle=_(b,.18),t.lineWidth=1.9,t.beginPath(),t.arc(0,0,105.35,-2.84,-1.5),t.stroke(),t.strokeStyle=_(b,.5),t.lineWidth=.85,t.beginPath(),t.arc(0,0,105.4,-2.72,-1.62),t.stroke(),t.strokeStyle='rgba(6,3,2,0.2)',t.lineWidth=2,t.beginPath(),t.arc(0,0,102.25,.3,1.44),t.stroke(),t.strokeStyle='rgba(6,3,2,0.3)',t.lineWidth=1.1,t.beginPath(),t.arc(0,0,102.2,.42,1.34),t.stroke(),t.strokeStyle='rgba(6,3,2,0.24)',t.lineWidth=1.4,t.beginPath(),t.arc(0,0,105.8,.34,1.42),t.stroke(),t.lineCap='butt',t.strokeStyle='rgba(6,3,2,0.5)',t.lineWidth=.6,t.beginPath(),t.arc(0,0,101.05,0,r),t.stroke(),t.strokeStyle=_(p,.94),t.lineWidth=1.15,t.beginPath(),t.arc(0,0,S-.12,0,r),t.stroke(),t.lineCap='round',t.strokeStyle=_(U(u,g,.5),.96),t.lineWidth=1.35,t.beginPath(),t.arc(0,0,S+.46,.16,1.5),t.stroke(),t.strokeStyle=_(g,.68),t.lineWidth=.55,t.beginPath(),t.arc(0,0,S+.96,.34,1.36),t.stroke(),t.lineCap='butt',t.restore()
}
(t)
}

),Kt.rim=Xt(52,-135,86,-101,function(t){!function(t){const e=l,o=e.wax,a=e.metal||W.brass,n=o?[J(o[0]),J(U(o[0],o[1],.5)),J(o[1]),J(U(o[1],o[2],.5)),J(o[2]),J(H(o[2],.84))]:null,i=o?[J(U(o[0],[255,255,255],.4)),J(U(o[0],o[1],.55)),J(U(o[1],o[2],.4))]:null,d=o?[J(U(o[0],[255,255,255],.55)),J(U(o[0],o[1],.5)),J(o[2])]:null,c=o?[J(o[0]),J(U(o[0],o[1],.45)),J(o[1]),J(U(o[1],o[2],.35))]:null,f=L,s=4.7,h=-129.5,g=-115.1,u=6.9;let p=t.createRadialGradient(68.9,-108.7,.6,68.9,-108.7,15.5);p.addColorStop(0,'rgba(4,2,1,0.56)'),p.addColorStop(.5,'rgba(4,2,1,0.32)'),p.addColorStop(1,'rgba(4,2,1,0)'),t.save(),t.translate(68.9,-108.7),t.scale(1,.32),t.fillStyle=p,t.beginPath(),t.arc(0,0,15.5,0,r),t.fill(),t.restore(),p=t.createRadialGradient(66.2,-109.5,.8,66.2,-109.5,8.6),p.addColorStop(0,'rgba(3,2,1,0.9)'),p.addColorStop(.6,'rgba(3,2,1,0.62)'),p.addColorStop(1,'rgba(3,2,1,0)'),t.save(),t.translate(66.2,-109.5),t.scale(1,.36),t.fillStyle=p,t.beginPath(),t.arc(0,0,8.6,0,r),t.fill(),t.restore(),p=t.createLinearGradient(59.1,0,72.9,0),p.addColorStop(0,_(a.e,1)),p.addColorStop(.16,_(a.d,1)),p.addColorStop(.38,_(a.m,1)),p.addColorStop(.52,_(a.l,1)),p.addColorStop(.72,_(a.m,1)),p.addColorStop(.92,_(a.d,1)),p.addColorStop(1,_(a.e,1)),t.fillStyle=p,t.beginPath(),t.ellipse(f,-109.5,u,2.3,0,0,r),t.fill(),t.fillRect(59.1,-111,13.8,1.5),t.beginPath(),t.ellipse(f,-111,u,2.3,0,0,r),t.fill(),p=t.createLinearGradient(59.1,0,72.9,0),p.addColorStop(0,_(a.m,1)),p.addColorStop(.18,_(a.l,1)),p.addColorStop(.34,_(a.hi,1)),p.addColorStop(.58,_(a.l,1)),p.addColorStop(.84,_(a.d,1)),p.addColorStop(1,_(a.e,1)),t.fillStyle=p,t.beginPath(),t.ellipse(f,-111,6.4,2.2,0,0,r),t.fill(),t.lineWidth=.55,t.strokeStyle=_(a.e,.92),t.beginPath(),t.ellipse(f,-111,u,2.3,0,0,r),t.stroke(),t.lineCap='round',t.lineWidth=.6,t.strokeStyle='rgba(255,248,222,0.72)',t.beginPath(),t.ellipse(f,-111,u-1.1,1.65,0,3.4,5.5),t.stroke(),t.lineCap='butt',p=t.createLinearGradient(62.9,0,69.1,0),p.addColorStop(0,_(a.e,1)),p.addColorStop(.22,_(a.d,1)),p.addColorStop(.44,_(a.m,1)),p.addColorStop(.56,_(a.hi,1)),p.addColorStop(.72,_(a.l,1)),p.addColorStop(.9,_(a.d,1)),p.addColorStop(1,_(a.e,1)),t.fillStyle=p,t.beginPath(),t.moveTo(62.9,-111.4),t.bezierCurveTo(64.5,-112.2,64.7,-113.4,63,-114.5),t.lineTo(69,-114.5),t.bezierCurveTo(67.3,-113.4,67.5,-112.2,69.1,-111.4),t.closePath(),t.fill(),p=t.createRadialGradient(65.1,-113,.2,f,-112.9,3.2),p.addColorStop(0,_(a.hi,1)),p.addColorStop(.5,_(a.l,1)),p.addColorStop(1,_(a.d,1)),t.fillStyle=p,t.beginPath(),t.ellipse(f,-112.9,2.9,1.35,0,0,r),t.fill(),p=t.createLinearGradient(59.9,0,72.1,0),p.addColorStop(0,_(a.e,1)),p.addColorStop(.18,_(a.d,1)),p.addColorStop(.4,_(a.m,1)),p.addColorStop(.54,_(a.l,1)),p.addColorStop(.72,_(a.m,1)),p.addColorStop(.92,_(a.d,1)),p.addColorStop(1,_(a.e,1)),t.fillStyle=p,t.beginPath(),t.moveTo(63,-114.5),t.quadraticCurveTo(61,-115.2,59.9,-115.9),t.lineTo(72.1,-115.9),t.quadraticCurveTo(71,-115.2,69,-114.5),t.closePath(),t.fill(),p=t.createLinearGradient(59.7,0,72.3,0),p.addColorStop(0,_(a.m,1)),p.addColorStop(.2,_(a.l,1)),p.addColorStop(.36,_(a.hi,1)),p.addColorStop(.6,_(a.l,1)),p.addColorStop(.84,_(a.d,1)),p.addColorStop(1,_(a.e,1)),t.fillStyle=p,t.beginPath(),t.ellipse(f,-115.9,6.3,2.15,0,0,r),t.fill(),t.lineWidth=.55,t.strokeStyle=_(a.e,.9),t.beginPath(),t.ellipse(f,-115.9,6.3,2.15,0,0,r),t.stroke(),t.lineCap='round',t.lineWidth=.55,t.strokeStyle='rgba(255,248,222,0.68)',t.beginPath(),t.ellipse(f,-115.9,5.4,1.6,0,3.45,5.5),t.stroke(),t.lineCap='butt',t.fillStyle='rgba(16,9,5,0.78)',t.beginPath(),t.ellipse(f,-115.7,6,1.55,0,0,r),t.fill(),p=t.createLinearGradient(61.3,0,70.7,0),p.addColorStop(0,n?n[0]:'#fff7e0'),p.addColorStop(.16,n?n[1]:'#fbe8c2'),p.addColorStop(.42,n?n[2]:'#f0d09c'),p.addColorStop(.68,n?n[3]:'#d7a878'),p.addColorStop(.86,n?n[4]:'#b98a5c'),p.addColorStop(1,n?n[5]:'#96704a'),t.fillStyle=p,X(t,61.3,h,9.4,g-h+.6,2),t.fill(),p=t.createRadialGradient(f,h+2,.4,f,h+2,8.5),p.addColorStop(0,'rgba(255,240,200,0.5)'),p.addColorStop(1,'rgba(255,224,160,0)'),t.save(),X(t,61.3,h,9.4,g-h+.6,2),t.clip(),t.fillStyle=p,t.fillRect(60.3,h-1,11.4,12),p=t.createLinearGradient(67.8,0,70.7,0),p.addColorStop(0,'rgba(255,206,140,0)'),p.addColorStop(1,'rgba(255,206,140,0.3)'),t.fillStyle=p,t.fillRect(67.8,h,s,g-h+.8),t.restore();
const b=[[62.9,h+2,2.3,7.4],[65.7,-128.1,2,4.8],[68.6,-127.1,2.1,6.4],[70,h+4,1.3,3.6]];for(let e=0;e<b.length;e++){const o=b[e][0],a=b[e][1],l=b[e][2],n=b[e][3];t.fillStyle='rgba(46,24,8,0.22)',X(t,o+.45,a+.4,l,n,l/2),t.fill(),p=t.createLinearGradient(o,0,o+l,0),p.addColorStop(0,i?i[0]:'#fff8e4'),p.addColorStop(.5,i?i[1]:'#f6dcae'),p.addColorStop(1,i?i[2]:'#cf9f70'),t.fillStyle=p,X(t,o,a,l,n,l/2),t.fill();

const c=o+l/2,f=a+n-l/2;p=t.createRadialGradient(c-.2*l,f-.2*l,.2,c,f,.68*l),p.addColorStop(0,d?d[0]:'#fff9e8'),p.addColorStop(.6,d?d[1]:'#f3d6a6'),p.addColorStop(1,d?d[2]:'#c8986a'),t.fillStyle=p,t.beginPath(),t.arc(c,f,.56*l,0,r),t.fill(),t.fillStyle='rgba(255,255,255,0.5)',t.beginPath(),t.arc(c-.18*l,f-.22*l,.14*l,0,r),t.fill()
}
t.fillStyle='rgba(255,255,255,0.5)',X(t,62.3,-126.9,1.25,g-h-5.4,.6),t.fill(),p=t.createLinearGradient(0,-117.3,0,-114.5),p.addColorStop(0,'rgba(20,10,4,0)'),p.addColorStop(1,'rgba(16,8,3,0.42)'),t.fillStyle=p,t.fillRect(61.3,-117.3,9.4,2.8),p=t.createLinearGradient(61.3,0,70.7,0),p.addColorStop(0,c?c[0]:'#fffbea'),p.addColorStop(.45,c?c[1]:'#fbe8be'),p.addColorStop(.8,c?c[2]:'#e3bd88'),p.addColorStop(1,c?c[3]:'#c99a6a'),t.fillStyle=p,t.beginPath();
for(let e=0;e<12;e++){const o=e*r/12,a=.32*Math.sin(2.3*e+1.1)+.22*Math.sin(3.7*e),l=f+Math.cos(o)*(s+a),n=h+Math.sin(o)*(1.7+.32*a);e?t.lineTo(l,n):t.moveTo(l,n)
}
t.closePath(),t.fill(),t.fillStyle=o?J(U(o[1],o[2],.3)):'rgba(214,172,120,0.75)',t.save(),t.translate(66.15,-129.4),t.scale(1,.32),t.beginPath(),t.arc(0,0,3.196,0,r),t.fill(),t.restore(),t.fillStyle='rgba(255,252,236,0.8)',t.beginPath(),t.arc(63.8,-129.75,.75,0,r),t.fill(),t.fillStyle='rgba(86,52,22,0.55)',t.beginPath(),t.arc(f,-129.4,.65,0,r),t.fill();
const S=66.3,m=-132.6;t.strokeStyle='#2a1810',t.lineWidth=1.05,t.lineCap='round',t.beginPath(),t.moveTo(f,-129.3),t.quadraticCurveTo(66.1,-131.1,S,m),t.stroke(),t.strokeStyle='rgba(120,84,54,0.7)',t.lineWidth=.45,t.beginPath(),t.moveTo(65.8,-129.9),t.lineTo(66.05,-131.9),t.stroke(),t.fillStyle='rgba(255,150,60,0.55)',t.beginPath(),t.arc(S,m,.45,0,r),t.fill()
}
(t)
}
),Kt.rod=function(){const t=h/2,e=.38*h;return Xt(-50,-t-.8,50,t+.8,function(o){const a=function(){const a=-49.2,l=49.2,r=.4-t,n=t-.4,i=Math.max(.3,e-.24);o.beginPath(),o.moveTo(a+i,r),o.lineTo(l-i,r),o.arcTo(l,r,l,r+i,i),o.lineTo(l,n-i),o.arcTo(l,n,l-i,n,i),o.lineTo(a+i,n),o.arcTo(a,n,a,n-i,i),o.lineTo(a,r+i),o.arcTo(a,r,a+i,r,i),o.closePath()
}
;o.save(),a(),o.clip();
let l=o.createLinearGradient(0,-t,0,t);l.addColorStop(0,'#14161a'),l.addColorStop(.06,'#d8c8b4'),l.addColorStop(.15,'#f4e6d2'),l.addColorStop(.24,'#b9ab9c'),l.addColorStop(.32,'#7a756f'),l.addColorStop(.42,'#5e5b58'),l.addColorStop(.5,'#3f4144'),l.addColorStop(.58,'#4c4f54'),l.addColorStop(.78,'#45484d'),l.addColorStop(.9,'#26292d'),l.addColorStop(1,'#0c0d0f'),o.fillStyle=l,o.fillRect(-51,-t-1,102,h+2),l=o.createLinearGradient(-50,0,50,0),l.addColorStop(0,'rgba(255,236,214,0.18)'),l.addColorStop(.4,'rgba(255,236,214,0)'),l.addColorStop(.66,'rgba(0,0,0,0)'),l.addColorStop(1,'rgba(0,0,0,0.26)'),o.fillStyle=l,o.fillRect(-51,-t-1,102,h+2),o.lineCap='round',l=o.createLinearGradient(-49,0,49,0),l.addColorStop(0,'rgba(255,224,184,0.6)'),l.addColorStop(.07,'rgba(255,240,220,1)'),l.addColorStop(.5,'rgba(255,246,230,0.98)'),l.addColorStop(.93,'rgba(255,240,220,1)'),l.addColorStop(1,'rgba(255,224,184,0.6)'),o.strokeStyle=l;
const r=.16*h-t;o.globalAlpha=.5,o.lineWidth=Math.max(.5,.26*h),o.beginPath(),o.moveTo(-48.2,r),o.lineTo(48.2,r),o.stroke(),o.globalAlpha=1,o.lineWidth=Math.max(.4,.15*h),o.beginPath(),o.moveTo(-48.6,r),o.lineTo(48.6,r),o.stroke(),o.strokeStyle='rgba(2,3,4,0.94)',o.lineWidth=Math.max(.34,.1*h),o.beginPath(),o.moveTo(-49,t-.14*h),o.lineTo(49,t-.14*h),o.stroke(),o.lineCap='butt',l=o.createLinearGradient(-50,0,-44.4,0),l.addColorStop(0,'rgba(5,6,8,0.98)'),l.addColorStop(.5,'rgba(5,6,8,0.92)'),l.addColorStop(.64,'rgba(5,6,8,0.62)'),l.addColorStop(1,'rgba(5,6,8,0)'),o.fillStyle=l,o.fillRect(-51,-t-1,6.8,h+2),l=o.createLinearGradient(50,0,44.4,0),l.addColorStop(0,'rgba(5,6,8,0.98)'),l.addColorStop(.5,'rgba(5,6,8,0.92)'),l.addColorStop(.64,'rgba(5,6,8,0.62)'),l.addColorStop(1,'rgba(5,6,8,0)'),o.fillStyle=l,o.fillRect(44.2,-t-1,6.8,h+2),o.restore(),a(),o.lineWidth=Math.max(.34,.08*h),o.strokeStyle='rgba(4,5,7,0.92)',o.stroke()
}
)
}
(),Kt.gold=function(t){const e=$t(t,t);if(!e)return null;
const o=e.cx,a=107.52;o.translate(128,128),o.fillStyle='#5c3808',o.beginPath(),o.arc(5.16096,6.23616,a,0,r),o.fill();
let l=o.createLinearGradient(-a,-a,a,a);l.addColorStop(0,'#8a5a18'),l.addColorStop(.5,'#c98a26'),l.addColorStop(1,'#4e2e06'),o.fillStyle=l,o.beginPath(),o.arc(.03*a,4.08576,a,0,r),o.fill(),l=o.createLinearGradient(-a,-a,a,a),l.addColorStop(0,'#fff2b8'),l.addColorStop(.22,'#ffd85e'),l.addColorStop(.48,'#e0a232'),l.addColorStop(.74,'#a86a16'),l.addColorStop(1,'#6e420e'),o.fillStyle=l,o.beginPath(),o.arc(0,0,a,0,r),o.fill(),o.lineWidth=5.9136,o.strokeStyle='rgba(86,48,8,0.72)',o.beginPath(),o.arc(0,0,99.456,0,r),o.stroke(),o.lineWidth=.03*a,o.strokeStyle='rgba(255,238,170,0.7)',o.beginPath(),o.arc(0,0,94.08,-2.75,-.55),o.stroke(),o.lineWidth=Math.max(.5,2.79552);

for(let t=0;t<44;t++){const e=t*r/44,l=Math.cos(e),n=Math.sin(e);o.strokeStyle=t%2?'rgba(78,44,8,0.5)':'rgba(255,238,176,0.38)',o.beginPath(),o.moveTo(l*a*.785,n*a*.785),o.lineTo(l*a*.9,n*a*.9),o.stroke()
}
l=o.createRadialGradient(.3*-a,.34*-a,.06*a,0,0,.8*a),l.addColorStop(0,'#fff6cc'),l.addColorStop(.3,'#ffe07a'),l.addColorStop(.62,'#f0b03c'),l.addColorStop(.88,'#c8841e'),l.addColorStop(1,'#a46714'),o.fillStyle=l,o.beginPath(),o.arc(0,0,.78*a,0,r),o.fill(),o.lineWidth=.035*a,o.strokeStyle='rgba(128,78,16,0.75)',o.beginPath(),o.arc(0,0,.78*a,0,r),o.stroke(),o.lineWidth=3.01056,o.strokeStyle='rgba(255,243,190,0.55)',o.beginPath(),o.arc(0,0,.64*a,0,r),o.stroke(),o.lineWidth=2.36544,o.strokeStyle='rgba(124,74,14,0.5)',o.beginPath(),o.arc(-1.29024,-1.29024,.64*a,.2,2.6),o.stroke();
const n=function(t,e,a,l){o.beginPath();
for(let r=0;r<10;r++){const n=-Math.PI/2+r*Math.PI/5,i=r%2?l:a,d=t+Math.cos(n)*i,c=e+Math.sin(n)*i;r?o.lineTo(d,c):o.moveTo(d,c)
}
o.closePath()
}
;return n(4.3008,5.9136,.34*a,16.128),o.fillStyle='rgba(120,72,12,0.86)',o.fill(),n(0,0,.33*a,.145*a),l=o.createLinearGradient(.3*-a,.34*-a,.28*a,.3*a),l.addColorStop(0,'#fffbe0'),l.addColorStop(.45,'#ffe894'),l.addColorStop(1,'#e8a63a'),o.fillStyle=l,o.fill(),o.lineWidth=2.36544,o.strokeStyle='rgba(255,250,220,0.75)',o.beginPath(),o.moveTo(.2*-a,.2*-a),o.lineTo(-8.6016,.26*-a),o.stroke(),o.lineCap='round',o.lineWidth=9.1392,o.strokeStyle='rgba(255,255,255,0.62)',o.beginPath(),o.arc(0,0,.66*a,-2.58,-1.78),o.stroke(),o.lineWidth=4.3008,o.strokeStyle='rgba(255,255,255,0.5)',o.beginPath(),o.arc(0,0,71.5008,-1.55,-1.32),o.stroke(),o.fillStyle='rgba(255,255,255,0.86)',o.beginPath(),o.arc(.42*-a,.46*-a,9.1392,0,r),o.fill(),o.lineWidth=4.3008,o.strokeStyle='rgba(255,196,96,0.45)',o.beginPath(),o.arc(0,0,.8*a,.35,1.25),o.stroke(),e
}
(256),Kt.coin=function(t,e,o){const a=$t(o,o);if(!a)return null;
const l=a.cx;l.scale(2,2);
const n=e.m,i=e.l,d=e.d,c=function(t,e,o,a){l.fillStyle='rgba(255,255,255,'+a+')',l.beginPath(),l.arc(t,e,o,0,r),l.fill()
}
,f=function(t,e,o,a,n){l.save(),l.translate(t,e),n&&l.rotate(n),l.scale(1,a/o),l.beginPath(),l.arc(0,0,o,0,r),l.fill(),l.restore()
}
,s=function(t,e,o){const a=l.createRadialGradient(t,e,3,64,68,o);return a.addColorStop(0,_(Y(i,.8),1)),a.addColorStop(.17,_(i,1)),a.addColorStop(.46,_(n,1)),a.addColorStop(.84,_(H(n,.9),1)),a.addColorStop(1,_(d,1)),a
}
,h=function(){return _(U(d,n,.18),.95)
}
,g=function(t,e,o){const a=l.createRadialGradient(t+2,e+2.4,.2*o,t+3.2,e+3.8,1.12*o);a.addColorStop(0,'rgba(10,5,2,0.46)'),a.addColorStop(.62,'rgba(10,5,2,0.22)'),a.addColorStop(1,'rgba(10,5,2,0)'),l.fillStyle=a,l.beginPath(),l.arc(t+3.2,e+3.8,1.12*o,0,r),l.fill()
}
;if(0===t){const t=52;g(64,64,54),l.fillStyle=_(H(d,.7),.95),l.beginPath(),l.arc(66,67,t,0,r),l.fill(),l.fillStyle=_(d,.95),l.beginPath(),l.arc(65.4,66.2,t,0,r),l.fill();
const e=l.createLinearGradient(12,12,116,116);e.addColorStop(0,_(Y(i,.65),1)),e.addColorStop(.26,_(i,1)),e.addColorStop(.56,_(n,1)),e.addColorStop(.84,_(d,1)),e.addColorStop(1,_(H(d,.72),1)),l.fillStyle=e,l.beginPath(),l.arc(64,64,t,0,r),l.fill(),l.lineWidth=3.2,l.strokeStyle=_(d,.85),l.beginPath(),l.arc(64,63.4,t-1.4,0,r),l.stroke(),l.lineWidth=1.8,l.strokeStyle=_(Y(i,.45),.72),l.beginPath(),l.arc(64,63.4,t-6.4,-2.7,-.55),l.stroke(),l.lineWidth=1.5;
for(let t=0;t<44;t++){const e=t*r/44,o=Math.cos(e),a=Math.sin(e);l.strokeStyle=t%2?_(d,.55):_(Y(i,.4),.42),l.beginPath(),l.moveTo(64+45.4*o,64+45.4*a),l.lineTo(64+50.2*o,64+50.2*a),l.stroke()
}
const o=l.createRadialGradient(48,45,3,64,66,46);o.addColorStop(0,_(Y(i,.8),1)),o.addColorStop(.3,_(i,1)),o.addColorStop(.62,_(n,1)),o.addColorStop(.9,_(H(n,.82),1)),o.addColorStop(1,_(d,1)),l.fillStyle=o,l.beginPath(),l.arc(64,64,41,0,r),l.fill(),l.lineWidth=2.2,l.strokeStyle=_(d,.8),l.beginPath(),l.arc(64,64,41,0,r),l.stroke(),l.lineWidth=1.6,l.strokeStyle=_(Y(i,.35),.55),l.beginPath(),l.arc(64,64,36.4,0,r),l.stroke();
const a=function(t,e,o,a){l.beginPath();
for(let r=0;r<10;r++){const n=-Math.PI/2+r*Math.PI/5,i=r%2?a:o,d=t+Math.cos(n)*i,c=e+Math.sin(n)*i;r?l.lineTo(d,c):l.moveTo(d,c)
}
l.closePath()
}
;a(65.4,66.2,19.4,8.6),l.fillStyle=_(d,.88),l.fill(),a(64,64,19,8.4),l.fillStyle=_(Y(i,.62),.96),l.fill(),l.fillStyle='rgba(255,255,255,0.88)',f(44,37,15,6.2,-.6),c(86,86,3.4,.5),c(31,80,2.6,.4),l.lineCap='round',l.lineWidth=2.6,l.strokeStyle='rgba(255,255,255,0.55)',l.beginPath(),l.arc(64,64,45.5,-2.62,-1.95),l.stroke(),l.lineWidth=1.5,l.strokeStyle='rgba(255,196,110,0.45)',l.beginPath(),l.arc(64,64,44,.35,1.15),l.stroke()
}

else if(1===t){g(64,64,46),l.fillStyle=s(50,48,56),l.beginPath(),l.arc(64,64,42,0,r),l.fill(),l.lineWidth=4.2,l.strokeStyle=h(),l.beginPath(),l.arc(64,64,42,0,r),l.stroke(),l.lineWidth=2,l.strokeStyle=_(Y(i,.5),.6),l.beginPath(),l.arc(64,64,39.4,-2.5,-1.6),l.stroke(),l.lineWidth=4.6,l.strokeStyle=_(Y(i,.6),1),l.beginPath(),l.arc(64,64,32,0,r),l.stroke(),l.strokeStyle=_(Y(n,.15),1),l.lineWidth=3;
for(let t=0;t<8;t++){const e=t*Math.PI/4+.2;l.beginPath(),l.moveTo(64+8*Math.cos(e),64+8*Math.sin(e)),l.lineTo(64+28*Math.cos(e),64+28*Math.sin(e)),l.stroke()
}
l.fillStyle='rgba(255,255,255,0.93)',f(46,38,13.5,6.6,-.6),c(64,64,5.8,.85),c(82,82,3.6,.5)
}
else if(2===t){g(64,64,48);
const t=function(t){l.fillStyle=_(Y(i,.12),1),l.beginPath(),l.moveTo(64+25*t,64),l.lineTo(64+46*t,44),l.lineTo(64+43*t,64),l.lineTo(64+46*t,84),l.closePath(),l.fill(),l.lineWidth=3.2,l.strokeStyle=h(),l.stroke()
}
;t(-1),t(1);
const e=function(){l.save(),l.translate(64,64),l.scale(1,.84),l.beginPath(),l.arc(0,0,30.5,0,r),l.restore()
}
;l.fillStyle=s(52,48,42),e(),l.fill(),l.lineWidth=4.2,l.strokeStyle=h(),e(),l.stroke(),l.lineWidth=1.8,l.strokeStyle=_(Y(i,.5),.55),l.beginPath(),l.arc(64,64,26,-2.5,-1.7),l.stroke(),l.fillStyle='rgba(255,255,255,0.5)',l.beginPath(),l.moveTo(50,44),l.lineTo(58,40),l.lineTo(75,84),l.lineTo(67,88),l.closePath(),l.fill(),l.beginPath(),l.moveTo(66,40),l.lineTo(72,40),l.lineTo(88,78),l.lineTo(82,82),l.closePath(),l.fill(),l.fillStyle='rgba(255,255,255,0.92)',f(50,50,14.5,7.4,-.6),c(79,79,4.2,.55)
}
else if(3===t){g(64,64,48),l.save(),l.translate(64,65),l.rotate(-Math.PI/2),l.beginPath();
for(let t=0;t<10;t++){const e=t*Math.PI/5,o=t%2?23:44;t?l.lineTo(Math.cos(e)*o,Math.sin(e)*o):l.moveTo(Math.cos(e)*o,Math.sin(e)*o)
}
l.closePath(),l.restore(),l.fillStyle=s(52,50,52),l.fill(),l.lineWidth=4.2,l.strokeStyle=h(),l.stroke(),l.lineWidth=1.8,l.strokeStyle=_(Y(i,.55),.5),l.beginPath(),l.arc(64,64,38,-2.45,-1.75),l.stroke(),l.fillStyle='rgba(255,255,255,0.85)',f(51,46,12.5,6.4,-.6);
const t=[[58,52,4.6,'#ff5c8a'],[76,58,4.2,'#6ee7ff'],[66,70,4.6,'#8dff6a'],[50,70,3.8,'#ff9a3c'],[74,82,4.2,'#c08bff'],[58,88,4,'#ff5c8a'],[82,74,3.2,'#6ee7ff']];for(let e=0;e<t.length;e++)l.fillStyle='rgba(40,20,6,0.32)',l.beginPath(),l.arc(t[e][0]+.8,t[e][1]+1,t[e][2],0,r),l.fill(),l.fillStyle=t[e][3],l.beginPath(),l.arc(t[e][0],t[e][1],t[e][2],0,r),l.fill(),c(t[e][0]-1.2,t[e][1]-1.4,1.3,.65)
}
else{g(64,68,42),l.strokeStyle='#3fbf5e',l.lineWidth=5,l.beginPath(),l.moveTo(51,62),l.quadraticCurveTo(57,32,69,24),l.stroke(),l.beginPath(),l.moveTo(85,60),l.quadraticCurveTo(77,34,69,24),l.stroke();
const t=function(t,e,o){l.save(),l.translate(t,e),l.rotate(o),l.scale(1,.55),l.beginPath(),l.arc(0,0,15,0,r),l.restore()
}
;l.fillStyle='#63e07c',t(82,33,.45),l.fill(),l.lineWidth=3,l.strokeStyle='rgba(30,120,60,0.7)',t(82,33,.45),l.stroke();
const e=function(t,e,o){const a=l.createRadialGradient(t-.36*o,e-.4*o,.1*o,t,e,o);a.addColorStop(0,_(Y(i,.6),1)),a.addColorStop(.26,_(i,1)),a.addColorStop(.5,_(n,1)),a.addColorStop(.82,_(H(n,.86),1)),a.addColorStop(1,_(d,1)),l.fillStyle=a,l.beginPath(),l.arc(t,e,o,0,r),l.fill(),l.lineWidth=4.2,l.strokeStyle=h(),l.beginPath(),l.arc(t,e,o,0,r),l.stroke(),c(t-.34*o,e-.4*o,.32*o,.92),c(t+.32*o,e+.3*o,.13*o,.5),l.fillStyle='rgba(255,255,255,0.85)',f(t-.36*o,e-.06*o,.36*o,.17*o,-.6)
}
;e(49,85,23.5),e(85,80,19)
}
return a
}
(R.kind,R,256),Kt.halo=et(l.glow);
const t=te(i.m,i.l,i.d,i.gloss);if(Kt.gummy=t?{cv:t.cv,box:9.6}:null,1===i.flag){Kt.rainbows=[];
for(let t=0;t<12;t++){const e=Q(t/12,.95,.62),o=te(e,U(e,u,.72),H(e,.62),i.gloss);o&&Kt.rainbows.push({cv:o.cv,box:9.6})
}
}
else Kt.rainbows=null
}
function ae(){if(I=null,'undefined'==typeof document||!A)return;
const{w:t,h:e,dpr:o,cx:n,cy:i,R:d,ui:c,s:f}=A,s=document.createElement('canvas');s.width=Math.max(1,Math.round(t*o)),s.height=Math.max(1,Math.round(e*o));
const h=s.getContext('2d');if(!h)return;
h.setTransform(o,0,0,o,0,0);
const g=l,u=tt(Qt(String(a.theme)+(g.surface?'|wood-v9':'|wood-v8')));let p=h.createLinearGradient(0,0,0,e);p.addColorStop(0,_(Y(g.woodTop,.13),1)),p.addColorStop(.22,_(g.woodTop,1)),p.addColorStop(.52,_(g.woodMid,1)),p.addColorStop(.82,_(H(g.woodBot,1.05),1)),p.addColorStop(1,_(H(g.woodBot,.72),1)),h.fillStyle=p,h.fillRect(0,0,t,e);
const b=Math.max(4,Math.round(e/(150*c))),S=e/b;for(let e=0;e<b;e++){const o=e*S;h.fillStyle=e%2?'rgba(0,0,0,0.055)':'rgba(255,214,160,0.032)',h.fillRect(0,o,t,S);
const a=u();h.fillStyle=a<.5?'rgba(255,210,150,'+(.02+.04*a).toFixed(3)+')':'rgba(12,6,2,'+(.025+.05*(a-.5)).toFixed(3)+')',h.fillRect(0,o,t,S);

const l=Math.max(1.4,2.4*c);if(h.fillStyle='rgba(10,5,2,0.26)',h.fillRect(0,o,t,2.2*l),h.fillStyle='rgba(8,4,2,0.62)',h.fillRect(0,o+.45*l,t,l),h.fillStyle='rgba(255,214,160,0.11)',h.fillRect(0,o+1.75*l,t,Math.max(1,.5*l)),u()<.6){const e=t*(.1+.8*u());h.fillStyle='rgba(8,4,2,0.42)',h.fillRect(e,o,Math.max(1,1.5*c),S),h.fillStyle='rgba(255,214,160,0.08)',h.fillRect(e+Math.max(1,1.5*c),o,Math.max(1,c),S)
}
}
for(let o=0;o<14;o++){const o=u()*e,a=(3+8*u())*c,l=u()<.3;h.strokeStyle=l?_(g.grainLight,.04+.06*u()):_(g.grainDark,.08+.12*u()),h.lineWidth=.5+1.3*u(),h.lineCap='round',h.beginPath(),h.moveTo(.05*-t,o),h.bezierCurveTo(.28*t,o+(2*u()-1)*a,.64*t,o+(2*u()-1)*a,1.05*t,o+(2*u()-1)*a*.5),h.stroke()
}
const m=Math.round(80+52*c);for(let o=0;o<m;o++){const o=u()*e,a=.1*-t+u()*t*.9,l=t*(.16+.62*u()),r=(2.5+10*u())*c,n=u()<.3;h.strokeStyle=n?_(g.grainLight,.045+.075*u()):_(g.grainDark,.08+.2*u()),h.lineWidth=.5+2.4*u(),h.lineCap='round',h.beginPath(),h.moveTo(a,o),h.bezierCurveTo(a+.3*l,o+(2*u()-1)*r,a+.64*l,o+(2*u()-1)*r,a+l,o+(2*u()-1)*r*.4),h.stroke()
}
for(let o=0;o<5;o++){const o=t*(.07+.86*u()),a=e*(.08+.84*u()),l=(8+12*u())*c;h.save(),h.translate(o,a),h.scale(1,.58);
const n=h.createRadialGradient(0,0,0,0,0,1.15*l);n.addColorStop(0,_(g.grainDark,.78)),n.addColorStop(.42,_(g.grainDark,.5)),n.addColorStop(.7,_(g.grainDark,.16)),n.addColorStop(1,_(g.grainDark,0)),h.fillStyle=n,h.beginPath(),h.arc(0,0,1.15*l,0,r),h.fill();
for(let t=1;t<=5;t++)h.strokeStyle=t%2?_(g.grainDark,.34):_(g.grainLight,.16),h.lineWidth=.9+1.1*u(),h.beginPath(),h.arc(0,0,l*(.34+.3*t),0,r),h.stroke();
h.restore();
for(let t=0;t<4;t++){const e=a+(t-1.5)*l*.55+(2*u()-1)*l*.2,r=l*(3.4+2.4*u());h.strokeStyle=t%2?_(g.grainDark,.15+.1*u()):_(g.grainLight,.07+.05*u()),h.lineWidth=.8+1.4*u(),h.beginPath(),h.moveTo(o-r,e+(u()-.5)*l*.4),h.bezierCurveTo(o-.35*r,e-l*(.8+.5*u()),o+.35*r,e-l*(.8+.5*u()),o+r,e+(u()-.5)*l*.4),h.stroke()
}
}
if('gilded'===g.surface){for(let o=0;o<28;o++){const o=u()*e,a=.05*-t+u()*t*.8,l=t*(.12+.34*u()),r=(4+10*u())*c;h.strokeStyle=_(g.grainLight,.2+.26*u()),h.lineWidth=(1+1.6*u())*c,h.lineCap='round',h.beginPath(),h.moveTo(a,o),h.bezierCurveTo(a+.3*l,o+(2*u()-1)*r,a+.66*l,o+(2*u()-1)*r,a+l,o+(u()-.5)*r*.5),h.stroke()
}
for(let o=0;o<110;o++){const o=u()*t,a=u()*e;h.fillStyle=_([255,236,168],.18+.4*u()),h.beginPath(),h.arc(o,a,(.5+.9*u())*c,0,r),h.fill()
}
p=h.createRadialGradient(.5*t,.42*e,.1*Math.min(t,e),.5*t,.5*e,.7*Math.max(t,e)),p.addColorStop(0,_(g.lamp,.14)),p.addColorStop(.6,_(g.lamp,.04)),p.addColorStop(1,_(g.lamp,0)),h.fillStyle=p,h.fillRect(0,0,t,e)
}
else if('ruby'===g.surface){for(let o=0;o<260;o++){const o=u()*t,a=u()*e,l=(8+26*u())*c;h.strokeStyle=u()<.5?_([255,168,178],.05+.07*u()):_(g.grainDark,.1+.12*u()),h.lineWidth=(.6+.8*u())*c,h.beginPath(),h.moveTo(o,a),h.lineTo(o+3*(u()-.5)*c,a+l),h.stroke()
}
h.save(),h.translate(.18*t,.06*e),h.rotate(-.32),h.scale(1,.3),p=h.createRadialGradient(0,0,0,0,0,.52*Math.min(t,e)),p.addColorStop(0,_(g.lamp,.3)),p.addColorStop(.5,_(g.lamp,.1)),p.addColorStop(1,_(g.lamp,0)),h.fillStyle=p,h.beginPath(),h.arc(0,0,.52*Math.min(t,e),0,r),h.fill(),h.restore()
}
else if('jade'===g.surface)for(let o=0;o<14;o++){const o=e*(.04+.9*u()),a=.08*-t,l=t*(.7+.4*u()),r=(6+24*u())*c,n=h.createLinearGradient(a,o,a+l,o-.12*l);n.addColorStop(0,_([214,255,236],0)),n.addColorStop(.35,_([214,255,236],.07+.1*u())),n.addColorStop(.7,_([214,255,236],.02)),n.addColorStop(1,_([214,255,236],0)),h.fillStyle=n,h.save(),h.translate(a,o),h.rotate(-.07),h.fillRect(0,0,l,r),h.restore()
}
p=h.createRadialGradient(.16*t,.05*e,0,.18*t,.08*e,1*Math.max(t,e)),p.addColorStop(0,_(g.lamp,.95*g.lampA)),p.addColorStop(.34,_(g.lamp,.5*g.lampA)),p.addColorStop(.68,_(g.lamp,.16*g.lampA)),p.addColorStop(1,_(g.lamp,0)),h.fillStyle=p,h.fillRect(0,0,t,e),h.save(),h.translate(.2*t,.1*e),h.rotate(-.35),h.scale(1,.26),p=h.createRadialGradient(0,0,0,0,0,.42*Math.min(t,e)),p.addColorStop(0,_(Y(g.lamp,.35),.22)),p.addColorStop(.55,_(g.lamp,.07)),p.addColorStop(1,_(g.lamp,0)),h.fillStyle=p,h.beginPath(),h.arc(0,0,.42*Math.min(t,e),0,r),h.fill(),h.restore(),p=h.createRadialGradient(.5*t,.44*e,.28*Math.min(t,e),.5*t,.5*e,.82*Math.max(t,e)),p.addColorStop(0,'rgba(6,3,1,0)'),p.addColorStop(.62,'rgba(6,3,1,0.12)'),p.addColorStop(.86,'rgba(6,3,1,0.4)'),p.addColorStop(1,'rgba(4,2,1,0.72)'),h.fillStyle=p,h.fillRect(0,0,t,e),p=h.createLinearGradient(0,.72*e,0,e),p.addColorStop(0,'rgba(6,3,1,0)'),p.addColorStop(1,'rgba(4,2,1,0.42)'),h.fillStyle=p,h.fillRect(0,.72*e,t,.28*e),p=h.createLinearGradient(0,0,.12*t,0),p.addColorStop(0,'rgba(6,3,1,0.3)'),p.addColorStop(1,'rgba(6,3,1,0)'),h.fillStyle=p,h.fillRect(0,0,.12*t,e),p=h.createLinearGradient(t,0,.88*t,0),p.addColorStop(0,'rgba(6,3,1,0.3)'),p.addColorStop(1,'rgba(6,3,1,0)'),h.fillStyle=p,h.fillRect(.88*t,0,.12*t,e);

const y=n+L*f,C=i+-111.5*f,x=Math.max(52,.4*d);p=h.createRadialGradient(y,C,0,y,C,x),p.addColorStop(0,_(U(g.glow,[255,226,170],.35),.6*(.55+g.lampA))),p.addColorStop(.3,_(g.glow,.36*(.55+g.lampA))),p.addColorStop(.62,_(g.glow,.14*(.55+g.lampA))),p.addColorStop(1,_(g.glow,0)),h.fillStyle=p,h.beginPath(),h.arc(y,C,x,0,r),h.fill(),p=h.createRadialGradient(y,C-6*f,0,y,C-6*f,.46*x),p.addColorStop(0,_(U(g.glow,[255,240,200],.5),.48*(.55+g.lampA))),p.addColorStop(1,_(g.glow,0)),h.fillStyle=p,h.beginPath(),h.arc(y,C-6*f,.46*x,0,r),h.fill();
const M=106.6*f;h.save(),h.translate(n+8.5*f,i+11*f),p=h.createRadialGradient(0,0,M-2*f,0,0,M+6.5*f),p.addColorStop(0,'rgba(5,3,1,0.66)'),p.addColorStop(.5,'rgba(5,3,1,0.6)'),p.addColorStop(.74,'rgba(5,3,1,0.42)'),p.addColorStop(.9,'rgba(5,3,1,0.16)'),p.addColorStop(1,'rgba(5,3,1,0)'),h.fillStyle=p,h.beginPath(),h.arc(0,0,M+6.5*f,0,r),h.fill(),h.restore(),h.save(),h.translate(n+.7*f,i+1*f),p=h.createRadialGradient(0,0,M-.8*f,0,0,M+3.2*f),p.addColorStop(0,'rgba(5,3,1,0.66)'),p.addColorStop(.5,'rgba(5,3,1,0.52)'),p.addColorStop(.82,'rgba(5,3,1,0.2)'),p.addColorStop(1,'rgba(5,3,1,0)'),h.fillStyle=p,h.beginPath(),h.arc(0,0,M+3.2*f,0,r),h.fill(),h.restore(),I=s,oe()
}
function le(){let t='undefined'!=typeof window&&window.innerWidth||360,o='undefined'!=typeof window&&window.innerHeight||640,a=0,l=0;try{const r=e.getBoundingClientRect();r&&r.width>0&&r.height>0&&(t=r.width,o=r.height,a=r.left||0,l=r.top||0)
}
catch(t){}
t=Math.max(200,Math.round(t)),o=Math.max(200,Math.round(o));
const r=Math.min(2,Math.max(1,'undefined'!=typeof window&&window.devicePixelRatio||1)),i=Math.round(t*r),d=Math.round(o*r);e.width!==i&&(e.width=i),e.height!==d&&(e.height=d);
const c=function(){const t={top:0,right:0,bottom:0,left:0};if('undefined'==typeof document||!document.body)return t;
try{const t=document.createElement('div');t.style.cssText='position:fixed;top:0;left:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);',document.body.appendChild(t);
const e=getComputedStyle(t),o={top:parseFloat(e.paddingTop)||0,right:parseFloat(e.paddingRight)||0,bottom:parseFloat(e.paddingBottom)||0,left:parseFloat(e.paddingLeft)||0};return t.parentNode.removeChild(t),o
}
catch(e){return t
}
}
(),f=O(Math.min(t,o)/390,.8,1.3),s=o>=.95*t,h=Math.max(12,16*f),g=function(){try{if('undefined'==typeof document)return 0;
const t=document.querySelector&&document.querySelector('.hud-top')||document.getElementById&&document.getElementById('hud-pot');if(t&&t.getBoundingClientRect){const e=t.getBoundingClientRect();if(e&&e.height>4)return e.bottom
}
}
catch(t){}
return 0
}
(),u=g>0?g-l+112*f:c.top+138*f,p=g>0?g-l+9*f:c.top+12*f+11+3+O(.076*t,27,38)+10,b=s?c.bottom+136*f+24:Math.max(c.bottom,12)+18,S=Math.max(80,t-c.left-c.right-2*h),m=Math.max(80,o-u-b),y=Math.max(40,Math.min(S,m)/2);A={w:t,h:o,dpr:r,ox:a,oy:l,cx:c.left+h+S/2,cy:u+m/2,R:y,s:y/n,ui:f,ss:c,hudY:p},ae()
}
function re(){E=function(t){if(!t)return l.accent;
const e=K(l.accent);return Q(e[0]+.072*t,O(e[1]+.03*t,0,1),O(e[2]+.02*t,0,.72))
}
(D),q=et(E);
try{const e=document.documentElement.style;e.setProperty('--accent',J(E)),e.setProperty('--accent-rgb',(t=E)[0]+','+t[1]+','+t[2]),e.setProperty('--accent-strong',J(function(t){const e=K(t);return Q(e[0],O(e[1]+.08,.55,1),.34)
}
(E)))
}
catch(t){}
var t}
function ne(){let e=t(a.dot),o=e&&e.colors||{},r=e&&e.texture||{};const n=/rainbow/.test(a.dot)?1:/ghost/.test(a.dot)?2:0;i={m:Z(o.main)||v.m,l:Z(o.light)||v.l,d:Z(o.dark)||v.d,g:Z(o.glow)||v.g,chew:null==r.chew?v.chew:r.chew,gloss:null==r.gloss?v.gloss:r.gloss,grain:null==r.grain?v.grain:r.grain,flag:n},e=t(a.sweeper),o=e&&e.colors||{},r=e&&e.texture||{};
const d=e&&null!=x[e.shape]?x[e.shape]:0;f={kind:d,mat:d,m:Z(o.main)||Z(P[d][0]),l:Z(o.light)||Z(P[d][1]),d:Z(o.dark)||Z(P[d][2]),gloss:null==r.gloss?.8:r.gloss},e=t(a.coin),o=e&&e.colors||{};
let c=e&&null!=M[e.shape]?M[e.shape]:0;R={kind:c,m:Z(o.main)||Z(w[c][0]),l:Z(o.light)||Z(w[c][1]),d:Z(o.dark)||Z(w[c][2]),glow:Z(o.glow)||Z(w[c][1])},l=B(a.theme),e=t(a.trail),o=e&&e.colors||{},r=e&&e.texture||{};
const s=e&&null!=k[e.shape]?k[e.shape]:0;G={mode:s,m:Z(o.main)||T.m,l:Z(o.light)||T.l,g:Z(o.glow)||T.g},j=et(i.g),ot=et(R.glow),at=null,lt=-1,A&&ae(),re()
}
let ie=!1;function de(){if(ie)return;
ie=!0;
const t=()=>{ie=!1;
try{le()
}
catch(t){}
}
;'function'==typeof requestAnimationFrame?requestAnimationFrame(t):setTimeout(t,50)
}
if('undefined'!=typeof window&&window.addEventListener)try{window.addEventListener('resize',de,{passive:!0}),window.addEventListener('orientationchange',de,{passive:!0})
}
catch(t){}
function ce(t){dt.length>=150&&dt.shift(),t.m=t.l,dt.push(t)
}

function fe(t,e,o,a,l,n,i,d,c,f,s,h){for(let g=0;g<o;g++){const o=Math.random()*r,g=V(a,l);ce({x:t,y:e,vx:Math.cos(o)*g,vy:Math.sin(o)*g,l:V(n,i),z:V(d,c),rgb:f,d:s,k:h||0})
}
}
function se(t,e,o,a,l,r,n,i){ct.push({x:t,y:e,r0:o,r1:a,l:l,m:l,rgb:r,w:n,d:i||0})
}
function he(t,e){t>=(ht>0?ft*Math.pow(Math.max(0,1-st/ht),2):0)&&(ft=t,st=0,ht=e)
}
function ge(t){return 1===i.flag?Q(.14*t%1,.95,.62):i.m
}
function ue(t,e,o){const a=e.player||{},l=Number.isFinite(t.x)?t.x:Number(a.x)||0,r=Number.isFinite(t.y)?t.y:Number(a.y)||0,n=t.type;if(ge(o),'coin'===n){se(l,r,2.4,16,.38,R.glow,1.9),se(l,r,1.4,9,.26,u,1.1,.03),fe(l,r,10,16,62,.24,.5,1.1,2.4,Y(R.m,.1),.9,1),fe(l,r,5,10,36,.26,.5,1,2,u,.9,1);
const t=Math.max(Number(e.pot)||0,0),o=t>0?Math.min(64,Math.ceil(64*Math.pow(Math.min(1,t/200),.9))):Math.min(64,It.length+1),a=Math.max(0,o-It.length);for(let t=0;t<a;t++){const e=It.length,o=Me(e);It.push({set:!1,rot:.5*V(-1,1)}),Et.push({sx:l,sy:r,tx:o.x,ty:o.y,age:0,dl:.03+.05*Math.min(t,6),dur:V(.26,.36),slot:e})
}
ut=1,bt=1,Tt=1
}
else if('bank'===n){he(8,.32),fe(l,r,16,20,78,.32,.7,1.2,2.6,E,.9,1),fe(l,r,8,12,46,.3,.6,1,2.2,Y(E,.5),.9,1),se(l,r,4,26,.36,E,1.2);
const t=function(){if(A&&'undefined'!=typeof document)try{const t=document.getElementById&&document.getElementById('hud-score')||document.querySelector&&document.querySelector('.hud-cell--left');if(t&&t.getBoundingClientRect){const e=t.getBoundingClientRect();if(e&&e.width>0&&e.height>4)return{x:(e.left+.5*e.width-A.ox-A.cx)/A.s,y:(e.top+.5*e.height-A.oy-A.cy)/A.s}
}
}
catch(t){}
return A?{x:.7*-A.R/A.s,y:-(A.R+26*A.ui)/A.s}:{x:-60,y:-110}
}
(),e=It.length,o=Math.min(e,10);for(let a=0;a<o;a++){const l=Me(Math.floor(a*(e-1)/Math.max(1,o-1))),r=t.x+V(-3,3),n=t.y+V(-2.6,2.6),i=r-l.x,d=n-l.y,c=Math.hypot(i,d)||1;let f=-d/c,s=i/c;s>0&&(f=-f,s=-s);
const h=.16*c;ce({x:l.x,y:l.y,vx:0,vy:0,l:1,m:1,z:V(1.7,2.2),rgb:[255,214,94],d:.95,k:5,sx:l.x,sy:l.y,tx:r,ty:n,bx:(l.x+r)/2+f*h,by:(l.y+n)/2+s*h,dl:.03*a,dur:V(.42,.58),age:0})
}
It.length=0,Et.length=0,pt=1,ut=0
}
else if('tierup'===n)At=1,se(0,0,8,98,.62,E,1.8),se(0,0,4,68,.5,Y(E,.4),1,.08),fe(0,-100,10,14,46,.3,.6,1,2.2,E,.9,1),pt=1;
else if('bounce'===n){Pt=1;
let t=l,e=r;const o=Math.hypot(l,r);o>1&&(t=98*l/o,e=98*r/o);
for(let o=0;o<6;o++){const a=Math.atan2(e,t)+Math.PI+V(-.7,.7),l=V(6,22);ce({x:t,y:e,vx:Math.cos(a)*l,vy:Math.sin(a)*l-6,l:V(.4,.68),z:V(2.2,3.6),rgb:o%2?[214,202,190]:[176,162,150],d:.9,k:7})
}
se(t,e,3,14,.24,[236,226,210],1.1),bt=1
}
else if('grace'===n){let e=Number(t.ms);(!Number.isFinite(e)||e<=0)&&(e=1400),Gt=O(e>25?e/1e3:e,.2,12),Wt=Gt,Bt=Math.min(.24,.45*Gt),Ft=l,Nt=r
}
else if('hit'===n)he(15,.25),Wt=0,Bt=0,Pt=0,fe(l,r,24,18,92,.12,.25,1.2,3,g,.9,1),fe(l,r,9,10,56,.1,.24,1,2.2,u,.9,1),se(l,r,5,42,.25,g,1.8),gt=.8,ve(!1);
else if('fuseout'===n){he(8,.22),gt=Math.max(gt,.55),Dt=1;
for(let t=0;t<10;t++)ce({x:66.3+V(-1,1),y:-132.6+V(-1.5,1.5),vx:V(-5,9),vy:V(-20,-8),l:V(.7,1.3),z:V(3,5.2),rgb:t%2?[232,222,210]:[186,174,162],d:.96,k:7});
ve(!0)
}
}
function pe(t,e,o,a){t.beginPath(),function(t,e,o,a){const l=Math.max(.2,o-e),r=Math.min(a/2,l/2),n=-a/2;t.moveTo(e+r,n),t.lineTo(e+l-r,n),t.arcTo(e+l,n,e+l,n+r,r),t.lineTo(e+l,n+a-r),t.arcTo(e+l,n+a,e+l-r,n+a,r),t.lineTo(e+r,n+a),t.arcTo(e,n+a,e,n+a-r,r),t.lineTo(e,n+r),t.arcTo(e,n,e+r,n,r),t.closePath()
}
(t,e,o,a)
}
function be(t,e,o,a,l,r,n){const i=o-d,c=a+d;if(c-i>.6)if(Kt.rod)!function(t,e,o){const a=Kt.rod;if(!a)return;
const l=o-e;if(!(l>.2))return;
const r=a.cv.width,n=a.cv.height,i=a.h,d=a.ppu||Kt.ppu,c=Math.min(l/2,.62*h);if(l<=2*c+.2)return void t.drawImage(a.cv,0,0,r,n,e,-i/2,l,i);
const f=Math.max(1,Math.round(c*d)),s=l-2*c;t.drawImage(a.cv,0,0,f,n,e,-i/2,c,i),t.drawImage(a.cv,f,0,Math.max(1,r-2*f),n,e+c,-i/2,s,i),t.drawImage(a.cv,r-f,0,f,n,o-c,-i/2,c,i)
}
(t,i,c);
else{const e=t.createLinearGradient(0,-h/2,0,h/2);e.addColorStop(0,'#14161a'),e.addColorStop(.12,'#f4e6d2'),e.addColorStop(.32,'#7a756f'),e.addColorStop(.5,'#3f4144'),e.addColorStop(.78,'#45484d'),e.addColorStop(1,'#0c0d0f'),t.fillStyle=e,pe(t,i,c,h),t.fill(),t.strokeStyle='rgba(4,5,7,0.92)',t.lineWidth=Math.max(.34,.08*h),pe(t,i,c,h),t.stroke()
}
}
function Se(t){for(let e=0;e<ct.length;e++){const o=ct[e];if(o.d>0)continue;
const a=1-o.l/o.m,l=1-Math.pow(1-a,3);t.strokeStyle=_(o.rgb,.8*(1-a)),t.lineWidth=o.w*(1-.55*a),t.beginPath(),t.arc(o.x,o.y,o.r0+(o.r1-o.r0)*l,0,r),t.stroke()
}
}
function me(t){if(Kt.floor?t.drawImage(Kt.floor.cv,-100,-100,200,200):(t.fillStyle=_(l.innerTop,1),t.beginPath(),t.arc(0,0,99.3,0,r),t.fill()),Lt>0){t.save(),t.beginPath(),t.arc(0,0,99.3,0,r),t.clip();
const e=t.createRadialGradient(34,-66,4,34,-56,150);e.addColorStop(0,_(g,.17*Lt)),e.addColorStop(1,_(g,0)),t.fillStyle=e,t.fillRect(-100,-100,200,200),t.restore()
}
}
function ye(t){Kt.tray&&t.drawImage(Kt.tray.cv,-109.5,-109.5,219,219)
}

function Ce(t){Kt.rim&&t.drawImage(Kt.rim.cv,52,-135,34,34)
}
function xe(t,e,o,a,n){const i=l;if(a){t.save();
const o=t.createLinearGradient(0,-132.6,0,-159.8);o.addColorStop(0,'rgba(232,224,214,0.75)'),o.addColorStop(.55,'rgba(214,206,196,0.4)'),o.addColorStop(1,'rgba(210,202,192,0)'),t.strokeStyle=o,t.lineWidth=1.15,t.lineCap='round',t.beginPath();
for(let o=0;o<=16;o++){const a=o/16,l=-132.6-27*a,r=66.3+Math.sin(1.6*e+5*a-.4)*(.35+2.9*a)+.7*a*Math.sin(2.7*e-2.2*a);o?t.lineTo(r,l):t.moveTo(r,l)
}
return t.stroke(),t.fillStyle='rgba(255,120,36,'+(.34+.2*Math.sin(5*e)).toFixed(3)+')',t.beginPath(),t.arc(66.3,-132.2,.85,0,r),t.fill(),t.fillStyle='rgba(120,104,92,0.5)',t.beginPath(),t.arc(66.3,-132.6,.55,0,r),t.fill(),void t.restore()
}
const d=i.flame||{top:[255,182,69],topD:[224,96,26],mid:[255,138,42],midD:[204,72,20],deep:[244,89,28],deepD:[172,42,18],inn:[255,232,140],innD:[255,170,74]},c=i.flame?U(i.glow,[255,255,255],.25):[255,176,86],f=i.flame?i.glow:[255,150,60],s=66.3,h=-132.6,g=O(o,0,1),u=O(1-g,0,1),p=O(n>0?1-n/2:(.25-g)/.25,0,1),b=(.3+.7*Math.pow(g,.8))*(1-.16*p),S=.42+.58*g,m=O((.34-g)/.34,0,1),y=.5+.5*Math.sin(12.7*e+1.4*Math.sin(5.3*e)),C=.5+.5*Math.sin(29*e+2.4*Math.sin(7.1*e)),x=11.2*b*(.86+.14*y)*(1-.38*p*C*C),M=(.14*Math.sin(6.4*e)+.36*m*Math.sin(14.7*e)+p*(.6*Math.sin(22.3*e)+.4*Math.sin(33.1*e+1.3)))*b,k=3.3*b*(.92+.08*y)*(1-.22*p*C);if(Kt.halo){const e=15*b+7;t.save(),t.globalAlpha=O(.26+.42*g+.06*y,0,.9),t.drawImage(Kt.halo,s-e,h-.42*x-e,2*e,2*e),t.restore()
}
const v=t.createRadialGradient(s,h-.42*x,0,s,h-.42*x,19*b+4);v.addColorStop(0,_(c,.08+.18*g+.05*y*g)),v.addColorStop(.5,_(f,.04+.08*g)),v.addColorStop(1,_(f,0)),t.fillStyle=v,t.beginPath(),t.arc(s,h-.42*x,19*b+4,0,r),t.fill(),t.save(),t.translate(s,h),t.fillStyle='rgba(130,180,255,'+(.2+.35*S).toFixed(3)+')',t.save(),t.scale(1,.6),t.beginPath(),t.arc(0,-.9,.52*k,0,r),t.fill(),t.restore();
const P=5.2*M,w=-x;t.beginPath(),t.moveTo(P,w),t.bezierCurveTo(.95*k+2.2*M,.6*-x,1.12*k,.26*-x,.52*k,.07*-x),t.quadraticCurveTo(0,1.6,.52*-k,.07*-x),t.bezierCurveTo(1.12*-k,.26*-x,.95*-k+2.2*M,.6*-x,P,w),t.closePath();
const T=t.createLinearGradient(0,0,0,w);if(T.addColorStop(0,_(U(d.top,d.topD,u),S)),T.addColorStop(.55,_(U(d.mid,d.midD,u),S)),T.addColorStop(1,_(U(d.deep,d.deepD,u),S)),t.fillStyle=T,t.fill(),t.beginPath(),t.moveTo(.5*P,.56*w),t.bezierCurveTo(.55*k,.34*-x,.62*k,.16*-x,.3*k,.05*-x),t.quadraticCurveTo(0,1,.3*-k,.05*-x),t.bezierCurveTo(.62*-k,.16*-x,.55*-k,.34*-x,.5*P,.56*w),t.closePath(),t.fillStyle=_(U(d.inn,d.innD,u),.96*(.5+.5*g)),t.fill(),t.fillStyle=_(i.flame?U([255,252,236],d.top,.35):[255,250,220],.32+.58*g),t.save(),t.scale(1,.8),t.beginPath(),t.arc(0,.16*-x,.28*k,0,r),t.fill(),t.restore(),t.fillStyle='rgba(255,255,246,'+(.3+.5*g).toFixed(3)+')',t.save(),t.scale(1,.9),t.beginPath(),t.arc(-.06*k,.28*-x,.13*k,0,r),t.fill(),t.restore(),p>.01){const o=-x-2;for(let a=0;a<3;a++){const l=(e*(.62+.14*a)+.37*a)%1,n=1.4*M+2.6*Math.sin(5*e+2.1*a)*l+l*l*2.6,i=o-l*(12+4*a),d=1+2.5*l,c=Math.min(.4,p*l*(1-l)*1.9);c<=.008||(t.fillStyle='rgba(216,206,194,'+c.toFixed(3)+')',t.beginPath(),t.arc(n,i,d,0,r),t.fill())
}
}
t.restore()
}
function Me(t){t=Math.max(0,Math.min(63,Math.floor(t)));
let e=0;for(;e<S.length-1&&t>=m[e+1];)e++;
const o=t-m[e],a=S[e],l=tt(7919*t+101),r=86-6.35*e;let n=0;return n=a%2==0?9.8*(o%2?-(.5+Math.floor(o/2)):.5+Math.floor(o/2)):0===o?0:9.8*(o%2?-1:1)*Math.ceil(o/2),{x:n+1*(l()-.5),y:r+.8*(l()-.5)}
}
function ke(t,e,o,a,l,n){if(!(l>.2))return;
const i=Kt.gold;if(t.save(),t.globalAlpha=n,t.fillStyle='rgba(8,4,2,0.42)',t.save(),t.translate(e+.16*l,o+.32*l),t.scale(1,.5),t.beginPath(),t.arc(0,0,1.02*l,0,r),t.fill(),t.restore(),t.translate(e,o),t.rotate(a),i){const e=1.1905;t.drawImage(i.cv,-l*e,-l*e,l*e*2,l*e*2)
}
else t.fillStyle='#e0a232',t.beginPath(),t.arc(0,0,l,0,r),t.fill(),t.lineWidth=Math.max(.5,.16*l),t.strokeStyle='rgba(74,40,8,0.9)',t.beginPath(),t.arc(0,0,l-.06*l,0,r),t.stroke(),t.fillStyle='rgba(255,255,255,0.4)',t.beginPath(),t.arc(-.3*l,-.34*l,.22*l,0,r),t.fill();
t.restore()
}
function ve(t,e){if(zt)return;
const o=[];for(let t=0;t<It.length;t++){const e=Me(t);o.push({x:e.x,y:e.y,vx:0,vy:0,rot:V(-1,1),vr:0,rel:.1+V(0,.42),on:!1,rest:!1,z:V(.88,1.06)})
}
if(zt={t:0,coins:o,wasFuse:!!t,tip:0,done:!1},It.length=0,Et.length=0,Ot=0,We(),!jt&&'function'==typeof setTimeout&&'undefined'!=typeof document)try{jt=setTimeout(Ae,230)
}
catch(t){jt=0
}
}
function Pe(t){const e=y,o=-e.x,a=-92-e.y,l=Math.cos(t),r=Math.sin(t);return{x:e.x+o*l-a*r,y:e.y+o*r+a*l}
}
function we(t,e){if(!zt)return;
zt.t+=t;
const o=zt.t,a=O(o/.42,0,1);zt.tip=1-Math.pow(1-a,3);
const l=.24*zt.tip,r=function(){if(!A)return 110;
if(A.h>.95*A.w){const t=(.4*A.h-12-A.oy-A.cy)/A.s;if(t>-96&&t<100)return t
}
return O((A.h-10*A.ui-A.oy-A.cy)/A.s-4,104,116)
}

(),n=A?(.5*A.w-10*A.ui-A.ox)/A.s:140;for(let e=0;e<zt.coins.length;e++){const a=zt.coins[e];if(!a.rest)if(a.on)a.vy+=460*t,a.x+=a.vx*t,a.y+=a.vy*t,a.rot+=a.vr*t,a.x>n-5&&(a.x=n-5,a.vx=.4*-Math.abs(a.vx),a.vr*=.6),a.x<5-n&&(a.x=5-n,a.vx=.4*Math.abs(a.vx),a.vr*=.6),a.y>r&&(a.y=r,Math.abs(a.vy)>26?(a.vy=.42*-a.vy,a.vx*=.72,a.vr=.12*a.vx+V(-3,3)):(a.vy=0,a.vx*=Math.max(0,1-5.5*t),a.vr*=Math.max(0,1-6*t),Math.abs(a.vx)<2.2&&(a.vx=0,a.rest=!0)));
else if(o>=a.rel){a.on=!0;
const t=Pe(l);a.x=t.x+V(-5,5),a.y=t.y+V(-5,5),a.vx=V(-95,60),a.vy=V(-150,-30),a.vr=V(-9,9)
}
}
o>4.2&&(zt.done=!0)
}
function Te(t,e){const o=.24*zt.tip,a=y;t.save(),t.translate(a.x,a.y),t.rotate(o),t.translate(-a.x,-a.y),me(t),ye(t),Ce(t),xe(t,e,1,!!zt.wasFuse,0),t.restore(),Se(t)
}
function Re(t){for(let e=0;e<zt.coins.length;e++){const o=zt.coins[e];o.on&&ke(t,o.x,o.y,o.rot,b*o.z,1)
}
Ie(t)
}
function We(){if(Jt=!1,Ut)try{Ut.style.display='none'
}
catch(t){}
}
function Ge(){try{const t='undefined'!=typeof document&&document.getElementById?document.getElementById('screen-end'):null;return!(!t||!1!==t.hidden||!t.getBoundingClientRect)
}
catch(t){return!1
}
}
function Ae(){if(jt=0,zt&&!zt.done&&_t){if(Ge())return Ht=!0,function(){if(Ut||function(){if(!Ut&&'undefined'!=typeof document&&document.createElement&&document.body)try{Ut=document.createElement('canvas'),Ut.id='greed-spill',Ut.style.cssText='position:fixed;inset:0;width:100%;height:100%;display:none;pointer-events:none;z-index:25',(document.getElementById&&document.getElementById('app')||document.body).appendChild(Ut),Yt=Ut.getContext('2d')
}
catch(t){Ut=null,Yt=null
}
}
(),!Ut||!Yt||!A)return;
const t=Math.max(1,Math.round(A.w*A.dpr)),e=Math.max(1,Math.round(A.h*A.dpr));Ut.width!==t&&(Ut.width=t),Ut.height!==e&&(Ut.height=e);
try{Ut.style.display='block'
}
catch(t){}
Jt=!0
}
(),void('function'!=typeof requestAnimationFrame||qt||(Vt=0,qt=requestAnimationFrame(Le)));
if(Ot++,Ot<24&&'function'==typeof setTimeout)try{jt=setTimeout(Ae,80)
}
catch(t){jt=0
}
}
else Ht=!1
}
function Le(t){if(qt=0,!(zt&&_t&&A&&Ge()))return void Be();
const e=Number.isFinite(t)?t:0,o=Vt?O((e-Vt)/1e3,0,.05):.016;Vt=e,zt.done||(rt+=o,function(t,e){if(!(Yt&&Jt&&A&&zt&&I))return;
const{w:o,h:a,dpr:l,cx:r,cy:n,s:i}=A;Yt.setTransform(l,0,0,l,0,0),Yt.globalAlpha=1,Yt.globalCompositeOperation='source-over',Yt.shadowBlur=0,Yt.clearRect(0,0,o,a),Yt.drawImage(I,0,0,o,a),Yt.save(),Yt.translate(r,n),Yt.scale(i,i),we(t),Te(Yt,e),Re(Yt),Yt.restore()
}
(o,rt)),'function'==typeof requestAnimationFrame?qt=requestAnimationFrame(Le):Be()
}
function Be(){if(qt&&'function'==typeof cancelAnimationFrame)try{cancelAnimationFrame(qt)
}
catch(t){}
if(qt=0,Ht=!1,jt){try{clearTimeout(jt)
}
catch(t){}
jt=0
}
We()
}
function Fe(t){let e=Number(t.dir&&t.dir.x),o=Number(t.dir&&t.dir.y);if(!Number.isFinite(e)||!Number.isFinite(o)||0===e&&0===o){const a=Number(t.angle);Number.isFinite(a)&&0!==a?(e=Math.cos(a),o=Math.sin(a)):(e=1,o=0)
}
const a=Math.hypot(e,o)||1;return{x:e/a,y:o/a}
}
function Ne(t,e,o,a){const n=e.player;if(!n||!Number.isFinite(n.x)||!Number.isFinite(n.y))return;
const d=Fe(n),f=Math.atan2(d.y,d.x);null===Ct&&(Ct=f,kt=!1);
let s=f-Ct;for(;s>Math.PI;)s-=r;
for(;s<-Math.PI;)s+=r;
Ct+=s*Math.min(1,20*a);
let h=0;if(kt&&'playing'===e.status){const t=O(d.x*xt+d.y*Mt,-1,1);h=Math.abs(Math.atan2(xt*d.y-Mt*d.x,t));
const e=Math.hypot(Number(n.x)||0,Number(n.y)||0);t<.25&&e>93&&Pt<.2&&(Pt=1)
}
xt=d.x,Mt=d.y,kt=!0,h/=Math.max(.02,9*a),vt=Math.max(O(h,0,1),Math.max(0,vt-5*a)),Pt=Math.max(0,Pt-4.4*a);
const g=Pt*Math.cos(15*(1-Pt)),u='ready'===e.status?2.2:1,p=(.045*Math.sin(5.2*o)+.025*Math.sin(3.3*o+1))*u*(.35+.65*O(i.chew,0,1)),b=i.flag,S=ge(o),m=i.d,y=2===b,C=c*(Kt.dotSc||1),x=O(1-.2*vt-.36*g+.5*p,.55,1.5),M=O(1+.24*vt+.32*g-.45*p,.55,1.5),k=(l.shade,1===b?q:j),v=2.35*C*(1+.06*Math.sin(6.5*o))*(u>1?1.08:1);if(k&&(t.globalAlpha=y?.28:.5,t.drawImage(k,n.x-v,n.y-v,2*v,2*v),t.globalAlpha=1),'playing'!==e.status||y)'playing'!==e.status&&(Rt.length=0);
else{const e=Rt.length?Rt[Rt.length-1]:null;for((!e||Math.hypot(n.x-e.x,n.y-e.y)>.55)&&(Rt.push({x:n.x,y:n.y}),Rt.length>10&&Rt.shift());Rt.length>1&&Math.hypot(n.x-Rt[0].x,n.y-Rt[0].y)>2.6*C;)Rt.shift();
for(let e=0;e<Rt.length;e++){const o=Rt[e],a=(e+1)/Rt.length;t.globalAlpha=.2*Math.pow(a,1.5),t.fillStyle=_(U(S,i.l,.35),1),t.beginPath(),t.arc(o.x,o.y,C*(.4+.5*a),0,r),t.fill()
}
t.globalAlpha=1
}
t.fillStyle='rgba(6,3,1,0.42)',t.save(),t.translate(n.x+.1*C,n.y+.42*C),t.scale(1,.5),t.beginPath(),t.arc(0,0,1*C,0,r),t.fill(),t.restore(),t.save(),y&&(t.globalAlpha=.84),t.translate(n.x,n.y),t.rotate(Ct),t.scale(x,M);
let P=Kt.gummy;if(1===b&&Kt.rainbows&&Kt.rainbows.length&&(P=Kt.rainbows[Math.floor((.14*o%1+1)%1*Kt.rainbows.length)%Kt.rainbows.length]),P){const e=P.box*(Kt.dotSc||1);t.drawImage(P.cv,-e,-e,2*e,2*e)
}

else{t.fillStyle=_(U(m,[28,14,8],.12),.96),t.beginPath(),t.arc(0,0,C+1.25,0,r),t.fill(),t.lineWidth=.5,t.strokeStyle='rgba(18,9,4,0.6)',t.beginPath(),t.arc(0,0,C+1.5,0,r),t.stroke();
const e=t.createRadialGradient(.34*-C,.4*-C,.04*C,0,0,1.06*C);e.addColorStop(0,'#ffffff'),e.addColorStop(.14,_(U(S,i.l,.8),1)),e.addColorStop(.46,_(U(S,i.l,.18),1)),e.addColorStop(.8,_(S,1)),e.addColorStop(.93,_(m,1)),e.addColorStop(1,_(H(m,.8),1)),t.fillStyle=e,t.beginPath(),t.arc(0,0,C,0,r),t.fill()
}
const w=.02*-C,T=.44*C,R=.4*C,W=.43*C;for(let e=-1;e<=1;e+=2)t.fillStyle='rgba(34,16,10,0.97)',t.save(),t.translate(w,e*T),t.scale(1,W/R),t.beginPath(),t.arc(0,0,R,0,r),t.fill(),t.restore(),t.fillStyle='rgba(255,255,255,0.97)',t.beginPath(),t.arc(w-.3*R,e*T-.34*W,.46*R,0,r),t.fill(),t.fillStyle='rgba(255,255,255,0.74)',t.beginPath(),t.arc(w+.36*R,e*T+.32*W,.2*R,0,r),t.fill();
const G=O(.16+.84*wt+.22*Tt,0,1.18),A=.68*C,L=C*(.15+.09*G),B=C*(.055+.33*G);t.save(),t.translate(A,0),t.fillStyle='rgba(30,12,8,0.97)',t.save(),t.scale(1,B/L),t.beginPath(),t.arc(0,0,L,0,r),t.restore(),t.fill(),G>.42&&(t.fillStyle='rgba(224,86,106,0.92)',t.save(),t.translate(.1,.42*B),t.scale(1,.62),t.beginPath(),t.arc(0,0,.62*L,0,r),t.restore(),t.fill(),t.strokeStyle=_(Y(i.l,.4),.5),t.lineWidth=.45,t.lineCap='round',t.beginPath(),t.arc(0,0,L,.5,1.3),t.stroke()),t.restore(),t.restore(),function(t,e,o){const a=Y(E,.55),n=Y(E,.82);if(Bt>0){const e=O(Bt/.24,0,1),o=e*e,a=c+2.5+15*(1-e);t.save();
const l=t.createRadialGradient(Ft,Nt,0,Ft,Nt,a);l.addColorStop(0,'rgba(255,252,244,'+(.8*o).toFixed(3)+')'),l.addColorStop(.55,_(n,(.45*o).toFixed(3))),l.addColorStop(1,_(n,0)),t.fillStyle=l,t.beginPath(),t.arc(Ft,Nt,a,0,r),t.fill(),t.strokeStyle='rgba(255,252,244,'+(.9*e).toFixed(3)+')',t.lineWidth=1.2+1.4*e,t.beginPath(),t.arc(Ft,Nt,c+1.6+8*(1-e),0,r),t.stroke(),t.restore()
}
if(Wt<=0)return;
const i=O(Wt/Gt,0,1),d=O((1-i)/.06,0,1)*O((i-.03)/.24,0,1);if(d<=.01)return;
const f=c,s=f+4.4+.35*Math.sin(7*o);t.save(),t.translate(e.x,e.y);
const h=t.createRadialGradient(0,0,.55*f,0,0,1.06*s);h.addColorStop(0,_(n,(.08*d).toFixed(3))),h.addColorStop(.78,_(n,(.28*d).toFixed(3))),h.addColorStop(.94,_(Y(E,.75),(.55*d).toFixed(3))),h.addColorStop(1,_(n,0)),t.fillStyle=h,t.beginPath(),t.arc(0,0,1.06*s,0,r),t.fill(),t.strokeStyle=_(l.shade,(.2*d).toFixed(3)),t.lineWidth=6.4,t.beginPath(),t.arc(0,0,s,0,r),t.stroke(),t.strokeStyle=_(a,.92*d+.04),t.lineWidth=2.6,t.beginPath(),t.arc(0,0,s,0,r),t.stroke(),t.strokeStyle='rgba(255,252,244,'+(.95*d+.03).toFixed(3)+')',t.lineWidth=1,t.beginPath(),t.arc(0,0,s,0,r),t.stroke(),t.strokeStyle='rgba(255,255,255,'+(.9*d).toFixed(3)+')',t.lineWidth=.9,t.lineCap='round',t.beginPath(),t.arc(0,0,.74*s,-2.55,-1.65),t.stroke(),t.beginPath(),t.arc(0,0,.74*s,-1.42,-1.22),t.stroke(),t.fillStyle='rgba(255,255,255,'+(.7*d).toFixed(3)+')',t.beginPath(),t.arc(.48*-s,.56*-s,.8,0,r),t.fill(),t.restore()
}
(t,n,o)
}
function Ie(t){for(let e=0;e<dt.length;e++){const o=dt[e],a=O(o.l/o.m,0,1);if(5===o.k){const e=o.z*(.72+.28*Math.min(1,8*o.age)),a=o.age<.05?o.age/.05:1;t.globalAlpha=a,t.fillStyle='rgba(8,4,2,0.35)',t.beginPath(),t.arc(o.x+.14*e,o.y+.3*e,e+.4,0,r),t.fill(),t.fillStyle='#b4761c',t.beginPath(),t.arc(o.x,o.y,e,0,r),t.fill(),t.fillStyle=_(o.rgb,1),t.beginPath(),t.arc(o.x,o.y,.8*e,0,r),t.fill(),t.fillStyle='rgba(255,255,255,0.85)',t.beginPath(),t.arc(o.x-.3*e,o.y-.34*e,.28*e,0,r),t.fill(),t.globalAlpha=1;
continue
}
if(7===o.k){const e=Math.max(.4,o.z*(.5+.85*(1-a)));t.fillStyle=_(o.rgb,Math.min(.42,.36*a*a)),t.beginPath(),t.arc(o.x,o.y,e,0,r),t.fill(),t.fillStyle='rgba(255,255,255,'+(.1*a).toFixed(3)+')',t.beginPath(),t.arc(o.x-.25*e,o.y-.3*e,.5*e,0,r),t.fill();
continue
}
const l=Math.max(.2,o.z*(.35+.65*a));if(1===o.k){t.fillStyle=_(o.rgb,a),t.beginPath();
for(let e=0;e<8;e++){const a=e*Math.PI/4,r=e%2?.32*l:l;e?t.lineTo(o.x+Math.cos(a)*r,o.y+Math.sin(a)*r):t.moveTo(o.x+Math.cos(a)*r,o.y+Math.sin(a)*r)
}
t.closePath(),t.fill()
}
else 2===o.k?(t.fillStyle=_(o.rgb,.7*a),t.beginPath(),t.arc(o.x,o.y,l,0,r),t.fill(),t.fillStyle='rgba(255,255,255,'+(.4*a).toFixed(3)+')',t.beginPath(),t.arc(o.x-.28*l,o.y-.32*l,.3*l,0,r),t.fill()):3===o.k?(t.fillStyle=_(o.rgb,.14*a),t.beginPath(),t.arc(o.x,o.y,l,0,r),t.fill(),t.strokeStyle=_(o.rgb,.85*a),t.lineWidth=.32,t.beginPath(),t.arc(o.x,o.y,l,0,r),t.stroke(),t.fillStyle='rgba(255,255,255,'+(.8*a).toFixed(3)+')',t.beginPath(),t.arc(o.x-.32*l,o.y-.34*l,.24*l,0,r),t.fill()):(t.fillStyle=_(o.rgb,a*a),t.beginPath(),t.arc(o.x,o.y,l,0,r),t.fill())
}
}
let Ee=null;function De(t,e,o){const{w:a,ui:l,ss:n}=A,i=function(){if(null===Ee)try{Ee=!('undefined'==typeof document||!document.getElementById||!document.getElementById('hud-pot'))
}
catch(t){Ee=!1
}
return Ee
}
(),d=n.left+18*l,c=a-n.right-18*l,f=(d+c)/2,s='rgba(255,236,208,0.95)',h='rgba(255,226,192,0.8)';t.save(),'over'===e.status&&(t.globalAlpha=.45);

let g=A.hudY;if(!i){const o=n.top+10*l,a=Math.round(11*l),r=Math.round(26*l),i=Math.round(1.35*r);t.textBaseline='top',t.font='800 '+a+'px '+p,t.fillStyle=h,t.textAlign='left',t.fillText('SCORE',d,o),t.textAlign='center',t.fillText('POT',f,o),t.textAlign='right',t.fillText('TIER',c,o);
const u=o+a+5*l;t.save(),t.translate(d,u+r/2),t.scale(1+.14*pt,1+.14*pt),t.textAlign='left',t.textBaseline='middle',t.font='900 '+r+'px '+p,t.fillStyle=s,t.fillText(String(Math.round(mt)),0,0),t.restore(),t.save(),t.translate(f,u+i/2),t.scale(1+.16*ut,1+.16*ut),t.textAlign='center',t.textBaseline='middle',t.font='900 '+i+'px '+p,t.fillStyle=_(Y(E,.35),yt<.5?.6:1),t.fillText(String(Math.round(yt)),0,0),t.restore(),t.textAlign='right',t.textBaseline='middle',t.font='900 '+r+'px '+p,t.fillStyle=_(Y(E,.35),1),t.fillText(String(Math.max(0,Math.floor(Number(e.tier)||0))),c,u+r/2),g=u+i+8*l
}
const u=Math.max(0,Number(e.fuse)||0),b=O(u/Math.max(.001,Number(e.fuseMax)||8),0,1),S=b<=.3,m=S?[234,72,62]:!S&&b<=.55?[255,164,60]:E,y=S?.72+.28*Math.sin(14*o):1,C=Math.min(c-d,430*l),x=f-C/2,M=Math.max(14,Math.round(16*l));X(t,x,g,C,M,M/2),t.fillStyle='rgba(255,246,230,0.92)',t.fill(),t.lineWidth=1.8,t.strokeStyle=S?_(m,.8):'rgba(48,26,10,0.55)',t.stroke(),t.save(),X(t,x,g,C,M,M/2),t.clip(),t.fillStyle='rgba(80,44,18,0.16)',X(t,x+2,g+1.2,C-4,.34*M,.17*M),t.fill(),t.restore();
const k=C*b;if(k>.5*M){t.save(),X(t,x,g,C,M,M/2),t.clip();
const e=S?1.2*Math.sin(47*o)*l:0,a=t.createLinearGradient(x,0,x+C,0);a.addColorStop(O(b-.45,0,1),_(m,.72)),a.addColorStop(b,_(Y(m,.22),1)),t.globalAlpha=y,t.fillStyle=a,X(t,x+e,g,Math.max(M,k),M,M/2),t.fill(),t.globalAlpha=1,t.fillStyle='rgba(255,255,255,0.5)',X(t,x+e+3*l,g+2*l,Math.max(0,k-6*l),.28*M,.14*M),t.fill(),t.restore(),t.fillStyle='rgba(255,255,255,0.92)',t.beginPath(),t.arc(x+k,g+M/2,M*(.42+.16*bt),0,r),t.fill(),t.fillStyle=_(m,.95*y),t.beginPath(),t.arc(x+k,g+M/2,Math.max(2,.27*M),0,r),t.fill()
}
const v=Math.max(11,Math.round(11.5*l)),P=g+M+7*l+v/2;t.textAlign='left',t.textBaseline='middle',t.font='900 '+v+'px '+p,t.fillStyle=S?_([255,132,110],.78+.22*y):h,t.fillText('FUSE',x,P),t.textAlign='right',t.font='900 '+Math.round(1.1*v)+'px '+p,t.fillStyle=S?_([255,150,124],.88+.12*y):s,t.fillText(u.toFixed(1)+'s',x+C,P),t.restore()
}
function ze(t,e,a,l,i){const{w:c,h:h,dpr:g,cx:u,cy:p,s:S}=A;o.setTransform(g,0,0,g,0,0),o.globalAlpha=1,o.globalCompositeOperation='source-over',o.shadowBlur=0,o.shadowColor='transparent',I?o.drawImage(I,0,0,c,h):(o.fillStyle='#2f180b',o.fillRect(0,0,c,h));
let m=0,y=0;if(ht>0){const t=1-st/ht,e=ft*t*t,o=Math.random()*r;m=Math.cos(o)*e,y=Math.sin(o)*e
}
const C=String(t.status||''),x=Number(t.fuseMax)>0?O((Number(t.fuse)||0)/Number(t.fuseMax),0,1):1;if(o.save(),o.translate(u+m,p+y),o.scale(S,S),zt&&'over'===C?function(t,e,o){we(e),Te(t,o),Re(t)
}
(o,e,a):(me(o),ye(o),function(t,e){t.save(),t.beginPath(),t.arc(0,0,98.6,0,r),t.clip();
for(let e=It.length-1;e>=0;e--){const o=It[e];if(!o.set)continue;
const a=Me(e),l=b*(.95+7*e%5/4*.1);ke(t,a.x,a.y,o.rot,l,1)
}
t.restore();
for(let o=Et.length-1;o>=0;o--){const a=Et[o];if(a.age+=e,a.age<a.dl)continue;
const l=O((a.age-a.dl)/a.dur,0,1),r=l*l*(3-2*l),n=(a.sx+a.tx)/2,i=Math.min(a.sy,a.ty)-16,d=1-r,c=d*d*a.sx+2*d*r*n+r*r*a.tx,f=d*d*a.sy+2*d*r*i+r*r*a.ty;l>=1?(It[a.slot]&&(It[a.slot].set=!0),fe(a.tx,a.ty,2,4,16,.12,.24,.8,1.4,[255,236,170],.9,1),ut=Math.max(ut,.8),Et.splice(o,1)):ke(t,c,f,9*a.age,b*(1+.25*Math.sin(Math.PI*l)),.96)
}
}
(o,e),Se(o),function(t,e){if(e&&e.length){f.kind;
for(let o=0;o<e.length;o++){const a=e[o];if(!a)continue;
let l=O(Number.isFinite(a.gapStart)?a.gapStart:0,0,n),r=O(Number.isFinite(a.gapEnd)?a.gapEnd:n,0,n);if(r<l){const t=l;l=r,r=t
}
const i=Number(a.angle)||0;r-l>.6&&(ee(t,i,l-d,r+d),t.save(),t.rotate(i),be(t,0,l,r),t.restore())
}
}
}
(o,t.hazards),function(t,e,o,a){const l=e.coins;if(!l||!l.length)return;
const n=Kt.coin&&Kt.coin.cv?Kt.coin.cv:null,i=R.m;for(let e=0;e<l.length;e++){const d=l[e];if(!d||!Number.isFinite(d.x)||!Number.isFinite(d.y))continue;
const c=o-(Number(d.born)||0),f=4-c;if(c<-.05||f<=-.05)continue;
let h=1,g=1;if(c<.22){const t=O(c/.22,0,1);h=.6+.4*$(t),g=Math.min(1,1.8*t)
}
if(f<.9){const t=O(f/.9,0,1);h*=.55+.45*t,g*=.3+.7*t
}
const u=1+.035*Math.sin(5*a+1.9*e),p=.3*Math.sin(2.5*a+1.7*e),b=s*h*u,S=.66*b,m=d.x,y=d.y+p;ot&&(t.globalAlpha=.4*g,t.drawImage(ot,m-S,y-S,2*S,2*S)),t.globalAlpha=1,t.fillStyle='rgba(6,3,1,'+(.4*g).toFixed(3)+')',t.save(),t.translate(d.x+.04*s,d.y+.34*s+.25*p),t.scale(1,.34),t.beginPath(),t.arc(0,0,.3*s*h,0,r),t.fill(),t.restore(),t.globalAlpha=g,t.save(),t.translate(m,y),t.rotate(.24*Math.sin(2.2*a+1.7*e)),t.scale(1-.1*Math.abs(Math.sin(3*a+e)),1),n?t.drawImage(n,-b/2,-b/2,b,b):(t.fillStyle=_(i,g),t.beginPath(),t.arc(0,0,.3*s,0,r),t.fill()),t.restore(),t.globalAlpha=1
}
}
(o,t,l,a),function(t,e){const o=G.mode;if(!o||'playing'!==e.status)return;

const a=e.player||{};if(!Number.isFinite(a.x)||!Number.isFinite(a.y))return;
const l=a.x,n=a.y,i=Fe(a);if(St+=t,1===o)for(;St>=.05;){St-=.05;
const t=Math.random();ce({x:l-1.6*i.x+V(-.9,.9),y:n-1.6*i.y+V(-.9,.9),vx:6*-i.x+V(-9,9),vy:6*-i.y+V(-9,9),l:V(.45,.8),z:V(1.6,3.1),rgb:t<.45?G.l:t<.75?G.g:G.m,d:.92,k:1})
}
else if(2===o)for(;St>=.085;)St-=.085,ce({x:l-1.4*i.x+V(-.6,.6),y:n-1.4*i.y+V(-.6,.6),vx:V(-4,4),vy:V(-3,3),l:V(.8,1.3),z:V(1.7,2.7),rgb:Math.random()<.3?G.l:G.m,d:.9,k:2});
else if(3===o)for(;St>=.075;)St-=.075,ce({x:l+V(-1.2,1.2),y:n+V(-1.2,1.2),vx:V(-5,5),vy:V(-13,-7),l:V(.55,.9),z:V(1.4,2.8),rgb:Math.random()<.5?G.l:G.m,d:.95,k:3});
else if(4===o)for(;St>=.028;){St-=.028;
for(let t=0;t<2;t++){const t=Math.random()*r,e=V(18,48);ce({x:l-1.2*i.x,y:n-1.2*i.y,vx:Math.cos(t)*e-14*i.x,vy:Math.sin(t)*e-14*i.y,l:V(.16,.32),z:V(.7,1.5),rgb:Math.random()<.5?G.l:G.m,d:.86,k:4})
}
}
St>.3&&(St=0)
}
(e,t),Ne(o,t,a,e),Ie(o),function(t){if(At>0){const e=At*At;t.save(),t.strokeStyle=_(E,.6*e),t.lineWidth=6,t.beginPath(),t.arc(0,0,101.8,0,r),t.stroke(),t.strokeStyle=_(Y(E,.5),.7*e),t.lineWidth=1.8,t.beginPath(),t.arc(0,0,101.8,0,r),t.stroke(),t.restore()
}
}
(o),Ce(o),xe(o,a,x,Dt>0,Math.max(0,Number(t.fuse)||0))),o.restore(),Lt>0){const t=Lt*(.55+.45*Math.sin(9*rt));if(t>.01){const e=o.createRadialGradient(c/2,h/2,.4*Math.min(c,h),c/2,h/2,.76*Math.max(c,h));e.addColorStop(0,'rgba(236,76,64,0)'),e.addColorStop(1,'rgba(236,76,64,'+(.14*t).toFixed(3)+')'),o.fillStyle=e,o.fillRect(0,0,c,h)
}
}
gt>.01&&(o.fillStyle='rgba(232,62,60,'+(.24*gt).toFixed(3)+')',o.fillRect(0,0,c,h)),i||De(o,t,a)
}
return ne(),{resize:le,draw:function(t,e,o){if(!t)return;
if(e=O(Number(e)||0,0,.05),A||le(),I||ae(),!A)return;
rt+=e;
const a=rt,l=Number(t.timeSec)||0;N.status=String(t.status||''),N.fuse=Math.max(0,Number(t.fuse)||0),N.fuseMax=Math.max(.001,Number(t.fuseMax)||8),N.t=l;
const r=Math.max(0,Math.floor(Number(t.tier)||0));D=r,r!==z&&(z=r,re());
const n=String(t.status||'');if((!it||l+.25<nt||'over'!==n&&zt)&&function(t){it=!0,dt.length=0,ct.length=0,gt=ut=pt=bt=0,ht=ft=st=0,St=0,vt=0,Pt=0,Ct=null,kt=!1,Rt.length=0,Wt=0,Gt=0,At=0,Bt=0,mt=Number(t.score)||0,yt=Number(t.pot)||0,'over'!==String(t.status||'')&&(It.length=0,Et.length=0,Tt=0,wt=0,Dt=0,zt=null,Be())
}
(t),nt=l,Array.isArray(o))for(let e=0;e<o.length;e++)o[e]&&o[e].type&&ue(o[e],t,a);
ht>0&&(st+=e,st>=ht&&(ht=0,ft=0)),gt>0&&(gt=Math.max(0,gt-3.5*e)),Bt>0&&(Bt=Math.max(0,Bt-e)),ut>0&&(ut=Math.max(0,ut-4.5*e)),pt>0&&(pt=Math.max(0,pt-3.5*e)),bt>0&&(bt=Math.max(0,bt-5*e)),Wt>0&&(Wt=Math.max(0,Wt-e)),At>0&&(At=Math.max(0,At-3.4*e)),Tt>0&&(Tt=Math.max(0,Tt-3.2*e));
const i=O((Number(t.pot)||0)/150,0,1);wt+=(i-wt)*Math.min(1,6*e);
const d=Number(t.score)||0,c=Number(t.pot)||0;mt+=(d-mt)*Math.min(1,12*e),yt+=(c-yt)*Math.min(1,14*e),Math.abs(d-mt)<.4&&(mt=d),Math.abs(c-yt)<.4&&(yt=c);
for(let t=dt.length-1;t>=0;t--){const o=dt[t];if(5===o.k){if(o.age+=e,o.age<=o.dl){o.x=o.sx,o.y=o.sy,o.l=1;
continue
}
const a=O((o.age-o.dl)/o.dur,0,1),l=a*a*(3-2*a),r=1-l;o.x=r*r*o.sx+2*r*l*o.bx+l*l*o.tx,o.y=r*r*o.sy+2*r*l*o.by+l*l*o.ty,o.l=1-a,a>=1&&(pt=Math.max(pt,.8),fe(o.tx,o.ty,3,6,22,.14,.3,.9,1.6,[255,236,170],.9,1),dt.splice(t,1));
continue
}
if(o.l-=e,o.l<=0){dt.splice(t,1);
continue
}
o.x+=o.vx*e,o.y+=o.vy*e,3===o.k&&(o.vy-=14*e);
const a=Math.pow(o.d,60*e);if(o.vx*=a,o.vy*=a,7!==o.k){const t=o.x*o.x+o.y*o.y;if(t>9604){const e=98/Math.sqrt(t);o.x*=e,o.y*=e,o.vx*=.5,o.vy*=.5
}
}
}
for(let t=ct.length-1;t>=0;t--){const o=ct[t];o.d>0?o.d-=e:(o.l-=e,o.l<=0&&ct.splice(t,1))
}
const f=Number(t.fuseMax)>0?O((Number(t.fuse)||0)/Number(t.fuseMax),0,1):1;Lt='playing'===n&&f<.3?O((.3-f)/.22,.12,1):0,_t=t,ze(t,e,a,l,!1)
}
,screenToWorld:function(t,e){return A||le(),{x:(t-A.ox-A.cx)/A.s,y:(e-A.oy-A.cy)/A.s}
}
,setCosmetics:function(e){const o=e&&'object'==typeof e?e:{};for(const e in C){const l=o[e],r='string'==typeof l?l:l&&'string'==typeof l.id?l.id:null,n=r?t(r):null;a[e]=n&&n.category===e?n.id:'theme'===e&&F(r)?r:C[e]
}
ne()
}
}
}
export function createAudio(){let t=null,e=null,o=null,a=!1,l=0,r=0,n=0,i=0;const d='undefined'!=typeof window?window:null,c=d&&(d.AudioContext||d.webkitAudioContext);function f(){if(t||!c)return t;
try{if(t=new c,e=t.createGain(),e.gain.value=I?1e-4:.62,t.createDynamicsCompressor){const o=t.createDynamicsCompressor();try{o.threshold.value=-16,o.knee.value=20,o.ratio.value=8,o.attack.value=.003,o.release.value=.15
}
catch(t){}
e.connect(o),o.connect(t.destination)
}
else e.connect(t.destination)
}
catch(o){t=null,e=null
}
return t
}
function s(){try{t&&e&&(e.gain.value=I?1e-4:.62),I?function(){if(l){try{'function'==typeof clearInterval&&clearInterval(l)
}
catch(t){}
l=0
}
r=0
}
():a&&t&&m()
}
catch(t){}
}
function h(){z();
const t=f();if(t){a=!0;
try{if('suspended'===t.state&&t.resume){const e=t.resume();e&&e.catch&&e.catch(()=>{}
)
}

const o=t.createBufferSource();o.buffer=t.createBuffer(1,1,22050),o.connect(e),o.start(0)
}
catch(t){}
s(),m()
}
}
function g(t,e,o,a,l){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(Math.max(2e-4,l),e+Math.min(o,a/2)),t.gain.exponentialRampToValueAtTime(1e-4,e+a)
}
function u(o,a,l,r,n,i,d){const c=t.createOscillator(),f=t.createGain();c.type=a,c.frequency.setValueAtTime(Math.max(20,l),o),r!==l&&c.frequency.exponentialRampToValueAtTime(Math.max(20,r),o+n),g(f,o,d||.004,n,i),c.connect(f),f.connect(e),c.start(o),c.stop(o+n+.03)
}
function p(a,l,r,n,i,d,c,f){if(!o){try{const e=Math.floor(.9*t.sampleRate);o=t.createBuffer(1,e,t.sampleRate);
const a=o.getChannelData(0);for(let t=0;t<e;t++)a[t]=2*Math.random()-1
}
catch(t){o=null
}
if(!o)return
}
const s=t.createBufferSource(),h=t.createBiquadFilter(),u=t.createGain();s.buffer=o,h.type=l,h.Q.value=i,h.frequency.setValueAtTime(Math.max(30,r),a),n!==r&&h.frequency.exponentialRampToValueAtTime(Math.max(30,n),a+d),g(u,a,f||.01,d,c),s.connect(h),h.connect(u),u.connect(e),s.start(a,.35*Math.random()),s.stop(a+d+.03)
}
function b(t){return.16+.82*Math.pow(O(t,0,1),1.55)
}
function S(t,e){const o=1-O(e,0,1),a=function(t){return 540*Math.pow(2,1.45*(1-O(t,0,1)))
}
(e),l=.028+.09*Math.pow(o,1.3);u(t,'sine',a,.94*a,.085,l,.004),u(t,'triangle',2*a,1.9*a,.035,.34*l,.002)
}
function m(){if(!l&&'function'==typeof setInterval)try{l=setInterval(y,40),l&&'object'==typeof l&&l.unref&&l.unref()
}
catch(t){l=0
}
}
function y(){try{if(!t||!a||I)return;
if(N.t+.2<i&&(n=0),i=N.t,'running'!==t.state)return void(r=0);
if('playing'!==N.status||!(N.fuse>0))return void(r=0);
const e=t.currentTime;(!r||r<e-.25||r>e+1.3)&&(r=e+.05);
const o=N.fuseMax>0?N.fuseMax:10,l=O(N.fuse/o,0,1);let d=0;for(;r<e+.17&&d<4;)S(r,l),r+=b(l),d++
}
catch(t){}
}
function C(t,e){const o=null==e?1:e;u(t,'sine',2480,2420,.1,.05*o,.003),u(t,'sine',3730,3660,.055,.02*o,.002),p(t,'highpass',5200,4700,.8,.04,.014*o,.003)
}
if(D={applyMute:s},d&&d.addEventListener){const e=()=>h(),o=['pointerdown','touchstart','mousedown','keydown','click'];for(let l=0;l<o.length;l++)try{d.addEventListener(o[l],e,{passive:!0})
}
catch(a){try{d.addEventListener(o[l],e)
}
catch(t){}
}
}
return{unlock:h,play:function(e,o){try{if(!a||I)return;
if(!t&&!f())return;
if(!t||'closed'===t.state)return;
const l=o&&'object'==typeof o?o:{},r=O(Math.floor(Number(l.tier)||0),0,24);if('suspended'===t.state&&t.resume){const e=t.resume();e&&e.catch&&e.catch(()=>{}
)
}
N.t+.2<i&&(n=0),i=N.t;
const d=t.currentTime+.008;if('coin'===e){n=Math.min(15,n+1);
const t=480*Math.pow(2,.135*(n-1));u(d,'sine',.7*t,1.9*t,.085,.16,.004),u(d,'triangle',1.3*t,2.15*t,.055,.055,.003),u(d+.05,'sine',2.05*t,1.55*t,.075,.05,.004),p(d,'bandpass',3.4*t,1.8*t,1.1,.05,.045,.004),C(d+.17,1)
}
else if('clink'===e)C(d,1);
else if('bank'===e){n=0;
for(let t=0;t<2;t++){const e=d+.095*t;u(e,'triangle',215-25*t,78,.075,.2,.004),u(e,'sine',132,62,.085,.15,.004),p(e,'bandpass',1500-300*t,420,.9,.055,.09,.004)
}
const t=784*Math.pow(2,2*Math.min(r,12)/12),e=[1,1.26,1.5,2,2.52];for(let o=0;o<e.length;o++){const a=d+.16+.055*o,l=t*e[o];u(a,'sine',l,l,.32,.07,.005),u(a,'triangle',2*l,2*l,.13,.016,.003)
}
p(d+.16,'highpass',4200,7200,.5,.28,.022,.045)
}
else if('bounce'===e)u(d,'sine',126,60,.11,.14,.003),p(d,'lowpass',420,150,.7,.07,.065,.003);
else if('hit'===e){n=0,u(d,'sine',168,42,.3,.34,.003),u(d,'triangle',104,36,.22,.18,.003),p(d,'lowpass',1100,150,.7,.22,.19,.003),p(d,'bandpass',2400,600,.8,.06,.08,.002),p(d+.03,'lowpass',640,110,.8,.5,.24,.015);
for(let t=0;t<9;t++){const e=d+.07+.044*t,o=1560-88*t;u(e,'triangle',o,.72*o,.075,Math.max(.02,.055-.003*t),.002),u(e,'sine',1.58*o,1.26*o,.05,.022,.002)
}
}
else'fuseout'===e?(n=0,p(d,'bandpass',950,170,2.4,.85,.13,.03),u(d,'sine',500,130,.52,.11,.012),u(d+.1,'triangle',250,72,.72,.085,.03),u(d+.55,'sine',150,62,.42,.06,.04),p(d+.02,'bandpass',760,230,1.5,.24,.17,.025),p(d+.1,'lowpass',380,130,.7,.28,.09,.03)):'tierup'===e?(u(d,'sine',784,784,.12,.05,.004),u(d+.06,'sine',1175,1175,.18,.045,.004)):'tick'===e&&S(d,Number.isFinite(Number(l.fuse))?O(Number(l.fuse)/10,0,1):O(N.fuse/(N.fuseMax||10),0,1))
}
catch(t){}
}
,setMuted:function(t){return j(!0===t)
}
,toggleMute:function(){return j()
}
}
}
