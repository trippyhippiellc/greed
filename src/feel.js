R11E01

R11E02

R11E03

R11E04

R11E05

R11E06

R11E07

R11E08

R11E09

R11E10

R11E11

R11E12

R11E13

R11E14

R11E15

R11E16

R11E17

R11E18

R11E19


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
