/*R7F1*/

/*R7F2*/

/*R7F3*/

/*R7F4*/

/*R7F5*/

/*R7F6*/

/*R7F7*/

const g=1+.035*Math.sin(5*o+1.9*e),b=.3*Math.sin(2.5*o+1.7*e),y=f*h*g,p=.66*y,m=s.x,S=s.y+b;at&&(t.globalAlpha=.4*u,t.drawImage(at,m-p,S-p,2*p,2*p)),t.globalAlpha=1,t.fillStyle="rgba(6,3,1,"+(.4*u).toFixed(3)+")",t.save(),t.translate(s.x+.04*f,s.y+.34*f+.25*b),t.scale(1,.34),t.beginPath(),
t.arc(0,0,.3*f*h,0,n),t.fill(),t.restore(),t.globalAlpha=u,t.save(),t.translate(m,S),t.rotate(.24*Math.sin(2.2*o+1.7*e)),t.scale(1-.1*Math.abs(Math.sin(3*o+e)),1),r?t.drawImage(r,-y/2,-y/2,y,y):(t.fillStyle=J(i,u),t.beginPath(),t.arc(0,0,.3*f,0,n),t.fill()),t.restore(),t.globalAlpha=1}}(a,t,l,o),
function(t,e){const a=F.mode;if(!a||"playing"!==e.status)return;const o=e.player||{};if(!Number.isFinite(o.x)||!Number.isFinite(o.y))return;const l=o.x,r=o.y,i=Ie(o);if(pt+=t,1===a)for(;pt>=.05;){pt-=.05;const t=Math.random();ee({x:l-1.6*i.x+O(-.9,.9),y:r-1.6*i.y+O(-.9,.9),vx:6*-i.x+O(-9,9),
vy:6*-i.y+O(-9,9),l:O(.45,.8),z:O(1.6,3.1),rgb:t<.45?F.l:t<.75?F.g:F.m,d:.92,k:1})}else if(2===a)for(;pt>=.085;)pt-=.085,ee({x:l-1.4*i.x+O(-.6,.6),y:r-1.4*i.y+O(-.6,.6),vx:O(-4,4),vy:O(-3,3),l:O(.8,1.3),z:O(1.7,2.7),rgb:Math.random()<.3?F.l:F.m,d:.9,k:2});else if(3===a)for(;pt>=.075;)pt-=.075,ee({
x:l+O(-1.2,1.2),y:r+O(-1.2,1.2),vx:O(-5,5),vy:O(-13,-7),l:O(.55,.9),z:O(1.4,2.8),rgb:Math.random()<.5?F.l:F.m,d:.95,k:3});else if(4===a)for(;pt>=.028;){pt-=.028;for(let t=0;t<2;t++){const t=Math.random()*n,e=O(18,48);ee({x:l-1.2*i.x,y:r-1.2*i.y,vx:Math.cos(t)*e-14*i.x,vy:Math.sin(t)*e-14*i.y,
l:O(.16,.32),z:O(.7,1.5),rgb:Math.random()<.5?F.l:F.m,d:.86,k:4})}}pt>.3&&(pt=0)}(e,t),Ee(a,t,o,e),Le(a),me(a),Se(a),xe(a,o,M,zt>0)),a.restore(),Ft>0){const t=Ft*(.55+.45*Math.sin(9*nt));if(t>.01){const e=a.createRadialGradient(c/2,h/2,.4*Math.min(c,h),c/2,h/2,.76*Math.max(c,h))
;e.addColorStop(0,"rgba(236,76,64,0)"),e.addColorStop(1,"rgba(236,76,64,"+(.14*t).toFixed(3)+")"),a.fillStyle=e,a.fillRect(0,0,c,h)}}ut>.01&&(a.fillStyle="rgba(232,62,60,"+(.24*ut).toFixed(3)+")",a.fillRect(0,0,c,h)),i||qe(a,t,o)}return Zt(),{resize:Kt,draw:function(t,e,a){if(!t)return
;if(e=j(Number(e)||0,0,.05),B||Kt(),E||$t(),!B)return;nt+=e;const o=nt,l=Number(t.timeSec)||0;I.status=String(t.status||""),I.fuse=Math.max(0,Number(t.fuse)||0),I.fuseMax=Math.max(.001,Number(t.fuseMax)||8),I.t=l;const n=Math.max(0,Math.floor(Number(t.tier)||0));z=n,n!==q&&(q=n,Xt())
;const r=String(t.status||"");if((!it||l+.25<rt||"over"!==r&&qt)&&function(t){it=!0,st.length=0,ct.length=0,ut=gt=bt=yt=0,ht=dt=ft=0,pt=0,Pt=0,kt=0,xt=null,Ct=!1,Rt.length=0,Wt=0,At=0,Nt=0,Bt=0,mt=Number(t.score)||0,St=Number(t.pot)||0,"over"!==String(t.status||"")&&(Et.length=0,Lt.length=0,wt=0,
Tt=0,zt=0,qt=null,Be())}(t),rt=l,Array.isArray(a))for(let e=0;e<a.length;e++)a[e]&&a[e].type&&re(a[e],t,o);ht>0&&(ft+=e,ft>=ht&&(ht=0,dt=0)),ut>0&&(ut=Math.max(0,ut-3.5*e)),Bt>0&&(Bt=Math.max(0,Bt-e)),gt>0&&(gt=Math.max(0,gt-4.5*e)),bt>0&&(bt=Math.max(0,bt-3.5*e)),yt>0&&(yt=Math.max(0,yt-5*e)),
Wt>0&&(Wt=Math.max(0,Wt-e)),Nt>0&&(Nt=Math.max(0,Nt-3.4*e)),wt>0&&(wt=Math.max(0,wt-3.2*e));const i=j((Number(t.pot)||0)/150,0,1);Tt+=(i-Tt)*Math.min(1,6*e);const s=Number(t.score)||0,c=Number(t.pot)||0;mt+=(s-mt)*Math.min(1,12*e),St+=(c-St)*Math.min(1,14*e),Math.abs(s-mt)<.4&&(mt=s),
Math.abs(c-St)<.4&&(St=c);for(let t=st.length-1;t>=0;t--){const a=st[t];if(5===a.k){if(a.age+=e,a.age<=a.dl){a.x=a.sx,a.y=a.sy,a.l=1;continue}const o=j((a.age-a.dl)/a.dur,0,1),l=o*o*(3-2*o),n=1-l;a.x=n*n*a.sx+2*n*l*a.bx+l*l*a.tx,a.y=n*n*a.sy+2*n*l*a.by+l*l*a.ty,a.l=1-o,o>=1&&(bt=Math.max(bt,.8),
ae(a.tx,a.ty,3,6,22,.14,.3,.9,1.6,[255,236,170],.9,1),st.splice(t,1));continue}if(a.l-=e,a.l<=0){st.splice(t,1);continue}a.x+=a.vx*e,a.y+=a.vy*e,3===a.k&&(a.vy-=14*e);const o=Math.pow(a.d,60*e);if(a.vx*=o,a.vy*=o,7!==a.k){const t=a.x*a.x+a.y*a.y;if(t>9604){const e=98/Math.sqrt(t);a.x*=e,a.y*=e,
a.vx*=.5,a.vy*=.5}}}for(let t=ct.length-1;t>=0;t--){const a=ct[t];a.d>0?a.d-=e:(a.l-=e,a.l<=0&&ct.splice(t,1))}const d=Number(t.fuseMax)>0?j((Number(t.fuse)||0)/Number(t.fuseMax),0,1):1;Ft="playing"===r&&d<.3?j((.3-d)/.22,.12,1):0,Jt=t,De(t,e,o,l,!1)},screenToWorld:function(t,e){return B||Kt(),{
x:(t-B.ox-B.cx)/B.s,y:(e-B.oy-B.cy)/B.s}},setCosmetics:function(e){const a=e&&"object"==typeof e?e:{};for(const e in M){const l=a[e],n="string"==typeof l?l:l&&"string"==typeof l.id?l.id:null,r=n?t(n):null;o[e]=r&&r.category===e?r.id:M[e]}Zt()}}}export function createAudio(){
let t=null,e=null,a=null,o=!1,l=0,n=0,r=0,i=0;const s="undefined"!=typeof window?window:null,c=s&&(s.AudioContext||s.webkitAudioContext);function d(){if(t||!c)return t;try{if(t=new c,e=t.createGain(),e.gain.value=E?1e-4:.62,t.createDynamicsCompressor){const a=t.createDynamicsCompressor();try{
a.threshold.value=-16,a.knee.value=20,a.ratio.value=8,a.attack.value=.003,a.release.value=.15}catch(t){}e.connect(a),a.connect(t.destination)}else e.connect(t.destination)}catch(a){t=null,e=null}return t}function f(){try{t&&e&&(e.gain.value=E?1e-4:.62),E?function(){if(l){try{
"function"==typeof clearInterval&&clearInterval(l)}catch(t){}l=0}n=0}():o&&t&&m()}catch(t){}}function h(){q();const t=d();if(t){o=!0;try{if("suspended"===t.state&&t.resume){const e=t.resume();e&&e.catch&&e.catch(()=>{})}const a=t.createBufferSource();a.buffer=t.createBuffer(1,1,22050),a.connect(e),
a.start(0)}catch(t){}f(),m()}}function u(t,e,a,o,l){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(Math.max(2e-4,l),e+Math.min(a,o/2)),t.gain.exponentialRampToValueAtTime(1e-4,e+o)}function g(a,o,l,n,r,i,s){const c=t.createOscillator(),d=t.createGain();c.type=o,
c.frequency.setValueAtTime(Math.max(20,l),a),n!==l&&c.frequency.exponentialRampToValueAtTime(Math.max(20,n),a+r),u(d,a,s||.004,r,i),c.connect(d),d.connect(e),c.start(a),c.stop(a+r+.03)}function b(o,l,n,r,i,s,c,d){if(!a){try{const e=Math.floor(.9*t.sampleRate);a=t.createBuffer(1,e,t.sampleRate)
;const o=a.getChannelData(0);for(let t=0;t<e;t++)o[t]=2*Math.random()-1}catch(t){a=null}if(!a)return}const f=t.createBufferSource(),h=t.createBiquadFilter(),g=t.createGain();f.buffer=a,h.type=l,h.Q.value=i,h.frequency.setValueAtTime(Math.max(30,n),o),
r!==n&&h.frequency.exponentialRampToValueAtTime(Math.max(30,r),o+s),u(g,o,d||.01,s,c),f.connect(h),h.connect(g),g.connect(e),f.start(o,.35*Math.random()),f.stop(o+s+.03)}function y(t){return.16+.82*Math.pow(j(t,0,1),1.55)}function p(t,e){const a=1-j(e,0,1),o=function(t){
return 540*Math.pow(2,1.45*(1-j(t,0,1)))}(e),l=.028+.09*Math.pow(a,1.3);g(t,"sine",o,.94*o,.085,l,.004),g(t,"triangle",2*o,1.9*o,.035,.34*l,.002)}function m(){if(!l&&"function"==typeof setInterval)try{l=setInterval(S,40),l&&"object"==typeof l&&l.unref&&l.unref()}catch(t){l=0}}function S(){try{
if(!t||!o||E)return;if(I.t+.2<i&&(r=0),i=I.t,"running"!==t.state)return void(n=0);if("playing"!==I.status||!(I.fuse>0))return void(n=0);const e=t.currentTime;(!n||n<e-.25||n>e+1.3)&&(n=e+.05);const a=I.fuseMax>0?I.fuseMax:10,l=j(I.fuse/a,0,1);let s=0;for(;n<e+.17&&s<4;)p(n,l),n+=y(l),s++}catch(t){}}
function x(t,e){const a=null==e?1:e;g(t,"sine",2480,2420,.1,.05*a,.003),g(t,"sine",3730,3660,.055,.02*a,.002),b(t,"highpass",5200,4700,.8,.04,.014*a,.003)}if(z={applyMute:f},s&&s.addEventListener){const t=()=>h(),e=["pointerdown","touchstart","mousedown","keydown","click"]
;for(let a=0;a<e.length;a++)try{s.addEventListener(e[a],t,{passive:!0})}catch(o){try{s.addEventListener(e[a],t)}catch(t){}}}return{unlock:h,play:function(e,a){try{if(!o||E)return;if(!t&&!d())return;if(!t||"closed"===t.state)return
;const l=a&&"object"==typeof a?a:{},n=j(Math.floor(Number(l.tier)||0),0,24);if("suspended"===t.state&&t.resume){const e=t.resume();e&&e.catch&&e.catch(()=>{})}I.t+.2<i&&(r=0),i=I.t;const s=t.currentTime+.008;if("coin"===e){r=Math.min(15,r+1);const t=480*Math.pow(2,.135*(r-1))

/*R7F9*/