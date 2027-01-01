import{getItem as t}from'./cosmetics.js';
import{PLAYER_R as e,COIN_R as o,HAZARD_HIT_R as a,COIN_PICKUP_R as l}from'./core.js';
const r=2*Math.PI,n=100,i=Math.max(4,Number(e)||4),d=Math.max(2,Number(a)||3),c=1.5*i,s=Math.max(4,Number(l)||7.5),f=Math.max(11,Math.min((s-.3)/.4625,3.9*(Number(o)||4))),h=12.5,g=[255,110,54],u=[255,255,255],p='-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif',b=4.65,S=[7,9,11,12,12,9,4],m=[];
!function(){let t=0;
for(let e=0;e<S.length;e++)m.push(t),t+=S[e]
}();
const y={x:62,y:92},C={dot:'dot-lime',sweeper:'sweeper-licorice',coin:'coin-drop',theme:'theme-candy',trail:'trail-none'},x={rope:0,cane:1,worm:2,mint:3,swirl:4,taffy:5,gold:6},M={drop:0,lemon:1,wrapped:2,sprinkles:3,cherry:4},k={none:0,sparkle:1,goo:2,bubbles:3,fizz:4},P={m:[141,255,58],l:[230,255,194],d:[60,154,18],g:[196,255,107],chew:1,gloss:.95,grain:.08},v=[['#3a2244','#8c6aa0','#150a1c'],['#ff2f55','#fff6f0','#a80f2b'],['#5fe06a','#fff27a','#b3243f'],['#2fd6b3','#eafff8','#0f7a68'],['#ff4f8b','#fff1f5','#b0174a'],['#4aa8ff','#ffd1e8','#2350b8'],['#ffc93c','#fff6c9','#a86a00']],w=[['#ff9f1c','#fff0a8','#c25e00'],['#ffe14a','#fffbd1','#c79a00'],['#b06bff','#f1dcff','#5f2bb8'],['#ff6fb5','#fff6fb','#a82a6b'],['#e01b3f','#ff9bb0','#7d0a24']],T={m:[255,224,102],l:[255,255,255],d:[255,159,28],g:[255,246,176]},R={brass:{hi:'#fff4c4',l:'#f0c862',m:'#bb8434',d:'#6b4316',e:'#382006'},copper:{hi:'#ffe0c2',l:'#ee9a5e',m:'#bc6129',d:'#74300f',e:'#371606'},iron:{hi:'#c8cdd2',l:'#8b949c',m:'#565e66',d:'#2a3036',e:'#111417'},steel:{hi:'#ffffff',l:'#cfdbe2',m:'#8a9da9',d:'#46545f',e:'#1f2930'},gold:{hi:'#fff8cf',l:'#ffdc6a',m:'#e8a622',d:'#8f530b',e:'#4c2a04'},licorice:{hi:'#9674aa',l:'#5c3c6c',m:'#33203c',d:'#1b0f22',e:'#0c0611'},royalGold:{hi:'#fffbe2',l:'#ffe27a',m:'#eeb32a',d:'#9a5d0a',e:'#4f2c03'},roseBrass:{hi:'#ffe6d8',l:'#f2ab90',m:'#c06f58',d:'#74382a',e:'#3a1912'},darkBronze:{hi:'#f8d69c',l:'#c08b4c',m:'#7a5128',d:'#3d2610',e:'#1a0e05'}},W={};
!function(){for(const t in R){const e=R[t],o={};
for(const t in e)o[t]=Z(e[t])||[128,128,128];
W[t]=o
}
}();
const G=['brass','copper','iron','steel','copper','licorice','gold'],A={'theme-candy':{woodTop:'#6b3f1d',woodMid:'#55301a',woodBot:'#2f180b',grainDark:'#1f0d05',grainLight:'#b98046',lamp:'#ffd28a',lampA:.42,innerTop:'#4e2c15',innerBot:'#28140a',glass:'#cfe8dc',accent:'#ffd166',accentStrong:'#a86200'},'theme-bubblegum':{woodTop:'#66321f',woodMid:'#512619',woodBot:'#2c130c',grainDark:'#1d0a07',grainLight:'#c28070',lamp:'#ffb3c2',lampA:.36,innerTop:'#4a2418',innerBot:'#27100c',glass:'#f0d4e0',accent:'#ff8fbf',accentStrong:'#b51f68'},'theme-mint':{woodTop:'#5c4326',woodMid:'#49341d',woodBot:'#281a0c',grainDark:'#1a1107',grainLight:'#c2a878',lamp:'#b8f0dc',lampA:.34,innerTop:'#3d3320',innerBot:'#1f170c',glass:'#c8ecdc',accent:'#52d6b4',accentStrong:'#0b7a63'},'theme-sunset':{woodTop:'#70401c',woodMid:'#5c2f14',woodBot:'#331608',grainDark:'#200c04',grainLight:'#d99a58',lamp:'#ffa860',lampA:.44,innerTop:'#52301a',innerBot:'#2a1408',glass:'#f2dcc6',accent:'#ff9d5c',accentStrong:'#b8430c'},'theme-midnight':{woodTop:'#3a2a2a',woodMid:'#2c1e20',woodBot:'#150e10',grainDark:'#0c0708',grainLight:'#8c7c8c',lamp:'#a8b2ff',lampA:.34,innerTop:'#2c2026',innerBot:'#150e13',glass:'#c4c6ee',accent:'#a58bff',accentStrong:'#5536c9'},'gold-theme-royal':{woodTop:'#7d5018',woodMid:'#5c3810',woodBot:'#2a1806',grainDark:'#190c03',grainLight:'#ffd98a',lamp:'#ffe08a',lampA:.44,innerTop:'#6e4514',innerBot:'#2c1806',glass:'#ffe6ac',accent:'#ffd45c',accentStrong:'#a86a00',glow:'#ffe3a0',surface:'gilded',rim:'royalGold',wax:['#fff6da','#f3d99c','#b8873f'],flame:['#ffd066','#d6802a','#ffaa3c','#c45a1c','#f67a22','#a63a12','#fff4b6','#ffba5a']},'gold-theme-ruby':{woodTop:'#6e1422',woodMid:'#490c17',woodBot:'#1e0509',grainDark:'#100204',grainLight:'#e0707e',lamp:'#ff7a86',lampA:.4,innerTop:'#5c1424',innerBot:'#22060b',glass:'#f6c6d0',accent:'#ff4d6a',accentStrong:'#a31030',glow:'#ff8f9c',surface:'ruby',rim:'roseBrass',wax:['#ffe6e0','#f2b4aa','#a85e56'],flame:['#ff9a92','#d23a48','#ff6676','#b62438','#e83c58','#96102a','#ffe6de','#ff9a9a']},'gold-theme-emerald':{woodTop:'#156048',woodMid:'#0d4233',woodBot:'#051e17',grainDark:'#020f0b',grainLight:'#84e6c0',lamp:'#92f2c8',lampA:.4,innerTop:'#13523f',innerBot:'#06201a',glass:'#c2f0da',accent:'#52e0aa',accentStrong:'#0b7a55',glow:'#92f6cc',surface:'jade',rim:'darkBronze',wax:['#f2faf0','#c8dfc0','#7f9c72'],flame:['#a8ffd0','#26b882','#66f0b4','#149468','#3cd69a','#0a7052','#e6fff0','#9cffc4']}},I=[24,12,7];
function B(t){const e=A[t]||A['theme-candy'],o=(t,e)=>Z(t)||e,a=o(e.accent,[255,209,102]),l=e.flame?e.flame.map(t=>Z(t)||[255,255,255]):null,r=e.wax?e.wax.map(t=>Z(t)||[255,255,255]):null;
return{woodTop:o(e.woodTop,[107,63,29]),woodMid:o(e.woodMid,[85,48,26]),woodBot:o(e.woodBot,[47,24,11]),grainDark:o(e.grainDark,[31,13,5]),grainLight:o(e.grainLight,[185,128,70]),lamp:o(e.lamp,[255,210,138]),lampA:Number(e.lampA)||.4,innerTop:o(e.innerTop,[78,44,21]),innerBot:o(e.innerBot,[40,20,10]),glass:o(e.glass,[207,232,220]),accent:a,accentStrong:o(e.accentStrong,[168,98,0]),shade:I,surface:e.surface||'wood',premium:!!e.surface,metal:W[e.rim]||W.brass,glow:o(e.glow,[255,190,112]),wax:r,flame:l&&8===l.length?{top:l[0],topD:l[1],mid:l[2],midD:l[3],deep:l[4],deepD:l[5],inn:l[6],innD:l[7]}:null}
}
function F(t){return'string'==typeof t&&!!A[t]
}
const N={status:'',fuse:8,fuseMax:8,t:0};
let L=!1,E=!1,D=null;
function z(){if(!E){E=!0;
try{'undefined'!=typeof localStorage&&(L='1'===localStorage.getItem('greed.muted'))
}catch(t){}
}
}
function q(){try{'undefined'!=typeof document&&document.documentElement&&document.documentElement.classList&&document.documentElement.classList.toggle('is-muted',!!L)
}catch(t){}
}
function j(t){z(),L='boolean'==typeof t?t:!L;
try{'undefined'!=typeof localStorage&&localStorage.setItem('greed.muted',L?'1':'0')
}catch(t){}
if(q(),D&&D.applyMute)try{D.applyMute()
}catch(t){}
try{'undefined'!=typeof window&&window.dispatchEvent&&'function'==typeof CustomEvent&&window.dispatchEvent(new CustomEvent('greed-mute',{detail:{muted:L}}))
}catch(t){}
return L
}
try{z(),q(),'undefined'!=typeof window&&(window.greedSetMuted=j)
}catch(ot){}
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
function J(t){let e='#';
for(let o=0;o<3;o++)e+=O(Math.round(t[o]),0,255).toString(16).padStart(2,'0');
return e
}
function K(t){const e=t[0]/255,o=t[1]/255,a=t[2]/255,l=Math.max(e,o,a),r=Math.min(e,o,a),n=(l+r)/2,i=l-r;
let d=0,c=0;
return i&&(c=n>.5?i/(2-l-r):i/(l+r),d=l===e?(o-a)/i+(o<a?6:0):l===o?(a-e)/i+2:(e-o)/i+4,d/=6),[d,c,n]
}
function Q(t,e,o){t=(t%1+1)%1;
const a=o<.5?o*(1+e):o+e-o*e,l=2*o-a,r=t=>(t=(t%1+1)%1)<1/6?l+6*(a-l)*t:t<.5?a:t<2/3?l+(a-l)*(2/3-t)*6:l;
return[Math.round(255*r(t+1/3)),Math.round(255*r(t)),Math.round(255*r(t-1/3))]
}
function Z(t){if('string'!=typeof t)return null;
const e=/^#([0-9a-f]{6})$/i.exec(t.trim());
if(!e)return null;
const o=parseInt(e[1],16);
return[o>>16&255,o>>8&255,255&o]
}
function $(t){const e=1.70158;
return 1+(e+1)*Math.pow(t-1,3)+e*Math.pow(t-1,2)
}
function X(t,e,o,a,l,r){const n=Math.min(r,a/2,l/2);
t.beginPath(),t.moveTo(e+n,o),t.lineTo(e+a-n,o),t.arcTo(e+a,o,e+a,o+n,n),t.lineTo(e+a,o+l-n),t.arcTo(e+a,o+l,e+a-n,o+l,n),t.lineTo(e+n,o+l),t.arcTo(e,o+l,e,o+l-n,n),t.lineTo(e,o+n),t.arcTo(e,o,e+n,o,n),t.closePath()
}
function tt(t){let e=Math.abs(Math.floor(t))%2147483646+1;
return function(){return e=16807*e%2147483647,(e-1)/2147483646
}
}
function et(t){if('undefined'==typeof document)return null;
const e=document.createElement('canvas');
e.width=128,e.height=128;
const o=e.getContext('2d');
if(!o)return null;
const a=o.createRadialGradient(64,64,0,64,64,64);
return a.addColorStop(0,_(t,.95)),a.addColorStop(.25,_(t,.5)),a.addColorStop(.55,_(t,.16)),a.addColorStop(1,_(t,0)),o.fillStyle=a,o.fillRect(0,0,128,128),e
}
export function createRenderer(e){if(!e||'function'!=typeof e.getContext)throw new Error('createRenderer(canvas): canvas required');
const o=e.getContext('2d',{alpha:!1});
if(!o)throw new Error('createRenderer(canvas): no 2d context');
try{e.style.cssText='position:fixed;inset:0;width:100%;height:100%;display:block;touch-action:none'
}catch(t){}
const a={dot:C.dot,sweeper:C.sweeper,coin:C.coin,theme:C.theme,trail:C.trail};
let l=B(a.theme),i=P,s={kind:0,mat:0,m:Z(v[0][0]),l:Z(v[0][1]),d:Z(v[0][2]),gloss:.8},R={kind:0,m:Z(w[0][0]),l:Z(w[0][1]),d:Z(w[0][2]),glow:Z(w[0][1])},A={mode:0,m:T.m,l:T.l,g:T.g},I=null,L=null,E=l.accent,D=0,z=-1,q=null,j=null,ot=null,at=null,lt=-1,rt=0,nt=0,it=!1;
const dt=[],ct=[];
let st=0,ft=0,ht=0,gt=0,ut=0,pt=0,bt=0,St=0,mt=0,yt=0,Ct=null,xt=0,Mt=0,kt=!1,Pt=0,vt=0,wt=0,Tt=0;
const Rt=[];
let Wt=0,Gt=0,At=0,It=0,Bt=0,Ft=0,Nt=0;
const Lt=[],Et=[];
let Dt=0,zt=null,qt=0,jt=0,Ot=0,Vt=0,_t=null,Ht=!1,Ut=null,Yt=null,Jt=!1;
const Kt={floor:null,glass:null,rim:null,rod:null,gold:null,coin:null,gummy:null,rainbows:null,stud:null,halo:null,disc:null,ppu:1};
function Qt(t){let e=2166136261;
for(let o=0;o<t.length;o++)e^=t.charCodeAt(o),e=Math.imul(e,16777619);
return(e>>>0)%2147483646+1
}
function Zt(){const t=Math.max(.5,(I&&I.s?I.s:1)*Math.max(1,I&&I.dpr?I.dpr:1));
return Math.min(8.5,Math.max(2,2*t))
}
function $t(t,e){if('undefined'==typeof document||!document.createElement)return null;
const o=document.createElement('canvas');
o.width=Math.max(1,Math.round(t)),o.height=Math.max(1,Math.round(e));
const a=o.getContext('2d');
return a?(a.lineJoin='round',a.lineCap='butt',{cv:o,cx:a}):null
}
function Xt(t,e,o,a,l){let r=Zt(),n=Math.max(1,Math.round((o-t)*r)),i=Math.max(1,Math.round((a-e)*r));
const d=Math.max(n,i);

R9JS02

const h=function(e,o,a,l,r){t.lineCap='round';
const n=[3.6*l,2.3*l,1.4*l,.8*l],i=[.16*r,.3*r,.58*r,r];
for(let l=0;l<4;l++)t.strokeStyle=_(c,i[l]),t.lineWidth=n[l],t.beginPath(),t.arc(0,0,e,o,a),t.stroke()
};
h(91.5,-2.56,-1.72,1.9,.36),h(83.5,-2.4,-1.98,1.3,.24),t.lineCap='round';
for(let e=0;e<3;e++)t.strokeStyle=_(U(a,[255,240,210],.4),[.1,.16,.22][e]),t.lineWidth=[7.5,4.6,2.2][e],t.beginPath(),t.arc(0,0,95.4,-2.12,-.94),t.stroke();
f=t.createLinearGradient(0,-97,0,-75),f.addColorStop(0,_(U(a,[60,40,20],.2),.13)),f.addColorStop(.6,_(a,.06)),f.addColorStop(1,_(a,0)),t.fillStyle=f,t.beginPath(),t.ellipse(0,-86,46,12,0,0,r),t.fill(),t.save(),t.translate(30,-84),t.rotate(.12),f=t.createLinearGradient(-4,-6,4,12),f.addColorStop(0,_(i?i[0]:[255,240,210],.2)),f.addColorStop(.6,_(i?i[1]:[240,210,160],.11)),f.addColorStop(1,_(a,0)),t.fillStyle=f,X(t,-3.4,-3,6.8,15,2.4),t.fill(),f=t.createRadialGradient(0,16,.4,0,16,13),f.addColorStop(0,_(d?d.inn:[255,224,170],.22)),f.addColorStop(.45,_(d?d.top:a,.11)),f.addColorStop(1,_(a,0)),t.fillStyle=f,t.save(),t.scale(1,1.35),t.beginPath(),t.arc(0,12,12,0,r),t.fill(),t.restore(),t.restore(),t.save(),t.translate(44,58),t.rotate(-.52),t.scale(1,.42),f=t.createRadialGradient(0,0,0,0,0,32),f.addColorStop(0,_(Y(a,.55),.42)),f.addColorStop(.4,_(a,.2)),f.addColorStop(1,_(a,0)),t.fillStyle=f,t.beginPath(),t.arc(0,0,32,0,r),t.fill(),t.restore(),t.restore(),t.lineCap='round',t.strokeStyle=_(c,n?.82:.9),t.lineWidth=2.3,t.beginPath(),t.arc(0,0,102.6,-2.64,-1.35),t.stroke(),t.lineWidth=1.8,t.beginPath(),t.arc(0,0,102.6,-1.22,-.95),t.stroke(),t.strokeStyle=_(c,.35),t.lineWidth=1.35,t.beginPath(),t.arc(0,0,103.5,.44,.94),t.stroke(),t.strokeStyle=_(a,.58),t.lineWidth=1.8,t.beginPath(),t.arc(0,0,102.3,1.86,2.54),t.stroke(),t.strokeStyle=_(Y(a,.4),.5),t.lineWidth=1.2,t.beginPath(),t.arc(0,0,101.4,1.98,2.25),t.stroke(),t.lineCap='butt',t.restore()
}(t)
}),Kt.rim=Xt(-68,-143,68,-84,function(t){!function(t){const e=l,o=(e.lamp,e.metal||W.brass),a=function(t,o){return U(t,e.glow,o)
},n=e.wax,i=n?[J(n[0]),J(U(n[0],n[1],.5)),J(n[1]),J(U(n[1],n[2],.5)),J(n[2]),J(H(n[2],.84))]:null,d=n?[J(n[0]),J(U(n[0],n[1],.45)),J(n[1]),J(U(n[1],n[2],.35))]:null,c=n?[J(U(n[0],[255,255,255],.4)),J(U(n[0],n[1],.55)),J(U(n[1],n[2],.4))]:null,s=n?[J(U(n[0],[255,255,255],.55)),J(U(n[0],n[1],.5)),J(n[2])]:null,f=function(){const e=55,o=-110.6;
t.beginPath(),t.moveTo(e,o),t.lineTo(e,-102),t.save(),t.translate(0,-102),t.scale(1,5.2/e),t.arc(0,0,e,0,Math.PI),t.restore(),t.lineTo(-55,o),t.save(),t.translate(0,o),t.scale(1,5.2/e),t.arc(0,0,e,Math.PI,r),t.restore(),t.closePath()
};
t.save();
let h=t.createRadialGradient(3,-95,4,3,-95,64);
h.addColorStop(0,'rgba(6,3,1,0.56)'),h.addColorStop(.55,'rgba(6,3,1,0.32)'),h.addColorStop(1,'rgba(6,3,1,0)'),t.save(),t.translate(3,-95.2),t.scale(1,.2),t.fillStyle=h,t.beginPath(),t.arc(0,0,64,0,r),t.fill(),t.restore(),f(),h=t.createLinearGradient(-55,0,55,0),h.addColorStop(0,_(o.e,1)),h.addColorStop(.06,_(o.d,1)),h.addColorStop(.15,_(o.m,1)),h.addColorStop(.23,_(a(o.l,.25),1)),h.addColorStop(.29,_(Y(o.hi,.55),1)),h.addColorStop(.325,_(a([255,252,232],0),1)),h.addColorStop(.36,_(o.hi,1)),h.addColorStop(.43,_(o.l,1)),h.addColorStop(.52,_(o.m,1)),h.addColorStop(.62,_(a(o.d,.15),1)),h.addColorStop(.72,_(o.m,1)),h.addColorStop(.82,_(o.d,1)),h.addColorStop(.93,_(o.e,1)),h.addColorStop(1,_(H(o.e,.78),1)),t.fillStyle=h,t.fill(),t.save(),f(),t.clip(),h=t.createLinearGradient(0,-116,0,-96.6),h.addColorStop(0,'rgba(255,246,206,0.34)'),h.addColorStop(.42,'rgba(255,220,150,0)'),h.addColorStop(1,'rgba(38,20,6,0.48)'),t.fillStyle=h,t.fillRect(-57,-117.5,114,23),t.fillStyle='rgba(32,17,5,0.24)',t.fillRect(-57,-106.9,114,3.4);
for(let e=-50.6;e<=50.6;e+=3.15)t.strokeStyle='rgba(50,27,7,0.34)',t.lineWidth=1,t.beginPath(),t.moveTo(e,-116),t.lineTo(e+.4,-96.8),t.stroke(),t.strokeStyle='rgba(255,242,198,0.26)',t.lineWidth=.7,t.beginPath(),t.moveTo(e+1.3,-116),t.lineTo(e+1.7,-96.8),t.stroke();
t.restore(),t.save(),t.translate(0,-110.6),t.scale(1,5.2/55),h=t.createLinearGradient(-55,0,55,0),h.addColorStop(0,_(o.d,1)),h.addColorStop(.16,_(o.m,1)),h.addColorStop(.3,_(a(o.l,.2),1)),h.addColorStop(.38,_(Y(o.hi,.4),1)),h.addColorStop(.52,_(o.hi,1)),h.addColorStop(.66,_(o.l,1)),h.addColorStop(.82,_(o.m,1)),h.addColorStop(1,_(o.d,1)),t.fillStyle=h,t.beginPath(),t.arc(0,0,55,0,r),t.fill(),t.restore(),t.lineWidth=.9,t.strokeStyle='rgba(92,56,16,0.55)',t.save(),t.translate(0,-110.6),t.scale(1,5.2/55),t.beginPath(),t.arc(0,0,46,0,r),t.restore(),t.stroke(),t.lineWidth=1,t.strokeStyle='rgba(255,228,164,0.55)',t.save(),t.translate(0,-102),t.scale(1,5.2/55),t.beginPath(),t.arc(0,0,54.3,.35,Math.PI-.35),t.restore(),t.stroke(),t.lineWidth=1,t.strokeStyle='rgba(48,26,6,0.68)',t.save(),t.translate(0,-110.6),t.scale(1,5.2/55),t.beginPath(),t.arc(0,0,55,0,r),t.restore(),t.stroke();
for(let e=-1;e<=1;e++){const a=31*e,l=-104.9;
t.fillStyle='rgba(30,15,4,0.5)',t.beginPath(),t.arc(a+.55,l+.7,2.3,0,r),t.fill();
const n=t.createRadialGradient(a-.7,l-.8,.2,a,l,2.4);
n.addColorStop(0,_(o.hi,1)),n.addColorStop(.5,_(o.l,1)),n.addColorStop(1,_(o.d,1)),t.fillStyle=n,t.beginPath(),t.arc(a,l,2.1,0,r),t.fill(),t.lineWidth=.5,t.strokeStyle='rgba(40,22,4,0.78)',t.beginPath(),t.arc(a,l,2.1,0,r),t.stroke(),t.fillStyle='rgba(255,252,226,0.85)',t.beginPath(),t.arc(a-.65,l-.72,.55,0,r),t.fill()
}
const g=34,u=-128.5,p=-110.2;
t.fillStyle='rgba(20,10,4,0.44)',t.save(),t.translate(35.3,p+1.1),t.scale(1,.3),t.beginPath(),t.arc(0,0,4.6+2.1,0,r),t.fill(),t.restore(),h=t.createRadialGradient(g,p-1,0,g,p-1,30),h.addColorStop(0,_(e.glow,.34)),h.addColorStop(.5,_(e.glow,.12)),h.addColorStop(1,_(e.glow,0)),t.fillStyle=h,t.beginPath(),t.arc(g,p-1,30,0,r),t.fill(),h=t.createLinearGradient(29.4,0,38.6,0),h.addColorStop(0,i?i[0]:'#fff7e0'),h.addColorStop(.18,i?i[1]:'#fbe8c2'),h.addColorStop(.44,i?i[2]:'#f0d09c'),h.addColorStop(.7,i?i[3]:'#d7a878'),h.addColorStop(.88,i?i[4]:'#b98a5c'),h.addColorStop(1,i?i[5]:'#96704a'),t.fillStyle=h,X(t,29.4,u,9.2,p-u+1.2,2.2),t.fill(),h=t.createRadialGradient(g,u+2,.4,g,u+2,8.5),h.addColorStop(0,'rgba(255,236,180,0.55)'),h.addColorStop(1,'rgba(255,220,150,0)'),t.save(),X(t,29.4,u,9.2,p-u+1.2,2.2),t.clip(),t.fillStyle=h,t.fillRect(28.4,u-1,11.2,12),h=t.createLinearGradient(35.8,0,38.6,0),h.addColorStop(0,'rgba(255,206,140,0)'),h.addColorStop(1,'rgba(255,206,140,0.34)'),t.fillStyle=h,t.fillRect(35.8,u,4.6,p-u+1.4),t.restore();
const b=[[30.9,-126.3,2.3,10.2],[33.7,-126.9,2,5.6],[36.7,-125.9,2.1,8.6],[38,-124.3,1.3,4.4]];
for(let e=0;e<b.length;e++){const o=b[e][0],a=b[e][1],l=b[e][2],n=b[e][3];
t.fillStyle='rgba(46,24,8,0.22)',X(t,o+.45,a+.4,l,n,l/2),t.fill(),h=t.createLinearGradient(o,0,o+l,0),h.addColorStop(0,c?c[0]:'#fff8e4'),h.addColorStop(.5,c?c[1]:'#f6dcae'),h.addColorStop(1,c?c[2]:'#cf9f70'),t.fillStyle=h,X(t,o,a,l,n,l/2),t.fill();
const i=o+l/2,d=a+n-l/2;
h=t.createRadialGradient(i-.2*l,d-.2*l,.2,i,d,.68*l),h.addColorStop(0,s?s[0]:'#fff9e8'),h.addColorStop(.6,s?s[1]:'#f3d6a6'),h.addColorStop(1,s?s[2]:'#c8986a'),t.fillStyle=h,t.beginPath(),t.arc(i,d,.56*l,0,r),t.fill(),t.fillStyle='rgba(255,255,255,0.5)',t.beginPath(),t.arc(i-.18*l,d-.22*l,.14*l,0,r),t.fill()
}
t.fillStyle='rgba(255,255,255,0.5)',X(t,30.4,-125.9,1.25,p-u-5.6,.6),t.fill(),h=t.createLinearGradient(29.4,0,38.6,0),h.addColorStop(0,d?d[0]:'#fffbea'),h.addColorStop(.45,d?d[1]:'#fbe8be'),h.addColorStop(.8,d?d[2]:'#e3bd88'),h.addColorStop(1,d?d[3]:'#c99a6a'),t.fillStyle=h,t.beginPath();
for(let e=0;e<12;e++){const o=e*r/12,a=.32*Math.sin(2.3*e+1.1)+.22*Math.sin(3.7*e),l=g+Math.cos(o)*(4.6+a),n=u+Math.sin(o)*(1.7+.32*a);
e?t.lineTo(l,n):t.moveTo(l,n)
}
t.closePath(),t.fill(),t.fillStyle=n?J(U(n[1],n[2],.25)):'rgba(214,172,120,0.75)',t.save(),t.translate(34.15,-128.4),t.scale(1,.32),t.beginPath(),t.arc(0,0,3.128,0,r),t.fill(),t.restore(),t.fillStyle='rgba(255,252,236,0.8)',t.beginPath(),t.arc(31.8,-128.75,.75,0,r),t.fill(),t.fillStyle='rgba(86,52,22,0.55)',t.beginPath(),t.arc(g,-128.4,.65,0,r),t.fill(),t.strokeStyle='#2a1810',t.lineWidth=1.05,t.lineCap='round',t.beginPath(),t.moveTo(g,-128.3),t.quadraticCurveTo(34.1,-130.1,34.3,-131.8),t.stroke(),t.strokeStyle='rgba(120,84,54,0.7)',t.lineWidth=.45,t.beginPath(),t.moveTo(33.8,-128.9),t.lineTo(34.05,-131.1),t.stroke(),t.fillStyle='rgba(255,150,60,0.55)',t.beginPath(),t.arc(34.3,-131.8,.45,0,r),t.fill(),t.restore()
}(t)
}),Kt.rod=Xt(-50,-6.45,50,6.45,function(t){const e=W.brass,o=W.iron,a=h/2;
t.save(),t.beginPath(),pe(t,-50,50,h),t.clip();
let l=t.createLinearGradient(0,-a,0,a);
l.addColorStop(0,'#1a120d'),l.addColorStop(.1,'#2c1f17'),l.addColorStop(.24,'#4b3526'),l.addColorStop(.38,'#5d4431'),l.addColorStop(.52,'#3a281c'),l.addColorStop(.72,'#241811'),l.addColorStop(.88,'#150e0a'),l.addColorStop(1,'#0c0705'),t.fillStyle=l,t.fillRect(-52,-7.25,104,h+2);
for(let e=0;e<4;e++){const o=26.6*e-40;
t.strokeStyle='rgba(8,5,3,0.5)',t.lineWidth=1,t.beginPath(),t.moveTo(o,1-a),t.lineTo(o,5.25),t.stroke(),t.strokeStyle='rgba(255,226,180,0.12)',t.lineWidth=.6,t.beginPath(),t.moveTo(o+1.1,1-a),t.lineTo(o+1.1,5.25),t.stroke()
}
for(let e=0;e<9;e++){const o=(e+.5)*(h/9)-a;
t.strokeStyle=e%2?'rgba(255,240,214,0.055)':'rgba(6,4,2,0.16)',t.lineWidth=.5,t.beginPath(),t.moveTo(-38,o),t.lineTo(38,o+.15*Math.sin(e)),t.stroke()
}
t.lineCap='round',t.strokeStyle='rgba(255,244,214,0.78)',t.lineWidth=.95,t.beginPath(),t.moveTo(-40,-4.15),t.lineTo(-4,-4.35),t.stroke(),t.strokeStyle='rgba(255,244,214,0.5)',t.lineWidth=.6,t.beginPath(),t.moveTo(-4,-4.35),t.lineTo(38,-4.25),t.stroke(),t.strokeStyle=_(U(o.l,[180,140,96],.5),.34),t.lineWidth=.85,t.beginPath(),t.moveTo(-34,4.35),t.lineTo(34,4.35),t.stroke();
for(let o=0;o<2;o++){const l=o?1:-1,n=l>0?38:-50,i=12,d=t.createLinearGradient(0,-a,0,a);
d.addColorStop(0,_(e.e,.96)),d.addColorStop(.12,_(e.d,1)),d.addColorStop(.24,_(e.l,1)),d.addColorStop(.32,_(e.hi,1)),d.addColorStop(.42,_(e.l,1)),d.addColorStop(.56,_(e.m,1)),d.addColorStop(.78,_(e.d,1)),d.addColorStop(.92,_(e.m,.95)),d.addColorStop(1,_(e.e,1)),t.fillStyle=d,t.fillRect(n,-7.25,i,h+2);

R9JS04

R9JS05

R9JS06

R9JS07

R9JS08

R9JS09