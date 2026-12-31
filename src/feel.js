/*P1*/
















/*P2*/
















/*P3*/
















/*P4*/
















t.lineWidth=4.4,t.beginPath(),t.arc(0,0,100.2,0,a),t.stroke(),t.strokeStyle='rgba(255,238,218,'+((.22+.4*o)*Mt).toFixed(3)+')',t.lineWidth=1.4,t.beginPath(),t.arc(0,0,100.2,0,a),t.stroke()),t.lineCap='round',t.strokeStyle=R(N(i,.55),.75),t.lineWidth=1.7,t.beginPath(),t.arc(0,0,100.9,-2.5,-1.35),t.stroke(),t.beginPath(),t.arc(0,0,100.9,.5,1),t.stroke()}(l,r),function(t){for(let e=0;e<_.length;e++){
const l=_[e];if(l.d>0)continue;const o=1-l.l/l.m,n=1-Math.pow(1-o,3);t.strokeStyle=R(l.rgb,.8*(1-o)),t.lineWidth=l.w*(1-.55*o),t.beginPath(),t.arc(l.x,l.y,l.r0+(l.r1-l.r0)*n,0,a),t.stroke()}}(l),function(t,e,l){if(!e||!e.length)return;const o=f.kind;for(let n=0;n<e.length;n++){const a=e[n];if(!a)continue
;let r=w(Number.isFinite(a.gapStart)?a.gapStart:0,0,i),c=w(Number.isFinite(a.gapEnd)?a.gapEnd:i,0,i);if(c<r){const t=r;r=c,c=t}t.save(),t.rotate(Number(a.angle)||0),c-r>.6&&Ut(t,o,r,c,l,n);const f=r-s,h=c+s;f>7&&Yt(t,0,f,!0),h<93&&Yt(t,h,i,!1),t.restore()}}(l,t.hazards,r),function(t,e,l,o){const n=e.coins;if(!n||!n.length)return;const i=Ht(),r=q.m;for(let e=0;e<n.length;e++){const s=n[e]
;if(!s||!Number.isFinite(s.x)||!Number.isFinite(s.y))continue;const c=l-(Number(s.born)||0),f=4-c;if(c<-.05||f<=-.05)continue;let d=1,u=1;if(c<.22){const t=w(c/.22,0,1);d=.6+.4*E(t),u=Math.min(1,1.8*t)}if(f<.9){const t=w(f/.9,0,1);d*=.55+.45*t,u*=.3+.7*t}const g=1+.035*Math.sin(5*o+1.9*e),y=.3*Math.sin(2.5*o+1.7*e),m=h*d*g,b=.7*m,p=s.x,x=s.y+y;Y&&(t.globalCompositeOperation='lighter',
t.globalAlpha=.62*u,t.drawImage(Y,p-b,x-b,2*b,2*b),t.globalCompositeOperation='source-over'),t.fillStyle='rgba(18,5,14,'+(.3*u).toFixed(3)+')',t.save(),t.translate(s.x,s.y+.36*h+.25*y),t.scale(1,.32),t.beginPath(),t.arc(0,0,.29*h*d,0,a),t.fill(),t.restore(),t.globalAlpha=u,t.save(),t.translate(p,x),t.rotate(.3*Math.sin(2.2*o+1.7*e)),t.scale(1-.12*Math.abs(Math.sin(3*o+e)),1),
i?t.drawImage(i,-m/2,-m/2,m,m):(t.fillStyle=R(r,u),t.beginPath(),t.arc(0,0,.3*h,0,a),t.fill()),t.restore(),t.globalAlpha=1}}(l,t,c,r),function(t,e,l){const o=z.mode;if(!o||'playing'!==e.status)return;const n=e.player||{};if(!Number.isFinite(n.x)||!Number.isFinite(n.y))return;const i=n.x,r=n.y,s=Qt(n);if(rt+=t,1===o)for(;rt>=.05;){rt-=.05;const t=Math.random();Nt({x:i-1.6*s.x+C(-.9,.9),
y:r-1.6*s.y+C(-.9,.9),vx:6*-s.x+C(-9,9),vy:6*-s.y+C(-9,9),l:C(.45,.8),z:C(1.6,3.1),rgb:t<.45?z.l:t<.75?z.g:z.m,d:.92,k:1})}else if(2===o)for(;rt>=.085;)rt-=.085,Nt({x:i-1.4*s.x+C(-.6,.6),y:r-1.4*s.y+C(-.6,.6),vx:C(-4,4),vy:C(-3,3),l:C(.8,1.3),z:C(1.7,2.7),rgb:Math.random()<.3?z.l:z.m,d:.9,k:2});else if(3===o)for(;rt>=.075;)rt-=.075,Nt({x:i+C(-1.2,1.2),y:r+C(-1.2,1.2),vx:C(-5,5),vy:C(-13,-7),
l:C(.55,.9),z:C(1.4,2.8),rgb:Math.random()<.5?z.l:z.m,d:.95,k:3});else if(4===o)for(;rt>=.028;){rt-=.028;for(let t=0;t<2;t++){const t=Math.random()*a,e=C(18,48);Nt({x:i-1.2*s.x,y:r-1.2*s.y,vx:Math.cos(t)*e-14*s.x,vy:Math.sin(t)*e-14*s.y,l:C(.16,.32),z:C(.7,1.5),rgb:Math.random()<.5?z.l:z.m,d:.86,k:4})}}rt>.3&&(rt=0)}(e,t),$t(l,t,r,e),function(t){for(let e=0;e<Z.length;e++){
const l=Z[e],o=w(l.l/l.m,0,1);if(5===l.k){const e=l.z*(.72+.28*Math.min(1,8*l.age)),o=l.age<.05?l.age/.05:1;t.globalAlpha=o,t.fillStyle='rgba(24,6,18,0.6)',t.beginPath(),t.arc(l.x,l.y,e+.5,0,a),t.fill(),t.fillStyle=R(l.rgb,1),t.beginPath(),t.arc(l.x,l.y,e,0,a),t.fill(),t.fillStyle='rgba(255,255,255,0.8)',t.beginPath(),t.arc(l.x-.32*e,l.y-.36*e,.32*e,0,a),t.fill(),t.globalAlpha=1;continue}
const n=Math.max(.2,l.z*(.35+.65*o));if(1===l.k){t.fillStyle=R(l.rgb,o),t.beginPath();for(let e=0;e<8;e++){const o=e*Math.PI/4,a=e%2?.32*n:n;e?t.lineTo(l.x+Math.cos(o)*a,l.y+Math.sin(o)*a):t.moveTo(l.x+Math.cos(o)*a,l.y+Math.sin(o)*a)}t.closePath(),t.fill()}else 2===l.k?(t.fillStyle=R(l.rgb,.7*o),t.beginPath(),t.arc(l.x,l.y,n,0,a),t.fill(),t.fillStyle='rgba(255,255,255,'+(.4*o).toFixed(3)+')',
t.beginPath(),t.arc(l.x-.28*n,l.y-.32*n,.3*n,0,a),t.fill()):3===l.k?(t.fillStyle=R(l.rgb,.14*o),t.beginPath(),t.arc(l.x,l.y,n,0,a),t.fill(),t.strokeStyle=R(l.rgb,.85*o),t.lineWidth=.32,t.beginPath(),t.arc(l.x,l.y,n,0,a),t.stroke(),t.fillStyle='rgba(255,255,255,'+(.8*o).toFixed(3)+')',t.beginPath(),t.arc(l.x-.32*n,l.y-.34*n,.24*n,0,a),t.fill()):(t.fillStyle=R(l.rgb,o*o),t.beginPath(),
t.arc(l.x,l.y,n,0,a),t.fill())}}(l),l.restore(),Mt>0){const t=Mt*(.55+.45*Math.sin(9*$));if(t>.01){const e=l.createRadialGradient(m/2,b/2,.4*Math.min(m,b),m/2,b/2,.76*Math.max(m,b));e.addColorStop(0,'rgba(255,50,80,0)'),e.addColorStop(1,'rgba(255,50,80,'+(.13*t).toFixed(3)+')'),l.fillStyle=e,l.fillRect(0,0,m,b)}}ot>.01&&(l.fillStyle='rgba(255,50,80,'+(.3*ot).toFixed(3)+')',l.fillRect(0,0,m,b)),
Xt(l,t,r)},screenToWorld:function(t,e){return L||Tt(),{x:(t-L.ox-L.cx)/L.s,y:(e-L.oy-L.cy)/L.s}},setCosmetics:function(e){const l=e&&'object'==typeof e?e:{};for(const e in b){const n=l[e],a='string'==typeof n?n:n&&'string'==typeof n.id?n.id:null,i=a?t(a):null;o[e]=i&&i.category===e?i.id:b[e]}Rt()}}}export function createAudio(){let t=null,e=null,l=null,o=!1
;const n='undefined'!=typeof window?window:null,a=n&&(n.AudioContext||n.webkitAudioContext);function i(){if(t||!a)return t;try{if(t=new a,e=t.createGain(),e.gain.value=.55,t.createDynamicsCompressor){const l=t.createDynamicsCompressor();try{l.threshold.value=-16,l.knee.value=20,l.ratio.value=8,l.attack.value=.003,l.release.value=.15}catch(t){}e.connect(l),l.connect(t.destination)
}else e.connect(t.destination)}catch(l){t=null,e=null}return t}function r(){const t=i();if(t){o=!0;try{if('suspended'===t.state&&t.resume){const e=t.resume();e&&e.catch&&e.catch((()=>{}))}const l=t.createBufferSource();l.buffer=t.createBuffer(1,1,22050),l.connect(e),l.start(0)}catch(t){}}}function s(t,e,l,o,n){t.gain.setValueAtTime(1e-4,e),
t.gain.exponentialRampToValueAtTime(Math.max(2e-4,n),e+Math.min(l,o/2)),t.gain.exponentialRampToValueAtTime(1e-4,e+o)}function c(l,o,n,a,i,r,c){const f=t.createOscillator(),h=t.createGain();f.type=o,f.frequency.setValueAtTime(Math.max(20,n),l),a!==n&&f.frequency.exponentialRampToValueAtTime(Math.max(20,a),l+i),s(h,l,c||.004,i,r),f.connect(h),h.connect(e),f.start(l),f.stop(l+i+.03)}
function f(o,n,a,i,r,c,f,h){if(!l){try{const e=Math.floor(.9*t.sampleRate);l=t.createBuffer(1,e,t.sampleRate);const o=l.getChannelData(0);for(let t=0;t<e;t++)o[t]=2*Math.random()-1}catch(t){l=null}if(!l)return}const d=t.createBufferSource(),u=t.createBiquadFilter(),g=t.createGain();d.buffer=l,u.type=n,u.Q.value=r,u.frequency.setValueAtTime(Math.max(30,a),o),
i!==a&&u.frequency.exponentialRampToValueAtTime(Math.max(30,i),o+c),s(g,o,h||.01,c,f),d.connect(u),u.connect(g),g.connect(e),d.start(o,.35*Math.random()),d.stop(o+c+.03)}if(n&&n.addEventListener){const t=()=>r(),e=['pointerdown','touchstart','mousedown','keydown','click'];for(let l=0;l<e.length;l++)try{n.addEventListener(e[l],t,{passive:!0})}catch(o){try{n.addEventListener(e[l],t)}catch(t){}}}
return{unlock:r,play:function(e,l){try{if(!o)return;if(!t&&!i())return;if('closed'===t.state)return;const n=l&&'object'==typeof l?l:{},a=w(Math.floor(Number(n.tier)||0),0,24);if('suspended'===t.state&&t.resume){const e=t.resume();e&&e.catch&&e.catch((()=>{}))}const r=t.currentTime+.008;if('coin'===e){const t=880*Math.pow(2,Math.min(a,12)/12);c(r,'sine',t,1.02*t,.12,.085,.003),
c(r,'sine',2*t,2*t,.07,.03,.002)}else if('bank'===e){f(r,'bandpass',420,2600,1.2,.32,.11,.07),f(r+.16,'bandpass',2400,700,1.4,.26,.07,.03);const t=392*Math.pow(2,2*Math.min(a,12)/12),e=[1,1.26,1.5,2];for(let l=0;l<4;l++){const o=t*e[l],n=r+.05+.055*l;c(n,'sine',o,o,.34,.075,.006),c(n,'triangle',2*o,2*o,.16,.018,.004)}}else if('hit'===e)c(r,'sine',150,42,.26,.3,.004),
c(r,'triangle',96,36,.2,.16,.003),f(r,'lowpass',900,180,.7,.2,.16,.004);else if('fuseout'===e)c(r,'sine',330,110,.5,.12,.01),c(r+.12,'triangle',165,70,.45,.13,.01);else if('tierup'===e)c(r,'sine',587,587,.14,.06,.004),c(r+.07,'sine',880,880,.2,.06,.004);else if('tick'===e){const t=1150+500*(1-w((Number(n.fuse)||1)/3,0,1));c(r,'triangle',t,.92*t,.045,.055,.001),c(r,'square',.5*t,.5*t,.02,.011,.001)
}}catch(t){}}}}