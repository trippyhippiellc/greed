import{getItem as t}from'./cosmetics.js';import{PLAYER_R as e,COIN_R as o,HAZARD_HIT_R as a,COIN_PICKUP_R as l}from'./core.js';const r=2*Math.PI,n=100,i=Math.max(4,Number(e)||4),d=Math.max(.001,Number(a)),c=1.5*i,s=Math.max(4,Number(l)||7.5),f=Math.max(11,Math.min((s-.3)/.4625,3.9*(Number(o)||4))),h=2*d,g=[255,110,54],p=[255,255,255],u='-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif',b=4.65,S=[7,9,11,12,12,9,4],m=[];!function(){let t=0;for(let e=0;e<S.length;e++)m.push(t),t+=S[e]
}
();
const y={x:62,y:92},C={dot:'dot-lime',sweeper:'sweeper-licorice',coin:'coin-drop',theme:'theme-candy',trail:'trail-none'},x={rope:0,cane:1,worm:2,mint:3,swirl:4,taffy:5,gold:6},M={drop:0,lemon:1,wrapped:2,sprinkles:3,cherry:4},k={none:0,sparkle:1,goo:2,bubbles:3,fizz:4},P={m:[141,255,58],l:[230,255,194],d:[60,154,18],g:[196,255,107],chew:1,gloss:.95,grain:.08},v=[['#3a2244','#8c6aa0','#150a1c'],['#ff2f55','#fff6f0','#a80f2b'],['#5fe06a','#fff27a','#b3243f'],['#2fd6b3','#eafff8','#0f7a68'],['#ff4f8b','#fff1f5','#b0174a'],['#4aa8ff','#ffd1e8','#2350b8'],['#ffc93c','#fff6c9','#a86a00']],w=[['#ff9f1c','#fff0a8','#c25e00'],['#ffe14a','#fffbd1','#c79a00'],['#b06bff','#f1dcff','#5f2bb8'],['#ff6fb5','#fff6fb','#a82a6b'],['#e01b3f','#ff9bb0','#7d0a24']],T={m:[255,224,102],l:[255,255,255],d:[255,159,28],g:[255,246,176]},R={brass:{hi:'#fff4c4',l:'#f0c862',m:'#bb8434',d:'#6b4316',e:'#382006'},copper:{hi:'#ffe0c2',l:'#ee9a5e',m:'#bc6129',d:'#74300f',e:'#371606'},iron:{hi:'#c8cdd2',l:'#8b949c',m:'#565e66',d:'#2a3036',e:'#111417'},steel:{hi:'#ffffff',l:'#cfdbe2',m:'#8a9da9',d:'#46545f',e:'#1f2930'},gold:{hi:'#fff8cf',l:'#ffdc6a',m:'#e8a622',d:'#8f530b',e:'#4c2a04'},licorice:{hi:'#9674aa',l:'#5c3c6c',m:'#33203c',d:'#1b0f22',e:'#0c0611'},royalGold:{hi:'#fffbe2',l:'#ffe27a',m:'#eeb32a',d:'#9a5d0a',e:'#4f2c03'},roseBrass:{hi:'#ffe6d8',l:'#f2ab90',m:'#c06f58',d:'#74382a',e:'#3a1912'},darkBronze:{hi:'#f8d69c',l:'#c08b4c',m:'#7a5128',d:'#3d2610',e:'#1a0e05'}},W={};!function(){for(const t in R){const e=R[t],o={};for(const t in e)o[t]=Z(e[t])||[128,128,128];
W[t]=o
}
}
();

