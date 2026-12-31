/*F1*/

















/*F2*/

















/*F3*/

















/*F4*/

















/*F5*/

















const e=n.z*(.72+.28*Math.min(1,8*n.age)),a=n.age<.05?n.age/.05:1;t.globalAlpha=a,t.fillStyle=G(o.shade,.32),t.beginPath(),t.arc(n.x,n.y,e+.5,0,l),t.fill(),t.fillStyle=G(n.rgb,1),t.beginPath(),t.arc(n.x,n.y,e,0,l),t.fill(),t.fillStyle='rgba(255,255,255,0.8)',t.beginPath(),t.arc(n.x-.32*e,n.y-.36*e,.32*e,0,l),t.fill(),t.globalAlpha=1;continue}const i=Math.max(.2,n.z*(.35+.65*a));if(1===n.k){
t.fillStyle=G(n.rgb,a),t.beginPath();for(let e=0;e<8;e++){const a=e*Math.PI/4,o=e%2?.32*i:i;e?t.lineTo(n.x+Math.cos(a)*o,n.y+Math.sin(a)*o):t.moveTo(n.x+Math.cos(a)*o,n.y+Math.sin(a)*o)}t.closePath(),t.fill()}else 2===n.k?(t.fillStyle=G(n.rgb,.7*a),t.beginPath(),t.arc(n.x,n.y,i,0,l),t.fill(),t.fillStyle='rgba(255,255,255,'+(.4*a).toFixed(3)+')',t.beginPath(),t.arc(n.x-.28*i,n.y-.32*i,.3*i,0,l),
t.fill()):3===n.k?(t.fillStyle=G(n.rgb,.14*a),t.beginPath(),t.arc(n.x,n.y,i,0,l),t.fill(),t.strokeStyle=G(n.rgb,.85*a),t.lineWidth=.32,t.beginPath(),t.arc(n.x,n.y,i,0,l),t.stroke(),t.fillStyle='rgba(255,255,255,'+(.8*a).toFixed(3)+')',t.beginPath(),t.arc(n.x-.32*i,n.y-.34*i,.24*i,0,l),t.fill()):(t.fillStyle=G(n.rgb,a*a),t.beginPath(),t.arc(n.x,n.y,i,0,l),t.fill())}}(n),n.restore(),vt>0){
const t=vt*(.55+.45*Math.sin(9*_));if(t>.01){const e=n.createRadialGradient(m/2,y/2,.4*Math.min(m,y),m/2,y/2,.76*Math.max(m,y));e.addColorStop(0,'rgba(236,76,84,0)'),e.addColorStop(1,'rgba(236,76,84,'+(.11*t).toFixed(3)+')'),n.fillStyle=e,n.fillRect(0,0,m,y)}}rt>.01&&(n.fillStyle='rgba(232,62,80,'+(.24*rt).toFixed(3)+')',n.fillRect(0,0,m,y)),ne(n,t,r)},screenToWorld:function(t,e){return N||Nt(),{
x:(t-N.ox-N.cx)/N.s,y:(e-N.oy-N.cy)/N.s}},setCosmetics:function(e){const n=e&&'object'==typeof e?e:{};for(const e in y){const o=n[e],l='string'==typeof o?o:o&&'string'==typeof o.id?o.id:null,i=l?t(l):null;a[e]=i&&i.category===e?i.id:y[e]}Wt()}}}export function createAudio(){let t=null,e=null,n=null,a=!1,o=0,l=0,i=0,r=0
;const f='undefined'!=typeof window?window:null,s=f&&(f.AudioContext||f.webkitAudioContext);function c(){if(t||!s)return t;try{if(t=new s,e=t.createGain(),e.gain.value=R?1e-4:.62,t.createDynamicsCompressor){const n=t.createDynamicsCompressor();try{n.threshold.value=-16,n.knee.value=20,n.ratio.value=8,n.attack.value=.003,n.release.value=.15}catch(t){}e.connect(n),n.connect(t.destination)
}else e.connect(t.destination)}catch(n){t=null,e=null}return t}function d(){try{t&&e&&(e.gain.value=R?1e-4:.62),R?function(){if(o){try{'function'==typeof clearInterval&&clearInterval(o)}catch(t){}o=0}l=0}():a&&t&&p()}catch(t){}}function h(){W();const t=c();if(t){a=!0;try{if('suspended'===t.state&&t.resume){const e=t.resume();e&&e.catch&&e.catch(()=>{})}const n=t.createBufferSource()
;n.buffer=t.createBuffer(1,1,22050),n.connect(e),n.start(0)}catch(t){}d(),p()}}function u(t,e,n,a,o){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(Math.max(2e-4,o),e+Math.min(n,a/2)),t.gain.exponentialRampToValueAtTime(1e-4,e+a)}function g(n,a,o,l,i,r,f){const s=t.createOscillator(),c=t.createGain();s.type=a,s.frequency.setValueAtTime(Math.max(20,o),n),
l!==o&&s.frequency.exponentialRampToValueAtTime(Math.max(20,l),n+i),u(c,n,f||.004,i,r),s.connect(c),c.connect(e),s.start(n),s.stop(n+i+.03)}function b(a,o,l,i,r,f,s,c){if(!n){try{const e=Math.floor(.9*t.sampleRate);n=t.createBuffer(1,e,t.sampleRate);const a=n.getChannelData(0);for(let t=0;t<e;t++)a[t]=2*Math.random()-1}catch(t){n=null}if(!n)return}
const d=t.createBufferSource(),h=t.createBiquadFilter(),g=t.createGain();d.buffer=n,h.type=o,h.Q.value=r,h.frequency.setValueAtTime(Math.max(30,l),a),i!==l&&h.frequency.exponentialRampToValueAtTime(Math.max(30,i),a+f),u(g,a,c||.01,f,s),d.connect(h),h.connect(g),g.connect(e),d.start(a,.35*Math.random()),d.stop(a+f+.03)}function m(t){return.16+.82*Math.pow(E(t,0,1),1.55)}function y(t,e){
const n=1-E(e,0,1),a=function(t){return 540*Math.pow(2,1.45*(1-E(t,0,1)))}(e),o=.028+.09*Math.pow(n,1.3);g(t,'sine',a,.94*a,.085,o,.004),g(t,'triangle',2*a,1.9*a,.035,.34*o,.002)}function p(){if(!o&&'function'==typeof setInterval)try{o=setInterval(x,40),o&&'object'==typeof o&&o.unref&&o.unref()}catch(t){o=0}}function x(){try{if(!t||!a||R)return;if(C.t+.2<r&&(i=0),r=C.t,
'running'!==t.state)return void(l=0);if('playing'!==C.status||!(C.fuse>0))return void(l=0);const e=t.currentTime;(!l||l<e-.25||l>e+1.3)&&(l=e+.05);const n=C.fuseMax>0?C.fuseMax:10,o=E(C.fuse/n,0,1);let f=0;for(;l<e+.17&&f<4;)y(l,o),l+=m(o),f++}catch(t){}}if(F={applyMute:d},f&&f.addEventListener){const t=()=>h(),e=['pointerdown','touchstart','mousedown','keydown','click']
;for(let n=0;n<e.length;n++)try{f.addEventListener(e[n],t,{passive:!0})}catch(a){try{f.addEventListener(e[n],t)}catch(t){}}}return{unlock:h,play:function(e,n){try{if(!a||R)return;if(!t&&!c())return;if(!t||'closed'===t.state)return;const o=n&&'object'==typeof n?n:{},l=E(Math.floor(Number(o.tier)||0),0,24);if('suspended'===t.state&&t.resume){const e=t.resume();e&&e.catch&&e.catch(()=>{})}
C.t+.2<r&&(i=0),r=C.t;const f=t.currentTime+.008;if('coin'===e){i=Math.min(15,i+1);const t=480*Math.pow(2,.135*(i-1));g(f,'sine',.7*t,1.9*t,.085,.16,.004),g(f,'triangle',1.3*t,2.15*t,.055,.055,.003),g(f+.05,'sine',2.05*t,1.55*t,.075,.05,.004),b(f,'bandpass',3.4*t,1.8*t,1.1,.05,.045,.004)}else if('bank'===e){i=0;for(let t=0;t<2;t++){const e=f+.095*t;g(e,'triangle',215-25*t,78,.075,.2,.004),
g(e,'sine',132,62,.085,.15,.004),b(e,'bandpass',1500-300*t,420,.9,.055,.09,.004)}const t=784*Math.pow(2,2*Math.min(l,12)/12),e=[1,1.26,1.5,2,2.52];for(let n=0;n<e.length;n++){const a=f+.16+.055*n,o=t*e[n];g(a,'sine',o,o,.32,.07,.005),g(a,'triangle',2*o,2*o,.13,.016,.003)}b(f+.16,'highpass',4200,7200,.5,.28,.022,.045)}else if('bounce'===e)g(f,'sine',126,60,.11,.14,.003),
b(f,'lowpass',420,150,.7,.07,.065,.003);else if('hit'===e)i=0,g(f,'sine',168,42,.3,.34,.003),g(f,'triangle',104,36,.22,.18,.003),b(f,'lowpass',1100,150,.7,.22,.19,.003),b(f,'bandpass',2400,600,.8,.06,.08,.002);else if('fuseout'===e)i=0,b(f,'bandpass',950,170,2.4,.85,.13,.03),g(f,'sine',500,130,.52,.11,.012),g(f+.1,'triangle',250,72,.72,.085,.03),
g(f+.55,'sine',150,62,.42,.06,.04);else if('tierup'===e)g(f,'sine',784,784,.12,.05,.004),g(f+.06,'sine',1175,1175,.18,.045,.004);else if('tick'===e){y(f,Number.isFinite(Number(o.fuse))?E(Number(o.fuse)/10,0,1):E(C.fuse/(C.fuseMax||10),0,1))}}catch(t){}},setMuted:function(t){return B(!0===t)},toggleMute:function(){return B()}}}
