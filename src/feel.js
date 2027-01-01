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
(256),Qt.coin=function(t,e,o){const a=Xt(o,o);if(!a)return null;
const l=a.cx;l.scale(2,2);
const n=e.m,i=e.l,d=e.d,c=function(t,e,o,a){l.fillStyle='rgba(255,255,255,'+a+')',l.beginPath(),l.arc(t,e,o,0,r),l.fill()
}
,s=function(t,e,o,a,n){l.save(),l.translate(t,e),n&&l.rotate(n),l.scale(1,a/o),l.beginPath(),l.arc(0,0,o,0,r),l.fill(),l.restore()
}
,f=function(t,e,o){const a=l.createRadialGradient(t,e,3,64,68,o);return a.addColorStop(0,H(J(i,.8),1)),a.addColorStop(.17,H(i,1)),a.addColorStop(.46,H(n,1)),a.addColorStop(.84,H(U(n,.9),1)),a.addColorStop(1,H(d,1)),a
}
,h=function(){return H(Y(d,n,.18),.95)
}
,g=function(t,e,o){const a=l.createRadialGradient(t+2,e+2.4,.2*o,t+3.2,e+3.8,1.12*o);a.addColorStop(0,'rgba(10,5,2,0.46)'),a.addColorStop(.62,'rgba(10,5,2,0.22)'),a.addColorStop(1,'rgba(10,5,2,0)'),l.fillStyle=a,l.beginPath(),l.arc(t+3.2,e+3.8,1.12*o,0,r),l.fill()
}
;if(0===t){const t=52;g(64,64,54),l.fillStyle=H(U(d,.7),.95),l.beginPath(),l.arc(66,67,t,0,r),l.fill(),l.fillStyle=H(d,.95),l.beginPath(),l.arc(65.4,66.2,t,0,r),l.fill();
const e=l.createLinearGradient(12,12,116,116);e.addColorStop(0,H(J(i,.65),1)),e.addColorStop(.26,H(i,1)),e.addColorStop(.56,H(n,1)),e.addColorStop(.84,H(d,1)),e.addColorStop(1,H(U(d,.72),1)),l.fillStyle=e,l.beginPath(),l.arc(64,64,t,0,r),l.fill(),l.lineWidth=3.2,l.strokeStyle=H(d,.85),l.beginPath(),l.arc(64,63.4,t-1.4,0,r),l.stroke(),l.lineWidth=1.8,l.strokeStyle=H(J(i,.45),.72),l.beginPath(),l.arc(64,63.4,t-6.4,-2.7,-.55),l.stroke(),l.lineWidth=1.5;
for(let t=0;t<44;t++){const e=t*r/44,o=Math.cos(e),a=Math.sin(e);l.strokeStyle=t%2?H(d,.55):H(J(i,.4),.42),l.beginPath(),l.moveTo(64+45.4*o,64+45.4*a),l.lineTo(64+50.2*o,64+50.2*a),l.stroke()
}
const o=l.createRadialGradient(48,45,3,64,66,46);o.addColorStop(0,H(J(i,.8),1)),o.addColorStop(.3,H(i,1)),o.addColorStop(.62,H(n,1)),o.addColorStop(.9,H(U(n,.82),1)),o.addColorStop(1,H(d,1)),l.fillStyle=o,l.beginPath(),l.arc(64,64,41,0,r),l.fill(),l.lineWidth=2.2,l.strokeStyle=H(d,.8),l.beginPath(),l.arc(64,64,41,0,r),l.stroke(),l.lineWidth=1.6,l.strokeStyle=H(J(i,.35),.55),l.beginPath(),l.arc(64,64,36.4,0,r),l.stroke();
const a=function(t,e,o,a){l.beginPath();
for(let r=0;r<10;r++){const n=-Math.PI/2+r*Math.PI/5,i=r%2?a:o,d=t+Math.cos(n)*i,c=e+Math.sin(n)*i;r?l.lineTo(d,c):l.moveTo(d,c)
}
l.closePath()
}
;a(65.4,66.2,19.4,8.6),l.fillStyle=H(d,.88),l.fill(),a(64,64,19,8.4),l.fillStyle=H(J(i,.62),.96),l.fill(),l.fillStyle='rgba(255,255,255,0.88)',s(44,37,15,6.2,-.6),c(86,86,3.4,.5),c(31,80,2.6,.4),l.lineCap='round',l.lineWidth=2.6,l.strokeStyle='rgba(255,255,255,0.55)',l.beginPath(),l.arc(64,64,45.5,-2.62,-1.95),l.stroke(),l.lineWidth=1.5,l.strokeStyle='rgba(255,196,110,0.45)',l.beginPath(),l.arc(64,64,44,.35,1.15),l.stroke()
}
else if(1===t){g(64,64,46),l.fillStyle=f(50,48,56),l.beginPath(),l.arc(64,64,42,0,r),l.fill(),l.lineWidth=4.2,l.strokeStyle=h(),l.beginPath(),l.arc(64,64,42,0,r),l.stroke(),l.lineWidth=2,l.strokeStyle=H(J(i,.5),.6),l.beginPath(),l.arc(64,64,39.4,-2.5,-1.6),l.stroke(),l.lineWidth=4.6,l.strokeStyle=H(J(i,.6),1),l.beginPath(),l.arc(64,64,32,0,r),l.stroke(),l.strokeStyle=H(J(n,.15),1),l.lineWidth=3;
for(let t=0;t<8;t++){const e=t*Math.PI/4+.2;l.beginPath(),l.moveTo(64+8*Math.cos(e),64+8*Math.sin(e)),l.lineTo(64+28*Math.cos(e),64+28*Math.sin(e)),l.stroke()
}
l.fillStyle='rgba(255,255,255,0.93)',s(46,38,13.5,6.6,-.6),c(64,64,5.8,.85),c(82,82,3.6,.5)
}
else if(2===t){g(64,64,48);
const t=function(t){l.fillStyle=H(J(i,.12),1),l.beginPath(),l.moveTo(64+25*t,64),l.lineTo(64+46*t,44),l.lineTo(64+43*t,64),l.lineTo(64+46*t,84),l.closePath(),l.fill(),l.lineWidth=3.2,l.strokeStyle=h(),l.stroke()
}
;t(-1),t(1);
const e=function(){l.save(),l.translate(64,64),l.scale(1,.84),l.beginPath(),l.arc(0,0,30.5,0,r),l.restore()
}
;l.fillStyle=f(52,48,42),e(),l.fill(),l.lineWidth=4.2,l.strokeStyle=h(),e(),l.stroke(),l.lineWidth=1.8,l.strokeStyle=H(J(i,.5),.55),l.beginPath(),l.arc(64,64,26,-2.5,-1.7),l.stroke(),l.fillStyle='rgba(255,255,255,0.5)',l.beginPath(),l.moveTo(50,44),l.lineTo(58,40),l.lineTo(75,84),l.lineTo(67,88),l.closePath(),l.fill(),l.beginPath(),l.moveTo(66,40),l.lineTo(72,40),l.lineTo(88,78),l.lineTo(82,82),l.closePath(),l.fill(),l.fillStyle='rgba(255,255,255,0.92)',s(50,50,14.5,7.4,-.6),c(79,79,4.2,.55)
}
else if(3===t){g(64,64,48),l.save(),l.translate(64,65),l.rotate(-Math.PI/2),l.beginPath();
for(let t=0;t<10;t++){const e=t*Math.PI/5,o=t%2?23:44;t?l.lineTo(Math.cos(e)*o,Math.sin(e)*o):l.moveTo(Math.cos(e)*o,Math.sin(e)*o)
}
l.closePath(),l.restore(),l.fillStyle=f(52,50,52),l.fill(),l.lineWidth=4.2,l.strokeStyle=h(),l.stroke(),l.lineWidth=1.8,l.strokeStyle=H(J(i,.55),.5),l.beginPath(),l.arc(64,64,38,-2.45,-1.75),l.stroke(),l.fillStyle='rgba(255,255,255,0.85)',s(51,46,12.5,6.4,-.6);
const t=[[58,52,4.6,'#ff5c8a'],[76,58,4.2,'#6ee7ff'],[66,70,4.6,'#8dff6a'],[50,70,3.8,'#ff9a3c'],[74,82,4.2,'#c08bff'],[58,88,4,'#ff5c8a'],[82,74,3.2,'#6ee7ff']];for(let e=0;e<t.length;e++)l.fillStyle='rgba(40,20,6,0.32)',l.beginPath(),l.arc(t[e][0]+.8,t[e][1]+1,t[e][2],0,r),l.fill(),l.fillStyle=t[e][3],l.beginPath(),l.arc(t[e][0],t[e][1],t[e][2],0,r),l.fill(),c(t[e][0]-1.2,t[e][1]-1.4,1.3,.65)
}
else{g(64,68,42),l.strokeStyle='#3fbf5e',l.lineWidth=5,l.beginPath(),l.moveTo(51,62),l.quadraticCurveTo(57,32,69,24),l.stroke(),l.beginPath(),l.moveTo(85,60),l.quadraticCurveTo(77,34,69,24),l.stroke();
const t=function(t,e,o){l.save(),l.translate(t,e),l.rotate(o),l.scale(1,.55),l.beginPath(),l.arc(0,0,15,0,r),l.restore()
}
;l.fillStyle='#63e07c',t(82,33,.45),l.fill(),l.lineWidth=3,l.strokeStyle='rgba(30,120,60,0.7)',t(82,33,.45),l.stroke();
const e=function(t,e,o){const a=l.createRadialGradient(t-.36*o,e-.4*o,.1*o,t,e,o);a.addColorStop(0,H(J(i,.6),1)),a.addColorStop(.26,H(i,1)),a.addColorStop(.5,H(n,1)),a.addColorStop(.82,H(U(n,.86),1)),a.addColorStop(1,H(d,1)),l.fillStyle=a,l.beginPath(),l.arc(t,e,o,0,r),l.fill(),l.lineWidth=4.2,l.strokeStyle=h(),l.beginPath(),l.arc(t,e,o,0,r),l.stroke(),c(t-.34*o,e-.4*o,.32*o,.92),c(t+.32*o,e+.3*o,.13*o,.5),l.fillStyle='rgba(255,255,255,0.85)',s(t-.36*o,e-.06*o,.36*o,.17*o,-.6)
}
;e(49,85,23.5),e(85,80,19)
}
return a
}
(R.kind,R,256),Qt.halo=ot(l.glow);
const t=ee(i.m,i.l,i.d,i.gloss);if(Qt.gummy=t?{cv:t.cv,box:9.6}:null,1===i.flag){Qt.rainbows=[];
for(let t=0;t<12;t++){const e=Z(t/12,.95,.62),o=ee(e,Y(e,u,.72),U(e,.62),i.gloss);o&&Qt.rainbows.push({cv:o.cv,box:9.6})
}
}
else Qt.rainbows=null
}
function le(){if(E=null,'undefined'==typeof document||!B)return;
const{w:t,h:e,dpr:o,cx:n,cy:i,R:d,ui:c,s:s}=B,f=document.createElement('canvas');f.width=Math.max(1,Math.round(t*o)),f.height=Math.max(1,Math.round(e*o));
const h=f.getContext('2d');if(!h)return;
h.setTransform(o,0,0,o,0,0);
const g=l,u=et(Zt(String(a.theme)+(g.surface?'|wood-v9':'|wood-v8')));let p=h.createLinearGradient(0,0,0,e);p.addColorStop(0,H(J(g.woodTop,.13),1)),p.addColorStop(.22,H(g.woodTop,1)),p.addColorStop(.52,H(g.woodMid,1)),p.addColorStop(.82,H(U(g.woodBot,1.05),1)),p.addColorStop(1,H(U(g.woodBot,.72),1)),h.fillStyle=p,h.fillRect(0,0,t,e);
const b=Math.max(4,Math.round(e/(150*c))),m=e/b;for(let e=0;e<b;e++){const o=e*m;h.fillStyle=e%2?'rgba(0,0,0,0.055)':'rgba(255,214,160,0.032)',h.fillRect(0,o,t,m);
const a=u();h.fillStyle=a<.5?'rgba(255,210,150,'+(.02+.04*a).toFixed(3)+')':'rgba(12,6,2,'+(.025+.05*(a-.5)).toFixed(3)+')',h.fillRect(0,o,t,m);
const l=Math.max(1.4,2.4*c);if(h.fillStyle='rgba(10,5,2,0.26)',h.fillRect(0,o,t,2.2*l),h.fillStyle='rgba(8,4,2,0.62)',h.fillRect(0,o+.45*l,t,l),h.fillStyle='rgba(255,214,160,0.11)',h.fillRect(0,o+1.75*l,t,Math.max(1,.5*l)),u()<.6){const e=t*(.1+.8*u());h.fillStyle='rgba(8,4,2,0.42)',h.fillRect(e,o,Math.max(1,1.5*c),m),h.fillStyle='rgba(255,214,160,0.08)',h.fillRect(e+Math.max(1,1.5*c),o,Math.max(1,c),m)
}
}
for(let o=0;o<14;o++){const o=u()*e,a=(3+8*u())*c,l=u()<.3;h.strokeStyle=l?H(g.grainLight,.04+.06*u()):H(g.grainDark,.08+.12*u()),h.lineWidth=.5+1.3*u(),h.lineCap='round',h.beginPath(),h.moveTo(.05*-t,o),h.bezierCurveTo(.28*t,o+(2*u()-1)*a,.64*t,o+(2*u()-1)*a,1.05*t,o+(2*u()-1)*a*.5),h.stroke()
}
const S=Math.round(80+52*c);for(let o=0;o<S;o++){const o=u()*e,a=.1*-t+u()*t*.9,l=t*(.16+.62*u()),r=(2.5+10*u())*c,n=u()<.3;h.strokeStyle=n?H(g.grainLight,.045+.075*u()):H(g.grainDark,.08+.2*u()),h.lineWidth=.5+2.4*u(),h.lineCap='round',h.beginPath(),h.moveTo(a,o),h.bezierCurveTo(a+.3*l,o+(2*u()-1)*r,a+.64*l,o+(2*u()-1)*r,a+l,o+(2*u()-1)*r*.4),h.stroke()
}
for(let o=0;o<5;o++){const o=t*(.07+.86*u()),a=e*(.08+.84*u()),l=(8+12*u())*c;h.save(),h.translate(o,a),h.scale(1,.58);
const n=h.createRadialGradient(0,0,0,0,0,1.15*l);n.addColorStop(0,H(g.grainDark,.78)),n.addColorStop(.42,H(g.grainDark,.5)),n.addColorStop(.7,H(g.grainDark,.16)),n.addColorStop(1,H(g.grainDark,0)),h.fillStyle=n,h.beginPath(),h.arc(0,0,1.15*l,0,r),h.fill();
for(let t=1;t<=5;t++)h.strokeStyle=t%2?H(g.grainDark,.34):H(g.grainLight,.16),h.lineWidth=.9+1.1*u(),h.beginPath(),h.arc(0,0,l*(.34+.3*t),0,r),h.stroke();
h.restore();
for(let t=0;t<4;t++){const e=a+(t-1.5)*l*.55+(2*u()-1)*l*.2,r=l*(3.4+2.4*u());h.strokeStyle=t%2?H(g.grainDark,.15+.1*u()):H(g.grainLight,.07+.05*u()),h.lineWidth=.8+1.4*u(),h.beginPath(),h.moveTo(o-r,e+(u()-.5)*l*.4),h.bezierCurveTo(o-.35*r,e-l*(.8+.5*u()),o+.35*r,e-l*(.8+.5*u()),o+r,e+(u()-.5)*l*.4),h.stroke()
}
}
if('gilded'===g.surface){for(let o=0;o<28;o++){const o=u()*e,a=.05*-t+u()*t*.8,l=t*(.12+.34*u()),r=(4+10*u())*c;h.strokeStyle=H(g.grainLight,.2+.26*u()),h.lineWidth=(1+1.6*u())*c,h.lineCap='round',h.beginPath(),h.moveTo(a,o),h.bezierCurveTo(a+.3*l,o+(2*u()-1)*r,a+.66*l,o+(2*u()-1)*r,a+l,o+(u()-.5)*r*.5),h.stroke()
}
for(let o=0;o<110;o++){const o=u()*t,a=u()*e;h.fillStyle=H([255,236,168],.18+.4*u()),h.beginPath(),h.arc(o,a,(.5+.9*u())*c,0,r),h.fill()
}
p=h.createRadialGradient(.5*t,.42*e,.1*Math.min(t,e),.5*t,.5*e,.7*Math.max(t,e)),p.addColorStop(0,H(g.lamp,.14)),p.addColorStop(.6,H(g.lamp,.04)),p.addColorStop(1,H(g.lamp,0)),h.fillStyle=p,h.fillRect(0,0,t,e)
}
else if('ruby'===g.surface){for(let o=0;o<260;o++){const o=u()*t,a=u()*e,l=(8+26*u())*c;h.strokeStyle=u()<.5?H([255,168,178],.05+.07*u()):H(g.grainDark,.1+.12*u()),h.lineWidth=(.6+.8*u())*c,h.beginPath(),h.moveTo(o,a),h.lineTo(o+3*(u()-.5)*c,a+l),h.stroke()
}
h.save(),h.translate(.18*t,.06*e),h.rotate(-.32),h.scale(1,.3),p=h.createRadialGradient(0,0,0,0,0,.52*Math.min(t,e)),p.addColorStop(0,H(g.lamp,.3)),p.addColorStop(.5,H(g.lamp,.1)),p.addColorStop(1,H(g.lamp,0)),h.fillStyle=p,h.beginPath(),h.arc(0,0,.52*Math.min(t,e),0,r),h.fill(),h.restore()
}
else if('jade'===g.surface)for(let o=0;o<14;o++){const o=e*(.04+.9*u()),a=.08*-t,l=t*(.7+.4*u()),r=(6+24*u())*c,n=h.createLinearGradient(a,o,a+l,o-.12*l);n.addColorStop(0,H([214,255,236],0)),n.addColorStop(.35,H([214,255,236],.07+.1*u())),n.addColorStop(.7,H([214,255,236],.02)),n.addColorStop(1,H([214,255,236],0)),h.fillStyle=n,h.save(),h.translate(a,o),h.rotate(-.07),h.fillRect(0,0,l,r),h.restore()
}
p=h.createRadialGradient(.16*t,.05*e,0,.18*t,.08*e,1*Math.max(t,e)),p.addColorStop(0,H(g.lamp,.95*g.lampA)),p.addColorStop(.34,H(g.lamp,.5*g.lampA)),p.addColorStop(.68,H(g.lamp,.16*g.lampA)),p.addColorStop(1,H(g.lamp,0)),h.fillStyle=p,h.fillRect(0,0,t,e),h.save(),h.translate(.2*t,.1*e),h.rotate(-.35),h.scale(1,.26),p=h.createRadialGradient(0,0,0,0,0,.42*Math.min(t,e)),p.addColorStop(0,H(J(g.lamp,.35),.22)),p.addColorStop(.55,H(g.lamp,.07)),p.addColorStop(1,H(g.lamp,0)),h.fillStyle=p,h.beginPath(),h.arc(0,0,.42*Math.min(t,e),0,r),h.fill(),h.restore();

const y=n+F*s,x=i+-128*s;p=h.createRadialGradient(y,x,0,y,x,Math.max(70,.64*d)),p.addColorStop(0,H(g.glow,.3*(.6+g.lampA))),p.addColorStop(.36,H(g.glow,.12*(.6+g.lampA))),p.addColorStop(1,H(g.glow,0)),h.fillStyle=p,h.fillRect(0,0,t,e),p=h.createRadialGradient(.5*t,.44*e,.28*Math.min(t,e),.5*t,.5*e,.82*Math.max(t,e)),p.addColorStop(0,'rgba(6,3,1,0)'),p.addColorStop(.62,'rgba(6,3,1,0.12)'),p.addColorStop(.86,'rgba(6,3,1,0.4)'),p.addColorStop(1,'rgba(4,2,1,0.72)'),h.fillStyle=p,h.fillRect(0,0,t,e),p=h.createLinearGradient(0,.72*e,0,e),p.addColorStop(0,'rgba(6,3,1,0)'),p.addColorStop(1,'rgba(4,2,1,0.42)'),h.fillStyle=p,h.fillRect(0,.72*e,t,.28*e),p=h.createLinearGradient(0,0,.12*t,0),p.addColorStop(0,'rgba(6,3,1,0.3)'),p.addColorStop(1,'rgba(6,3,1,0)'),h.fillStyle=p,h.fillRect(0,0,.12*t,e),p=h.createLinearGradient(t,0,.88*t,0),p.addColorStop(0,'rgba(6,3,1,0.3)'),p.addColorStop(1,'rgba(6,3,1,0)'),h.fillStyle=p,h.fillRect(.88*t,0,.12*t,e),h.save(),h.translate(n+.1*d,i+.12*d),h.scale(1,.3),p=h.createRadialGradient(0,0,.6*d,0,0,1.36*d),p.addColorStop(0,'rgba(6,3,1,0.62)'),p.addColorStop(.55,'rgba(6,3,1,0.42)'),p.addColorStop(.82,'rgba(6,3,1,0.16)'),p.addColorStop(1,'rgba(6,3,1,0)'),h.fillStyle=p,h.beginPath(),h.arc(0,0,1.36*d,0,r),h.fill(),h.restore(),h.save(),h.translate(n+.02*d,i+.03*d),h.scale(1,.28),p=h.createRadialGradient(0,0,.78*d,0,0,1.1*d),p.addColorStop(0,'rgba(6,3,1,0)'),p.addColorStop(.66,'rgba(6,3,1,0)'),p.addColorStop(.82,'rgba(6,3,1,0.34)'),p.addColorStop(.93,'rgba(6,3,1,0.55)'),p.addColorStop(1,'rgba(6,3,1,0)'),h.fillStyle=p,h.beginPath(),h.arc(0,0,1.1*d,0,r),h.fill(),h.restore(),E=f,ae()
}
function re(){let t='undefined'!=typeof window&&window.innerWidth||360,o='undefined'!=typeof window&&window.innerHeight||640,a=0,l=0;try{const r=e.getBoundingClientRect();r&&r.width>0&&r.height>0&&(t=r.width,o=r.height,a=r.left||0,l=r.top||0)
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
(),s=V(Math.min(t,o)/390,.8,1.3),f=o>=.95*t,h=Math.max(12,16*s),g=function(){try{if('undefined'==typeof document)return 0;
const t=document.querySelector&&document.querySelector('.hud-top')||document.getElementById&&document.getElementById('hud-pot');if(t&&t.getBoundingClientRect){const e=t.getBoundingClientRect();if(e&&e.height>4)return e.bottom
}
}
catch(t){}
return 0
}
(),u=g>0?g-l+112*s:c.top+138*s,p=g>0?g-l+9*s:c.top+12*s+11+3+V(.076*t,27,38)+10,b=f?c.bottom+136*s+24:Math.max(c.bottom,12)+18,m=Math.max(80,t-c.left-c.right-2*h),S=Math.max(80,o-u-b),y=Math.max(40,Math.min(m,S)/2);B={w:t,h:o,dpr:r,ox:a,oy:l,cx:c.left+h+m/2,cy:u+S/2,R:y,s:y/n,ui:s,ss:c,hudY:p},le()
}
function ne(){D=function(t){if(!t)return l.accent;
const e=Q(l.accent);return Z(e[0]+.072*t,V(e[1]+.03*t,0,1),V(e[2]+.02*t,0,.72))
}
(z),j=ot(D);
try{const e=document.documentElement.style;e.setProperty('--accent',K(D)),e.setProperty('--accent-rgb',(t=D)[0]+','+t[1]+','+t[2]),e.setProperty('--accent-strong',K(function(t){const e=Q(t);return Z(e[0],V(e[1]+.08,.55,1),.34)
}
(D)))
}
catch(t){}
var t}
function ie(){let e=t(a.dot),o=e&&e.colors||{},r=e&&e.texture||{};const n=/rainbow/.test(a.dot)?1:/ghost/.test(a.dot)?2:0;i={m:$(o.main)||v.m,l:$(o.light)||v.l,d:$(o.dark)||v.d,g:$(o.glow)||v.g,chew:null==r.chew?v.chew:r.chew,gloss:null==r.gloss?v.gloss:r.gloss,grain:null==r.grain?v.grain:r.grain,flag:n},e=t(a.sweeper),o=e&&e.colors||{},r=e&&e.texture||{};
const d=e&&null!=C[e.shape]?C[e.shape]:0;s={kind:d,mat:d,m:$(o.main)||$(P[d][0]),l:$(o.light)||$(P[d][1]),d:$(o.dark)||$(P[d][2]),gloss:null==r.gloss?.8:r.gloss},e=t(a.coin),o=e&&e.colors||{};
let c=e&&null!=M[e.shape]?M[e.shape]:0;R={kind:c,m:$(o.main)||$(w[c][0]),l:$(o.light)||$(w[c][1]),d:$(o.dark)||$(w[c][2]),glow:$(o.glow)||$(w[c][1])},l=N(a.theme),e=t(a.trail),o=e&&e.colors||{},r=e&&e.texture||{};
const f=e&&null!=k[e.shape]?k[e.shape]:0;G={mode:f,m:$(o.main)||T.m,l:$(o.light)||T.l,g:$(o.glow)||T.g},O=ot(i.g),at=ot(R.glow),lt=null,rt=-1,B&&le(),ne()
}
let de=!1;function ce(){if(de)return;
de=!0;
const t=()=>{de=!1;
try{re()
}
catch(t){}
}
;'function'==typeof requestAnimationFrame?requestAnimationFrame(t):setTimeout(t,50)
}
if('undefined'!=typeof window&&window.addEventListener)try{window.addEventListener('resize',ce,{passive:!0}),window.addEventListener('orientationchange',ce,{passive:!0})
}
catch(t){}
function se(t){ct.length>=150&&ct.shift(),t.m=t.l,ct.push(t)
}
function fe(t,e,o,a,l,n,i,d,c,s,f,h){for(let g=0;g<o;g++){const o=Math.random()*r,g=_(a,l);se({x:t,y:e,vx:Math.cos(o)*g,vy:Math.sin(o)*g,l:_(n,i),z:_(d,c),rgb:s,d:f,k:h||0})
}
}
function he(t,e,o,a,l,r,n,i){st.push({x:t,y:e,r0:o,r1:a,l:l,m:l,rgb:r,w:n,d:i||0})
}
function ge(t,e){t>=(gt>0?ft*Math.pow(Math.max(0,1-ht/gt),2):0)&&(ft=t,ht=0,gt=e)
}
function ue(t){return 1===i.flag?Z(.14*t%1,.95,.62):i.m
}
function pe(t,e,o){const a=e.player||{},l=Number.isFinite(t.x)?t.x:Number(a.x)||0,r=Number.isFinite(t.y)?t.y:Number(a.y)||0,n=t.type;if(ue(o),'coin'===n){he(l,r,2.4,16,.38,R.glow,1.9),he(l,r,1.4,9,.26,u,1.1,.03),fe(l,r,10,16,62,.24,.5,1.1,2.4,J(R.m,.1),.9,1),fe(l,r,5,10,36,.26,.5,1,2,u,.9,1);
const t=Math.max(Number(e.pot)||0,0),o=t>0?Math.min(64,Math.ceil(64*Math.pow(Math.min(1,t/200),.9))):Math.min(64,Et.length+1),a=Math.max(0,o-Et.length);for(let t=0;t<a;t++){const e=Et.length,o=Me(e);Et.push({set:!1,rot:.5*_(-1,1)}),Dt.push({sx:l,sy:r,tx:o.x,ty:o.y,age:0,dl:.03+.05*Math.min(t,6),dur:_(.26,.36),slot:e})
}
pt=1,mt=1,Rt=1
}
else if('bank'===n){ge(8,.32),fe(l,r,16,20,78,.32,.7,1.2,2.6,D,.9,1),fe(l,r,8,12,46,.3,.6,1,2.2,J(D,.5),.9,1),he(l,r,4,26,.36,D,1.2);
const t=function(){if(B&&'undefined'!=typeof document)try{const t=document.getElementById&&document.getElementById('hud-score')||document.querySelector&&document.querySelector('.hud-cell--left');if(t&&t.getBoundingClientRect){const e=t.getBoundingClientRect();if(e&&e.width>0&&e.height>4)return{x:(e.left+.5*e.width-B.ox-B.cx)/B.s,y:(e.top+.5*e.height-B.oy-B.cy)/B.s}
}
}
catch(t){}
return B?{x:.7*-B.R/B.s,y:-(B.R+26*B.ui)/B.s}:{x:-60,y:-110}
}
(),e=Et.length,o=Math.min(e,10);for(let a=0;a<o;a++){const l=Me(Math.floor(a*(e-1)/Math.max(1,o-1))),r=t.x+_(-3,3),n=t.y+_(-2.6,2.6),i=r-l.x,d=n-l.y,c=Math.hypot(i,d)||1;let s=-d/c,f=i/c;f>0&&(s=-s,f=-f);
const h=.16*c;se({x:l.x,y:l.y,vx:0,vy:0,l:1,m:1,z:_(1.7,2.2),rgb:[255,214,94],d:.95,k:5,sx:l.x,sy:l.y,tx:r,ty:n,bx:(l.x+r)/2+s*h,by:(l.y+n)/2+f*h,dl:.03*a,dur:_(.42,.58),age:0})
}
Et.length=0,Dt.length=0,bt=1,pt=0
}
else if('tierup'===n)Bt=1,he(0,0,8,98,.62,D,1.8),he(0,0,4,68,.5,J(D,.4),1,.08),fe(0,-100,10,14,46,.3,.6,1,2.2,D,.9,1),bt=1;
else if('bounce'===n){wt=1;
let t=l,e=r;const o=Math.hypot(l,r);o>1&&(t=98*l/o,e=98*r/o);
for(let o=0;o<6;o++){const a=Math.atan2(e,t)+Math.PI+_(-.7,.7),l=_(6,22);se({x:t,y:e,vx:Math.cos(a)*l,vy:Math.sin(a)*l-6,l:_(.4,.68),z:_(2.2,3.6),rgb:o%2?[214,202,190]:[176,162,150],d:.9,k:7})
}
he(t,e,3,14,.24,[236,226,210],1.1),mt=1
}
else if('grace'===n){let e=Number(t.ms);(!Number.isFinite(e)||e<=0)&&(e=1400),Gt=V(e>25?e/1e3:e,.2,12),At=Gt,Nt=Math.min(.24,.45*Gt),Lt=l,It=r
}
else if('hit'===n)ge(15,.25),At=0,Nt=0,wt=0,fe(l,r,24,18,92,.12,.25,1.2,3,g,.9,1),fe(l,r,9,10,56,.1,.24,1,2.2,u,.9,1),he(l,r,5,42,.25,g,1.8),ut=.8,ve(!1);
else if('fuseout'===n){ge(8,.22),ut=Math.max(ut,.55),zt=1;
for(let t=0;t<10;t++)se({x:62.3+_(-1,1),y:-138.6+_(-1.5,1.5),vx:_(-5,9),vy:_(-20,-8),l:_(.7,1.3),z:_(3,5.2),rgb:t%2?[232,222,210]:[186,174,162],d:.96,k:7});
ve(!0)
}
}
function be(t,e,o,a,l,r,n){const i=o-d,c=a+d;if(c-i>.6)if(Qt.rod)!function(t,e,o){const a=Qt.rod;if(!a)return;
const l=o-e;if(!(l>.2))return;
const r=a.cv.width,n=a.cv.height,i=a.h,d=a.ppu||Qt.ppu,c=Math.min(l/2,.62*h);if(l<=2*c+.2)return void t.drawImage(a.cv,0,0,r,n,e,-i/2,l,i);
const s=Math.max(1,Math.round(c*d)),f=l-2*c;t.drawImage(a.cv,0,0,s,n,e,-i/2,c,i),t.drawImage(a.cv,s,0,Math.max(1,r-2*s),n,e+c,-i/2,f,i),t.drawImage(a.cv,r-s,0,s,n,o-c,-i/2,c,i)
}
(t,i,c);
else{const o=W[A[e]||'brass'],a=t.createLinearGradient(0,-h/2,0,h/2);a.addColorStop(0,H(o.d,1)),a.addColorStop(.12,H(o.l,1)),a.addColorStop(.3,H(J(o.l,.42),1)),a.addColorStop(.46,H(o.m,1)),a.addColorStop(.8,H(o.d,1)),a.addColorStop(1,H(o.e,1)),t.fillStyle=a,function(t,e,o,a){t.beginPath(),function(t,e,o,a){const l=Math.max(.2,o-e),r=Math.min(a/2,l/2),n=-a/2;t.moveTo(e+r,n),t.lineTo(e+l-r,n),t.arcTo(e+l,n,e+l,n+r,r),t.lineTo(e+l,n+a-r),t.arcTo(e+l,n+a,e+l-r,n+a,r),t.lineTo(e+r,n+a),t.arcTo(e,n+a,e,n+a-r,r),t.lineTo(e,n+r),t.arcTo(e,n,e+r,n,r),t.closePath()
}
(t,e,o,a)
}
(t,i,c,h),t.fill()
}
}
function me(t){for(let e=0;e<st.length;e++){const o=st[e];if(o.d>0)continue;
const a=1-o.l/o.m,l=1-Math.pow(1-a,3);t.strokeStyle=H(o.rgb,.8*(1-a)),t.lineWidth=o.w*(1-.55*a),t.beginPath(),t.arc(o.x,o.y,o.r0+(o.r1-o.r0)*l,0,r),t.stroke()
}
}
function Se(t){if(Qt.floor?t.drawImage(Qt.floor.cv,-100,-100,200,200):(t.fillStyle=H(l.innerTop,1),t.beginPath(),t.arc(0,0,99.3,0,r),t.fill()),Ft>0){t.save(),t.beginPath(),t.arc(0,0,99.3,0,r),t.clip();
const e=t.createRadialGradient(34,-66,4,34,-56,150);e.addColorStop(0,H(g,.17*Ft)),e.addColorStop(1,H(g,0)),t.fillStyle=e,t.fillRect(-100,-100,200,200),t.restore()
}
}
function ye(t){if(Qt.glass&&t.drawImage(Qt.glass.cv,-110.5,-110.5,221,221),Bt>0){const e=Bt*Bt;t.save(),t.strokeStyle=H(D,.6*e),t.lineWidth=6,t.beginPath(),t.arc(0,0,101.8,0,r),t.stroke(),t.strokeStyle=H(J(D,.5),.7*e),t.lineWidth=1.8,t.beginPath(),t.arc(0,0,101.8,0,r),t.stroke(),t.restore()
}
}
function xe(t){Qt.rim&&t.drawImage(Qt.rim.cv,46,-141,32,33)
}
function Ce(t,e,o,a,l){if(a){t.save();
const o=t.createLinearGradient(0,-138.6,0,-165.8);o.addColorStop(0,'rgba(232,224,214,0.75)'),o.addColorStop(.55,'rgba(214,206,196,0.4)'),o.addColorStop(1,'rgba(210,202,192,0)'),t.strokeStyle=o,t.lineWidth=1.15,t.lineCap='round',t.beginPath();
for(let o=0;o<=16;o++){const a=o/16,l=-138.6-27*a,r=62.3+Math.sin(1.6*e+5*a-.4)*(.35+2.9*a)+.7*a*Math.sin(2.7*e-2.2*a);o?t.lineTo(r,l):t.moveTo(r,l)
}
return t.stroke(),t.fillStyle='rgba(255,120,36,'+(.34+.2*Math.sin(5*e)).toFixed(3)+')',t.beginPath(),t.arc(62.3,-138.2,.85,0,r),t.fill(),t.fillStyle='rgba(120,104,92,0.5)',t.beginPath(),t.arc(62.3,-138.6,.55,0,r),t.fill(),void t.restore()
}
const n=R.flame||{top:[255,182,69],topD:[224,96,26],mid:[255,138,42],midD:[204,72,20],deep:[244,89,28],deepD:[172,42,18],inn:[255,232,140],innD:[255,170,74]},i=R.flame?Y(R.glow,[255,255,255],.25):[255,176,86],d=R.flame?R.glow:[255,150,60],c=62.3,s=-138.6,f=V(o,0,1),h=V(1-f,0,1),g=V(l>0?1-l/2:(.25-f)/.25,0,1),u=(.3+.7*Math.pow(f,.8))*(1-.16*g),p=.42+.58*f,b=V((.34-f)/.34,0,1),m=.5+.5*Math.sin(12.7*e+1.4*Math.sin(5.3*e)),S=.5+.5*Math.sin(29*e+2.4*Math.sin(7.1*e)),y=11.2*u*(.86+.14*m)*(1-.38*g*S*S),x=(.14*Math.sin(6.4*e)+.36*b*Math.sin(14.7*e)+g*(.6*Math.sin(22.3*e)+.4*Math.sin(33.1*e+1.3)))*u,C=3.3*u*(.92+.08*m)*(1-.22*g*S);if(Qt.halo){const e=15*u+7;t.save(),t.globalAlpha=V(.26+.42*f+.06*m,0,.9),t.drawImage(Qt.halo,c-e,s-.42*y-e,2*e,2*e),t.restore()
}
const M=t.createRadialGradient(c,s-.42*y,0,c,s-.42*y,19*u+4);M.addColorStop(0,H(i,.08+.18*f+.05*m*f)),M.addColorStop(.5,H(d,.04+.08*f)),M.addColorStop(1,H(d,0)),t.fillStyle=M,t.beginPath(),t.arc(c,s-.42*y,19*u+4,0,r),t.fill(),t.save(),t.translate(c,s),t.fillStyle='rgba(130,180,255,'+(.2+.35*p).toFixed(3)+')',t.save(),t.scale(1,.6),t.beginPath(),t.arc(0,-.9,.52*C,0,r),t.fill(),t.restore();
const k=5.2*x,v=-y;t.beginPath(),t.moveTo(k,v),t.bezierCurveTo(.95*C+2.2*x,.6*-y,1.12*C,.26*-y,.52*C,.07*-y),t.quadraticCurveTo(0,1.6,.52*-C,.07*-y),t.bezierCurveTo(1.12*-C,.26*-y,.95*-C+2.2*x,.6*-y,k,v),t.closePath();
const P=t.createLinearGradient(0,0,0,v);if(P.addColorStop(0,H(Y(n.top,n.topD,h),p)),P.addColorStop(.55,H(Y(n.mid,n.midD,h),p)),P.addColorStop(1,H(Y(n.deep,n.deepD,h),p)),t.fillStyle=P,t.fill(),t.beginPath(),t.moveTo(.5*k,.56*v),t.bezierCurveTo(.55*C,.34*-y,.62*C,.16*-y,.3*C,.05*-y),t.quadraticCurveTo(0,1,.3*-C,.05*-y),t.bezierCurveTo(.62*-C,.16*-y,.55*-C,.34*-y,.5*k,.56*v),t.closePath(),t.fillStyle=H(Y(n.inn,n.innD,h),.96*(.5+.5*f)),t.fill(),t.fillStyle=H(R.flame?Y([255,252,236],n.top,.35):[255,250,220],.32+.58*f),t.save(),t.scale(1,.8),t.beginPath(),t.arc(0,.16*-y,.28*C,0,r),t.fill(),t.restore(),t.fillStyle='rgba(255,255,246,'+(.3+.5*f).toFixed(3)+')',t.save(),t.scale(1,.9),t.beginPath(),t.arc(-.06*C,.28*-y,.13*C,0,r),t.fill(),t.restore(),g>.01){const o=-y-2;for(let a=0;a<3;a++){const l=(e*(.62+.14*a)+.37*a)%1,n=1.4*x+2.6*Math.sin(5*e+2.1*a)*l+l*l*2.6,i=o-l*(12+4*a),d=1+2.5*l,c=Math.min(.4,g*l*(1-l)*1.9);c<=.008||(t.fillStyle='rgba(216,206,194,'+c.toFixed(3)+')',t.beginPath(),t.arc(n,i,d,0,r),t.fill())
}
}
t.restore()
}
function Me(t){t=Math.max(0,Math.min(63,Math.floor(t)));
let e=0;for(;e<m.length-1&&t>=S[e+1];)e++;
const o=t-S[e],a=m[e],l=et(7919*t+101),r=86-6.35*e;let n=0;return n=a%2==0?9.8*(o%2?-(.5+Math.floor(o/2)):.5+Math.floor(o/2)):0===o?0:9.8*(o%2?-1:1)*Math.ceil(o/2),{x:n+1*(l()-.5),y:r+.8*(l()-.5)}
}
function ke(t,e,o,a,l,n){if(!(l>.2))return;
const i=Qt.gold;if(t.save(),t.globalAlpha=n,t.fillStyle='rgba(8,4,2,0.42)',t.save(),t.translate(e+.16*l,o+.32*l),t.scale(1,.5),t.beginPath(),t.arc(0,0,1.02*l,0,r),t.fill(),t.restore(),t.translate(e,o),t.rotate(a),i){const e=1.1905;t.drawImage(i.cv,-l*e,-l*e,l*e*2,l*e*2)
}
else t.fillStyle='#e0a232',t.beginPath(),t.arc(0,0,l,0,r),t.fill(),t.lineWidth=Math.max(.5,.16*l),t.strokeStyle='rgba(74,40,8,0.9)',t.beginPath(),t.arc(0,0,l-.06*l,0,r),t.stroke(),t.fillStyle='rgba(255,255,255,0.4)',t.beginPath(),t.arc(-.3*l,-.34*l,.22*l,0,r),t.fill();
t.restore()
}
function ve(t,e){if(qt)return;
const o=[];for(let t=0;t<Et.length;t++){const e=Me(t);o.push({x:e.x,y:e.y,vx:0,vy:0,rot:_(-1,1),vr:0,rel:.1+_(0,.42),on:!1,rest:!1,z:_(.88,1.06)})
}

if(qt={t:0,coins:o,wasFuse:!!t,tip:0,done:!1},Et.length=0,Dt.length=0,Vt=0,We(),!Ot&&'function'==typeof setTimeout&&'undefined'!=typeof document)try{Ot=setTimeout(Ge,230)
}
catch(t){Ot=0
}
}
function Pe(t){const e=y,o=-e.x,a=-92-e.y,l=Math.cos(t),r=Math.sin(t);return{x:e.x+o*l-a*r,y:e.y+o*r+a*l}
}
function we(t,e){if(!qt)return;
qt.t+=t;
const o=qt.t,a=V(o/.42,0,1);qt.tip=1-Math.pow(1-a,3);
const l=.24*qt.tip,r=function(){if(!B)return 110;
if(B.h>.95*B.w){const t=(.4*B.h-12-B.oy-B.cy)/B.s;if(t>-96&&t<100)return t
}
return V((B.h-10*B.ui-B.oy-B.cy)/B.s-4,104,116)
}
(),n=B?(.5*B.w-10*B.ui-B.ox)/B.s:140;for(let e=0;e<qt.coins.length;e++){const a=qt.coins[e];if(!a.rest)if(a.on)a.vy+=460*t,a.x+=a.vx*t,a.y+=a.vy*t,a.rot+=a.vr*t,a.x>n-5&&(a.x=n-5,a.vx=.4*-Math.abs(a.vx),a.vr*=.6),a.x<5-n&&(a.x=5-n,a.vx=.4*Math.abs(a.vx),a.vr*=.6),a.y>r&&(a.y=r,Math.abs(a.vy)>26?(a.vy=.42*-a.vy,a.vx*=.72,a.vr=.12*a.vx+_(-3,3)):(a.vy=0,a.vx*=Math.max(0,1-5.5*t),a.vr*=Math.max(0,1-6*t),Math.abs(a.vx)<2.2&&(a.vx=0,a.rest=!0)));
else if(o>=a.rel){a.on=!0;
const t=Pe(l);a.x=t.x+_(-5,5),a.y=t.y+_(-5,5),a.vx=_(-95,60),a.vy=_(-150,-30),a.vr=_(-9,9)
}
}
o>4.2&&(qt.done=!0)
}
function Te(t,e){const o=.24*qt.tip,a=y;t.save(),t.translate(a.x,a.y),t.rotate(o),t.translate(-a.x,-a.y),Se(t),ye(t),xe(t),Ce(t,e,1,!!qt.wasFuse,0),t.restore(),me(t)
}
function Re(t){for(let e=0;e<qt.coins.length;e++){const o=qt.coins[e];o.on&&ke(t,o.x,o.y,o.rot,b*o.z,1)
}
Ie(t)
}
function We(){if(Kt=!1,Yt)try{Yt.style.display='none'
}
catch(t){}
}
function Ae(){try{const t='undefined'!=typeof document&&document.getElementById?document.getElementById('screen-end'):null;return!(!t||!1!==t.hidden||!t.getBoundingClientRect)
}
catch(t){return!1
}
}
function Ge(){if(Ot=0,qt&&!qt.done&&Ht){if(Ae())return Ut=!0,function(){if(Yt||function(){if(!Yt&&'undefined'!=typeof document&&document.createElement&&document.body)try{Yt=document.createElement('canvas'),Yt.id='greed-spill',Yt.style.cssText='position:fixed;inset:0;width:100%;height:100%;display:none;pointer-events:none;z-index:25',(document.getElementById&&document.getElementById('app')||document.body).appendChild(Yt),Jt=Yt.getContext('2d')
}
catch(t){Yt=null,Jt=null
}
}
(),!Yt||!Jt||!B)return;
const t=Math.max(1,Math.round(B.w*B.dpr)),e=Math.max(1,Math.round(B.h*B.dpr));Yt.width!==t&&(Yt.width=t),Yt.height!==e&&(Yt.height=e);
try{Yt.style.display='block'
}
catch(t){}
Kt=!0
}
(),void('function'!=typeof requestAnimationFrame||jt||(_t=0,jt=requestAnimationFrame(Be)));
if(Vt++,Vt<24&&'function'==typeof setTimeout)try{Ot=setTimeout(Ge,80)
}
catch(t){Ot=0
}
}
else Ut=!1
}
function Be(t){if(jt=0,!(qt&&Ht&&B&&Ae()))return void Fe();
const e=Number.isFinite(t)?t:0,o=_t?V((e-_t)/1e3,0,.05):.016;_t=e,qt.done||(nt+=o,function(t,e){if(!(Jt&&Kt&&B&&qt&&E))return;
const{w:o,h:a,dpr:l,cx:r,cy:n,s:i}=B;Jt.setTransform(l,0,0,l,0,0),Jt.globalAlpha=1,Jt.globalCompositeOperation='source-over',Jt.shadowBlur=0,Jt.clearRect(0,0,o,a),Jt.drawImage(E,0,0,o,a),Jt.save(),Jt.translate(r,n),Jt.scale(i,i),we(t),Te(Jt,e),Re(Jt),Jt.restore()
}
(o,nt)),'function'==typeof requestAnimationFrame?jt=requestAnimationFrame(Be):Fe()
}
function Fe(){if(jt&&'function'==typeof cancelAnimationFrame)try{cancelAnimationFrame(jt)
}
catch(t){}
if(jt=0,Ut=!1,Ot){try{clearTimeout(Ot)
}
catch(t){}
Ot=0
}
We()
}
function Ne(t){let e=Number(t.dir&&t.dir.x),o=Number(t.dir&&t.dir.y);if(!Number.isFinite(e)||!Number.isFinite(o)||0===e&&0===o){const a=Number(t.angle);Number.isFinite(a)&&0!==a?(e=Math.cos(a),o=Math.sin(a)):(e=1,o=0)
}
const a=Math.hypot(e,o)||1;return{x:e/a,y:o/a}
}
function Le(t,e,o,a){const n=e.player;if(!n||!Number.isFinite(n.x)||!Number.isFinite(n.y))return;
const d=Ne(n),s=Math.atan2(d.y,d.x);null===Ct&&(Ct=s,vt=!1);
let f=s-Ct;for(;f>Math.PI;)f-=r;
for(;f<-Math.PI;)f+=r;
Ct+=f*Math.min(1,20*a);
let h=0;if(vt&&'playing'===e.status){const t=V(d.x*Mt+d.y*kt,-1,1);h=Math.abs(Math.atan2(Mt*d.y-kt*d.x,t));
const e=Math.hypot(Number(n.x)||0,Number(n.y)||0);t<.25&&e>93&&wt<.2&&(wt=1)
}
Mt=d.x,kt=d.y,vt=!0,h/=Math.max(.02,9*a),Pt=Math.max(V(h,0,1),Math.max(0,Pt-5*a)),wt=Math.max(0,wt-4.4*a);
const g=wt*Math.cos(15*(1-wt)),u='ready'===e.status?2.2:1,p=(.045*Math.sin(5.2*o)+.025*Math.sin(3.3*o+1))*u*(.35+.65*V(i.chew,0,1)),b=i.flag,m=ue(o),S=i.d,y=2===b,x=c*(Qt.dotSc||1),C=V(1-.2*Pt-.36*g+.5*p,.55,1.5),M=V(1+.24*Pt+.32*g-.45*p,.55,1.5),k=(l.shade,1===b?j:O),v=2.35*x*(1+.06*Math.sin(6.5*o))*(u>1?1.08:1);if(k&&(t.globalAlpha=y?.28:.5,t.drawImage(k,n.x-v,n.y-v,2*v,2*v),t.globalAlpha=1),'playing'!==e.status||y)'playing'!==e.status&&(Wt.length=0);
else{const e=Wt.length?Wt[Wt.length-1]:null;for((!e||Math.hypot(n.x-e.x,n.y-e.y)>.55)&&(Wt.push({x:n.x,y:n.y}),Wt.length>10&&Wt.shift());Wt.length>1&&Math.hypot(n.x-Wt[0].x,n.y-Wt[0].y)>2.6*x;)Wt.shift();
for(let e=0;e<Wt.length;e++){const o=Wt[e],a=(e+1)/Wt.length;t.globalAlpha=.2*Math.pow(a,1.5),t.fillStyle=H(Y(m,i.l,.35),1),t.beginPath(),t.arc(o.x,o.y,x*(.4+.5*a),0,r),t.fill()
}
t.globalAlpha=1
}
t.fillStyle='rgba(6,3,1,0.42)',t.save(),t.translate(n.x+.1*x,n.y+.42*x),t.scale(1,.5),t.beginPath(),t.arc(0,0,1*x,0,r),t.fill(),t.restore(),t.save(),y&&(t.globalAlpha=.84),t.translate(n.x,n.y),t.rotate(Ct),t.scale(C,M);
let P=Qt.gummy;if(1===b&&Qt.rainbows&&Qt.rainbows.length&&(P=Qt.rainbows[Math.floor((.14*o%1+1)%1*Qt.rainbows.length)%Qt.rainbows.length]),P){const e=P.box*(Qt.dotSc||1);t.drawImage(P.cv,-e,-e,2*e,2*e)
}
else{t.fillStyle=H(Y(S,[28,14,8],.12),.96),t.beginPath(),t.arc(0,0,x+1.25,0,r),t.fill(),t.lineWidth=.5,t.strokeStyle='rgba(18,9,4,0.6)',t.beginPath(),t.arc(0,0,x+1.5,0,r),t.stroke();
const e=t.createRadialGradient(.34*-x,.4*-x,.04*x,0,0,1.06*x);e.addColorStop(0,'#ffffff'),e.addColorStop(.14,H(Y(m,i.l,.8),1)),e.addColorStop(.46,H(Y(m,i.l,.18),1)),e.addColorStop(.8,H(m,1)),e.addColorStop(.93,H(S,1)),e.addColorStop(1,H(U(S,.8),1)),t.fillStyle=e,t.beginPath(),t.arc(0,0,x,0,r),t.fill()
}
const w=.02*-x,T=.44*x,R=.4*x,W=.43*x;for(let e=-1;e<=1;e+=2)t.fillStyle='rgba(34,16,10,0.97)',t.save(),t.translate(w,e*T),t.scale(1,W/R),t.beginPath(),t.arc(0,0,R,0,r),t.fill(),t.restore(),t.fillStyle='rgba(255,255,255,0.97)',t.beginPath(),t.arc(w-.3*R,e*T-.34*W,.46*R,0,r),t.fill(),t.fillStyle='rgba(255,255,255,0.74)',t.beginPath(),t.arc(w+.36*R,e*T+.32*W,.2*R,0,r),t.fill();
const A=V(.16+.84*Tt+.22*Rt,0,1.18),G=.68*x,B=x*(.15+.09*A),F=x*(.055+.33*A);t.save(),t.translate(G,0),t.fillStyle='rgba(30,12,8,0.97)',t.save(),t.scale(1,F/B),t.beginPath(),t.arc(0,0,B,0,r),t.restore(),t.fill(),A>.42&&(t.fillStyle='rgba(224,86,106,0.92)',t.save(),t.translate(.1,.42*F),t.scale(1,.62),t.beginPath(),t.arc(0,0,.62*B,0,r),t.restore(),t.fill(),t.strokeStyle=H(J(i.l,.4),.5),t.lineWidth=.45,t.lineCap='round',t.beginPath(),t.arc(0,0,B,.5,1.3),t.stroke()),t.restore(),t.restore(),function(t,e,o){const a=J(D,.55),n=J(D,.82);if(Nt>0){const e=V(Nt/.24,0,1),o=e*e,a=c+2.5+15*(1-e);t.save();
const l=t.createRadialGradient(Lt,It,0,Lt,It,a);l.addColorStop(0,'rgba(255,252,244,'+(.8*o).toFixed(3)+')'),l.addColorStop(.55,H(n,(.45*o).toFixed(3))),l.addColorStop(1,H(n,0)),t.fillStyle=l,t.beginPath(),t.arc(Lt,It,a,0,r),t.fill(),t.strokeStyle='rgba(255,252,244,'+(.9*e).toFixed(3)+')',t.lineWidth=1.2+1.4*e,t.beginPath(),t.arc(Lt,It,c+1.6+8*(1-e),0,r),t.stroke(),t.restore()
}
if(At<=0)return;
const i=V(At/Gt,0,1),d=V((1-i)/.06,0,1)*V((i-.03)/.24,0,1);if(d<=.01)return;
const s=c,f=s+4.4+.35*Math.sin(7*o);t.save(),t.translate(e.x,e.y);
const h=t.createRadialGradient(0,0,.55*s,0,0,1.06*f);h.addColorStop(0,H(n,(.08*d).toFixed(3))),h.addColorStop(.78,H(n,(.28*d).toFixed(3))),h.addColorStop(.94,H(J(D,.75),(.55*d).toFixed(3))),h.addColorStop(1,H(n,0)),t.fillStyle=h,t.beginPath(),t.arc(0,0,1.06*f,0,r),t.fill(),t.strokeStyle=H(l.shade,(.2*d).toFixed(3)),t.lineWidth=6.4,t.beginPath(),t.arc(0,0,f,0,r),t.stroke(),t.strokeStyle=H(a,.92*d+.04),t.lineWidth=2.6,t.beginPath(),t.arc(0,0,f,0,r),t.stroke(),t.strokeStyle='rgba(255,252,244,'+(.95*d+.03).toFixed(3)+')',t.lineWidth=1,t.beginPath(),t.arc(0,0,f,0,r),t.stroke(),t.strokeStyle='rgba(255,255,255,'+(.9*d).toFixed(3)+')',t.lineWidth=.9,t.lineCap='round',t.beginPath(),t.arc(0,0,.74*f,-2.55,-1.65),t.stroke(),t.beginPath(),t.arc(0,0,.74*f,-1.42,-1.22),t.stroke(),t.fillStyle='rgba(255,255,255,'+(.7*d).toFixed(3)+')',t.beginPath(),t.arc(.48*-f,.56*-f,.8,0,r),t.fill(),t.restore()
}
(t,n,o)
}
function Ie(t){for(let e=0;e<ct.length;e++){const o=ct[e],a=V(o.l/o.m,0,1);if(5===o.k){const e=o.z*(.72+.28*Math.min(1,8*o.age)),a=o.age<.05?o.age/.05:1;t.globalAlpha=a,t.fillStyle='rgba(8,4,2,0.35)',t.beginPath(),t.arc(o.x+.14*e,o.y+.3*e,e+.4,0,r),t.fill(),t.fillStyle='#b4761c',t.beginPath(),t.arc(o.x,o.y,e,0,r),t.fill(),t.fillStyle=H(o.rgb,1),t.beginPath(),t.arc(o.x,o.y,.8*e,0,r),t.fill(),t.fillStyle='rgba(255,255,255,0.85)',t.beginPath(),t.arc(o.x-.3*e,o.y-.34*e,.28*e,0,r),t.fill(),t.globalAlpha=1;
continue
}
if(7===o.k){const e=Math.max(.4,o.z*(.5+.85*(1-a)));t.fillStyle=H(o.rgb,Math.min(.42,.36*a*a)),t.beginPath(),t.arc(o.x,o.y,e,0,r),t.fill(),t.fillStyle='rgba(255,255,255,'+(.1*a).toFixed(3)+')',t.beginPath(),t.arc(o.x-.25*e,o.y-.3*e,.5*e,0,r),t.fill();
continue
}
const l=Math.max(.2,o.z*(.35+.65*a));if(1===o.k){t.fillStyle=H(o.rgb,a),t.beginPath();
for(let e=0;e<8;e++){const a=e*Math.PI/4,r=e%2?.32*l:l;e?t.lineTo(o.x+Math.cos(a)*r,o.y+Math.sin(a)*r):t.moveTo(o.x+Math.cos(a)*r,o.y+Math.sin(a)*r)
}
t.closePath(),t.fill()
}
else 2===o.k?(t.fillStyle=H(o.rgb,.7*a),t.beginPath(),t.arc(o.x,o.y,l,0,r),t.fill(),t.fillStyle='rgba(255,255,255,'+(.4*a).toFixed(3)+')',t.beginPath(),t.arc(o.x-.28*l,o.y-.32*l,.3*l,0,r),t.fill()):3===o.k?(t.fillStyle=H(o.rgb,.14*a),t.beginPath(),t.arc(o.x,o.y,l,0,r),t.fill(),t.strokeStyle=H(o.rgb,.85*a),t.lineWidth=.32,t.beginPath(),t.arc(o.x,o.y,l,0,r),t.stroke(),t.fillStyle='rgba(255,255,255,'+(.8*a).toFixed(3)+')',t.beginPath(),t.arc(o.x-.32*l,o.y-.34*l,.24*l,0,r),t.fill()):(t.fillStyle=H(o.rgb,a*a),t.beginPath(),t.arc(o.x,o.y,l,0,r),t.fill())
}
}
let Ee=null;function De(t,e,o){const{w:a,ui:l,ss:n}=B,i=function(){if(null===Ee)try{Ee=!('undefined'==typeof document||!document.getElementById||!document.getElementById('hud-pot'))
}
catch(t){Ee=!1
}
return Ee
}
(),d=n.left+18*l,c=a-n.right-18*l,s=(d+c)/2,f='rgba(255,236,208,0.95)',h='rgba(255,226,192,0.8)';t.save(),'over'===e.status&&(t.globalAlpha=.45);
let g=B.hudY;if(!i){const o=n.top+10*l,a=Math.round(11*l),r=Math.round(26*l),i=Math.round(1.35*r);t.textBaseline='top',t.font='800 '+a+'px '+p,t.fillStyle=h,t.textAlign='left',t.fillText('SCORE',d,o),t.textAlign='center',t.fillText('POT',s,o),t.textAlign='right',t.fillText('TIER',c,o);
const u=o+a+5*l;t.save(),t.translate(d,u+r/2),t.scale(1+.14*bt,1+.14*bt),t.textAlign='left',t.textBaseline='middle',t.font='900 '+r+'px '+p,t.fillStyle=f,t.fillText(String(Math.round(yt)),0,0),t.restore(),t.save(),t.translate(s,u+i/2),t.scale(1+.16*pt,1+.16*pt),t.textAlign='center',t.textBaseline='middle',t.font='900 '+i+'px '+p,t.fillStyle=H(J(D,.35),xt<.5?.6:1),t.fillText(String(Math.round(xt)),0,0),t.restore(),t.textAlign='right',t.textBaseline='middle',t.font='900 '+r+'px '+p,t.fillStyle=H(J(D,.35),1),t.fillText(String(Math.max(0,Math.floor(Number(e.tier)||0))),c,u+r/2),g=u+i+8*l
}
const u=Math.max(0,Number(e.fuse)||0),b=V(u/Math.max(.001,Number(e.fuseMax)||8),0,1),m=b<=.3,S=m?[234,72,62]:!m&&b<=.55?[255,164,60]:D,y=m?.72+.28*Math.sin(14*o):1,x=Math.min(c-d,430*l),C=s-x/2,M=Math.max(14,Math.round(16*l));tt(t,C,g,x,M,M/2),t.fillStyle='rgba(255,246,230,0.92)',t.fill(),t.lineWidth=1.8,t.strokeStyle=m?H(S,.8):'rgba(48,26,10,0.55)',t.stroke(),t.save(),tt(t,C,g,x,M,M/2),t.clip(),t.fillStyle='rgba(80,44,18,0.16)',tt(t,C+2,g+1.2,x-4,.34*M,.17*M),t.fill(),t.restore();
const k=x*b;if(k>.5*M){t.save(),tt(t,C,g,x,M,M/2),t.clip();
const e=m?1.2*Math.sin(47*o)*l:0,a=t.createLinearGradient(C,0,C+x,0);a.addColorStop(V(b-.45,0,1),H(S,.72)),a.addColorStop(b,H(J(S,.22),1)),t.globalAlpha=y,t.fillStyle=a,tt(t,C+e,g,Math.max(M,k),M,M/2),t.fill(),t.globalAlpha=1,t.fillStyle='rgba(255,255,255,0.5)',tt(t,C+e+3*l,g+2*l,Math.max(0,k-6*l),.28*M,.14*M),t.fill(),t.restore(),t.fillStyle='rgba(255,255,255,0.92)',t.beginPath(),t.arc(C+k,g+M/2,M*(.42+.16*mt),0,r),t.fill(),t.fillStyle=H(S,.95*y),t.beginPath(),t.arc(C+k,g+M/2,Math.max(2,.27*M),0,r),t.fill()
}
const v=Math.max(11,Math.round(11.5*l)),P=g+M+7*l+v/2;t.textAlign='left',t.textBaseline='middle',t.font='900 '+v+'px '+p,t.fillStyle=m?H([255,132,110],.78+.22*y):h,t.fillText('FUSE',C,P),t.textAlign='right',t.font='900 '+Math.round(1.1*v)+'px '+p,t.fillStyle=m?H([255,150,124],.88+.12*y):f,t.fillText(u.toFixed(1)+'s',C+x,P),t.restore()
}
function ze(t,e,a,l,i){const{w:c,h:h,dpr:g,cx:u,cy:p,s:m}=B;o.setTransform(g,0,0,g,0,0),o.globalAlpha=1,o.globalCompositeOperation='source-over',o.shadowBlur=0,o.shadowColor='transparent',E?o.drawImage(E,0,0,c,h):(o.fillStyle='#2f180b',o.fillRect(0,0,c,h));
let S=0,y=0;if(gt>0){const t=1-ht/gt,e=ft*t*t,o=Math.random()*r;S=Math.cos(o)*e,y=Math.sin(o)*e
}
const x=String(t.status||''),C=Number(t.fuseMax)>0?V((Number(t.fuse)||0)/Number(t.fuseMax),0,1):1;if(o.save(),o.translate(u+S,p+y),o.scale(m,m),qt&&'over'===x?function(t,e,o){we(e),Te(t,o),Re(t)
}
(o,e,a):(Se(o),function(t,e){t.save(),t.beginPath(),t.arc(0,0,98.6,0,r),t.clip();
for(let e=Et.length-1;e>=0;e--){const o=Et[e];if(!o.set)continue;
const a=Me(e),l=b*(.95+7*e%5/4*.1);ke(t,a.x,a.y,o.rot,l,1)
}
t.restore();
for(let o=Dt.length-1;o>=0;o--){const a=Dt[o];if(a.age+=e,a.age<a.dl)continue;
const l=V((a.age-a.dl)/a.dur,0,1),r=l*l*(3-2*l),n=(a.sx+a.tx)/2,i=Math.min(a.sy,a.ty)-16,d=1-r,c=d*d*a.sx+2*d*r*n+r*r*a.tx,s=d*d*a.sy+2*d*r*i+r*r*a.ty;l>=1?(Et[a.slot]&&(Et[a.slot].set=!0),fe(a.tx,a.ty,2,4,16,.12,.24,.8,1.4,[255,236,170],.9,1),pt=Math.max(pt,.8),Dt.splice(o,1)):ke(t,c,s,9*a.age,b*(1+.25*Math.sin(Math.PI*l)),.96)
}
}
(o,e),me(o),function(t,e){if(!e||!e.length)return;
const o=s.kind;for(let a=0;a<e.length;a++){const l=e[a];if(!l)continue;
let r=V(Number.isFinite(l.gapStart)?l.gapStart:0,0,n),i=V(Number.isFinite(l.gapEnd)?l.gapEnd:n,0,n);if(i<r){const t=r;r=i,i=t
}
const c=Number(l.angle)||0;i-r>.6&&(oe(t,c,r-d,i+d),t.save(),t.rotate(c),be(t,o,r,i),t.restore())
}
}
(o,t.hazards),function(t,e,o,a){const l=e.coins;if(!l||!l.length)return;
const n=Qt.coin&&Qt.coin.cv?Qt.coin.cv:null,i=R.m;for(let e=0;e<l.length;e++){const d=l[e];if(!d||!Number.isFinite(d.x)||!Number.isFinite(d.y))continue;
const c=o-(Number(d.born)||0),s=4-c;if(c<-.05||s<=-.05)continue;
let h=1,g=1;if(c<.22){const t=V(c/.22,0,1);h=.6+.4*X(t),g=Math.min(1,1.8*t)
}

if(s<.9){const t=V(s/.9,0,1);h*=.55+.45*t,g*=.3+.7*t
}
const u=1+.035*Math.sin(5*a+1.9*e),p=.3*Math.sin(2.5*a+1.7*e),b=f*h*u,m=.66*b,S=d.x,y=d.y+p;at&&(t.globalAlpha=.4*g,t.drawImage(at,S-m,y-m,2*m,2*m)),t.globalAlpha=1,t.fillStyle='rgba(6,3,1,'+(.4*g).toFixed(3)+')',t.save(),t.translate(d.x+.04*f,d.y+.34*f+.25*p),t.scale(1,.34),t.beginPath(),t.arc(0,0,.3*f*h,0,r),t.fill(),t.restore(),t.globalAlpha=g,t.save(),t.translate(S,y),t.rotate(.24*Math.sin(2.2*a+1.7*e)),t.scale(1-.1*Math.abs(Math.sin(3*a+e)),1),n?t.drawImage(n,-b/2,-b/2,b,b):(t.fillStyle=H(i,g),t.beginPath(),t.arc(0,0,.3*f,0,r),t.fill()),t.restore(),t.globalAlpha=1
}
}
(o,t,l,a),function(t,e){const o=G.mode;if(!o||'playing'!==e.status)return;
const a=e.player||{};if(!Number.isFinite(a.x)||!Number.isFinite(a.y))return;
const l=a.x,n=a.y,i=Ne(a);if(St+=t,1===o)for(;St>=.05;){St-=.05;
const t=Math.random();se({x:l-1.6*i.x+_(-.9,.9),y:n-1.6*i.y+_(-.9,.9),vx:6*-i.x+_(-9,9),vy:6*-i.y+_(-9,9),l:_(.45,.8),z:_(1.6,3.1),rgb:t<.45?G.l:t<.75?G.g:G.m,d:.92,k:1})
}
else if(2===o)for(;St>=.085;)St-=.085,se({x:l-1.4*i.x+_(-.6,.6),y:n-1.4*i.y+_(-.6,.6),vx:_(-4,4),vy:_(-3,3),l:_(.8,1.3),z:_(1.7,2.7),rgb:Math.random()<.3?G.l:G.m,d:.9,k:2});
else if(3===o)for(;St>=.075;)St-=.075,se({x:l+_(-1.2,1.2),y:n+_(-1.2,1.2),vx:_(-5,5),vy:_(-13,-7),l:_(.55,.9),z:_(1.4,2.8),rgb:Math.random()<.5?G.l:G.m,d:.95,k:3});
else if(4===o)for(;St>=.028;){St-=.028;
for(let t=0;t<2;t++){const t=Math.random()*r,e=_(18,48);se({x:l-1.2*i.x,y:n-1.2*i.y,vx:Math.cos(t)*e-14*i.x,vy:Math.sin(t)*e-14*i.y,l:_(.16,.32),z:_(.7,1.5),rgb:Math.random()<.5?G.l:G.m,d:.86,k:4})
}
}
St>.3&&(St=0)
}
(e,t),Le(o,t,a,e),Ie(o),ye(o),xe(o),Ce(o,a,C,zt>0,Math.max(0,Number(t.fuse)||0))),o.restore(),Ft>0){const t=Ft*(.55+.45*Math.sin(9*nt));if(t>.01){const e=o.createRadialGradient(c/2,h/2,.4*Math.min(c,h),c/2,h/2,.76*Math.max(c,h));e.addColorStop(0,'rgba(236,76,64,0)'),e.addColorStop(1,'rgba(236,76,64,'+(.14*t).toFixed(3)+')'),o.fillStyle=e,o.fillRect(0,0,c,h)
}
}
ut>.01&&(o.fillStyle='rgba(232,62,60,'+(.24*ut).toFixed(3)+')',o.fillRect(0,0,c,h)),i||De(o,t,a)
}
return ie(),{resize:re,draw:function(t,e,o){if(!t)return;
if(e=V(Number(e)||0,0,.05),B||re(),E||le(),!B)return;
nt+=e;
const a=nt,l=Number(t.timeSec)||0;I.status=String(t.status||''),I.fuse=Math.max(0,Number(t.fuse)||0),I.fuseMax=Math.max(.001,Number(t.fuseMax)||8),I.t=l;
const r=Math.max(0,Math.floor(Number(t.tier)||0));z=r,r!==q&&(q=r,ne());
const n=String(t.status||'');if((!dt||l+.25<it||'over'!==n&&qt)&&function(t){dt=!0,ct.length=0,st.length=0,ut=pt=bt=mt=0,gt=ft=ht=0,St=0,Pt=0,wt=0,Ct=null,vt=!1,Wt.length=0,At=0,Gt=0,Bt=0,Nt=0,yt=Number(t.score)||0,xt=Number(t.pot)||0,'over'!==String(t.status||'')&&(Et.length=0,Dt.length=0,Rt=0,Tt=0,zt=0,qt=null,Fe())
}
(t),it=l,Array.isArray(o))for(let e=0;e<o.length;e++)o[e]&&o[e].type&&pe(o[e],t,a);
gt>0&&(ht+=e,ht>=gt&&(gt=0,ft=0)),ut>0&&(ut=Math.max(0,ut-3.5*e)),Nt>0&&(Nt=Math.max(0,Nt-e)),pt>0&&(pt=Math.max(0,pt-4.5*e)),bt>0&&(bt=Math.max(0,bt-3.5*e)),mt>0&&(mt=Math.max(0,mt-5*e)),At>0&&(At=Math.max(0,At-e)),Bt>0&&(Bt=Math.max(0,Bt-3.4*e)),Rt>0&&(Rt=Math.max(0,Rt-3.2*e));
const i=V((Number(t.pot)||0)/150,0,1);Tt+=(i-Tt)*Math.min(1,6*e);
const d=Number(t.score)||0,c=Number(t.pot)||0;yt+=(d-yt)*Math.min(1,12*e),xt+=(c-xt)*Math.min(1,14*e),Math.abs(d-yt)<.4&&(yt=d),Math.abs(c-xt)<.4&&(xt=c);
for(let t=ct.length-1;t>=0;t--){const o=ct[t];if(5===o.k){if(o.age+=e,o.age<=o.dl){o.x=o.sx,o.y=o.sy,o.l=1;
continue
}
const a=V((o.age-o.dl)/o.dur,0,1),l=a*a*(3-2*a),r=1-l;o.x=r*r*o.sx+2*r*l*o.bx+l*l*o.tx,o.y=r*r*o.sy+2*r*l*o.by+l*l*o.ty,o.l=1-a,a>=1&&(bt=Math.max(bt,.8),fe(o.tx,o.ty,3,6,22,.14,.3,.9,1.6,[255,236,170],.9,1),ct.splice(t,1));
continue
}
if(o.l-=e,o.l<=0){ct.splice(t,1);
continue
}
o.x+=o.vx*e,o.y+=o.vy*e,3===o.k&&(o.vy-=14*e);
const a=Math.pow(o.d,60*e);if(o.vx*=a,o.vy*=a,7!==o.k){const t=o.x*o.x+o.y*o.y;if(t>9604){const e=98/Math.sqrt(t);o.x*=e,o.y*=e,o.vx*=.5,o.vy*=.5
}
}
}
for(let t=st.length-1;t>=0;t--){const o=st[t];o.d>0?o.d-=e:(o.l-=e,o.l<=0&&st.splice(t,1))
}
const s=Number(t.fuseMax)>0?V((Number(t.fuse)||0)/Number(t.fuseMax),0,1):1;Ft='playing'===n&&s<.3?V((.3-s)/.22,.12,1):0,Ht=t,ze(t,e,a,l,!1)
}
,screenToWorld:function(t,e){return B||re(),{x:(t-B.ox-B.cx)/B.s,y:(e-B.oy-B.cy)/B.s}
}
,setCosmetics:function(e){const o=e&&'object'==typeof e?e:{};for(const e in x){const l=o[e],r='string'==typeof l?l:l&&'string'==typeof l.id?l.id:null,n=r?t(r):null;a[e]=n&&n.category===e?n.id:'theme'===e&&L(r)?r:x[e]
}
ie()
}
}
}
export function createAudio(){let t=null,e=null,o=null,a=!1,l=0,r=0,n=0,i=0;const d='undefined'!=typeof window?window:null,c=d&&(d.AudioContext||d.webkitAudioContext);function s(){if(t||!c)return t;
try{if(t=new c,e=t.createGain(),e.gain.value=E?1e-4:.62,t.createDynamicsCompressor){const o=t.createDynamicsCompressor();try{o.threshold.value=-16,o.knee.value=20,o.ratio.value=8,o.attack.value=.003,o.release.value=.15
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
function f(){try{t&&e&&(e.gain.value=E?1e-4:.62),E?function(){if(l){try{'function'==typeof clearInterval&&clearInterval(l)
}
catch(t){}
l=0
}
r=0
}
():a&&t&&S()
}
catch(t){}
}
function h(){q();
const t=s();if(t){a=!0;
try{if('suspended'===t.state&&t.resume){const e=t.resume();e&&e.catch&&e.catch(()=>{}
)
}
const o=t.createBufferSource();o.buffer=t.createBuffer(1,1,22050),o.connect(e),o.start(0)
}
catch(t){}
f(),S()
}
}
function g(t,e,o,a,l){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(Math.max(2e-4,l),e+Math.min(o,a/2)),t.gain.exponentialRampToValueAtTime(1e-4,e+a)
}
function u(o,a,l,r,n,i,d){const c=t.createOscillator(),s=t.createGain();c.type=a,c.frequency.setValueAtTime(Math.max(20,l),o),r!==l&&c.frequency.exponentialRampToValueAtTime(Math.max(20,r),o+n),g(s,o,d||.004,n,i),c.connect(s),s.connect(e),c.start(o),c.stop(o+n+.03)
}
function p(a,l,r,n,i,d,c,s){if(!o){try{const e=Math.floor(.9*t.sampleRate);o=t.createBuffer(1,e,t.sampleRate);
const a=o.getChannelData(0);for(let t=0;t<e;t++)a[t]=2*Math.random()-1
}
catch(t){o=null
}
if(!o)return
}
const f=t.createBufferSource(),h=t.createBiquadFilter(),u=t.createGain();f.buffer=o,h.type=l,h.Q.value=i,h.frequency.setValueAtTime(Math.max(30,r),a),n!==r&&h.frequency.exponentialRampToValueAtTime(Math.max(30,n),a+d),g(u,a,s||.01,d,c),f.connect(h),h.connect(u),u.connect(e),f.start(a,.35*Math.random()),f.stop(a+d+.03)
}
function b(t){return.16+.82*Math.pow(V(t,0,1),1.55)
}
function m(t,e){const o=1-V(e,0,1),a=function(t){return 540*Math.pow(2,1.45*(1-V(t,0,1)))
}
(e),l=.028+.09*Math.pow(o,1.3);u(t,'sine',a,.94*a,.085,l,.004),u(t,'triangle',2*a,1.9*a,.035,.34*l,.002)
}
function S(){if(!l&&'function'==typeof setInterval)try{l=setInterval(y,40),l&&'object'==typeof l&&l.unref&&l.unref()
}
catch(t){l=0
}
}
function y(){try{if(!t||!a||E)return;
if(I.t+.2<i&&(n=0),i=I.t,'running'!==t.state)return void(r=0);
if('playing'!==I.status||!(I.fuse>0))return void(r=0);
const e=t.currentTime;(!r||r<e-.25||r>e+1.3)&&(r=e+.05);
const o=I.fuseMax>0?I.fuseMax:10,l=V(I.fuse/o,0,1);let d=0;for(;r<e+.17&&d<4;)m(r,l),r+=b(l),d++
}
catch(t){}
}
function x(t,e){const o=null==e?1:e;u(t,'sine',2480,2420,.1,.05*o,.003),u(t,'sine',3730,3660,.055,.02*o,.002),p(t,'highpass',5200,4700,.8,.04,.014*o,.003)
}
if(z={applyMute:f},d&&d.addEventListener){const e=()=>h(),o=['pointerdown','touchstart','mousedown','keydown','click'];for(let l=0;l<o.length;l++)try{d.addEventListener(o[l],e,{passive:!0})
}
catch(a){try{d.addEventListener(o[l],e)
}
catch(t){}
}
}
return{unlock:h,play:function(e,o){try{if(!a||E)return;
if(!t&&!s())return;
if(!t||'closed'===t.state)return;
const l=o&&'object'==typeof o?o:{},r=V(Math.floor(Number(l.tier)||0),0,24);if('suspended'===t.state&&t.resume){const e=t.resume();e&&e.catch&&e.catch(()=>{}
)
}
I.t+.2<i&&(n=0),i=I.t;
const d=t.currentTime+.008;if('coin'===e){n=Math.min(15,n+1);
const t=480*Math.pow(2,.135*(n-1));u(d,'sine',.7*t,1.9*t,.085,.16,.004),u(d,'triangle',1.3*t,2.15*t,.055,.055,.003),u(d+.05,'sine',2.05*t,1.55*t,.075,.05,.004),p(d,'bandpass',3.4*t,1.8*t,1.1,.05,.045,.004),x(d+.17,1)
}
else if('clink'===e)x(d,1);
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
else'fuseout'===e?(n=0,p(d,'bandpass',950,170,2.4,.85,.13,.03),u(d,'sine',500,130,.52,.11,.012),u(d+.1,'triangle',250,72,.72,.085,.03),u(d+.55,'sine',150,62,.42,.06,.04),p(d+.02,'bandpass',760,230,1.5,.24,.17,.025),p(d+.1,'lowpass',380,130,.7,.28,.09,.03)):'tierup'===e?(u(d,'sine',784,784,.12,.05,.004),u(d+.06,'sine',1175,1175,.18,.045,.004)):'tick'===e&&m(d,Number.isFinite(Number(l.fuse))?V(Number(l.fuse)/10,0,1):V(I.fuse/(I.fuseMax||10),0,1))
}
catch(t){}
}
,setMuted:function(t){return O(!0===t)
}
,toggleMute:function(){return O()
}
}
}

