import{getItem as t}from'./cosmetics.js';import{PLAYER_R as e,COIN_R as o,HAZARD_HIT_R as a,COIN_PICKUP_R as l}from'./core.js';const r=2*Math.PI,n=100,i=Math.max(4,Number(e)||4),d=Math.max(.001,Number(a)),c=1.5*i,s=Math.max(4,Number(l)||7.5),f=Math.max(11,Math.min((s-.3)/.4625,3.9*(Number(o)||4))),h=2*d,g=[255,110,54],u=[255,255,255],p='-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif',b=4.65,m=[7,9,11,12,12,9,4],S=[];!function(){let t=0;for(let e=0;e<m.length;e++)S.push(t),t+=m[e]
}
();
const y={x:62,y:92},x={dot:'dot-lime',sweeper:'sweeper-licorice',coin:'coin-drop',theme:'theme-candy',trail:'trail-none'},C={rope:0,cane:1,worm:2,mint:3,swirl:4,taffy:5,gold:6},M={drop:0,lemon:1,wrapped:2,sprinkles:3,cherry:4},k={none:0,sparkle:1,goo:2,bubbles:3,fizz:4},v={m:[141,255,58],l:[230,255,194],d:[60,154,18],g:[196,255,107],chew:1,gloss:.95,grain:.08},P=[['#3a2244','#8c6aa0','#150a1c'],['#ff2f55','#fff6f0','#a80f2b'],['#5fe06a','#fff27a','#b3243f'],['#2fd6b3','#eafff8','#0f7a68'],['#ff4f8b','#fff1f5','#b0174a'],['#4aa8ff','#ffd1e8','#2350b8'],['#ffc93c','#fff6c9','#a86a00']],w=[['#ff9f1c','#fff0a8','#c25e00'],['#ffe14a','#fffbd1','#c79a00'],['#b06bff','#f1dcff','#5f2bb8'],['#ff6fb5','#fff6fb','#a82a6b'],['#e01b3f','#ff9bb0','#7d0a24']],T={m:[255,224,102],l:[255,255,255],d:[255,159,28],g:[255,246,176]},R={brass:{hi:'#fff4c4',l:'#f0c862',m:'#bb8434',d:'#6b4316',e:'#382006'},copper:{hi:'#ffe0c2',l:'#ee9a5e',m:'#bc6129',d:'#74300f',e:'#371606'},iron:{hi:'#c8cdd2',l:'#8b949c',m:'#565e66',d:'#2a3036',e:'#111417'},steel:{hi:'#ffffff',l:'#cfdbe2',m:'#8a9da9',d:'#46545f',e:'#1f2930'},gold:{hi:'#fff8cf',l:'#ffdc6a',m:'#e8a622',d:'#8f530b',e:'#4c2a04'},licorice:{hi:'#9674aa',l:'#5c3c6c',m:'#33203c',d:'#1b0f22',e:'#0c0611'},royalGold:{hi:'#fffbe2',l:'#ffe27a',m:'#eeb32a',d:'#9a5d0a',e:'#4f2c03'},roseBrass:{hi:'#ffe6d8',l:'#f2ab90',m:'#c06f58',d:'#74382a',e:'#3a1912'},darkBronze:{hi:'#f8d69c',l:'#c08b4c',m:'#7a5128',d:'#3d2610',e:'#1a0e05'}},W={};!function(){for(const t in R){const e=R[t],o={};for(const t in e)o[t]=$(e[t])||[128,128,128];
W[t]=o
}
}
();
const A=['brass','copper','iron','steel','copper','licorice','gold'],G={'theme-candy':{woodTop:'#6b3f1d',woodMid:'#55301a',woodBot:'#2f180b',grainDark:'#1f0d05',grainLight:'#b98046',lamp:'#ffd28a',lampA:.42,innerTop:'#4e2c15',innerBot:'#28140a',glass:'#cfe8dc',accent:'#ffd166',accentStrong:'#a86200',wax:['#fff0e2','#f0b8b4','#a85e6a']},'theme-bubblegum':{woodTop:'#66321f',woodMid:'#512619',woodBot:'#2c130c',grainDark:'#1d0a07',
grainLight:'#c28070',lamp:'#ffb3c2',lampA:.36,innerTop:'#4a2418',innerBot:'#27100c',glass:'#f0d4e0',accent:'#ff8fbf',accentStrong:'#b51f68',wax:['#ffe6f2','#ee9cc8','#a04078']},'theme-mint':{woodTop:'#5c4326',woodMid:'#49341d',woodBot:'#281a0c',grainDark:'#1a1107',grainLight:'#c2a878',lamp:'#b8f0dc',lampA:.34,innerTop:'#3d3320',innerBot:'#1f170c',glass:'#c8ecdc',accent:'#52d6b4',accentStrong:'#0b7a63',wax:['#e6fff4','#98dcc4',
'#3f8672']},'theme-sunset':{woodTop:'#70401c',woodMid:'#5c2f14',woodBot:'#331608',grainDark:'#200c04',grainLight:'#d99a58',lamp:'#ffa860',lampA:.44,innerTop:'#52301a',innerBot:'#2a1408',glass:'#f2dcc6',accent:'#ff9d5c',accentStrong:'#b8430c',wax:['#fff0d6','#f2b47e','#a85e30']},'theme-midnight':{woodTop:'#3a2a2a',woodMid:'#2c1e20',woodBot:'#150e10',grainDark:'#0c0708',grainLight:'#8c7c8c',lamp:'#a8b2ff',lampA:.34,innerTop:'#2c2026',
innerBot:'#150e13',glass:'#c4c6ee',accent:'#a58bff',accentStrong:'#5536c9',wax:['#eae8ff','#a29adc','#514c8c']},'gold-theme-royal':{woodTop:'#7d5018',woodMid:'#5c3810',woodBot:'#2a1806',grainDark:'#190c03',grainLight:'#ffd98a',lamp:'#ffe08a',lampA:.44,innerTop:'#6e4514',innerBot:'#2c1806',glass:'#ffe6ac',accent:'#ffd45c',accentStrong:'#a86a00',glow:'#ffe3a0',surface:'gilded',rim:'royalGold',wax:['#ffeeb0','#e7b64a','#9a6516'],
flame:['#ffd066','#d6802a','#ffaa3c','#c45a1c','#f67a22','#a63a12','#fff4b6','#ffba5a']},'gold-theme-ruby':{woodTop:'#6e1422',woodMid:'#490c17',woodBot:'#1e0509',grainDark:'#100204',grainLight:'#e0707e',lamp:'#ff7a86',lampA:.4,innerTop:'#5c1424',innerBot:'#22060b',glass:'#f6c6d0',accent:'#ff4d6a',accentStrong:'#a31030',glow:'#ff8f9c',surface:'ruby',rim:'roseBrass',wax:['#ffdde4','#e87a8c','#972a3e'],flame:['#ff9a92','#d23a48',
'#ff6676','#b62438','#e83c58','#96102a','#ffe6de','#ff9a9a']},'gold-theme-emerald':{woodTop:'#156048',woodMid:'#0d4233',woodBot:'#051e17',grainDark:'#020f0b',grainLight:'#84e6c0',lamp:'#92f2c8',lampA:.4,innerTop:'#13523f',innerBot:'#06201a',glass:'#c2f0da',accent:'#52e0aa',accentStrong:'#0b7a55',glow:'#92f6cc',surface:'jade',rim:'darkBronze',wax:['#e2ffec','#8ee2b4','#2f7d5c'],flame:['#a8ffd0','#26b882','#66f0b4','#149468',
'#3cd69a','#0a7052','#e6fff0','#9cffc4']}},B=[24,12,7],F=62;function N(t){const e=G[t]||G['theme-candy'],o=(t,e)=>$(t)||e,a=o(e.accent,[255,209,102]),l=e.flame?e.flame.map(t=>$(t)||[255,255,255]):null,r=e.wax?e.wax.map(t=>$(t)||[255,255,255]):null;return{woodTop:o(e.woodTop,[107,63,29]),woodMid:o(e.woodMid,[85,48,26]),woodBot:o(e.woodBot,[47,24,11]),grainDark:o(e.grainDark,[31,13,5]),grainLight:o(e.grainLight,[185,128,
70]),lamp:o(e.lamp,[255,210,138]),lampA:Number(e.lampA)||.4,innerTop:o(e.innerTop,[78,44,21]),innerBot:o(e.innerBot,[40,20,10]),glass:o(e.glass,[207,232,220]),accent:a,accentStrong:o(e.accentStrong,[168,98,0]),shade:B,surface:e.surface||'wood',premium:!!e.surface,metal:W[e.rim]||W.brass,glow:o(e.glow,[255,190,112]),wax:r,flame:l&&8===l.length?{top:l[0],topD:l[1],mid:l[2],midD:l[3],deep:l[4],deepD:l[5],inn:l[6],innD:l[7]}:null}
}
function L(t){return'string'==typeof t&&!!G[t]
}
const I={status:'',fuse:8,fuseMax:8,t:0};let E=!1,D=!1,z=null;function q(){if(!D){D=!0;
try{'undefined'!=typeof localStorage&&(E='1'===localStorage.getItem('greed.muted'))
}
catch(t){}
}
}
function j(){try{'undefined'!=typeof document&&document.documentElement&&document.documentElement.classList&&document.documentElement.classList.toggle('is-muted',!!E)
}
catch(t){}
}
function O(t){q(),E='boolean'==typeof t?t:!E;
try{'undefined'!=typeof localStorage&&localStorage.setItem('greed.muted',E?'1':'0')
}
catch(t){}
if(j(),z&&z.applyMute)try{z.applyMute()
}
catch(t){}
try{'undefined'!=typeof window&&window.dispatchEvent&&'function'==typeof CustomEvent&&window.dispatchEvent(new CustomEvent('greed-mute',{detail:{muted:E}}))
}
catch(t){}
return E
}
try{q(),j(),'undefined'!=typeof window&&(window.greedSetMuted=O)
}
catch(at){}
function V(t,e,o){return t<e?e:t>o?o:t
}
function _(t,e){return t+Math.random()*(e-t)
}
function H(t,e){return'rgba('+t[0]+','+t[1]+','+t[2]+','+e+')'
}
function U(t,e){return[Math.min(255,Math.round(t[0]*e)),Math.min(255,Math.round(t[1]*e)),Math.min(255,Math.round(t[2]*e))]
}
function Y(t,e,o){return[Math.round(t[0]+(e[0]-t[0])*o),Math.round(t[1]+(e[1]-t[1])*o),Math.round(t[2]+(e[2]-t[2])*o)]
}
function J(t,e){return Y(t,u,e)
}
function K(t){let e='#';for(let o=0;o<3;o++)e+=V(Math.round(t[o]),0,255).toString(16).padStart(2,'0');
return e
}
function Q(t){const e=t[0]/255,o=t[1]/255,a=t[2]/255,l=Math.max(e,o,a),r=Math.min(e,o,a),n=(l+r)/2,i=l-r;let d=0,c=0;return i&&(c=n>.5?i/(2-l-r):i/(l+r),d=l===e?(o-a)/i+(o<a?6:0):l===o?(a-e)/i+2:(e-o)/i+4,d/=6),[d,c,n]
}
function Z(t,e,o){t=(t%1+1)%1;
const a=o<.5?o*(1+e):o+e-o*e,l=2*o-a,r=t=>(t=(t%1+1)%1)<1/6?l+6*(a-l)*t:t<.5?a:t<2/3?l+(a-l)*(2/3-t)*6:l;return[Math.round(255*r(t+1/3)),Math.round(255*r(t)),Math.round(255*r(t-1/3))]
}
function $(t){if('string'!=typeof t)return null;
const e=/^#([0-9a-f]{6})$/i.exec(t.trim());if(!e)return null;
const o=parseInt(e[1],16);return[o>>16&255,o>>8&255,255&o]
}
function X(t){const e=1.70158;return 1+(e+1)*Math.pow(t-1,3)+e*Math.pow(t-1,2)
}
function tt(t,e,o,a,l,r){const n=Math.min(r,a/2,l/2);t.beginPath(),t.moveTo(e+n,o),t.lineTo(e+a-n,o),t.arcTo(e+a,o,e+a,o+n,n),t.lineTo(e+a,o+l-n),t.arcTo(e+a,o+l,e+a-n,o+l,n),t.lineTo(e+n,o+l),t.arcTo(e,o+l,e,o+l-n,n),t.lineTo(e,o+n),t.arcTo(e,o,e+n,o,n),t.closePath()
}
function et(t){let e=Math.abs(Math.floor(t))%2147483646+1;return function(){return e=16807*e%2147483647,(e-1)/2147483646
}
}
function ot(t){if('undefined'==typeof document)return null;
const e=document.createElement('canvas');e.width=128,e.height=128;
const o=e.getContext('2d');if(!o)return null;
const a=o.createRadialGradient(64,64,0,64,64,64);return a.addColorStop(0,H(t,.95)),a.addColorStop(.25,H(t,.5)),a.addColorStop(.55,H(t,.16)),a.addColorStop(1,H(t,0)),o.fillStyle=a,o.fillRect(0,0,128,128),e
}
export function createRenderer(e){if(!e||'function'!=typeof e.getContext)throw new Error('createRenderer(canvas): canvas required');
const o=e.getContext('2d',{alpha:!1});if(!o)throw new Error('createRenderer(canvas): no 2d context');
try{e.style.cssText='position:fixed;inset:0;width:100%;height:100%;display:block;touch-action:none'
}
catch(t){}
const a={dot:x.dot,sweeper:x.sweeper,coin:x.coin,theme:x.theme,trail:x.trail};let l=N(a.theme),i=v,s={kind:0,mat:0,m:$(P[0][0]),l:$(P[0][1]),d:$(P[0][2]),gloss:.8},R={kind:0,m:$(w[0][0]),l:$(w[0][1]),d:$(w[0][2]),glow:$(w[0][1])},G={mode:0,m:T.m,l:T.l,g:T.g},B=null,E=null,D=l.accent,z=0,q=-1,j=null,O=null,at=null,lt=null,rt=-1,nt=0,it=0,dt=!1;const ct=[],st=[];let ft=0,ht=0,gt=0,ut=0,pt=0,bt=0,mt=0,St=0,yt=0,xt=0,Ct=null,Mt=0,kt=0,vt=!1,Pt=0,wt=0,Tt=0,Rt=0;const Wt=[];let At=0,Gt=0,Bt=0,Ft=0,Nt=0,Lt=0,It=0;const Et=[],Dt=[];let zt=0,qt=null,jt=0,Ot=0,Vt=0,_t=0,Ht=null,Ut=!1,Yt=null,Jt=null,Kt=!1;const Qt={floor:null,glass:null,rim:null,rod:null,gold:null,coin:null,gummy:null,rainbows:null,stud:null,halo:null,disc:null,ppu:1};function Zt(t){let e=2166136261;for(let o=0;o<t.length;o++)e^=t.charCodeAt(o),e=Math.imul(e,16777619);
return(e>>>0)%2147483646+1
}
function $t(){const t=Math.max(.5,(B&&B.s?B.s:1)*Math.max(1,B&&B.dpr?B.dpr:1));return Math.min(8.5,Math.max(2,2*t))
}
function Xt(t,e){if('undefined'==typeof document||!document.createElement)return null;
const o=document.createElement('canvas');o.width=Math.max(1,Math.round(t)),o.height=Math.max(1,Math.round(e));
const a=o.getContext('2d');return a?(a.lineJoin='round',a.lineCap='butt',{cv:o,cx:a}):null
}
function te(t,e,o,a,l){let r=$t(),n=Math.max(1,Math.round((o-t)*r)),i=Math.max(1,Math.round((a-e)*r));const d=Math.max(n,i);if(d>1600){const t=1600/d;n=Math.max(1,Math.round(n*t)),i=Math.max(1,Math.round(i*t)),r*=t
}
const c=Xt(n,i);if(!c)return null;
const s=n/(o-t),f=i/(a-e);return c.cx.setTransform(s,0,0,f,-t*s,-e*f),l(c.cx,r),c.x=t,c.y=e,c.w=o-t,c.h=a-e,c.ppu=r,c
}
function ee(t,e,o,a){const l=Xt(256,256);if(!l)return null;
const n=l.cx,i=256/19.2;n.translate(128,128),n.scale(i,i);
const d=Y(t,[28,14,8],.26);let c=n.createRadialGradient(0,0,5.4,0,0,7.6);return c.addColorStop(0,H(d,.96)),c.addColorStop(.68,H(d,.9)),c.addColorStop(.86,H(d,.42)),c.addColorStop(1,H(d,0)),n.fillStyle=c,n.beginPath(),n.arc(0,0,7.6,0,r),n.fill(),n.fillStyle=H(Y(t,[28,14,8],.12),.96),n.beginPath(),n.arc(0,0,7.25,0,r),n.fill(),n.lineWidth=.5,n.strokeStyle='rgba(18,9,4,0.6)',n.beginPath(),n.arc(0,0,7.5,0,r),n.stroke(),c=n.createRadialGradient(-2.2,
-2.5,.4,0,0,6.15),c.addColorStop(0,H(J(e,.88),1)),c.addColorStop(.17,H(Y(e,t,.16),1)),c.addColorStop(.4,H(t,1)),c.addColorStop(.7,H(t,1)),c.addColorStop(.87,H(Y(t,o,.52),1)),c.addColorStop(.97,H(U(o,.82),1)),c.addColorStop(1,H(o,.92)),n.fillStyle=c,n.beginPath(),n.arc(0,0,6,0,r),n.fill(),n.save(),n.beginPath(),n.arc(0,0,5.9,0,r),n.clip(),c=n.createRadialGradient(1.7,2.5,.2,1.2,2.1,4.5),c.addColorStop(0,H(J(t,.35),.6)),
c.addColorStop(.5,H(J(t,.2),.24)),c.addColorStop(1,H(J(t,.2),0)),n.fillStyle=c,n.fillRect(-6,-6,12,12),c=n.createRadialGradient(-2.6,2.9,.1,-2.4,2.8,2.6),c.addColorStop(0,H(J(e,.5),.28)),c.addColorStop(1,H(e,0)),n.fillStyle=c,n.fillRect(-6,-1,7,7),n.restore(),c=n.createRadialGradient(-1.4,-1.6,4.3,0,0,6.05),c.addColorStop(0,H(o,0)),c.addColorStop(.7,H(o,.05)),c.addColorStop(1,H(o,.48)),n.fillStyle=c,n.beginPath(),n.arc(0,
0,6,0,r),n.fill(),n.strokeStyle=H(J(e,.55),.55),n.lineWidth=.5,n.beginPath(),n.arc(0,0,5.5,0,r),n.stroke(),n.save(),n.beginPath(),n.arc(0,0,5.9,0,r),n.clip(),c=n.createLinearGradient(-3,-4,2.4,5.2),c.addColorStop(0,H(o,0)),c.addColorStop(.6,H(o,0)),c.addColorStop(1,H(o,.3)),n.fillStyle=c,n.fillRect(-6,-6,12,12),n.restore(),n.fillStyle='rgba(255,255,255,'+(.58+.3*V(a,0,1)).toFixed(3)+')',n.save(),n.translate(-2.74,-2.28),
n.rotate(-.9),n.scale(1,.4),n.beginPath(),n.arc(0,0,2.9,0,r),n.fill(),n.restore(),n.fillStyle='rgba(255,255,255,0.9)',n.beginPath(),n.arc(-3.84,.12,.72,0,r),n.fill(),n.fillStyle='rgba(255,255,255,0.35)',n.beginPath(),n.arc(2.5,-3.5,.45,0,r),n.fill(),n.strokeStyle=H(J(t,.8),.55),n.lineWidth=.55,n.lineCap='round',n.beginPath(),n.arc(0,0,4.66,.5,1.25),n.stroke(),l
}
function oe(t,e,o,a){const l=Math.cos(e),r=Math.sin(e);for(let e=0;e<4;e++)t.strokeStyle='rgba(5,2,1,'+(.12+.07*e).toFixed(3)+')',t.lineWidth=Math.max(.8,h+2-.42*e),t.lineCap='round',t.beginPath(),t.moveTo(l*o+1.3,r*o+2.1),t.lineTo(l*a+1.3,r*a+2.1),t.stroke()
}
function ae(){if(!B)return void(Qt.ppu=2);
Qt.ppu=$t(),Qt.dotSc=V(46/(6*Qt.ppu),1.05,1.5),Qt.floor=te(-100,-100,100,100,function(t){!function(t){const e=l,o=et(Zt(String(a.theme)+'|floor-v9')),n=e.surface||'wood',i=e.grainDark,d=e.grainLight;t.save(),t.beginPath(),t.arc(0,0,99.3,0,r),t.clip();
let c=t.createLinearGradient(-64,-74,60,94);c.addColorStop(0,H(Y(e.innerTop,e.lamp,.2*e.lampA/.42+.05),1)),c.addColorStop(.42,H(e.innerTop,1)),c.addColorStop(.8,H(e.innerBot,1)),c.addColorStop(1,H(U(e.innerBot,.72),1)),t.fillStyle=c,t.fillRect(-100,-100,200,200);
let s=-101,f=0;for(;s<101;){const e=s,a=s+(('jade'===n?21:15)+11*o()),l=a-e;t.save(),t.beginPath(),t.rect(-104,e,208,l),t.clip();
const c=o();t.fillStyle=c<.5?H(Y(d,[255,255,255],.18),.06+.12*c):H(i,.08+.16*(c-.5)),t.fillRect(-104,e,208,l);
const h=.09*(o()-.5),g=Math.cos(h),u=Math.sin(h),p=5+Math.floor(6*o());for(let a=0;a<p;a++){const a=e+2+o()*(l-4),r=160*o()-96,n=46+132*o(),c=1.2+2.6*o(),s=5*(o()-.5),f=o()<.3;t.strokeStyle=f?H(d,.1+.13*o()):H(i,.14+.22*o()),t.lineWidth=.45+1.15*o(),t.beginPath(),t.moveTo(r,a),t.bezierCurveTo(r+.3*n*g-s*u,a+.3*n*u+s*g+c,r+.66*n*g,a+.66*n*u-c,r+n*g,a+n*u+2*(o()-.5)),t.stroke()
}
if(o()<.5){const a=e+3+o()*(l-6),r=120*o()-90,n=30+62*o();t.strokeStyle=H(i,.36+.22*o()),t.lineWidth=1.2+1.7*o(),t.lineCap='round',t.beginPath(),t.moveTo(r,a),t.lineTo(r+n,a+h*n),t.stroke()
}
if(o()<.22){const a=160*o()-80,n=e+4+o()*(l-8),c=8+14*o();t.fillStyle=H(i,.5),t.beginPath(),t.ellipse(a,n,c,1.3+o(),0,0,r),t.fill(),t.strokeStyle=H(d,.12),t.lineWidth=.5,t.beginPath(),t.ellipse(a,n-1.4,1.05*c,1.6+o(),0,0,r),t.stroke()
}

t.restore();
const b=o()<.74?1+(o()<.3?1:0):0;for(let l=0;l<b;l++){const l=176*o()-88,r=1.15;t.strokeStyle=H(i,.66),t.lineWidth=r,t.beginPath(),t.moveTo(l,e+.6),t.lineTo(l+1.2*(o()-.5),a-.6),t.stroke(),t.strokeStyle=H(d,.18),t.lineWidth=.7,t.beginPath(),t.moveTo(l+1.35,e+.6),t.lineTo(l+1.35,a-.6),t.stroke(),t.fillStyle=H(i,.4),t.fillRect(l-.5,e+.5,2.2,1.2)
}
f>0&&(t.strokeStyle=H(i,.78),t.lineWidth=1.35,t.beginPath(),t.moveTo(-102,e+.8*(o()-.5)),t.bezierCurveTo(-36,e+1.7*(o()-.5),34,e+1.7*(o()-.5),102,e+.8*(o()-.5)),t.stroke(),t.strokeStyle=H(i,.22),t.lineWidth=3.2,t.beginPath(),t.moveTo(-102,e+1.8),t.lineTo(102,e+1.8),t.stroke(),t.strokeStyle=H(d,.2),t.lineWidth=.65,t.beginPath(),t.moveTo(-102,e+2.5),t.lineTo(102,e+2.5),t.stroke()),s=a,f++
}
for(let e=0;e<5;e++){const e=152*o()-76,a=152*o()-76,l=2.2+3.4*o();t.save(),t.translate(e,a),t.scale(1,.62);
const n=t.createRadialGradient(0,0,0,0,0,2.5*l);n.addColorStop(0,H(i,.86)),n.addColorStop(.36,H(i,.5)),n.addColorStop(1,H(i,0)),t.fillStyle=n,t.beginPath(),t.arc(0,0,2.5*l,0,r),t.fill();
for(let e=1;e<=4;e++)t.strokeStyle=e%2?H(i,.5):H(d,.2),t.lineWidth=.5+.35*o(),t.beginPath(),t.arc(0,0,l*(.35+.34*e),0,r),t.stroke();
t.restore()
}
if('gilded'===n){for(let e=0;e<24;e++){const e=188*o()-94,a=128*o()-92,l=40+112*o();t.strokeStyle=H(d,.18+.22*o()),t.lineWidth=.5+.8*o(),t.lineCap='round',t.beginPath(),t.moveTo(a,e),t.bezierCurveTo(a+.3*l,e+4*(o()-.5),a+.7*l,e+4*(o()-.5),a+l,e+2*(o()-.5)),t.stroke()
}
for(let e=0;e<110;e++){const e=190*o()-95,a=190*o()-95;t.fillStyle=H([255,236,168],.18+.42*o()),t.beginPath(),t.arc(e,a,.3+.5*o(),0,r),t.fill()
}
c=t.createLinearGradient(-70,-80,50,80),c.addColorStop(0,H(e.lamp,.2)),c.addColorStop(.42,H(e.lamp,.06)),c.addColorStop(1,H(e.lamp,0)),t.fillStyle=c,t.fillRect(-100,-100,200,200)
}
else if('ruby'===n){for(let e=0;e<150;e++){const e=192*o()-96,a=188*o()-94,l=4+10*o();t.strokeStyle=o()<.5?H([255,168,178],.05+.07*o()):H(i,.09+.11*o()),t.lineWidth=.5+.5*o(),t.beginPath(),t.moveTo(e,a),t.lineTo(e+1.6*(o()-.5),a+l),t.stroke()
}
c=t.createLinearGradient(-74,-82,46,76),c.addColorStop(0,H(e.lamp,.22)),c.addColorStop(.36,H(e.lamp,.08)),c.addColorStop(.7,H(e.lamp,.02)),c.addColorStop(1,H(i,.18)),t.fillStyle=c,t.fillRect(-100,-100,200,200)
}
else if('jade'===n){c=t.createLinearGradient(-92,-74,72,66),c.addColorStop(0,'rgba(228,255,242,0.2)'),c.addColorStop(.26,'rgba(228,255,242,0.04)'),c.addColorStop(.48,'rgba(228,255,242,0.15)'),c.addColorStop(.64,'rgba(228,255,242,0)'),c.addColorStop(1,'rgba(2,22,15,0.34)'),t.fillStyle=c,t.fillRect(-100,-100,200,200);
for(let e=0;e<8;e++){const a=23*e-84+9*o();t.strokeStyle=H([214,255,236],.07+.1*o()),t.lineWidth=1.8+3.2*o(),t.lineCap='round',t.beginPath(),t.moveTo(-88,a+10),t.bezierCurveTo(-40,a-6,30,a+8,88,a-8),t.stroke()
}
}
c=t.createRadialGradient(-42,-54,2,-38,-48,136),c.addColorStop(0,H(e.lamp,.92*e.lampA)),c.addColorStop(.45,H(e.lamp,.16*e.lampA/.42)),c.addColorStop(1,H(e.lamp,0)),t.fillStyle=c,t.fillRect(-100,-100,200,200),c=t.createRadialGradient(48,-74,0,42,-64,78),c.addColorStop(0,H(e.glow,.24*(.55+e.lampA))),c.addColorStop(.5,H(e.glow,.1*(.55+e.lampA))),c.addColorStop(1,H(e.glow,0)),t.fillStyle=c,t.fillRect(-100,-100,200,200),c=t.createRadialGradient(-18,90,0,-14,86,70),c.addColorStop(0,H(e.lamp,.18)),c.addColorStop(1,H(e.lamp,0)),t.fillStyle=c,t.fillRect(-100,14,200,90),c=t.createRadialGradient(-16,-20,56,0,0,100.2),c.addColorStop(0,'rgba(8,4,2,0)'),c.addColorStop(.62,'rgba(8,4,2,0.10)'),c.addColorStop(.84,'rgba(8,4,2,0.42)'),c.addColorStop(.95,'rgba(6,3,1,0.7)'),c.addColorStop(1,'rgba(4,2,1,0.88)'),t.fillStyle=c,t.beginPath(),t.arc(0,0,100.2,0,r),t.fill(),t.strokeStyle='rgba(5,2,1,0.55)',t.lineWidth=2.4,t.beginPath(),t.arc(0,0,98.4,0,r),t.stroke(),t.restore()
}
(t)
}
),Qt.glass=te(-110.5,-110.5,110.5,110.5,function(t){!function(t){const e=l,o=e.glass,a=e.lamp,n=e.premium,i=e.wax,d=e.flame,c=n?J(o,.8):[255,255,255];t.save();
const s=e.metal||W.brass,f=t.createLinearGradient(-72,-72,72,72);f.addColorStop(0,H(J(o,.8),.95)),f.addColorStop(.18,H(o,.98)),f.addColorStop(.42,H(Y(o,[255,255,255],.3),.86)),f.addColorStop(.66,H(Y(o,a,.46),.8)),f.addColorStop(.86,H(Y(o,[30,32,40],.46),.86)),f.addColorStop(1,H(Y(o,[18,20,26],.6),.9)),t.lineWidth=7.4,t.strokeStyle=f,t.beginPath(),t.arc(0,0,103.5,0,r),t.stroke(),t.lineCap='round',t.lineWidth=3.2,t.strokeStyle=H(J(o,.86),.5),t.beginPath(),t.arc(0,0,104.1,-2.78,-.5),t.stroke(),t.lineWidth=1.7,t.strokeStyle='rgba(255,255,255,0.62)',t.beginPath(),t.arc(0,0,104.7,-2.62,-1.25),t.stroke(),t.lineWidth=2.4,t.strokeStyle=H(Y(o,[24,26,34],.42),.4),t.beginPath(),t.arc(0,0,104,.15,1.7),t.stroke(),t.lineCap='butt',t.lineWidth=2.2,t.strokeStyle=H(J(o,.9),.34),t.beginPath(),t.arc(0,0,100.6,0,r),t.stroke(),t.lineWidth=1.2,t.strokeStyle=H(o,.42),t.beginPath(),t.arc(0,0,100.2,-2.6,-.7),t.stroke(),t.lineWidth=1,t.strokeStyle='rgba(18,10,5,0.5)',t.beginPath(),t.arc(0,0,107.2,0,r),t.stroke(),t.lineWidth=1.35,t.strokeStyle=H(s.m,1),t.beginPath(),t.arc(0,0,108,0,r),t.stroke(),t.lineCap='round',t.lineWidth=.62,t.strokeStyle=H(s.hi,.92),t.beginPath(),t.arc(0,0,108.05,-2.72,-.72),t.stroke(),t.lineWidth=.45,t.strokeStyle=H(s.l,.8),t.beginPath(),t.arc(0,0,108.05,-.5,-.2),t.stroke(),t.lineWidth=.55,t.strokeStyle=H(s.e,.78),t.beginPath(),t.arc(0,0,108.05,.25,1.65),t.stroke(),t.lineCap='butt',t.lineCap='round',t.lineWidth=1.6,t.strokeStyle=H(J(o,.86),.5),t.beginPath(),t.arc(0,0,98.2,-2.6,-1.25),t.stroke(),t.lineWidth=1,t.strokeStyle=H(J(o,.7),.3),t.beginPath(),t.arc(0,0,97.1,-2.45,-1.5),t.stroke(),t.save(),t.beginPath(),t.arc(0,0,99.3,0,r),t.clip(),t.fillStyle=H(n?o:Y(o,[255,255,255],.5),n?.1:.05),t.fillRect(-100,-100,200,200);
let h=t.createRadialGradient(-22,-26,52,-6,-8,100.6);h.addColorStop(0,'rgba(10,6,3,0)'),h.addColorStop(.64,'rgba(10,6,3,0.05)'),h.addColorStop(.83,'rgba(10,6,3,0.28)'),h.addColorStop(.94,'rgba(8,4,2,0.5)'),h.addColorStop(1,'rgba(4,2,1,0.74)'),t.fillStyle=h,t.beginPath(),t.arc(0,0,100.6,0,r),t.fill(),t.strokeStyle='rgba(8,4,2,0.5)',t.lineWidth=2.6,t.beginPath(),t.arc(0,0,98.2,0,r),t.stroke(),t.save(),t.translate(-42,-54),t.rotate(-.66),t.scale(1,.42),h=t.createRadialGradient(0,0,2,0,0,54),h.addColorStop(0,'rgba(255,255,255,0.17)'),h.addColorStop(.5,'rgba(255,255,255,0.06)'),h.addColorStop(1,'rgba(255,255,255,0)'),t.fillStyle=h,t.beginPath(),t.arc(0,0,54,0,r),t.fill(),t.restore();
const g=function(e,o,a,l,r){t.lineCap='round';
const n=[3.6*l,2.3*l,1.4*l,.8*l],i=[.16*r,.3*r,.58*r,r];for(let l=0;l<4;l++)t.strokeStyle=H(c,i[l]),t.lineWidth=n[l],t.beginPath(),t.arc(0,0,e,o,a),t.stroke()
}
;g(91.5,-2.56,-1.72,1.9,.36),g(83.5,-2.4,-1.98,1.3,.24),t.lineCap='round';
for(let e=0;e<3;e++)t.strokeStyle=H(2===e?s.l:Y(a,[255,248,226],.45),[.08,.13,.17][e]),t.lineWidth=[7.5,4.6,2][e],t.beginPath(),t.arc(0,0,96.2,-2.1,-.98),t.stroke();
h=t.createLinearGradient(0,-97,0,-78),h.addColorStop(0,H(c,.15)),h.addColorStop(.6,H(a,.05)),h.addColorStop(1,H(a,0)),t.fillStyle=h,t.beginPath(),t.ellipse(0,-88,48,10,0,0,r),t.fill(),t.save(),t.translate(54,-79),t.rotate(-.38),h=t.createLinearGradient(-4,-6,4,12),h.addColorStop(0,H(i?i[0]:[255,240,210],.2)),h.addColorStop(.6,H(i?i[1]:[240,210,160],.11)),h.addColorStop(1,H(a,0)),t.fillStyle=h,tt(t,-3.4,-3,6.8,15,2.4),t.fill(),h=t.createRadialGradient(0,16,.4,0,16,13),h.addColorStop(0,H(d?d.inn:[255,224,170],.22)),h.addColorStop(.45,H(d?d.top:a,.11)),h.addColorStop(1,H(a,0)),t.fillStyle=h,t.save(),t.scale(1,1.35),t.beginPath(),t.arc(0,12,12,0,r),t.fill(),t.restore(),t.restore(),t.save(),t.translate(44,58),t.rotate(-.52),t.scale(1,.42),h=t.createRadialGradient(0,0,0,0,0,32),h.addColorStop(0,H(J(a,.55),.42)),h.addColorStop(.4,H(a,.2)),h.addColorStop(1,H(a,0)),t.fillStyle=h,t.beginPath(),t.arc(0,0,32,0,r),t.fill(),t.restore(),t.restore(),t.lineCap='round',t.strokeStyle=H(c,n?.82:.9),t.lineWidth=2.3,t.beginPath(),t.arc(0,0,102.6,-2.64,-1.35),t.stroke(),t.lineWidth=1.8,t.beginPath(),t.arc(0,0,102.6,-1.22,-.95),t.stroke(),t.strokeStyle=H(c,.35),t.lineWidth=1.35,t.beginPath(),t.arc(0,0,103.5,.44,.94),t.stroke(),t.strokeStyle=H(a,.58),t.lineWidth=1.8,t.beginPath(),t.arc(0,0,102.3,1.86,2.54),t.stroke(),t.strokeStyle=H(J(a,.4),.5),t.lineWidth=1.2,t.beginPath(),t.arc(0,0,101.4,1.98,2.25),t.stroke(),t.lineCap='butt',t.restore()
}
(t)
}
),Qt.rim=te(46,-141,78,-108,function(t){!function(t){const e=l,o=e.wax,a=e.metal||W.brass,n=o?[K(o[0]),K(Y(o[0],o[1],.5)),K(o[1]),K(Y(o[1],o[2],.5)),K(o[2]),K(U(o[2],.84))]:null,i=o?[K(Y(o[0],[255,255,255],.4)),K(Y(o[0],o[1],.55)),K(Y(o[1],o[2],.4))]:null,d=o?[K(Y(o[0],[255,255,255],.55)),K(Y(o[0],o[1],.5)),K(o[2])]:null,c=o?[K(o[0]),K(Y(o[0],o[1],.45)),K(o[1]),K(Y(o[1],o[2],.35))]:null,s=F,f=4.8,h=-135.5;let g=t.createRadialGradient(63.3,-115.3,.6,63.6,-115,15);g.addColorStop(0,'rgba(6,3,1,0.5)'),g.addColorStop(.55,'rgba(6,3,1,0.26)'),g.addColorStop(1,'rgba(6,3,1,0)'),t.save(),t.translate(63.6,-115),t.scale(1,.34),t.fillStyle=g,t.beginPath(),t.arc(0,0,15,0,r),t.fill(),t.restore();
let u=t.createLinearGradient(53,0,71,0);u.addColorStop(0,H(a.e,1)),u.addColorStop(.18,H(a.d,1)),u.addColorStop(.38,H(a.m,1)),u.addColorStop(.52,H(a.l,1)),u.addColorStop(.7,H(a.m,1)),u.addColorStop(.9,H(a.d,1)),u.addColorStop(1,H(a.e,1)),t.fillStyle=u,t.beginPath(),t.ellipse(s,-115.7,8.2,2.8,0,0,r),t.fill(),t.fillRect(53.8,-118.2,16.4,2.6),t.beginPath(),t.ellipse(s,-118.2,8.2,2.8,0,0,r),t.fill(),g=t.createLinearGradient(52.8,0,71.2,0),g.addColorStop(0,H(a.m,1)),g.addColorStop(.2,H(a.l,1)),g.addColorStop(.38,H(a.hi,1)),g.addColorStop(.6,H(a.l,1)),g.addColorStop(.84,H(a.d,1)),g.addColorStop(1,H(a.e,1)),t.fillStyle=g,t.beginPath(),t.ellipse(s,-118.2,9.2,3,0,0,r),t.fill(),t.lineWidth=.55,t.strokeStyle=H(a.e,.9),t.beginPath(),t.ellipse(s,-118.2,9.2,3,0,0,r),t.stroke(),t.lineCap='round',t.lineWidth=.5,t.strokeStyle='rgba(255,248,220,0.55)',t.beginPath(),t.ellipse(s,-118.2,8.4,2.5,0,3.45,5.5),t.stroke(),t.lineCap='butt',t.fillStyle='rgba(20,10,4,0.55)',t.beginPath(),t.ellipse(s,-118,6.5,1.75,0,0,r),t.fill(),g=t.createLinearGradient(57.2,0,66.8,0),g.addColorStop(0,n?n[0]:'#fff7e0'),g.addColorStop(.16,n?n[1]:'#fbe8c2'),g.addColorStop(.42,n?n[2]:'#f0d09c'),g.addColorStop(.68,n?n[3]:'#d7a878'),g.addColorStop(.86,n?n[4]:'#b98a5c'),g.addColorStop(1,n?n[5]:'#96704a'),t.fillStyle=g,tt(t,57.2,h,9.6,19.1,2),t.fill(),g=t.createRadialGradient(s,h+2,.4,s,h+2,8.5),g.addColorStop(0,'rgba(255,240,200,0.5)'),g.addColorStop(1,'rgba(255,224,160,0)'),t.save(),tt(t,57.2,h,9.6,19.1,2),t.clip(),t.fillStyle=g,t.fillRect(56.2,h-1,11.6,12),g=t.createLinearGradient(63.8,0,66.8,0),g.addColorStop(0,'rgba(255,206,140,0)'),g.addColorStop(1,'rgba(255,206,140,0.3)'),t.fillStyle=g,t.fillRect(63.8,h,f,19.3),t.restore();
const p=[[58.9,h+2,2.3,8.2],[61.7,-134.1,2,4.8],[64.6,-133.1,2.1,6.8],[66,h+4,1.3,3.8]];for(let e=0;e<p.length;e++){const o=p[e][0],a=p[e][1],l=p[e][2],n=p[e][3];t.fillStyle='rgba(46,24,8,0.22)',tt(t,o+.45,a+.4,l,n,l/2),t.fill(),g=t.createLinearGradient(o,0,o+l,0),g.addColorStop(0,i?i[0]:'#fff8e4'),g.addColorStop(.5,i?i[1]:'#f6dcae'),g.addColorStop(1,i?i[2]:'#cf9f70'),t.fillStyle=g,tt(t,o,a,l,n,l/2),t.fill();
const c=o+l/2,s=a+n-l/2;g=t.createRadialGradient(c-.2*l,s-.2*l,.2,c,s,.68*l),g.addColorStop(0,d?d[0]:'#fff9e8'),g.addColorStop(.6,d?d[1]:'#f3d6a6'),g.addColorStop(1,d?d[2]:'#c8986a'),t.fillStyle=g,t.beginPath(),t.arc(c,s,.56*l,0,r),t.fill(),t.fillStyle='rgba(255,255,255,0.5)',t.beginPath(),t.arc(c-.18*l,s-.22*l,.14*l,0,r),t.fill()
}
t.fillStyle='rgba(255,255,255,0.5)',tt(t,58.2,-132.9,1.25,12.9,.6),t.fill(),g=t.createLinearGradient(57.2,0,66.8,0),g.addColorStop(0,c?c[0]:'#fffbea'),g.addColorStop(.45,c?c[1]:'#fbe8be'),g.addColorStop(.8,c?c[2]:'#e3bd88'),g.addColorStop(1,c?c[3]:'#c99a6a'),t.fillStyle=g,t.beginPath();
for(let e=0;e<12;e++){const o=e*r/12,a=.32*Math.sin(2.3*e+1.1)+.22*Math.sin(3.7*e),l=s+Math.cos(o)*(f+a),n=h+Math.sin(o)*(1.7+.32*a);e?t.lineTo(l,n):t.moveTo(l,n)
}
t.closePath(),t.fill(),t.fillStyle=o?K(Y(o[1],o[2],.3)):'rgba(214,172,120,0.75)',t.save(),t.translate(62.15,-135.4),t.scale(1,.32),t.beginPath(),t.arc(0,0,.68*f,0,r),t.fill(),t.restore(),t.fillStyle='rgba(255,252,236,0.8)',t.beginPath(),t.arc(59.8,-135.75,.75,0,r),t.fill(),t.fillStyle='rgba(86,52,22,0.55)',t.beginPath(),t.arc(s,-135.4,.65,0,r),t.fill();
const b=62.3,m=-138.6;t.strokeStyle='#2a1810',t.lineWidth=1.05,t.lineCap='round',t.beginPath(),t.moveTo(s,-135.3),t.quadraticCurveTo(62.1,-137.1,b,m),t.stroke(),t.strokeStyle='rgba(120,84,54,0.7)',t.lineWidth=.45,t.beginPath(),t.moveTo(61.8,-135.9),t.lineTo(62.05,-137.9),t.stroke(),t.fillStyle='rgba(255,150,60,0.55)',t.beginPath(),t.arc(b,m,.45,0,r),t.fill()
}
(t)
}
),Qt.rod=function(){const t=l.metal||W.brass,e=h/2,o=.38*h;return te(-50,-e-.8,50,e+.8,function(a){const l=function(){const t=-49.15,l=49.15,r=.425-e,n=e-.425,i=Math.max(.3,o-.255);a.beginPath(),a.moveTo(t+i,r),a.lineTo(l-i,r),a.arcTo(l,r,l,r+i,i),a.lineTo(l,n-i),a.arcTo(l,n,l-i,n,i),a.lineTo(t+i,n),a.arcTo(t,n,t,n-i,i),a.lineTo(t,r+i),a.arcTo(t,r,t+i,r,i),a.closePath()
}
;a.save(),l(),a.clip();
let r=a.createLinearGradient(0,-e,0,e);r.addColorStop(0,H(U(t.d,.6),1)),r.addColorStop(.06,H(J(t.l,.4),1)),r.addColorStop(.13,H(J(t.l,.72),1)),r.addColorStop(.2,H(J(t.l,.9),1)),r.addColorStop(.34,H(t.l,1)),r.addColorStop(.41,H(t.m,1)),r.addColorStop(.45,H(Y(t.d,t.e,.4),.95)),r.addColorStop(.5,H(Y(t.m,t.l,.3),1)),r.addColorStop(.56,H(t.m,1)),r.addColorStop(.8,H(Y(t.m,t.d,.5),1)),r.addColorStop(.94,H(t.d,1)),r.addColorStop(1,H(U(t.d,.62),1)),a.fillStyle=r,a.fillRect(-51,-e-1,102,h+2),r=a.createLinearGradient(-50,0,50,0),r.addColorStop(0,'rgba(255,250,232,0.16)'),r.addColorStop(.42,'rgba(255,250,232,0)'),r.addColorStop(.68,'rgba(0,0,0,0)'),r.addColorStop(1,'rgba(0,0,0,0.26)'),a.fillStyle=r,a.fillRect(-51,-e-1,102,h+2),a.lineCap='round',r=a.createLinearGradient(-46,0,42,0),r.addColorStop(0,'rgba(255,252,240,0)'),r.addColorStop(.1,'rgba(255,252,240,0.62)'),r.addColorStop(.45,'rgba(255,252,240,0.5)'),r.addColorStop(.8,'rgba(255,252,240,0.22)'),r.addColorStop(1,'rgba(255,252,240,0)'),a.strokeStyle=r;
const n=.24*h-e;a.globalAlpha=.3,a.lineWidth=Math.max(.45,.26*h),a.beginPath(),a.moveTo(-44,n),a.lineTo(40,n),a.stroke(),a.globalAlpha=1,a.lineWidth=Math.max(.26,.085*h),a.beginPath(),a.moveTo(-44,n),a.lineTo(40,n),a.stroke(),a.restore(),l(),a.lineWidth=Math.max(.3,.06*h),a.strokeStyle='rgba(10,6,3,0.72)',a.stroke()
}
)
}
(),Qt.gold=function(t){const e=Xt(t,t);if(!e)return null;
const o=e.cx,a=107.52;o.translate(128,128),o.fillStyle='#5c3808',o.beginPath(),o.arc(5.16096,6.23616,a,0,r),o.fill();

R10JS03

R10JS04

R10JS05

R10JS06

