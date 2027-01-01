R10JS01

R10JS02

R10JS03

R10JS04

R10JS05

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