const G={'theme-candy':{woodTop:'#6b3f1d',woodMid:'#55301a',woodBot:'#2f180b',grainDark:'#1f0d05',grainLight:'#b98046',lamp:'#ffd28a',lampA:.42,innerTop:'#4e2c15',innerBot:'#28140a',glass:'#cfe8dc',accent:'#ffd166',accentStrong:'#a86200',wax:['#fff0e2','#f0b8b4','#a85e6a']},'theme-bubblegum':{woodTop:'#66321f',woodMid:'#512619',woodBot:'#2c130c',grainDark:'#1d0a07',grainLight:'#c28070',lamp:'#ffb3c2',lampA:.36,innerTop:'#4a2418',innerBot:'#27100c',glass:'#f0d4e0',accent:'#ff8fbf',accentStrong:'#b51f68',wax:['#ffe6f2','#ee9cc8','#a04078']},'theme-mint':{woodTop:'#5c4326',woodMid:'#49341d',woodBot:'#281a0c',grainDark:'#1a1107',grainLight:'#c2a878',lamp:'#b8f0dc',lampA:.34,innerTop:'#3d3320',innerBot:'#1f170c',glass:'#c8ecdc',accent:'#52d6b4',accentStrong:'#0b7a63',wax:['#e6fff4','#98dcc4','#3f8672']},'theme-sunset':{woodTop:'#70401c',woodMid:'#5c2f14',woodBot:'#331608',grainDark:'#200c04',grainLight:'#d99a58',lamp:'#ffa860',lampA:.44,innerTop:'#52301a',innerBot:'#2a1408',glass:'#f2dcc6',accent:'#ff9d5c',accentStrong:'#b8430c',wax:['#fff0d6','#f2b47e','#a85e30']},'theme-midnight':{woodTop:'#3a2a2a',woodMid:'#2c1e20',woodBot:'#150e10',grainDark:'#0c0708',grainLight:'#8c7c8c',lamp:'#a8b2ff',lampA:.34,innerTop:'#2c2026',innerBot:'#150e13',glass:'#c4c6ee',accent:'#a58bff',accentStrong:'#5536c9',wax:['#eae8ff','#a29adc','#514c8c']},'gold-theme-royal':{woodTop:'#7d5018',woodMid:'#5c3810',woodBot:'#2a1806',grainDark:'#190c03',grainLight:'#ffd98a',lamp:'#ffe08a',lampA:.44,innerTop:'#6e4514',innerBot:'#2c1806',glass:'#ffe6ac',accent:'#ffd45c',accentStrong:'#a86a00',glow:'#ffe3a0',surface:'gilded',rim:'royalGold',wax:['#ffeeb0','#e7b64a','#9a6516'],flame:['#ffd066','#d6802a','#ffaa3c','#c45a1c','#f67a22','#a63a12','#fff4b6','#ffba5a']},'gold-theme-ruby':{woodTop:'#6e1422',woodMid:'#490c17',woodBot:'#1e0509',grainDark:'#100204',grainLight:'#e0707e',lamp:'#ff7a86',lampA:.4,innerTop:'#5c1424',innerBot:'#22060b',glass:'#f6c6d0',accent:'#ff4d6a',accentStrong:'#a31030',glow:'#ff8f9c',surface:'ruby',rim:'roseBrass',wax:['#ffdde4','#e87a8c','#972a3e'],flame:['#ff9a92','#d23a48','#ff6676','#b62438','#e83c58','#96102a','#ffe6de','#ff9a9a']},'gold-theme-emerald':{woodTop:'#156048',woodMid:'#0d4233',woodBot:'#051e17',grainDark:'#020f0b',grainLight:'#84e6c0',lamp:'#92f2c8',lampA:.4,innerTop:'#13523f',innerBot:'#06201a',glass:'#c2f0da',accent:'#52e0aa',accentStrong:'#0b7a55',glow:'#92f6cc',surface:'jade',rim:'darkBronze',wax:['#e2ffec','#8ee2b4','#2f7d5c'],flame:['#a8ffd0','#26b882','#66f0b4','#149468','#3cd69a','#0a7052','#e6fff0','#9cffc4']}},A=[24,12,7],L=66;function F(t){const e=G[t]||G['theme-candy'],o=(t,e)=>Z(t)||e,a=o(e.accent,[255,209,102]),l=e.flame?e.flame.map(t=>Z(t)||[255,255,255]):null,r=e.wax?e.wax.map(t=>Z(t)||[255,255,255]):null;return{woodTop:o(e.woodTop,[107,63,29]),woodMid:o(e.woodMid,[85,48,26]),woodBot:o(e.woodBot,[47,24,11]),grainDark:o(e.grainDark,[31,13,5]),grainLight:o(e.grainLight,[185,128,70]),lamp:o(e.lamp,[255,210,138]),lampA:Number(e.lampA)||.4,innerTop:o(e.innerTop,[78,44,21]),innerBot:o(e.innerBot,[40,20,10]),glass:o(e.glass,[207,232,220]),accent:a,accentStrong:o(e.accentStrong,[168,98,0]),shade:A,surface:e.surface||'wood',premium:!!e.surface,metal:W[e.rim]||W.brass,glow:o(e.glow,[255,190,112]),wax:r,flame:l&&8===l.length?{top:l[0],topD:l[1],mid:l[2],midD:l[3],deep:l[4],deepD:l[5],inn:l[6],innD:l[7]}:null}
}
function N(t){return'string'==typeof t&&!!G[t]
}
const B={status:'',fuse:8,fuseMax:8,t:0};let I=!1,E=!1,D=null;function z(){if(!E){E=!0;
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
function Y(t,e){return U(t,p,e)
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
const a={dot:C.dot,sweeper:C.sweeper,coin:C.coin,theme:C.theme,trail:C.trail};let l=F(a.theme),i=P,s={kind:0,mat:0,m:Z(v[0][0]),l:Z(v[0][1]),d:Z(v[0][2]),gloss:.8},R={kind:0,m:Z(w[0][0]),l:Z(w[0][1]),d:Z(w[0][2]),glow:Z(w[0][1])},G={mode:0,m:T.m,l:T.l,g:T.g},A=null,I=null,E=l.accent,D=0,z=-1,q=null,j=null,ot=null,at=null,lt=-1,rt=0,nt=0,it=!1;const dt=[],ct=[];let st=0,ft=0,ht=0,gt=0,pt=0,ut=0,bt=0,St=0,mt=0,yt=0,Ct=null,xt=0,Mt=0,kt=!1,Pt=0,vt=0,wt=0,Tt=0;const Rt=[];let Wt=0,Gt=0,At=0,Lt=0,Ft=0,Nt=0,Bt=0;const It=[],Et=[];let Dt=0,zt=null,qt=0,jt=0,Ot=0,Vt=0,_t=null,Ht=!1,Ut=null,Yt=null,Jt=!1;const Kt={floor:null,glass:null,rim:null,rod:null,gold:null,coin:null,gummy:null,rainbows:null,stud:null,halo:null,disc:null,ppu:1};function Qt(t){let e=2166136261;for(let o=0;o<t.length;o++)e^=t.charCodeAt(o),e=Math.imul(e,16777619);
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
const s=n/(o-t),f=i/(a-e);return c.cx.setTransform(s,0,0,f,-t*s,-e*f),l(c.cx,r),c.x=t,c.y=e,c.w=o-t,c.h=a-e,c.ppu=r,c
}
function te(t,e,o,a){const l=$t(256,256);if(!l)return null;
const n=l.cx,i=256/19.2;n.translate(128,128),n.scale(i,i);

const d=U(t,[28,14,8],.26);let c=n.createRadialGradient(0,0,5.4,0,0,7.6);return c.addColorStop(0,_(d,.96)),c.addColorStop(.68,_(d,.9)),c.addColorStop(.86,_(d,.42)),c.addColorStop(1,_(d,0)),n.fillStyle=c,n.beginPath(),n.arc(0,0,7.6,0,r),n.fill(),n.fillStyle=_(U(t,[28,14,8],.12),.96),n.beginPath(),n.arc(0,0,7.25,0,r),n.fill(),n.lineWidth=.5,n.strokeStyle='rgba(18,9,4,0.6)',n.beginPath(),n.arc(0,0,7.5,0,r),n.stroke(),c=n.createRadialGradient(-2.2,-2.5,.4,0,0,6.15),c.addColorStop(0,_(Y(e,.88),1)),c.addColorStop(.17,_(U(e,t,.16),1)),c.addColorStop(.4,_(t,1)),c.addColorStop(.7,_(t,1)),c.addColorStop(.87,_(U(t,o,.52),1)),c.addColorStop(.97,_(H(o,.82),1)),c.addColorStop(1,_(o,.92)),n.fillStyle=c,n.beginPath(),n.arc(0,0,6,0,r),n.fill(),n.save(),n.beginPath(),n.arc(0,0,5.9,0,r),n.clip(),c=n.createRadialGradient(1.7,2.5,.2,1.2,2.1,4.5),c.addColorStop(0,_(Y(t,.35),.6)),c.addColorStop(.5,_(Y(t,.2),.24)),c.addColorStop(1,_(Y(t,.2),0)),n.fillStyle=c,n.fillRect(-6,-6,12,12),c=n.createRadialGradient(-2.6,2.9,.1,-2.4,2.8,2.6),c.addColorStop(0,_(Y(e,.5),.28)),c.addColorStop(1,_(e,0)),n.fillStyle=c,n.fillRect(-6,-1,7,7),n.restore(),c=n.createRadialGradient(-1.4,-1.6,4.3,0,0,6.05),c.addColorStop(0,_(o,0)),c.addColorStop(.7,_(o,.05)),c.addColorStop(1,_(o,.48)),n.fillStyle=c,n.beginPath(),n.arc(0,0,6,0,r),n.fill(),n.strokeStyle=_(Y(e,.55),.55),n.lineWidth=.5,n.beginPath(),n.arc(0,0,5.5,0,r),n.stroke(),n.save(),n.beginPath(),n.arc(0,0,5.9,0,r),n.clip(),c=n.createLinearGradient(-3,-4,2.4,5.2),c.addColorStop(0,_(o,0)),c.addColorStop(.6,_(o,0)),c.addColorStop(1,_(o,.3)),n.fillStyle=c,n.fillRect(-6,-6,12,12),n.restore(),n.fillStyle='rgba(255,255,255,'+(.58+.3*O(a,0,1)).toFixed(3)+')',n.save(),n.translate(-2.74,-2.28),n.rotate(-.9),n.scale(1,.4),n.beginPath(),n.arc(0,0,2.9,0,r),n.fill(),n.restore(),n.fillStyle='rgba(255,255,255,0.9)',n.beginPath(),n.arc(-3.84,.12,.72,0,r),n.fill(),n.fillStyle='rgba(255,255,255,0.35)',n.beginPath(),n.arc(2.5,-3.5,.45,0,r),n.fill(),n.strokeStyle=_(Y(t,.8),.55),n.lineWidth=.55,n.lineCap='round',n.beginPath(),n.arc(0,0,4.66,.5,1.25),n.stroke(),l
}
function ee(t,e,o,a){const l=Math.cos(e),r=Math.sin(e);for(let e=0;e<6;e++){const n=e/5,i=2-1.2*n,d=3.2-1.3*n,c=h+3.4-3*n,s=.1+.12*n+.28*n*n;t.strokeStyle='rgba(3,4,6,'+s.toFixed(3)+')',t.lineWidth=Math.max(.8,c),t.lineCap='round',t.beginPath(),t.moveTo(l*o+i,r*o+d),t.lineTo(l*a+i,r*a+d),t.stroke()
}
}
function oe(){if(!A)return void(Kt.ppu=2);
Kt.ppu=Zt(),Kt.dotSc=O(46/(6*Kt.ppu),1.05,1.5),Kt.floor=Xt(-100,-100,100,100,function(t){!function(t){const e=l,o=tt(Qt(String(a.theme)+'|floor-v9')),n=e.surface||'wood',i=e.grainDark,d=e.grainLight;t.save(),t.beginPath(),t.arc(0,0,99.3,0,r),t.clip();
const c=function(t,e,o){const a=.3*t[0]+.59*t[1]+.11*t[2];return H(U(t,[a,a,a],e),o)
}
,s=c(e.innerTop,.58,.72),f=c(e.innerBot,.58,.66);let h=t.createLinearGradient(-64,-74,60,94);h.addColorStop(0,_(U(s,e.lamp,.16*e.lampA/.42+.04),1)),h.addColorStop(.42,_(s,1)),h.addColorStop(.8,_(f,1)),h.addColorStop(1,_(H(f,.72),1)),t.fillStyle=h,t.fillRect(-100,-100,200,200);
let g=-101,p=0;for(;g<101;){const e=g,a=g+(('jade'===n?21:15)+11*o()),l=a-e;t.save(),t.beginPath(),t.rect(-104,e,208,l),t.clip();
const c=o();t.fillStyle=c<.5?_(U(d,[255,255,255],.18),.06+.12*c):_(i,.08+.16*(c-.5)),t.fillRect(-104,e,208,l);
const s=.09*(o()-.5),f=Math.cos(s),h=Math.sin(s),u=5+Math.floor(6*o());for(let a=0;a<u;a++){const a=e+2+o()*(l-4),r=160*o()-96,n=46+132*o(),c=1.2+2.6*o(),s=5*(o()-.5),g=o()<.3;t.strokeStyle=g?_(d,.1+.13*o()):_(i,.14+.22*o()),t.lineWidth=.45+1.15*o(),t.beginPath(),t.moveTo(r,a),t.bezierCurveTo(r+.3*n*f-s*h,a+.3*n*h+s*f+c,r+.66*n*f,a+.66*n*h-c,r+n*f,a+n*h+2*(o()-.5)),t.stroke()
}
if(o()<.5){const a=e+3+o()*(l-6),r=120*o()-90,n=30+62*o();t.strokeStyle=_(i,.36+.22*o()),t.lineWidth=1.2+1.7*o(),t.lineCap='round',t.beginPath(),t.moveTo(r,a),t.lineTo(r+n,a+s*n),t.stroke()
}
if(o()<.22){const a=160*o()-80,n=e+4+o()*(l-8),c=8+14*o();t.fillStyle=_(i,.5),t.beginPath(),t.ellipse(a,n,c,1.3+o(),0,0,r),t.fill(),t.strokeStyle=_(d,.12),t.lineWidth=.5,t.beginPath(),t.ellipse(a,n-1.4,1.05*c,1.6+o(),0,0,r),t.stroke()
}
t.restore();
const b=o()<.74?1+(o()<.3?1:0):0;for(let l=0;l<b;l++){const l=176*o()-88,r=1.15;t.strokeStyle=_(i,.66),t.lineWidth=r,t.beginPath(),t.moveTo(l,e+.6),t.lineTo(l+1.2*(o()-.5),a-.6),t.stroke(),t.strokeStyle=_(d,.18),t.lineWidth=.7,t.beginPath(),t.moveTo(l+1.35,e+.6),t.lineTo(l+1.35,a-.6),t.stroke(),t.fillStyle=_(i,.4),t.fillRect(l-.5,e+.5,2.2,1.2)
}
p>0&&(t.strokeStyle=_(i,.78),t.lineWidth=1.35,t.beginPath(),t.moveTo(-102,e+.8*(o()-.5)),t.bezierCurveTo(-36,e+1.7*(o()-.5),34,e+1.7*(o()-.5),102,e+.8*(o()-.5)),t.stroke(),t.strokeStyle=_(i,.22),t.lineWidth=3.2,t.beginPath(),t.moveTo(-102,e+1.8),t.lineTo(102,e+1.8),t.stroke(),t.strokeStyle=_(d,.2),t.lineWidth=.65,t.beginPath(),t.moveTo(-102,e+2.5),t.lineTo(102,e+2.5),t.stroke()),g=a,p++
}

for(let e=0;e<5;e++){const e=152*o()-76,a=152*o()-76,l=2.2+3.4*o();t.save(),t.translate(e,a),t.scale(1,.62);
const n=t.createRadialGradient(0,0,0,0,0,2.5*l);n.addColorStop(0,_(i,.86)),n.addColorStop(.36,_(i,.5)),n.addColorStop(1,_(i,0)),t.fillStyle=n,t.beginPath(),t.arc(0,0,2.5*l,0,r),t.fill();
for(let e=1;e<=4;e++)t.strokeStyle=e%2?_(i,.5):_(d,.2),t.lineWidth=.5+.35*o(),t.beginPath(),t.arc(0,0,l*(.35+.34*e),0,r),t.stroke();
t.restore()
}
if('gilded'===n){for(let e=0;e<24;e++){const e=188*o()-94,a=128*o()-92,l=40+112*o();t.strokeStyle=_(d,.18+.22*o()),t.lineWidth=.5+.8*o(),t.lineCap='round',t.beginPath(),t.moveTo(a,e),t.bezierCurveTo(a+.3*l,e+4*(o()-.5),a+.7*l,e+4*(o()-.5),a+l,e+2*(o()-.5)),t.stroke()
}
for(let e=0;e<110;e++){const e=190*o()-95,a=190*o()-95;t.fillStyle=_([255,236,168],.18+.42*o()),t.beginPath(),t.arc(e,a,.3+.5*o(),0,r),t.fill()
}
h=t.createLinearGradient(-70,-80,50,80),h.addColorStop(0,_(e.lamp,.2)),h.addColorStop(.42,_(e.lamp,.06)),h.addColorStop(1,_(e.lamp,0)),t.fillStyle=h,t.fillRect(-100,-100,200,200)
}
else if('ruby'===n){for(let e=0;e<150;e++){const e=192*o()-96,a=188*o()-94,l=4+10*o();t.strokeStyle=o()<.5?_([255,168,178],.05+.07*o()):_(i,.09+.11*o()),t.lineWidth=.5+.5*o(),t.beginPath(),t.moveTo(e,a),t.lineTo(e+1.6*(o()-.5),a+l),t.stroke()
}
h=t.createLinearGradient(-74,-82,46,76),h.addColorStop(0,_(e.lamp,.22)),h.addColorStop(.36,_(e.lamp,.08)),h.addColorStop(.7,_(e.lamp,.02)),h.addColorStop(1,_(i,.18)),t.fillStyle=h,t.fillRect(-100,-100,200,200)
}
else if('jade'===n){h=t.createLinearGradient(-92,-74,72,66),h.addColorStop(0,'rgba(228,255,242,0.2)'),h.addColorStop(.26,'rgba(228,255,242,0.04)'),h.addColorStop(.48,'rgba(228,255,242,0.15)'),h.addColorStop(.64,'rgba(228,255,242,0)'),h.addColorStop(1,'rgba(2,22,15,0.34)'),t.fillStyle=h,t.fillRect(-100,-100,200,200);
for(let e=0;e<8;e++){const a=23*e-84+9*o();t.strokeStyle=_([214,255,236],.07+.1*o()),t.lineWidth=1.8+3.2*o(),t.lineCap='round',t.beginPath(),t.moveTo(-88,a+10),t.bezierCurveTo(-40,a-6,30,a+8,88,a-8),t.stroke()
}
}
t.fillStyle='rgba(20,18,16,0.26)',t.fillRect(-104,-104,208,208),h=t.createRadialGradient(-42,-54,2,-38,-48,136),h.addColorStop(0,_(e.lamp,.92*e.lampA)),h.addColorStop(.45,_(e.lamp,.16*e.lampA/.42)),h.addColorStop(1,_(e.lamp,0)),t.fillStyle=h,t.fillRect(-100,-100,200,200),h=t.createRadialGradient(48,-74,0,42,-64,78),h.addColorStop(0,_(e.glow,.24*(.55+e.lampA))),h.addColorStop(.5,_(e.glow,.1*(.55+e.lampA))),h.addColorStop(1,_(e.glow,0)),t.fillStyle=h,t.fillRect(-100,-100,200,200),h=t.createRadialGradient(-18,90,0,-14,86,70),h.addColorStop(0,_(e.lamp,.18)),h.addColorStop(1,_(e.lamp,0)),t.fillStyle=h,t.fillRect(-100,14,200,90),h=t.createRadialGradient(-16,-20,56,0,0,100.2),h.addColorStop(0,'rgba(8,4,2,0)'),h.addColorStop(.62,'rgba(8,4,2,0.10)'),h.addColorStop(.84,'rgba(8,4,2,0.42)'),h.addColorStop(.95,'rgba(6,3,1,0.7)'),h.addColorStop(1,'rgba(4,2,1,0.88)'),t.fillStyle=h,t.beginPath(),t.arc(0,0,100.2,0,r),t.fill(),t.strokeStyle='rgba(5,2,1,0.55)',t.lineWidth=2.4,t.beginPath(),t.arc(0,0,98.4,0,r),t.stroke(),t.restore()
}
(t)
}
),Kt.glass=Xt(-110.5,-110.5,110.5,110.5,function(t){!function(t){const e=l,o=e.glass,a=e.lamp,n=e.premium,i=e.wax,d=e.flame,c=n?Y(o,.8):[255,255,255];t.save();

const s=e.metal||W.brass,f=t.createLinearGradient(-72,-72,72,72);f.addColorStop(0,_(Y(o,.8),.95)),f.addColorStop(.18,_(o,.98)),f.addColorStop(.42,_(U(o,[255,255,255],.3),.86)),f.addColorStop(.66,_(U(o,a,.46),.8)),f.addColorStop(.86,_(U(o,[30,32,40],.46),.86)),f.addColorStop(1,_(U(o,[18,20,26],.6),.9)),t.lineWidth=7.4,t.strokeStyle=f,t.beginPath(),t.arc(0,0,103.5,0,r),t.stroke(),t.lineCap='round',t.lineWidth=3.2,t.strokeStyle=_(Y(o,.86),.5),t.beginPath(),t.arc(0,0,104.1,-2.78,-.5),t.stroke(),t.lineWidth=1.7,t.strokeStyle='rgba(255,255,255,0.62)',t.beginPath(),t.arc(0,0,104.7,-2.62,-1.25),t.stroke(),t.lineWidth=2.4,t.strokeStyle=_(U(o,[24,26,34],.42),.4),t.beginPath(),t.arc(0,0,104,.15,1.7),t.stroke(),t.lineCap='butt',t.lineWidth=2.2,t.strokeStyle=_(Y(o,.9),.34),t.beginPath(),t.arc(0,0,100.6,0,r),t.stroke(),t.lineWidth=1.2,t.strokeStyle=_(o,.42),t.beginPath(),t.arc(0,0,100.2,-2.6,-.7),t.stroke(),t.lineWidth=1,t.strokeStyle='rgba(18,10,5,0.5)',t.beginPath(),t.arc(0,0,107.2,0,r),t.stroke(),t.lineWidth=1.35,t.strokeStyle=_(s.m,1),t.beginPath(),t.arc(0,0,108,0,r),t.stroke(),t.lineCap='round',t.lineWidth=.62,t.strokeStyle=_(s.hi,.92),t.beginPath(),t.arc(0,0,108.05,-2.72,-.72),t.stroke(),t.lineWidth=.45,t.strokeStyle=_(s.l,.8),t.beginPath(),t.arc(0,0,108.05,-.5,-.2),t.stroke(),t.lineWidth=.55,t.strokeStyle=_(s.e,.78),t.beginPath(),t.arc(0,0,108.05,.25,1.65),t.stroke(),t.lineCap='butt',t.lineCap='round',t.lineWidth=1.6,t.strokeStyle=_(Y(o,.86),.5),t.beginPath(),t.arc(0,0,98.2,-2.6,-1.25),t.stroke(),t.lineWidth=1,t.strokeStyle=_(Y(o,.7),.3),t.beginPath(),t.arc(0,0,97.1,-2.45,-1.5),t.stroke(),t.save(),t.beginPath(),t.arc(0,0,99.3,0,r),t.clip(),t.fillStyle=_(n?o:U(o,[255,255,255],.5),n?.1:.05),t.fillRect(-100,-100,200,200);
let h=t.createRadialGradient(-22,-26,52,-6,-8,100.6);h.addColorStop(0,'rgba(10,6,3,0)'),h.addColorStop(.64,'rgba(10,6,3,0.05)'),h.addColorStop(.83,'rgba(10,6,3,0.28)'),h.addColorStop(.94,'rgba(8,4,2,0.5)'),h.addColorStop(1,'rgba(4,2,1,0.74)'),t.fillStyle=h,t.beginPath(),t.arc(0,0,100.6,0,r),t.fill(),t.strokeStyle='rgba(8,4,2,0.5)',t.lineWidth=2.6,t.beginPath(),t.arc(0,0,98.2,0,r),t.stroke(),t.save(),t.translate(-42,-54),t.rotate(-.66),t.scale(1,.42),h=t.createRadialGradient(0,0,2,0,0,54),h.addColorStop(0,'rgba(255,255,255,0.17)'),h.addColorStop(.5,'rgba(255,255,255,0.06)'),h.addColorStop(1,'rgba(255,255,255,0)'),t.fillStyle=h,t.beginPath(),t.arc(0,0,54,0,r),t.fill(),t.restore();
const g=function(e,o,a,l,r){t.lineCap='round';
const n=[3.6*l,2.3*l,1.4*l,.8*l],i=[.16*r,.3*r,.58*r,r];for(let l=0;l<4;l++)t.strokeStyle=_(c,i[l]),t.lineWidth=n[l],t.beginPath(),t.arc(0,0,e,o,a),t.stroke()
}
;g(91.5,-2.56,-1.72,1.9,.36),g(83.5,-2.4,-1.98,1.3,.24),t.lineCap='round';
for(let e=0;e<3;e++)t.strokeStyle=_(2===e?s.l:U(a,[255,248,226],.45),[.08,.13,.17][e]),t.lineWidth=[7.5,4.6,2][e],t.beginPath(),t.arc(0,0,96.2,-2.1,-.98),t.stroke();

h=t.createLinearGradient(0,-97,0,-78),h.addColorStop(0,_(c,.15)),h.addColorStop(.6,_(a,.05)),h.addColorStop(1,_(a,0)),t.fillStyle=h,t.beginPath(),t.ellipse(0,-88,48,10,0,0,r),t.fill(),t.save(),t.translate(54,-79),t.rotate(-.38),h=t.createLinearGradient(-4,-6,4,12),h.addColorStop(0,_(i?i[0]:[255,240,210],.2)),h.addColorStop(.6,_(i?i[1]:[240,210,160],.11)),h.addColorStop(1,_(a,0)),t.fillStyle=h,X(t,-3.4,-3,6.8,15,2.4),t.fill(),h=t.createRadialGradient(0,16,.4,0,16,13),h.addColorStop(0,_(d?d.inn:[255,224,170],.22)),h.addColorStop(.45,_(d?d.top:a,.11)),h.addColorStop(1,_(a,0)),t.fillStyle=h,t.save(),t.scale(1,1.35),t.beginPath(),t.arc(0,12,12,0,r),t.fill(),t.restore(),t.restore(),t.save(),t.translate(44,58),t.rotate(-.52),t.scale(1,.42),h=t.createRadialGradient(0,0,0,0,0,32),h.addColorStop(0,_(Y(a,.55),.42)),h.addColorStop(.4,_(a,.2)),h.addColorStop(1,_(a,0)),t.fillStyle=h,t.beginPath(),t.arc(0,0,32,0,r),t.fill(),t.restore(),h=t.createRadialGradient(0,0,86,0,0,100.4),h.addColorStop(0,'rgba(5,7,10,0)'),h.addColorStop(.5,'rgba(5,7,10,0.08)'),h.addColorStop(.8,'rgba(5,7,10,0.3)'),h.addColorStop(1,'rgba(3,5,8,0.62)'),t.fillStyle=h,t.beginPath(),t.arc(0,0,100.4,0,r),t.fill(),t.lineCap='butt',t.strokeStyle='rgba(4,7,10,0.26)',t.lineWidth=9.5,t.beginPath(),t.arc(0,0,95.6,-2.92,-.22),t.stroke(),t.strokeStyle='rgba(3,6,9,0.46)',t.lineWidth=4.2,t.beginPath(),t.arc(0,0,98,-2.9,-.24),t.stroke(),t.lineCap='round',t.strokeStyle='rgba(255,255,255,0.97)',t.lineWidth=3.3,t.beginPath(),t.arc(0,0,93.4,-2.52,-1.78),t.stroke(),t.strokeStyle='rgba(255,255,255,0.9)',t.lineWidth=1.5,t.beginPath(),t.arc(0,0,89.2,-2.44,-1.96),t.stroke(),t.strokeStyle='rgba(190,230,255,0.9)',t.lineWidth=2,t.beginPath(),t.arc(0,0,94,.42,1.12),t.stroke(),t.strokeStyle='rgba(160,214,255,0.68)',t.lineWidth=1.05,t.beginPath(),t.arc(0,0,90.8,.55,1.26),t.stroke(),t.lineCap='butt',t.restore(),t.lineCap='round',t.strokeStyle=_(c,n?.82:.9),t.lineWidth=2.3,t.beginPath(),t.arc(0,0,102.6,-2.64,-1.35),t.stroke(),t.lineWidth=1.8,t.beginPath(),t.arc(0,0,102.6,-1.22,-.95),t.stroke(),t.strokeStyle=_(c,.35),t.lineWidth=1.35,t.beginPath(),t.arc(0,0,103.5,.44,.94),t.stroke(),t.strokeStyle=_(a,.58),t.lineWidth=1.8,t.beginPath(),t.arc(0,0,102.3,1.86,2.54),t.stroke(),t.strokeStyle=_(Y(a,.4),.5),t.lineWidth=1.2,t.beginPath(),t.arc(0,0,101.4,1.98,2.25),t.stroke(),t.strokeStyle='rgba(255,255,255,0.95)',t.lineWidth=1.5,t.beginPath(),t.arc(0,0,104.5,-2.6,-1.62),t.stroke(),t.strokeStyle='rgba(190,230,255,0.85)',t.lineWidth=1.15,t.beginPath(),t.arc(0,0,104.3,.42,1.05),t.stroke(),t.lineCap='butt',t.restore()
}
(t)
}

),Kt.rim=Xt(52,-135,86,-101,function(t){!function(t){const e=l,o=e.wax,a=e.metal||W.brass,n=o?[J(o[0]),J(U(o[0],o[1],.5)),J(o[1]),J(U(o[1],o[2],.5)),J(o[2]),J(H(o[2],.84))]:null,i=o?[J(U(o[0],[255,255,255],.4)),J(U(o[0],o[1],.55)),J(U(o[1],o[2],.4))]:null,d=o?[J(U(o[0],[255,255,255],.55)),J(U(o[0],o[1],.5)),J(o[2])]:null,c=o?[J(o[0]),J(U(o[0],o[1],.45)),J(o[1]),J(U(o[1],o[2],.35))]:null,s=L,f=4.7,h=-129.5,g=-115.1,p=6.9;let u=t.createRadialGradient(68.9,-108.7,.6,68.9,-108.7,15.5);u.addColorStop(0,'rgba(4,2,1,0.56)'),u.addColorStop(.5,'rgba(4,2,1,0.32)'),u.addColorStop(1,'rgba(4,2,1,0)'),t.save(),t.translate(68.9,-108.7),t.scale(1,.32),t.fillStyle=u,t.beginPath(),t.arc(0,0,15.5,0,r),t.fill(),t.restore(),u=t.createRadialGradient(66.2,-109.5,.8,66.2,-109.5,8.6),u.addColorStop(0,'rgba(3,2,1,0.9)'),u.addColorStop(.6,'rgba(3,2,1,0.62)'),u.addColorStop(1,'rgba(3,2,1,0)'),t.save(),t.translate(66.2,-109.5),t.scale(1,.36),t.fillStyle=u,t.beginPath(),t.arc(0,0,8.6,0,r),t.fill(),t.restore(),u=t.createLinearGradient(59.1,0,72.9,0),u.addColorStop(0,_(a.e,1)),u.addColorStop(.16,_(a.d,1)),u.addColorStop(.38,_(a.m,1)),u.addColorStop(.52,_(a.l,1)),u.addColorStop(.72,_(a.m,1)),u.addColorStop(.92,_(a.d,1)),u.addColorStop(1,_(a.e,1)),t.fillStyle=u,t.beginPath(),t.ellipse(s,-109.5,p,2.3,0,0,r),t.fill(),t.fillRect(59.1,-111,13.8,1.5),t.beginPath(),t.ellipse(s,-111,p,2.3,0,0,r),t.fill(),u=t.createLinearGradient(59.1,0,72.9,0),u.addColorStop(0,_(a.m,1)),u.addColorStop(.18,_(a.l,1)),u.addColorStop(.34,_(a.hi,1)),u.addColorStop(.58,_(a.l,1)),u.addColorStop(.84,_(a.d,1)),u.addColorStop(1,_(a.e,1)),t.fillStyle=u,t.beginPath(),t.ellipse(s,-111,6.4,2.2,0,0,r),t.fill(),t.lineWidth=.55,t.strokeStyle=_(a.e,.92),t.beginPath(),t.ellipse(s,-111,p,2.3,0,0,r),t.stroke(),t.lineCap='round',t.lineWidth=.6,t.strokeStyle='rgba(255,248,222,0.72)',t.beginPath(),t.ellipse(s,-111,p-1.1,1.65,0,3.4,5.5),t.stroke(),t.lineCap='butt',u=t.createLinearGradient(62.9,0,69.1,0),u.addColorStop(0,_(a.e,1)),u.addColorStop(.22,_(a.d,1)),u.addColorStop(.44,_(a.m,1)),u.addColorStop(.56,_(a.hi,1)),u.addColorStop(.72,_(a.l,1)),u.addColorStop(.9,_(a.d,1)),u.addColorStop(1,_(a.e,1)),t.fillStyle=u,t.beginPath(),t.moveTo(62.9,-111.4),t.bezierCurveTo(64.5,-112.2,64.7,-113.4,63,-114.5),t.lineTo(69,-114.5),t.bezierCurveTo(67.3,-113.4,67.5,-112.2,69.1,-111.4),t.closePath(),t.fill(),u=t.createRadialGradient(65.1,-113,.2,s,-112.9,3.2),u.addColorStop(0,_(a.hi,1)),u.addColorStop(.5,_(a.l,1)),u.addColorStop(1,_(a.d,1)),t.fillStyle=u,t.beginPath(),t.ellipse(s,-112.9,2.9,1.35,0,0,r),t.fill(),u=t.createLinearGradient(59.9,0,72.1,0),u.addColorStop(0,_(a.e,1)),u.addColorStop(.18,_(a.d,1)),u.addColorStop(.4,_(a.m,1)),u.addColorStop(.54,_(a.l,1)),u.addColorStop(.72,_(a.m,1)),u.addColorStop(.92,_(a.d,1)),u.addColorStop(1,_(a.e,1)),t.fillStyle=u,t.beginPath(),t.moveTo(63,-114.5),t.quadraticCurveTo(61,-115.2,59.9,-115.9),t.lineTo(72.1,-115.9),t.quadraticCurveTo(71,-115.2,69,-114.5),t.closePath(),t.fill(),u=t.createLinearGradient(59.7,0,72.3,0),u.addColorStop(0,_(a.m,1)),u.addColorStop(.2,_(a.l,1)),u.addColorStop(.36,_(a.hi,1)),u.addColorStop(.6,_(a.l,1)),u.addColorStop(.84,_(a.d,1)),u.addColorStop(1,_(a.e,1)),t.fillStyle=u,t.beginPath(),t.ellipse(s,-115.9,6.3,2.15,0,0,r),t.fill(),t.lineWidth=.55,t.strokeStyle=_(a.e,.9),t.beginPath(),t.ellipse(s,-115.9,6.3,2.15,0,0,r),t.stroke(),t.lineCap='round',t.lineWidth=.55,t.strokeStyle='rgba(255,248,222,0.68)',t.beginPath(),t.ellipse(s,-115.9,5.4,1.6,0,3.45,5.5),t.stroke(),t.lineCap='butt',t.fillStyle='rgba(16,9,5,0.78)',t.beginPath(),t.ellipse(s,-115.7,6,1.55,0,0,r),t.fill(),u=t.createLinearGradient(61.3,0,70.7,0),u.addColorStop(0,n?n[0]:'#fff7e0'),u.addColorStop(.16,n?n[1]:'#fbe8c2'),u.addColorStop(.42,n?n[2]:'#f0d09c'),u.addColorStop(.68,n?n[3]:'#d7a878'),u.addColorStop(.86,n?n[4]:'#b98a5c'),u.addColorStop(1,n?n[5]:'#96704a'),t.fillStyle=u,X(t,61.3,h,9.4,g-h+.6,2),t.fill(),u=t.createRadialGradient(s,h+2,.4,s,h+2,8.5),u.addColorStop(0,'rgba(255,240,200,0.5)'),u.addColorStop(1,'rgba(255,224,160,0)'),t.save(),X(t,61.3,h,9.4,g-h+.6,2),t.clip(),t.fillStyle=u,t.fillRect(60.3,h-1,11.4,12),u=t.createLinearGradient(67.8,0,70.7,0),u.addColorStop(0,'rgba(255,206,140,0)'),u.addColorStop(1,'rgba(255,206,140,0.3)'),t.fillStyle=u,t.fillRect(67.8,h,f,g-h+.8),t.restore();
const b=[[62.9,h+2,2.3,7.4],[65.7,-128.1,2,4.8],[68.6,-127.1,2.1,6.4],[70,h+4,1.3,3.6]];for(let e=0;e<b.length;e++){const o=b[e][0],a=b[e][1],l=b[e][2],n=b[e][3];t.fillStyle='rgba(46,24,8,0.22)',X(t,o+.45,a+.4,l,n,l/2),t.fill(),u=t.createLinearGradient(o,0,o+l,0),u.addColorStop(0,i?i[0]:'#fff8e4'),u.addColorStop(.5,i?i[1]:'#f6dcae'),u.addColorStop(1,i?i[2]:'#cf9f70'),t.fillStyle=u,X(t,o,a,l,n,l/2),t.fill();

const c=o+l/2,s=a+n-l/2;u=t.createRadialGradient(c-.2*l,s-.2*l,.2,c,s,.68*l),u.addColorStop(0,d?d[0]:'#fff9e8'),u.addColorStop(.6,d?d[1]:'#f3d6a6'),u.addColorStop(1,d?d[2]:'#c8986a'),t.fillStyle=u,t.beginPath(),t.arc(c,s,.56*l,0,r),t.fill(),t.fillStyle='rgba(255,255,255,0.5)',t.beginPath(),t.arc(c-.18*l,s-.22*l,.14*l,0,r),t.fill()
}
t.fillStyle='rgba(255,255,255,0.5)',X(t,62.3,-126.9,1.25,g-h-5.4,.6),t.fill(),u=t.createLinearGradient(0,-117.3,0,-114.5),u.addColorStop(0,'rgba(20,10,4,0)'),u.addColorStop(1,'rgba(16,8,3,0.42)'),t.fillStyle=u,t.fillRect(61.3,-117.3,9.4,2.8),u=t.createLinearGradient(61.3,0,70.7,0),u.addColorStop(0,c?c[0]:'#fffbea'),u.addColorStop(.45,c?c[1]:'#fbe8be'),u.addColorStop(.8,c?c[2]:'#e3bd88'),u.addColorStop(1,c?c[3]:'#c99a6a'),t.fillStyle=u,t.beginPath();
for(let e=0;e<12;e++){const o=e*r/12,a=.32*Math.sin(2.3*e+1.1)+.22*Math.sin(3.7*e),l=s+Math.cos(o)*(f+a),n=h+Math.sin(o)*(1.7+.32*a);e?t.lineTo(l,n):t.moveTo(l,n)
}
t.closePath(),t.fill(),t.fillStyle=o?J(U(o[1],o[2],.3)):'rgba(214,172,120,0.75)',t.save(),t.translate(66.15,-129.4),t.scale(1,.32),t.beginPath(),t.arc(0,0,3.196,0,r),t.fill(),t.restore(),t.fillStyle='rgba(255,252,236,0.8)',t.beginPath(),t.arc(63.8,-129.75,.75,0,r),t.fill(),t.fillStyle='rgba(86,52,22,0.55)',t.beginPath(),t.arc(s,-129.4,.65,0,r),t.fill();
const S=66.3,m=-132.6;t.strokeStyle='#2a1810',t.lineWidth=1.05,t.lineCap='round',t.beginPath(),t.moveTo(s,-129.3),t.quadraticCurveTo(66.1,-131.1,S,m),t.stroke(),t.strokeStyle='rgba(120,84,54,0.7)',t.lineWidth=.45,t.beginPath(),t.moveTo(65.8,-129.9),t.lineTo(66.05,-131.9),t.stroke(),t.fillStyle='rgba(255,150,60,0.55)',t.beginPath(),t.arc(S,m,.45,0,r),t.fill()
}
(t)
}
),Kt.rod=function(){const t=h/2,e=.38*h;return Xt(-50,-t-.8,50,t+.8,function(o){const a=function(){const a=-49.2,l=49.2,r=.4-t,n=t-.4,i=Math.max(.3,e-.24);o.beginPath(),o.moveTo(a+i,r),o.lineTo(l-i,r),o.arcTo(l,r,l,r+i,i),o.lineTo(l,n-i),o.arcTo(l,n,l-i,n,i),o.lineTo(a+i,n),o.arcTo(a,n,a,n-i,i),o.lineTo(a,r+i),o.arcTo(a,r,a+i,r,i),o.closePath()
}
;o.save(),a(),o.clip();
let l=o.createLinearGradient(0,-t,0,t);l.addColorStop(0,'#0a0d11'),l.addColorStop(.05,'#9fb2c8'),l.addColorStop(.11,'#e8f2ff'),l.addColorStop(.19,'#aab8c9'),l.addColorStop(.26,'#5a6472'),l.addColorStop(.38,'#3c434e'),l.addColorStop(.44,'#2c323b'),l.addColorStop(.48,'#15181e'),l.addColorStop(.54,'#2a3039'),l.addColorStop(.72,'#232830'),l.addColorStop(.86,'#161a20'),l.addColorStop(.95,'#0b0d11'),l.addColorStop(1,'#040506'),o.fillStyle=l,o.fillRect(-51,-t-1,102,h+2),l=o.createLinearGradient(-50,0,50,0),l.addColorStop(0,'rgba(200,224,255,0.14)'),l.addColorStop(.4,'rgba(200,224,255,0)'),l.addColorStop(.66,'rgba(0,0,0,0)'),l.addColorStop(1,'rgba(0,0,0,0.30)'),o.fillStyle=l,o.fillRect(-51,-t-1,102,h+2),o.lineCap='round',l=o.createLinearGradient(-49,0,49,0),l.addColorStop(0,'rgba(226,240,255,0.55)'),l.addColorStop(.07,'rgba(244,250,255,0.98)'),l.addColorStop(.5,'rgba(236,246,255,0.95)'),l.addColorStop(.93,'rgba(244,250,255,0.98)'),l.addColorStop(1,'rgba(226,240,255,0.55)'),o.strokeStyle=l;
const r=.13*h-t;o.globalAlpha=.4,o.lineWidth=Math.max(.42,.2*h),o.beginPath(),o.moveTo(-48.4,r),o.lineTo(48.4,r),o.stroke(),o.globalAlpha=1,o.lineWidth=Math.max(.3,.095*h),o.beginPath(),o.moveTo(-48.6,r),o.lineTo(48.6,r),o.stroke(),o.strokeStyle='rgba(2,3,4,0.92)',o.lineWidth=Math.max(.3,.09*h),o.beginPath(),o.moveTo(-49,t-.13*h),o.lineTo(49,t-.13*h),o.stroke(),o.lineCap='butt',l=o.createLinearGradient(-50,0,-45.4,0),l.addColorStop(0,'rgba(3,4,6,0.96)'),l.addColorStop(.5,'rgba(3,4,6,0.72)'),l.addColorStop(1,'rgba(3,4,6,0)'),o.fillStyle=l,o.fillRect(-51,-t-1,5.8,h+2),l=o.createLinearGradient(50,0,45.4,0),l.addColorStop(0,'rgba(3,4,6,0.96)'),l.addColorStop(.5,'rgba(3,4,6,0.72)'),l.addColorStop(1,'rgba(3,4,6,0)'),o.fillStyle=l,o.fillRect(45.2,-t-1,5.8,h+2),o.restore(),a(),o.lineWidth=Math.max(.32,.075*h),o.strokeStyle='rgba(4,6,9,0.9)',o.stroke()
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
,s=function(t,e,o,a,n){l.save(),l.translate(t,e),n&&l.rotate(n),l.scale(1,a/o),l.beginPath(),l.arc(0,0,o,0,r),l.fill(),l.restore()
}
,f=function(t,e,o){const a=l.createRadialGradient(t,e,3,64,68,o);return a.addColorStop(0,_(Y(i,.8),1)),a.addColorStop(.17,_(i,1)),a.addColorStop(.46,_(n,1)),a.addColorStop(.84,_(H(n,.9),1)),a.addColorStop(1,_(d,1)),a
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
;a(65.4,66.2,19.4,8.6),l.fillStyle=_(d,.88),l.fill(),a(64,64,19,8.4),l.fillStyle=_(Y(i,.62),.96),l.fill(),l.fillStyle='rgba(255,255,255,0.88)',s(44,37,15,6.2,-.6),c(86,86,3.4,.5),c(31,80,2.6,.4),l.lineCap='round',l.lineWidth=2.6,l.strokeStyle='rgba(255,255,255,0.55)',l.beginPath(),l.arc(64,64,45.5,-2.62,-1.95),l.stroke(),l.lineWidth=1.5,l.strokeStyle='rgba(255,196,110,0.45)',l.beginPath(),l.arc(64,64,44,.35,1.15),l.stroke()
}

else if(1===t){g(64,64,46),l.fillStyle=f(50,48,56),l.beginPath(),l.arc(64,64,42,0,r),l.fill(),l.lineWidth=4.2,l.strokeStyle=h(),l.beginPath(),l.arc(64,64,42,0,r),l.stroke(),l.lineWidth=2,l.strokeStyle=_(Y(i,.5),.6),l.beginPath(),l.arc(64,64,39.4,-2.5,-1.6),l.stroke(),l.lineWidth=4.6,l.strokeStyle=_(Y(i,.6),1),l.beginPath(),l.arc(64,64,32,0,r),l.stroke(),l.strokeStyle=_(Y(n,.15),1),l.lineWidth=3;
for(let t=0;t<8;t++){const e=t*Math.PI/4+.2;l.beginPath(),l.moveTo(64+8*Math.cos(e),64+8*Math.sin(e)),l.lineTo(64+28*Math.cos(e),64+28*Math.sin(e)),l.stroke()
}
l.fillStyle='rgba(255,255,255,0.93)',s(46,38,13.5,6.6,-.6),c(64,64,5.8,.85),c(82,82,3.6,.5)
}
else if(2===t){g(64,64,48);
const t=function(t){l.fillStyle=_(Y(i,.12),1),l.beginPath(),l.moveTo(64+25*t,64),l.lineTo(64+46*t,44),l.lineTo(64+43*t,64),l.lineTo(64+46*t,84),l.closePath(),l.fill(),l.lineWidth=3.2,l.strokeStyle=h(),l.stroke()
}
;t(-1),t(1);
const e=function(){l.save(),l.translate(64,64),l.scale(1,.84),l.beginPath(),l.arc(0,0,30.5,0,r),l.restore()
}
;l.fillStyle=f(52,48,42),e(),l.fill(),l.lineWidth=4.2,l.strokeStyle=h(),e(),l.stroke(),l.lineWidth=1.8,l.strokeStyle=_(Y(i,.5),.55),l.beginPath(),l.arc(64,64,26,-2.5,-1.7),l.stroke(),l.fillStyle='rgba(255,255,255,0.5)',l.beginPath(),l.moveTo(50,44),l.lineTo(58,40),l.lineTo(75,84),l.lineTo(67,88),l.closePath(),l.fill(),l.beginPath(),l.moveTo(66,40),l.lineTo(72,40),l.lineTo(88,78),l.lineTo(82,82),l.closePath(),l.fill(),l.fillStyle='rgba(255,255,255,0.92)',s(50,50,14.5,7.4,-.6),c(79,79,4.2,.55)
}
else if(3===t){g(64,64,48),l.save(),l.translate(64,65),l.rotate(-Math.PI/2),l.beginPath();
for(let t=0;t<10;t++){const e=t*Math.PI/5,o=t%2?23:44;t?l.lineTo(Math.cos(e)*o,Math.sin(e)*o):l.moveTo(Math.cos(e)*o,Math.sin(e)*o)
}
l.closePath(),l.restore(),l.fillStyle=f(52,50,52),l.fill(),l.lineWidth=4.2,l.strokeStyle=h(),l.stroke(),l.lineWidth=1.8,l.strokeStyle=_(Y(i,.55),.5),l.beginPath(),l.arc(64,64,38,-2.45,-1.75),l.stroke(),l.fillStyle='rgba(255,255,255,0.85)',s(51,46,12.5,6.4,-.6);
const t=[[58,52,4.6,'#ff5c8a'],[76,58,4.2,'#6ee7ff'],[66,70,4.6,'#8dff6a'],[50,70,3.8,'#ff9a3c'],[74,82,4.2,'#c08bff'],[58,88,4,'#ff5c8a'],[82,74,3.2,'#6ee7ff']];for(let e=0;e<t.length;e++)l.fillStyle='rgba(40,20,6,0.32)',l.beginPath(),l.arc(t[e][0]+.8,t[e][1]+1,t[e][2],0,r),l.fill(),l.fillStyle=t[e][3],l.beginPath(),l.arc(t[e][0],t[e][1],t[e][2],0,r),l.fill(),c(t[e][0]-1.2,t[e][1]-1.4,1.3,.65)
}
else{g(64,68,42),l.strokeStyle='#3fbf5e',l.lineWidth=5,l.beginPath(),l.moveTo(51,62),l.quadraticCurveTo(57,32,69,24),l.stroke(),l.beginPath(),l.moveTo(85,60),l.quadraticCurveTo(77,34,69,24),l.stroke();
const t=function(t,e,o){l.save(),l.translate(t,e),l.rotate(o),l.scale(1,.55),l.beginPath(),l.arc(0,0,15,0,r),l.restore()
}
;l.fillStyle='#63e07c',t(82,33,.45),l.fill(),l.lineWidth=3,l.strokeStyle='rgba(30,120,60,0.7)',t(82,33,.45),l.stroke();
const e=function(t,e,o){const a=l.createRadialGradient(t-.36*o,e-.4*o,.1*o,t,e,o);a.addColorStop(0,_(Y(i,.6),1)),a.addColorStop(.26,_(i,1)),a.addColorStop(.5,_(n,1)),a.addColorStop(.82,_(H(n,.86),1)),a.addColorStop(1,_(d,1)),l.fillStyle=a,l.beginPath(),l.arc(t,e,o,0,r),l.fill(),l.lineWidth=4.2,l.strokeStyle=h(),l.beginPath(),l.arc(t,e,o,0,r),l.stroke(),c(t-.34*o,e-.4*o,.32*o,.92),c(t+.32*o,e+.3*o,.13*o,.5),l.fillStyle='rgba(255,255,255,0.85)',s(t-.36*o,e-.06*o,.36*o,.17*o,-.6)
}
;e(49,85,23.5),e(85,80,19)
}
return a
}
(R.kind,R,256),Kt.halo=et(l.glow);
const t=te(i.m,i.l,i.d,i.gloss);if(Kt.gummy=t?{cv:t.cv,box:9.6}:null,1===i.flag){Kt.rainbows=[];
for(let t=0;t<12;t++){const e=Q(t/12,.95,.62),o=te(e,U(e,p,.72),H(e,.62),i.gloss);o&&Kt.rainbows.push({cv:o.cv,box:9.6})
}
}
else Kt.rainbows=null
}
function ae(){if(I=null,'undefined'==typeof document||!A)return;
const{w:t,h:e,dpr:o,cx:n,cy:i,R:d,ui:c,s:s}=A,f=document.createElement('canvas');f.width=Math.max(1,Math.round(t*o)),f.height=Math.max(1,Math.round(e*o));
const h=f.getContext('2d');if(!h)return;
h.setTransform(o,0,0,o,0,0);
const g=l,p=tt(Qt(String(a.theme)+(g.surface?'|wood-v9':'|wood-v8')));let u=h.createLinearGradient(0,0,0,e);u.addColorStop(0,_(Y(g.woodTop,.13),1)),u.addColorStop(.22,_(g.woodTop,1)),u.addColorStop(.52,_(g.woodMid,1)),u.addColorStop(.82,_(H(g.woodBot,1.05),1)),u.addColorStop(1,_(H(g.woodBot,.72),1)),h.fillStyle=u,h.fillRect(0,0,t,e);
const b=Math.max(4,Math.round(e/(150*c))),S=e/b;for(let e=0;e<b;e++){const o=e*S;h.fillStyle=e%2?'rgba(0,0,0,0.055)':'rgba(255,214,160,0.032)',h.fillRect(0,o,t,S);
const a=p();h.fillStyle=a<.5?'rgba(255,210,150,'+(.02+.04*a).toFixed(3)+')':'rgba(12,6,2,'+(.025+.05*(a-.5)).toFixed(3)+')',h.fillRect(0,o,t,S);

const l=Math.max(1.4,2.4*c);if(h.fillStyle='rgba(10,5,2,0.26)',h.fillRect(0,o,t,2.2*l),h.fillStyle='rgba(8,4,2,0.62)',h.fillRect(0,o+.45*l,t,l),h.fillStyle='rgba(255,214,160,0.11)',h.fillRect(0,o+1.75*l,t,Math.max(1,.5*l)),p()<.6){const e=t*(.1+.8*p());h.fillStyle='rgba(8,4,2,0.42)',h.fillRect(e,o,Math.max(1,1.5*c),S),h.fillStyle='rgba(255,214,160,0.08)',h.fillRect(e+Math.max(1,1.5*c),o,Math.max(1,c),S)
}
}
for(let o=0;o<14;o++){const o=p()*e,a=(3+8*p())*c,l=p()<.3;h.strokeStyle=l?_(g.grainLight,.04+.06*p()):_(g.grainDark,.08+.12*p()),h.lineWidth=.5+1.3*p(),h.lineCap='round',h.beginPath(),h.moveTo(.05*-t,o),h.bezierCurveTo(.28*t,o+(2*p()-1)*a,.64*t,o+(2*p()-1)*a,1.05*t,o+(2*p()-1)*a*.5),h.stroke()
}
const m=Math.round(80+52*c);for(let o=0;o<m;o++){const o=p()*e,a=.1*-t+p()*t*.9,l=t*(.16+.62*p()),r=(2.5+10*p())*c,n=p()<.3;h.strokeStyle=n?_(g.grainLight,.045+.075*p()):_(g.grainDark,.08+.2*p()),h.lineWidth=.5+2.4*p(),h.lineCap='round',h.beginPath(),h.moveTo(a,o),h.bezierCurveTo(a+.3*l,o+(2*p()-1)*r,a+.64*l,o+(2*p()-1)*r,a+l,o+(2*p()-1)*r*.4),h.stroke()
}
for(let o=0;o<5;o++){const o=t*(.07+.86*p()),a=e*(.08+.84*p()),l=(8+12*p())*c;h.save(),h.translate(o,a),h.scale(1,.58);
const n=h.createRadialGradient(0,0,0,0,0,1.15*l);n.addColorStop(0,_(g.grainDark,.78)),n.addColorStop(.42,_(g.grainDark,.5)),n.addColorStop(.7,_(g.grainDark,.16)),n.addColorStop(1,_(g.grainDark,0)),h.fillStyle=n,h.beginPath(),h.arc(0,0,1.15*l,0,r),h.fill();
for(let t=1;t<=5;t++)h.strokeStyle=t%2?_(g.grainDark,.34):_(g.grainLight,.16),h.lineWidth=.9+1.1*p(),h.beginPath(),h.arc(0,0,l*(.34+.3*t),0,r),h.stroke();
h.restore();
for(let t=0;t<4;t++){const e=a+(t-1.5)*l*.55+(2*p()-1)*l*.2,r=l*(3.4+2.4*p());h.strokeStyle=t%2?_(g.grainDark,.15+.1*p()):_(g.grainLight,.07+.05*p()),h.lineWidth=.8+1.4*p(),h.beginPath(),h.moveTo(o-r,e+(p()-.5)*l*.4),h.bezierCurveTo(o-.35*r,e-l*(.8+.5*p()),o+.35*r,e-l*(.8+.5*p()),o+r,e+(p()-.5)*l*.4),h.stroke()
}
}
if('gilded'===g.surface){for(let o=0;o<28;o++){const o=p()*e,a=.05*-t+p()*t*.8,l=t*(.12+.34*p()),r=(4+10*p())*c;h.strokeStyle=_(g.grainLight,.2+.26*p()),h.lineWidth=(1+1.6*p())*c,h.lineCap='round',h.beginPath(),h.moveTo(a,o),h.bezierCurveTo(a+.3*l,o+(2*p()-1)*r,a+.66*l,o+(2*p()-1)*r,a+l,o+(p()-.5)*r*.5),h.stroke()
}
for(let o=0;o<110;o++){const o=p()*t,a=p()*e;h.fillStyle=_([255,236,168],.18+.4*p()),h.beginPath(),h.arc(o,a,(.5+.9*p())*c,0,r),h.fill()
}
u=h.createRadialGradient(.5*t,.42*e,.1*Math.min(t,e),.5*t,.5*e,.7*Math.max(t,e)),u.addColorStop(0,_(g.lamp,.14)),u.addColorStop(.6,_(g.lamp,.04)),u.addColorStop(1,_(g.lamp,0)),h.fillStyle=u,h.fillRect(0,0,t,e)
}
else if('ruby'===g.surface){for(let o=0;o<260;o++){const o=p()*t,a=p()*e,l=(8+26*p())*c;h.strokeStyle=p()<.5?_([255,168,178],.05+.07*p()):_(g.grainDark,.1+.12*p()),h.lineWidth=(.6+.8*p())*c,h.beginPath(),h.moveTo(o,a),h.lineTo(o+3*(p()-.5)*c,a+l),h.stroke()
}
h.save(),h.translate(.18*t,.06*e),h.rotate(-.32),h.scale(1,.3),u=h.createRadialGradient(0,0,0,0,0,.52*Math.min(t,e)),u.addColorStop(0,_(g.lamp,.3)),u.addColorStop(.5,_(g.lamp,.1)),u.addColorStop(1,_(g.lamp,0)),h.fillStyle=u,h.beginPath(),h.arc(0,0,.52*Math.min(t,e),0,r),h.fill(),h.restore()
}
else if('jade'===g.surface)for(let o=0;o<14;o++){const o=e*(.04+.9*p()),a=.08*-t,l=t*(.7+.4*p()),r=(6+24*p())*c,n=h.createLinearGradient(a,o,a+l,o-.12*l);n.addColorStop(0,_([214,255,236],0)),n.addColorStop(.35,_([214,255,236],.07+.1*p())),n.addColorStop(.7,_([214,255,236],.02)),n.addColorStop(1,_([214,255,236],0)),h.fillStyle=n,h.save(),h.translate(a,o),h.rotate(-.07),h.fillRect(0,0,l,r),h.restore()
}
u=h.createRadialGradient(.16*t,.05*e,0,.18*t,.08*e,1*Math.max(t,e)),u.addColorStop(0,_(g.lamp,.95*g.lampA)),u.addColorStop(.34,_(g.lamp,.5*g.lampA)),u.addColorStop(.68,_(g.lamp,.16*g.lampA)),u.addColorStop(1,_(g.lamp,0)),h.fillStyle=u,h.fillRect(0,0,t,e),h.save(),h.translate(.2*t,.1*e),h.rotate(-.35),h.scale(1,.26),u=h.createRadialGradient(0,0,0,0,0,.42*Math.min(t,e)),u.addColorStop(0,_(Y(g.lamp,.35),.22)),u.addColorStop(.55,_(g.lamp,.07)),u.addColorStop(1,_(g.lamp,0)),h.fillStyle=u,h.beginPath(),h.arc(0,0,.42*Math.min(t,e),0,r),h.fill(),h.restore(),u=h.createRadialGradient(.5*t,.44*e,.28*Math.min(t,e),.5*t,.5*e,.82*Math.max(t,e)),u.addColorStop(0,'rgba(6,3,1,0)'),u.addColorStop(.62,'rgba(6,3,1,0.12)'),u.addColorStop(.86,'rgba(6,3,1,0.4)'),u.addColorStop(1,'rgba(4,2,1,0.72)'),h.fillStyle=u,h.fillRect(0,0,t,e),u=h.createLinearGradient(0,.72*e,0,e),u.addColorStop(0,'rgba(6,3,1,0)'),u.addColorStop(1,'rgba(4,2,1,0.42)'),h.fillStyle=u,h.fillRect(0,.72*e,t,.28*e),u=h.createLinearGradient(0,0,.12*t,0),u.addColorStop(0,'rgba(6,3,1,0.3)'),u.addColorStop(1,'rgba(6,3,1,0)'),h.fillStyle=u,h.fillRect(0,0,.12*t,e),u=h.createLinearGradient(t,0,.88*t,0),u.addColorStop(0,'rgba(6,3,1,0.3)'),u.addColorStop(1,'rgba(6,3,1,0)'),h.fillStyle=u,h.fillRect(.88*t,0,.12*t,e);

const y=n+L*s,C=i+-111.5*s,x=Math.max(52,.4*d);u=h.createRadialGradient(y,C,0,y,C,x),u.addColorStop(0,_(U(g.glow,[255,226,170],.35),.6*(.55+g.lampA))),u.addColorStop(.3,_(g.glow,.36*(.55+g.lampA))),u.addColorStop(.62,_(g.glow,.14*(.55+g.lampA))),u.addColorStop(1,_(g.glow,0)),h.fillStyle=u,h.beginPath(),h.arc(y,C,x,0,r),h.fill(),u=h.createRadialGradient(y,C-6*s,0,y,C-6*s,.46*x),u.addColorStop(0,_(U(g.glow,[255,240,200],.5),.48*(.55+g.lampA))),u.addColorStop(1,_(g.glow,0)),h.fillStyle=u,h.beginPath(),h.arc(y,C-6*s,.46*x,0,r),h.fill(),h.save(),h.translate(n+.1*d,i+.12*d),h.scale(1,.3),u=h.createRadialGradient(0,0,.6*d,0,0,1.36*d),u.addColorStop(0,'rgba(6,3,1,0.62)'),u.addColorStop(.55,'rgba(6,3,1,0.42)'),u.addColorStop(.82,'rgba(6,3,1,0.16)'),u.addColorStop(1,'rgba(6,3,1,0)'),h.fillStyle=u,h.beginPath(),h.arc(0,0,1.36*d,0,r),h.fill(),h.restore(),h.save(),h.translate(n+.02*d,i+.03*d),h.scale(1,.28),u=h.createRadialGradient(0,0,.78*d,0,0,1.1*d),u.addColorStop(0,'rgba(6,3,1,0)'),u.addColorStop(.66,'rgba(6,3,1,0)'),u.addColorStop(.82,'rgba(6,3,1,0.34)'),u.addColorStop(.93,'rgba(6,3,1,0.55)'),u.addColorStop(1,'rgba(6,3,1,0)'),h.fillStyle=u,h.beginPath(),h.arc(0,0,1.1*d,0,r),h.fill(),h.restore(),I=f,oe()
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
(),s=O(Math.min(t,o)/390,.8,1.3),f=o>=.95*t,h=Math.max(12,16*s),g=function(){try{if('undefined'==typeof document)return 0;
const t=document.querySelector&&document.querySelector('.hud-top')||document.getElementById&&document.getElementById('hud-pot');if(t&&t.getBoundingClientRect){const e=t.getBoundingClientRect();if(e&&e.height>4)return e.bottom
}
}
catch(t){}
return 0
}
(),p=g>0?g-l+112*s:c.top+138*s,u=g>0?g-l+9*s:c.top+12*s+11+3+O(.076*t,27,38)+10,b=f?c.bottom+136*s+24:Math.max(c.bottom,12)+18,S=Math.max(80,t-c.left-c.right-2*h),m=Math.max(80,o-p-b),y=Math.max(40,Math.min(S,m)/2);A={w:t,h:o,dpr:r,ox:a,oy:l,cx:c.left+h+S/2,cy:p+m/2,R:y,s:y/n,ui:s,ss:c,hudY:u},ae()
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
function ne(){let e=t(a.dot),o=e&&e.colors||{},r=e&&e.texture||{};const n=/rainbow/.test(a.dot)?1:/ghost/.test(a.dot)?2:0;i={m:Z(o.main)||P.m,l:Z(o.light)||P.l,d:Z(o.dark)||P.d,g:Z(o.glow)||P.g,chew:null==r.chew?P.chew:r.chew,gloss:null==r.gloss?P.gloss:r.gloss,grain:null==r.grain?P.grain:r.grain,flag:n},e=t(a.sweeper),o=e&&e.colors||{},r=e&&e.texture||{};
const d=e&&null!=x[e.shape]?x[e.shape]:0;s={kind:d,mat:d,m:Z(o.main)||Z(v[d][0]),l:Z(o.light)||Z(v[d][1]),d:Z(o.dark)||Z(v[d][2]),gloss:null==r.gloss?.8:r.gloss},e=t(a.coin),o=e&&e.colors||{};
let c=e&&null!=M[e.shape]?M[e.shape]:0;R={kind:c,m:Z(o.main)||Z(w[c][0]),l:Z(o.light)||Z(w[c][1]),d:Z(o.dark)||Z(w[c][2]),glow:Z(o.glow)||Z(w[c][1])},l=F(a.theme),e=t(a.trail),o=e&&e.colors||{},r=e&&e.texture||{};
const f=e&&null!=k[e.shape]?k[e.shape]:0;G={mode:f,m:Z(o.main)||T.m,l:Z(o.light)||T.l,g:Z(o.glow)||T.g},j=et(i.g),ot=et(R.glow),at=null,lt=-1,A&&ae(),re()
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

function se(t,e,o,a,l,n,i,d,c,s,f,h){for(let g=0;g<o;g++){const o=Math.random()*r,g=V(a,l);ce({x:t,y:e,vx:Math.cos(o)*g,vy:Math.sin(o)*g,l:V(n,i),z:V(d,c),rgb:s,d:f,k:h||0})
}
}
function fe(t,e,o,a,l,r,n,i){ct.push({x:t,y:e,r0:o,r1:a,l:l,m:l,rgb:r,w:n,d:i||0})
}
function he(t,e){t>=(ht>0?st*Math.pow(Math.max(0,1-ft/ht),2):0)&&(st=t,ft=0,ht=e)
}
function ge(t){return 1===i.flag?Q(.14*t%1,.95,.62):i.m
}
function pe(t,e,o){const a=e.player||{},l=Number.isFinite(t.x)?t.x:Number(a.x)||0,r=Number.isFinite(t.y)?t.y:Number(a.y)||0,n=t.type;if(ge(o),'coin'===n){fe(l,r,2.4,16,.38,R.glow,1.9),fe(l,r,1.4,9,.26,p,1.1,.03),se(l,r,10,16,62,.24,.5,1.1,2.4,Y(R.m,.1),.9,1),se(l,r,5,10,36,.26,.5,1,2,p,.9,1);
const t=Math.max(Number(e.pot)||0,0),o=t>0?Math.min(64,Math.ceil(64*Math.pow(Math.min(1,t/200),.9))):Math.min(64,It.length+1),a=Math.max(0,o-It.length);for(let t=0;t<a;t++){const e=It.length,o=Me(e);It.push({set:!1,rot:.5*V(-1,1)}),Et.push({sx:l,sy:r,tx:o.x,ty:o.y,age:0,dl:.03+.05*Math.min(t,6),dur:V(.26,.36),slot:e})
}
pt=1,bt=1,Tt=1
}
else if('bank'===n){he(8,.32),se(l,r,16,20,78,.32,.7,1.2,2.6,E,.9,1),se(l,r,8,12,46,.3,.6,1,2.2,Y(E,.5),.9,1),fe(l,r,4,26,.36,E,1.2);
const t=function(){if(A&&'undefined'!=typeof document)try{const t=document.getElementById&&document.getElementById('hud-score')||document.querySelector&&document.querySelector('.hud-cell--left');if(t&&t.getBoundingClientRect){const e=t.getBoundingClientRect();if(e&&e.width>0&&e.height>4)return{x:(e.left+.5*e.width-A.ox-A.cx)/A.s,y:(e.top+.5*e.height-A.oy-A.cy)/A.s}
}
}
catch(t){}
return A?{x:.7*-A.R/A.s,y:-(A.R+26*A.ui)/A.s}:{x:-60,y:-110}
}
(),e=It.length,o=Math.min(e,10);for(let a=0;a<o;a++){const l=Me(Math.floor(a*(e-1)/Math.max(1,o-1))),r=t.x+V(-3,3),n=t.y+V(-2.6,2.6),i=r-l.x,d=n-l.y,c=Math.hypot(i,d)||1;let s=-d/c,f=i/c;f>0&&(s=-s,f=-f);
const h=.16*c;ce({x:l.x,y:l.y,vx:0,vy:0,l:1,m:1,z:V(1.7,2.2),rgb:[255,214,94],d:.95,k:5,sx:l.x,sy:l.y,tx:r,ty:n,bx:(l.x+r)/2+s*h,by:(l.y+n)/2+f*h,dl:.03*a,dur:V(.42,.58),age:0})
}
It.length=0,Et.length=0,ut=1,pt=0
}
else if('tierup'===n)At=1,fe(0,0,8,98,.62,E,1.8),fe(0,0,4,68,.5,Y(E,.4),1,.08),se(0,-100,10,14,46,.3,.6,1,2.2,E,.9,1),ut=1;
else if('bounce'===n){vt=1;
let t=l,e=r;const o=Math.hypot(l,r);o>1&&(t=98*l/o,e=98*r/o);
for(let o=0;o<6;o++){const a=Math.atan2(e,t)+Math.PI+V(-.7,.7),l=V(6,22);ce({x:t,y:e,vx:Math.cos(a)*l,vy:Math.sin(a)*l-6,l:V(.4,.68),z:V(2.2,3.6),rgb:o%2?[214,202,190]:[176,162,150],d:.9,k:7})
}
fe(t,e,3,14,.24,[236,226,210],1.1),bt=1
}
else if('grace'===n){let e=Number(t.ms);(!Number.isFinite(e)||e<=0)&&(e=1400),Gt=O(e>25?e/1e3:e,.2,12),Wt=Gt,Ft=Math.min(.24,.45*Gt),Nt=l,Bt=r
}
else if('hit'===n)he(15,.25),Wt=0,Ft=0,vt=0,se(l,r,24,18,92,.12,.25,1.2,3,g,.9,1),se(l,r,9,10,56,.1,.24,1,2.2,p,.9,1),fe(l,r,5,42,.25,g,1.8),gt=.8,Pe(!1);
else if('fuseout'===n){he(8,.22),gt=Math.max(gt,.55),Dt=1;
for(let t=0;t<10;t++)ce({x:66.3+V(-1,1),y:-132.6+V(-1.5,1.5),vx:V(-5,9),vy:V(-20,-8),l:V(.7,1.3),z:V(3,5.2),rgb:t%2?[232,222,210]:[186,174,162],d:.96,k:7});
Pe(!0)
}
}
function ue(t,e,o,a){t.beginPath(),function(t,e,o,a){const l=Math.max(.2,o-e),r=Math.min(a/2,l/2),n=-a/2;t.moveTo(e+r,n),t.lineTo(e+l-r,n),t.arcTo(e+l,n,e+l,n+r,r),t.lineTo(e+l,n+a-r),t.arcTo(e+l,n+a,e+l-r,n+a,r),t.lineTo(e+r,n+a),t.arcTo(e,n+a,e,n+a-r,r),t.lineTo(e,n+r),t.arcTo(e,n,e+r,n,r),t.closePath()
}
(t,e,o,a)
}
function be(t,e,o,a,l,r,n){const i=o-d,c=a+d;if(c-i>.6)if(Kt.rod)!function(t,e,o){const a=Kt.rod;if(!a)return;
const l=o-e;if(!(l>.2))return;
const r=a.cv.width,n=a.cv.height,i=a.h,d=a.ppu||Kt.ppu,c=Math.min(l/2,.62*h);if(l<=2*c+.2)return void t.drawImage(a.cv,0,0,r,n,e,-i/2,l,i);
const s=Math.max(1,Math.round(c*d)),f=l-2*c;t.drawImage(a.cv,0,0,s,n,e,-i/2,c,i),t.drawImage(a.cv,s,0,Math.max(1,r-2*s),n,e+c,-i/2,f,i),t.drawImage(a.cv,r-s,0,s,n,o-c,-i/2,c,i)
}
(t,i,c);
else{const e=t.createLinearGradient(0,-h/2,0,h/2);e.addColorStop(0,'#0a0d11'),e.addColorStop(.1,'#e8f2ff'),e.addColorStop(.26,'#5a6472'),e.addColorStop(.46,'#2a3039'),e.addColorStop(.84,'#161a20'),e.addColorStop(1,'#050607'),t.fillStyle=e,ue(t,i,c,h),t.fill(),t.strokeStyle='rgba(4,6,9,0.9)',t.lineWidth=Math.max(.3,.07*h),ue(t,i,c,h),t.stroke()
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

function ye(t){if(Kt.glass&&t.drawImage(Kt.glass.cv,-110.5,-110.5,221,221),At>0){const e=At*At;t.save(),t.strokeStyle=_(E,.6*e),t.lineWidth=6,t.beginPath(),t.arc(0,0,101.8,0,r),t.stroke(),t.strokeStyle=_(Y(E,.5),.7*e),t.lineWidth=1.8,t.beginPath(),t.arc(0,0,101.8,0,r),t.stroke(),t.restore()
}
}
function Ce(t){Kt.rim&&t.drawImage(Kt.rim.cv,52,-135,34,34)
}
function xe(t,e,o,a,l){if(a){t.save();
const o=t.createLinearGradient(0,-132.6,0,-159.8);o.addColorStop(0,'rgba(232,224,214,0.75)'),o.addColorStop(.55,'rgba(214,206,196,0.4)'),o.addColorStop(1,'rgba(210,202,192,0)'),t.strokeStyle=o,t.lineWidth=1.15,t.lineCap='round',t.beginPath();
for(let o=0;o<=16;o++){const a=o/16,l=-132.6-27*a,r=66.3+Math.sin(1.6*e+5*a-.4)*(.35+2.9*a)+.7*a*Math.sin(2.7*e-2.2*a);o?t.lineTo(r,l):t.moveTo(r,l)
}
return t.stroke(),t.fillStyle='rgba(255,120,36,'+(.34+.2*Math.sin(5*e)).toFixed(3)+')',t.beginPath(),t.arc(66.3,-132.2,.85,0,r),t.fill(),t.fillStyle='rgba(120,104,92,0.5)',t.beginPath(),t.arc(66.3,-132.6,.55,0,r),t.fill(),void t.restore()
}
const n=R.flame||{top:[255,182,69],topD:[224,96,26],mid:[255,138,42],midD:[204,72,20],deep:[244,89,28],deepD:[172,42,18],inn:[255,232,140],innD:[255,170,74]},i=R.flame?U(R.glow,[255,255,255],.25):[255,176,86],d=R.flame?R.glow:[255,150,60],c=66.3,s=-132.6,f=O(o,0,1),h=O(1-f,0,1),g=O(l>0?1-l/2:(.25-f)/.25,0,1),p=(.3+.7*Math.pow(f,.8))*(1-.16*g),u=.42+.58*f,b=O((.34-f)/.34,0,1),S=.5+.5*Math.sin(12.7*e+1.4*Math.sin(5.3*e)),m=.5+.5*Math.sin(29*e+2.4*Math.sin(7.1*e)),y=11.2*p*(.86+.14*S)*(1-.38*g*m*m),C=(.14*Math.sin(6.4*e)+.36*b*Math.sin(14.7*e)+g*(.6*Math.sin(22.3*e)+.4*Math.sin(33.1*e+1.3)))*p,x=3.3*p*(.92+.08*S)*(1-.22*g*m);if(Kt.halo){const e=15*p+7;t.save(),t.globalAlpha=O(.26+.42*f+.06*S,0,.9),t.drawImage(Kt.halo,c-e,s-.42*y-e,2*e,2*e),t.restore()
}
const M=t.createRadialGradient(c,s-.42*y,0,c,s-.42*y,19*p+4);M.addColorStop(0,_(i,.08+.18*f+.05*S*f)),M.addColorStop(.5,_(d,.04+.08*f)),M.addColorStop(1,_(d,0)),t.fillStyle=M,t.beginPath(),t.arc(c,s-.42*y,19*p+4,0,r),t.fill(),t.save(),t.translate(c,s),t.fillStyle='rgba(130,180,255,'+(.2+.35*u).toFixed(3)+')',t.save(),t.scale(1,.6),t.beginPath(),t.arc(0,-.9,.52*x,0,r),t.fill(),t.restore();
const k=5.2*C,P=-y;t.beginPath(),t.moveTo(k,P),t.bezierCurveTo(.95*x+2.2*C,.6*-y,1.12*x,.26*-y,.52*x,.07*-y),t.quadraticCurveTo(0,1.6,.52*-x,.07*-y),t.bezierCurveTo(1.12*-x,.26*-y,.95*-x+2.2*C,.6*-y,k,P),t.closePath();
const v=t.createLinearGradient(0,0,0,P);if(v.addColorStop(0,_(U(n.top,n.topD,h),u)),v.addColorStop(.55,_(U(n.mid,n.midD,h),u)),v.addColorStop(1,_(U(n.deep,n.deepD,h),u)),t.fillStyle=v,t.fill(),t.beginPath(),t.moveTo(.5*k,.56*P),t.bezierCurveTo(.55*x,.34*-y,.62*x,.16*-y,.3*x,.05*-y),t.quadraticCurveTo(0,1,.3*-x,.05*-y),t.bezierCurveTo(.62*-x,.16*-y,.55*-x,.34*-y,.5*k,.56*P),t.closePath(),t.fillStyle=_(U(n.inn,n.innD,h),.96*(.5+.5*f)),t.fill(),t.fillStyle=_(R.flame?U([255,252,236],n.top,.35):[255,250,220],.32+.58*f),t.save(),t.scale(1,.8),t.beginPath(),t.arc(0,.16*-y,.28*x,0,r),t.fill(),t.restore(),t.fillStyle='rgba(255,255,246,'+(.3+.5*f).toFixed(3)+')',t.save(),t.scale(1,.9),t.beginPath(),t.arc(-.06*x,.28*-y,.13*x,0,r),t.fill(),t.restore(),g>.01){const o=-y-2;for(let a=0;a<3;a++){const l=(e*(.62+.14*a)+.37*a)%1,n=1.4*C+2.6*Math.sin(5*e+2.1*a)*l+l*l*2.6,i=o-l*(12+4*a),d=1+2.5*l,c=Math.min(.4,g*l*(1-l)*1.9);c<=.008||(t.fillStyle='rgba(216,206,194,'+c.toFixed(3)+')',t.beginPath(),t.arc(n,i,d,0,r),t.fill())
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
function Pe(t,e){if(zt)return;
const o=[];for(let t=0;t<It.length;t++){const e=Me(t);o.push({x:e.x,y:e.y,vx:0,vy:0,rot:V(-1,1),vr:0,rel:.1+V(0,.42),on:!1,rest:!1,z:V(.88,1.06)})
}
if(zt={t:0,coins:o,wasFuse:!!t,tip:0,done:!1},It.length=0,Et.length=0,Ot=0,We(),!jt&&'function'==typeof setTimeout&&'undefined'!=typeof document)try{jt=setTimeout(Ae,230)
}
catch(t){jt=0
}
}
function ve(t){const e=y,o=-e.x,a=-92-e.y,l=Math.cos(t),r=Math.sin(t);return{x:e.x+o*l-a*r,y:e.y+o*r+a*l}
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
const t=ve(l);a.x=t.x+V(-5,5),a.y=t.y+V(-5,5),a.vx=V(-95,60),a.vy=V(-150,-30),a.vr=V(-9,9)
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
function Le(t){if(qt=0,!(zt&&_t&&A&&Ge()))return void Fe();
const e=Number.isFinite(t)?t:0,o=Vt?O((e-Vt)/1e3,0,.05):.016;Vt=e,zt.done||(rt+=o,function(t,e){if(!(Yt&&Jt&&A&&zt&&I))return;
const{w:o,h:a,dpr:l,cx:r,cy:n,s:i}=A;Yt.setTransform(l,0,0,l,0,0),Yt.globalAlpha=1,Yt.globalCompositeOperation='source-over',Yt.shadowBlur=0,Yt.clearRect(0,0,o,a),Yt.drawImage(I,0,0,o,a),Yt.save(),Yt.translate(r,n),Yt.scale(i,i),we(t),Te(Yt,e),Re(Yt),Yt.restore()
}
(o,rt)),'function'==typeof requestAnimationFrame?qt=requestAnimationFrame(Le):Fe()
}
function Fe(){if(qt&&'function'==typeof cancelAnimationFrame)try{cancelAnimationFrame(qt)
}
catch(t){}
if(qt=0,Ht=!1,jt){try{clearTimeout(jt)
}
catch(t){}
jt=0
}
We()
}
function Ne(t){let e=Number(t.dir&&t.dir.x),o=Number(t.dir&&t.dir.y);if(!Number.isFinite(e)||!Number.isFinite(o)||0===e&&0===o){const a=Number(t.angle);Number.isFinite(a)&&0!==a?(e=Math.cos(a),o=Math.sin(a)):(e=1,o=0)
}
const a=Math.hypot(e,o)||1;return{x:e/a,y:o/a}
}
function Be(t,e,o,a){const n=e.player;if(!n||!Number.isFinite(n.x)||!Number.isFinite(n.y))return;
const d=Ne(n),s=Math.atan2(d.y,d.x);null===Ct&&(Ct=s,kt=!1);
let f=s-Ct;for(;f>Math.PI;)f-=r;
for(;f<-Math.PI;)f+=r;
Ct+=f*Math.min(1,20*a);
let h=0;if(kt&&'playing'===e.status){const t=O(d.x*xt+d.y*Mt,-1,1);h=Math.abs(Math.atan2(xt*d.y-Mt*d.x,t));
const e=Math.hypot(Number(n.x)||0,Number(n.y)||0);t<.25&&e>93&&vt<.2&&(vt=1)
}
xt=d.x,Mt=d.y,kt=!0,h/=Math.max(.02,9*a),Pt=Math.max(O(h,0,1),Math.max(0,Pt-5*a)),vt=Math.max(0,vt-4.4*a);
const g=vt*Math.cos(15*(1-vt)),p='ready'===e.status?2.2:1,u=(.045*Math.sin(5.2*o)+.025*Math.sin(3.3*o+1))*p*(.35+.65*O(i.chew,0,1)),b=i.flag,S=ge(o),m=i.d,y=2===b,C=c*(Kt.dotSc||1),x=O(1-.2*Pt-.36*g+.5*u,.55,1.5),M=O(1+.24*Pt+.32*g-.45*u,.55,1.5),k=(l.shade,1===b?q:j),P=2.35*C*(1+.06*Math.sin(6.5*o))*(p>1?1.08:1);if(k&&(t.globalAlpha=y?.28:.5,t.drawImage(k,n.x-P,n.y-P,2*P,2*P),t.globalAlpha=1),'playing'!==e.status||y)'playing'!==e.status&&(Rt.length=0);
else{const e=Rt.length?Rt[Rt.length-1]:null;for((!e||Math.hypot(n.x-e.x,n.y-e.y)>.55)&&(Rt.push({x:n.x,y:n.y}),Rt.length>10&&Rt.shift());Rt.length>1&&Math.hypot(n.x-Rt[0].x,n.y-Rt[0].y)>2.6*C;)Rt.shift();
for(let e=0;e<Rt.length;e++){const o=Rt[e],a=(e+1)/Rt.length;t.globalAlpha=.2*Math.pow(a,1.5),t.fillStyle=_(U(S,i.l,.35),1),t.beginPath(),t.arc(o.x,o.y,C*(.4+.5*a),0,r),t.fill()
}
t.globalAlpha=1
}
t.fillStyle='rgba(6,3,1,0.42)',t.save(),t.translate(n.x+.1*C,n.y+.42*C),t.scale(1,.5),t.beginPath(),t.arc(0,0,1*C,0,r),t.fill(),t.restore(),t.save(),y&&(t.globalAlpha=.84),t.translate(n.x,n.y),t.rotate(Ct),t.scale(x,M);

let v=Kt.gummy;if(1===b&&Kt.rainbows&&Kt.rainbows.length&&(v=Kt.rainbows[Math.floor((.14*o%1+1)%1*Kt.rainbows.length)%Kt.rainbows.length]),v){const e=v.box*(Kt.dotSc||1);t.drawImage(v.cv,-e,-e,2*e,2*e)
}
else{t.fillStyle=_(U(m,[28,14,8],.12),.96),t.beginPath(),t.arc(0,0,C+1.25,0,r),t.fill(),t.lineWidth=.5,t.strokeStyle='rgba(18,9,4,0.6)',t.beginPath(),t.arc(0,0,C+1.5,0,r),t.stroke();
const e=t.createRadialGradient(.34*-C,.4*-C,.04*C,0,0,1.06*C);e.addColorStop(0,'#ffffff'),e.addColorStop(.14,_(U(S,i.l,.8),1)),e.addColorStop(.46,_(U(S,i.l,.18),1)),e.addColorStop(.8,_(S,1)),e.addColorStop(.93,_(m,1)),e.addColorStop(1,_(H(m,.8),1)),t.fillStyle=e,t.beginPath(),t.arc(0,0,C,0,r),t.fill()
}
const w=.02*-C,T=.44*C,R=.4*C,W=.43*C;for(let e=-1;e<=1;e+=2)t.fillStyle='rgba(34,16,10,0.97)',t.save(),t.translate(w,e*T),t.scale(1,W/R),t.beginPath(),t.arc(0,0,R,0,r),t.fill(),t.restore(),t.fillStyle='rgba(255,255,255,0.97)',t.beginPath(),t.arc(w-.3*R,e*T-.34*W,.46*R,0,r),t.fill(),t.fillStyle='rgba(255,255,255,0.74)',t.beginPath(),t.arc(w+.36*R,e*T+.32*W,.2*R,0,r),t.fill();
const G=O(.16+.84*wt+.22*Tt,0,1.18),A=.68*C,L=C*(.15+.09*G),F=C*(.055+.33*G);t.save(),t.translate(A,0),t.fillStyle='rgba(30,12,8,0.97)',t.save(),t.scale(1,F/L),t.beginPath(),t.arc(0,0,L,0,r),t.restore(),t.fill(),G>.42&&(t.fillStyle='rgba(224,86,106,0.92)',t.save(),t.translate(.1,.42*F),t.scale(1,.62),t.beginPath(),t.arc(0,0,.62*L,0,r),t.restore(),t.fill(),t.strokeStyle=_(Y(i.l,.4),.5),t.lineWidth=.45,t.lineCap='round',t.beginPath(),t.arc(0,0,L,.5,1.3),t.stroke()),t.restore(),t.restore(),function(t,e,o){const a=Y(E,.55),n=Y(E,.82);if(Ft>0){const e=O(Ft/.24,0,1),o=e*e,a=c+2.5+15*(1-e);t.save();
const l=t.createRadialGradient(Nt,Bt,0,Nt,Bt,a);l.addColorStop(0,'rgba(255,252,244,'+(.8*o).toFixed(3)+')'),l.addColorStop(.55,_(n,(.45*o).toFixed(3))),l.addColorStop(1,_(n,0)),t.fillStyle=l,t.beginPath(),t.arc(Nt,Bt,a,0,r),t.fill(),t.strokeStyle='rgba(255,252,244,'+(.9*e).toFixed(3)+')',t.lineWidth=1.2+1.4*e,t.beginPath(),t.arc(Nt,Bt,c+1.6+8*(1-e),0,r),t.stroke(),t.restore()
}
if(Wt<=0)return;
const i=O(Wt/Gt,0,1),d=O((1-i)/.06,0,1)*O((i-.03)/.24,0,1);if(d<=.01)return;
const s=c,f=s+4.4+.35*Math.sin(7*o);t.save(),t.translate(e.x,e.y);
const h=t.createRadialGradient(0,0,.55*s,0,0,1.06*f);h.addColorStop(0,_(n,(.08*d).toFixed(3))),h.addColorStop(.78,_(n,(.28*d).toFixed(3))),h.addColorStop(.94,_(Y(E,.75),(.55*d).toFixed(3))),h.addColorStop(1,_(n,0)),t.fillStyle=h,t.beginPath(),t.arc(0,0,1.06*f,0,r),t.fill(),t.strokeStyle=_(l.shade,(.2*d).toFixed(3)),t.lineWidth=6.4,t.beginPath(),t.arc(0,0,f,0,r),t.stroke(),t.strokeStyle=_(a,.92*d+.04),t.lineWidth=2.6,t.beginPath(),t.arc(0,0,f,0,r),t.stroke(),t.strokeStyle='rgba(255,252,244,'+(.95*d+.03).toFixed(3)+')',t.lineWidth=1,t.beginPath(),t.arc(0,0,f,0,r),t.stroke(),t.strokeStyle='rgba(255,255,255,'+(.9*d).toFixed(3)+')',t.lineWidth=.9,t.lineCap='round',t.beginPath(),t.arc(0,0,.74*f,-2.55,-1.65),t.stroke(),t.beginPath(),t.arc(0,0,.74*f,-1.42,-1.22),t.stroke(),t.fillStyle='rgba(255,255,255,'+(.7*d).toFixed(3)+')',t.beginPath(),t.arc(.48*-f,.56*-f,.8,0,r),t.fill(),t.restore()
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
(),d=n.left+18*l,c=a-n.right-18*l,s=(d+c)/2,f='rgba(255,236,208,0.95)',h='rgba(255,226,192,0.8)';t.save(),'over'===e.status&&(t.globalAlpha=.45);
let g=A.hudY;if(!i){const o=n.top+10*l,a=Math.round(11*l),r=Math.round(26*l),i=Math.round(1.35*r);t.textBaseline='top',t.font='800 '+a+'px '+u,t.fillStyle=h,t.textAlign='left',t.fillText('SCORE',d,o),t.textAlign='center',t.fillText('POT',s,o),t.textAlign='right',t.fillText('TIER',c,o);
const p=o+a+5*l;t.save(),t.translate(d,p+r/2),t.scale(1+.14*ut,1+.14*ut),t.textAlign='left',t.textBaseline='middle',t.font='900 '+r+'px '+u,t.fillStyle=f,t.fillText(String(Math.round(mt)),0,0),t.restore(),t.save(),t.translate(s,p+i/2),t.scale(1+.16*pt,1+.16*pt),t.textAlign='center',t.textBaseline='middle',t.font='900 '+i+'px '+u,t.fillStyle=_(Y(E,.35),yt<.5?.6:1),t.fillText(String(Math.round(yt)),0,0),t.restore(),t.textAlign='right',t.textBaseline='middle',t.font='900 '+r+'px '+u,t.fillStyle=_(Y(E,.35),1),t.fillText(String(Math.max(0,Math.floor(Number(e.tier)||0))),c,p+r/2),g=p+i+8*l
}
const p=Math.max(0,Number(e.fuse)||0),b=O(p/Math.max(.001,Number(e.fuseMax)||8),0,1),S=b<=.3,m=S?[234,72,62]:!S&&b<=.55?[255,164,60]:E,y=S?.72+.28*Math.sin(14*o):1,C=Math.min(c-d,430*l),x=s-C/2,M=Math.max(14,Math.round(16*l));X(t,x,g,C,M,M/2),t.fillStyle='rgba(255,246,230,0.92)',t.fill(),t.lineWidth=1.8,t.strokeStyle=S?_(m,.8):'rgba(48,26,10,0.55)',t.stroke(),t.save(),X(t,x,g,C,M,M/2),t.clip(),t.fillStyle='rgba(80,44,18,0.16)',X(t,x+2,g+1.2,C-4,.34*M,.17*M),t.fill(),t.restore();
const k=C*b;if(k>.5*M){t.save(),X(t,x,g,C,M,M/2),t.clip();
const e=S?1.2*Math.sin(47*o)*l:0,a=t.createLinearGradient(x,0,x+C,0);a.addColorStop(O(b-.45,0,1),_(m,.72)),a.addColorStop(b,_(Y(m,.22),1)),t.globalAlpha=y,t.fillStyle=a,X(t,x+e,g,Math.max(M,k),M,M/2),t.fill(),t.globalAlpha=1,t.fillStyle='rgba(255,255,255,0.5)',X(t,x+e+3*l,g+2*l,Math.max(0,k-6*l),.28*M,.14*M),t.fill(),t.restore(),t.fillStyle='rgba(255,255,255,0.92)',t.beginPath(),t.arc(x+k,g+M/2,M*(.42+.16*bt),0,r),t.fill(),t.fillStyle=_(m,.95*y),t.beginPath(),t.arc(x+k,g+M/2,Math.max(2,.27*M),0,r),t.fill()
}
const P=Math.max(11,Math.round(11.5*l)),v=g+M+7*l+P/2;t.textAlign='left',t.textBaseline='middle',t.font='900 '+P+'px '+u,t.fillStyle=S?_([255,132,110],.78+.22*y):h,t.fillText('FUSE',x,v),t.textAlign='right',t.font='900 '+Math.round(1.1*P)+'px '+u,t.fillStyle=S?_([255,150,124],.88+.12*y):f,t.fillText(p.toFixed(1)+'s',x+C,v),t.restore()
}
function ze(t,e,a,l,i){const{w:c,h:h,dpr:g,cx:p,cy:u,s:S}=A;o.setTransform(g,0,0,g,0,0),o.globalAlpha=1,o.globalCompositeOperation='source-over',o.shadowBlur=0,o.shadowColor='transparent',I?o.drawImage(I,0,0,c,h):(o.fillStyle='#2f180b',o.fillRect(0,0,c,h));
let m=0,y=0;if(ht>0){const t=1-ft/ht,e=st*t*t,o=Math.random()*r;m=Math.cos(o)*e,y=Math.sin(o)*e
}
const C=String(t.status||''),x=Number(t.fuseMax)>0?O((Number(t.fuse)||0)/Number(t.fuseMax),0,1):1;if(o.save(),o.translate(p+m,u+y),o.scale(S,S),zt&&'over'===C?function(t,e,o){we(e),Te(t,o),Re(t)
}
(o,e,a):(me(o),function(t,e){t.save(),t.beginPath(),t.arc(0,0,98.6,0,r),t.clip();
for(let e=It.length-1;e>=0;e--){const o=It[e];if(!o.set)continue;
const a=Me(e),l=b*(.95+7*e%5/4*.1);ke(t,a.x,a.y,o.rot,l,1)
}
t.restore();
for(let o=Et.length-1;o>=0;o--){const a=Et[o];if(a.age+=e,a.age<a.dl)continue;
const l=O((a.age-a.dl)/a.dur,0,1),r=l*l*(3-2*l),n=(a.sx+a.tx)/2,i=Math.min(a.sy,a.ty)-16,d=1-r,c=d*d*a.sx+2*d*r*n+r*r*a.tx,s=d*d*a.sy+2*d*r*i+r*r*a.ty;l>=1?(It[a.slot]&&(It[a.slot].set=!0),se(a.tx,a.ty,2,4,16,.12,.24,.8,1.4,[255,236,170],.9,1),pt=Math.max(pt,.8),Et.splice(o,1)):ke(t,c,s,9*a.age,b*(1+.25*Math.sin(Math.PI*l)),.96)
}
}
(o,e),Se(o),function(t,e){if(e&&e.length){s.kind;
for(let o=0;o<e.length;o++){const a=e[o];if(!a)continue;
let l=O(Number.isFinite(a.gapStart)?a.gapStart:0,0,n),r=O(Number.isFinite(a.gapEnd)?a.gapEnd:n,0,n);if(r<l){const t=l;l=r,r=t
}
const i=Number(a.angle)||0;r-l>.6&&(ee(t,i,l-d,r+d),t.save(),t.rotate(i),be(t,0,l,r),t.restore())
}
}
}
(o,t.hazards),function(t,e,o,a){const l=e.coins;if(!l||!l.length)return;
const n=Kt.coin&&Kt.coin.cv?Kt.coin.cv:null,i=R.m;for(let e=0;e<l.length;e++){const d=l[e];if(!d||!Number.isFinite(d.x)||!Number.isFinite(d.y))continue;
const c=o-(Number(d.born)||0),s=4-c;if(c<-.05||s<=-.05)continue;
let h=1,g=1;if(c<.22){const t=O(c/.22,0,1);h=.6+.4*$(t),g=Math.min(1,1.8*t)
}
if(s<.9){const t=O(s/.9,0,1);h*=.55+.45*t,g*=.3+.7*t
}

const p=1+.035*Math.sin(5*a+1.9*e),u=.3*Math.sin(2.5*a+1.7*e),b=f*h*p,S=.66*b,m=d.x,y=d.y+u;ot&&(t.globalAlpha=.4*g,t.drawImage(ot,m-S,y-S,2*S,2*S)),t.globalAlpha=1,t.fillStyle='rgba(6,3,1,'+(.4*g).toFixed(3)+')',t.save(),t.translate(d.x+.04*f,d.y+.34*f+.25*u),t.scale(1,.34),t.beginPath(),t.arc(0,0,.3*f*h,0,r),t.fill(),t.restore(),t.globalAlpha=g,t.save(),t.translate(m,y),t.rotate(.24*Math.sin(2.2*a+1.7*e)),t.scale(1-.1*Math.abs(Math.sin(3*a+e)),1),n?t.drawImage(n,-b/2,-b/2,b,b):(t.fillStyle=_(i,g),t.beginPath(),t.arc(0,0,.3*f,0,r),t.fill()),t.restore(),t.globalAlpha=1
}
}
(o,t,l,a),function(t,e){const o=G.mode;if(!o||'playing'!==e.status)return;
const a=e.player||{};if(!Number.isFinite(a.x)||!Number.isFinite(a.y))return;
const l=a.x,n=a.y,i=Ne(a);if(St+=t,1===o)for(;St>=.05;){St-=.05;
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
(e,t),Be(o,t,a,e),Ie(o),ye(o),Ce(o),xe(o,a,x,Dt>0,Math.max(0,Number(t.fuse)||0))),o.restore(),Lt>0){const t=Lt*(.55+.45*Math.sin(9*rt));if(t>.01){const e=o.createRadialGradient(c/2,h/2,.4*Math.min(c,h),c/2,h/2,.76*Math.max(c,h));e.addColorStop(0,'rgba(236,76,64,0)'),e.addColorStop(1,'rgba(236,76,64,'+(.14*t).toFixed(3)+')'),o.fillStyle=e,o.fillRect(0,0,c,h)
}
}
gt>.01&&(o.fillStyle='rgba(232,62,60,'+(.24*gt).toFixed(3)+')',o.fillRect(0,0,c,h)),i||De(o,t,a)
}
return ne(),{resize:le,draw:function(t,e,o){if(!t)return;
if(e=O(Number(e)||0,0,.05),A||le(),I||ae(),!A)return;
rt+=e;
const a=rt,l=Number(t.timeSec)||0;B.status=String(t.status||''),B.fuse=Math.max(0,Number(t.fuse)||0),B.fuseMax=Math.max(.001,Number(t.fuseMax)||8),B.t=l;
const r=Math.max(0,Math.floor(Number(t.tier)||0));D=r,r!==z&&(z=r,re());
const n=String(t.status||'');if((!it||l+.25<nt||'over'!==n&&zt)&&function(t){it=!0,dt.length=0,ct.length=0,gt=pt=ut=bt=0,ht=st=ft=0,St=0,Pt=0,vt=0,Ct=null,kt=!1,Rt.length=0,Wt=0,Gt=0,At=0,Ft=0,mt=Number(t.score)||0,yt=Number(t.pot)||0,'over'!==String(t.status||'')&&(It.length=0,Et.length=0,Tt=0,wt=0,Dt=0,zt=null,Fe())
}
(t),nt=l,Array.isArray(o))for(let e=0;e<o.length;e++)o[e]&&o[e].type&&pe(o[e],t,a);
ht>0&&(ft+=e,ft>=ht&&(ht=0,st=0)),gt>0&&(gt=Math.max(0,gt-3.5*e)),Ft>0&&(Ft=Math.max(0,Ft-e)),pt>0&&(pt=Math.max(0,pt-4.5*e)),ut>0&&(ut=Math.max(0,ut-3.5*e)),bt>0&&(bt=Math.max(0,bt-5*e)),Wt>0&&(Wt=Math.max(0,Wt-e)),At>0&&(At=Math.max(0,At-3.4*e)),Tt>0&&(Tt=Math.max(0,Tt-3.2*e));
const i=O((Number(t.pot)||0)/150,0,1);wt+=(i-wt)*Math.min(1,6*e);
const d=Number(t.score)||0,c=Number(t.pot)||0;mt+=(d-mt)*Math.min(1,12*e),yt+=(c-yt)*Math.min(1,14*e),Math.abs(d-mt)<.4&&(mt=d),Math.abs(c-yt)<.4&&(yt=c);
for(let t=dt.length-1;t>=0;t--){const o=dt[t];if(5===o.k){if(o.age+=e,o.age<=o.dl){o.x=o.sx,o.y=o.sy,o.l=1;
continue
}
const a=O((o.age-o.dl)/o.dur,0,1),l=a*a*(3-2*a),r=1-l;o.x=r*r*o.sx+2*r*l*o.bx+l*l*o.tx,o.y=r*r*o.sy+2*r*l*o.by+l*l*o.ty,o.l=1-a,a>=1&&(ut=Math.max(ut,.8),se(o.tx,o.ty,3,6,22,.14,.3,.9,1.6,[255,236,170],.9,1),dt.splice(t,1));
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
const s=Number(t.fuseMax)>0?O((Number(t.fuse)||0)/Number(t.fuseMax),0,1):1;Lt='playing'===n&&s<.3?O((.3-s)/.22,.12,1):0,_t=t,ze(t,e,a,l,!1)
}
,screenToWorld:function(t,e){return A||le(),{x:(t-A.ox-A.cx)/A.s,y:(e-A.oy-A.cy)/A.s}
}
,setCosmetics:function(e){const o=e&&'object'==typeof e?e:{};for(const e in C){const l=o[e],r='string'==typeof l?l:l&&'string'==typeof l.id?l.id:null,n=r?t(r):null;a[e]=n&&n.category===e?n.id:'theme'===e&&N(r)?r:C[e]
}
ne()
}
}
}
export function createAudio(){let t=null,e=null,o=null,a=!1,l=0,r=0,n=0,i=0;const d='undefined'!=typeof window?window:null,c=d&&(d.AudioContext||d.webkitAudioContext);function s(){if(t||!c)return t;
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
function f(){try{t&&e&&(e.gain.value=I?1e-4:.62),I?function(){if(l){try{'function'==typeof clearInterval&&clearInterval(l)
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
const t=s();if(t){a=!0;
try{if('suspended'===t.state&&t.resume){const e=t.resume();e&&e.catch&&e.catch(()=>{}
)
}
const o=t.createBufferSource();o.buffer=t.createBuffer(1,1,22050),o.connect(e),o.start(0)
}
catch(t){}
f(),m()
}
}
function g(t,e,o,a,l){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(Math.max(2e-4,l),e+Math.min(o,a/2)),t.gain.exponentialRampToValueAtTime(1e-4,e+a)
}
function p(o,a,l,r,n,i,d){const c=t.createOscillator(),s=t.createGain();c.type=a,c.frequency.setValueAtTime(Math.max(20,l),o),r!==l&&c.frequency.exponentialRampToValueAtTime(Math.max(20,r),o+n),g(s,o,d||.004,n,i),c.connect(s),s.connect(e),c.start(o),c.stop(o+n+.03)
}
function u(a,l,r,n,i,d,c,s){if(!o){try{const e=Math.floor(.9*t.sampleRate);o=t.createBuffer(1,e,t.sampleRate);
const a=o.getChannelData(0);for(let t=0;t<e;t++)a[t]=2*Math.random()-1
}
catch(t){o=null
}
if(!o)return
}
const f=t.createBufferSource(),h=t.createBiquadFilter(),p=t.createGain();f.buffer=o,h.type=l,h.Q.value=i,h.frequency.setValueAtTime(Math.max(30,r),a),n!==r&&h.frequency.exponentialRampToValueAtTime(Math.max(30,n),a+d),g(p,a,s||.01,d,c),f.connect(h),h.connect(p),p.connect(e),f.start(a,.35*Math.random()),f.stop(a+d+.03)
}
function b(t){return.16+.82*Math.pow(O(t,0,1),1.55)
}
function S(t,e){const o=1-O(e,0,1),a=function(t){return 540*Math.pow(2,1.45*(1-O(t,0,1)))
}
(e),l=.028+.09*Math.pow(o,1.3);p(t,'sine',a,.94*a,.085,l,.004),p(t,'triangle',2*a,1.9*a,.035,.34*l,.002)
}
function m(){if(!l&&'function'==typeof setInterval)try{l=setInterval(y,40),l&&'object'==typeof l&&l.unref&&l.unref()
}
catch(t){l=0
}
}
function y(){try{if(!t||!a||I)return;
if(B.t+.2<i&&(n=0),i=B.t,'running'!==t.state)return void(r=0);
if('playing'!==B.status||!(B.fuse>0))return void(r=0);
const e=t.currentTime;(!r||r<e-.25||r>e+1.3)&&(r=e+.05);
const o=B.fuseMax>0?B.fuseMax:10,l=O(B.fuse/o,0,1);let d=0;for(;r<e+.17&&d<4;)S(r,l),r+=b(l),d++
}
catch(t){}
}
function C(t,e){const o=null==e?1:e;p(t,'sine',2480,2420,.1,.05*o,.003),p(t,'sine',3730,3660,.055,.02*o,.002),u(t,'highpass',5200,4700,.8,.04,.014*o,.003)
}
if(D={applyMute:f},d&&d.addEventListener){const e=()=>h(),o=['pointerdown','touchstart','mousedown','keydown','click'];for(let l=0;l<o.length;l++)try{d.addEventListener(o[l],e,{passive:!0})
}
catch(a){try{d.addEventListener(o[l],e)
}
catch(t){}
}
}
return{unlock:h,play:function(e,o){try{if(!a||I)return;
if(!t&&!s())return;
if(!t||'closed'===t.state)return;
const l=o&&'object'==typeof o?o:{},r=O(Math.floor(Number(l.tier)||0),0,24);if('suspended'===t.state&&t.resume){const e=t.resume();e&&e.catch&&e.catch(()=>{}
)
}
B.t+.2<i&&(n=0),i=B.t;
const d=t.currentTime+.008;if('coin'===e){n=Math.min(15,n+1);
const t=480*Math.pow(2,.135*(n-1));p(d,'sine',.7*t,1.9*t,.085,.16,.004),p(d,'triangle',1.3*t,2.15*t,.055,.055,.003),p(d+.05,'sine',2.05*t,1.55*t,.075,.05,.004),u(d,'bandpass',3.4*t,1.8*t,1.1,.05,.045,.004),C(d+.17,1)
}
else if('clink'===e)C(d,1);
else if('bank'===e){n=0;
for(let t=0;t<2;t++){const e=d+.095*t;p(e,'triangle',215-25*t,78,.075,.2,.004),p(e,'sine',132,62,.085,.15,.004),u(e,'bandpass',1500-300*t,420,.9,.055,.09,.004)
}
const t=784*Math.pow(2,2*Math.min(r,12)/12),e=[1,1.26,1.5,2,2.52];for(let o=0;o<e.length;o++){const a=d+.16+.055*o,l=t*e[o];p(a,'sine',l,l,.32,.07,.005),p(a,'triangle',2*l,2*l,.13,.016,.003)
}
u(d+.16,'highpass',4200,7200,.5,.28,.022,.045)
}
else if('bounce'===e)p(d,'sine',126,60,.11,.14,.003),u(d,'lowpass',420,150,.7,.07,.065,.003);
else if('hit'===e){n=0,p(d,'sine',168,42,.3,.34,.003),p(d,'triangle',104,36,.22,.18,.003),u(d,'lowpass',1100,150,.7,.22,.19,.003),u(d,'bandpass',2400,600,.8,.06,.08,.002),u(d+.03,'lowpass',640,110,.8,.5,.24,.015);
for(let t=0;t<9;t++){const e=d+.07+.044*t,o=1560-88*t;p(e,'triangle',o,.72*o,.075,Math.max(.02,.055-.003*t),.002),p(e,'sine',1.58*o,1.26*o,.05,.022,.002)
}
}
else'fuseout'===e?(n=0,u(d,'bandpass',950,170,2.4,.85,.13,.03),p(d,'sine',500,130,.52,.11,.012),p(d+.1,'triangle',250,72,.72,.085,.03),p(d+.55,'sine',150,62,.42,.06,.04),u(d+.02,'bandpass',760,230,1.5,.24,.17,.025),u(d+.1,'lowpass',380,130,.7,.28,.09,.03)):'tierup'===e?(p(d,'sine',784,784,.12,.05,.004),p(d+.06,'sine',1175,1175,.18,.045,.004)):'tick'===e&&S(d,Number.isFinite(Number(l.fuse))?O(Number(l.fuse)/10,0,1):O(B.fuse/(B.fuseMax||10),0,1))
}
catch(t){}
}
,setMuted:function(t){return j(!0===t)
}
,toggleMute:function(){return j()
}
}
}
