/*R8F1*/

/*R8F2*/

/*R8F3*/

/*R8F4*/

/*R8F5*/

/*R8F6*/

/*R8F7*/

/*R8F8*/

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

;g(s,"sine",.7*t,1.9*t,.085,.16,.004),g(s,"triangle",1.3*t,2.15*t,.055,.055,.003),g(s+.05,"sine",2.05*t,1.55*t,.075,.05,.004),b(s,"bandpass",3.4*t,1.8*t,1.1,.05,.045,.004),x(s+.17,1)}else if("clink"===e)x(s,1);else if("bank"===e){r=0;for(let t=0;t<2;t++){const e=s+.095*t
;g(e,"triangle",215-25*t,78,.075,.2,.004),g(e,"sine",132,62,.085,.15,.004),b(e,"bandpass",1500-300*t,420,.9,.055,.09,.004)}const t=784*Math.pow(2,2*Math.min(n,12)/12),e=[1,1.26,1.5,2,2.52];for(let a=0;a<e.length;a++){const o=s+.16+.055*a,l=t*e[a];g(o,"sine",l,l,.32,.07,.005),
g(o,"triangle",2*l,2*l,.13,.016,.003)}b(s+.16,"highpass",4200,7200,.5,.28,.022,.045)}else if("bounce"===e)g(s,"sine",126,60,.11,.14,.003),b(s,"lowpass",420,150,.7,.07,.065,.003);else if("hit"===e){r=0,g(s,"sine",168,42,.3,.34,.003),g(s,"triangle",104,36,.22,.18,.003),
b(s,"lowpass",1100,150,.7,.22,.19,.003),b(s,"bandpass",2400,600,.8,.06,.08,.002),b(s+.03,"lowpass",640,110,.8,.5,.24,.015);for(let t=0;t<9;t++){const e=s+.07+.044*t,a=1560-88*t;g(e,"triangle",a,.72*a,.075,Math.max(.02,.055-.003*t),.002),g(e,"sine",1.58*a,1.26*a,.05,.022,.002)}
}else if("fuseout"===e)r=0,b(s,"bandpass",950,170,2.4,.85,.13,.03),g(s,"sine",500,130,.52,.11,.012),g(s+.1,"triangle",250,72,.72,.085,.03),g(s+.55,"sine",150,62,.42,.06,.04),b(s+.02,"bandpass",760,230,1.5,.24,.17,.025),
b(s+.1,"lowpass",380,130,.7,.28,.09,.03);else if("tierup"===e)g(s,"sine",784,784,.12,.05,.004),g(s+.06,"sine",1175,1175,.18,.045,.004);else if("tick"===e){p(s,Number.isFinite(Number(l.fuse))?j(Number(l.fuse)/10,0,1):j(I.fuse/(I.fuseMax||10),0,1))}}catch(t){}},setMuted:function(t){return V(!0===t)},
toggleMute:function(){return V()}}}