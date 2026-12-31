/*P1*/
















/*P2*/
















/*P3*/
















/*P4*/
















t.stroke(),t.strokeStyle=R(W(D,.55),.92*n+.04),t.lineWidth=3,t.beginPath(),t.arc(0,0,r,0,a),t.stroke(),t.strokeStyle='rgba(244,254,255,'+(.95*n+.03).toFixed(3)+')',t.lineWidth=1.05,t.beginPath(),t.arc(0,0,r,0,a),t.stroke(),t.strokeStyle='rgba(255,255,255,'+(.9*n).toFixed(3)+')',t.lineWidth=.9,t.lineCap='round',t.beginPath(),t.arc(0,0,.74*r,-2.55,-1.65),t.stroke(),t.beginPath(),
t.arc(0,0,.74*r,-1.42,-1.22),t.stroke(),t.fillStyle='rgba(255,255,255,'+(.6*n).toFixed(3)+')',t.beginPath(),t.arc(.48*-r,.56*-r,.8,0,a),t.fill(),t.restore()}(t,n,l)}(l,t,d,e),function(t){for(let e=0;e<Z.length;e++){const l=Z[e],o=C(l.l/l.m,0,1);if(5===l.k){const e=l.z*(.72+.28*Math.min(1,8*l.age)),o=l.age<.05?l.age/.05:1;t.globalAlpha=o,t.fillStyle='rgba(24,6,18,0.6)',t.beginPath(),
t.arc(l.x,l.y,e+.5,0,a),t.fill(),t.fillStyle=R(l.rgb,1),t.beginPath(),t.arc(l.x,l.y,e,0,a),t.fill(),t.fillStyle='rgba(255,255,255,0.8)',t.beginPath(),t.arc(l.x-.32*e,l.y-.36*e,.32*e,0,a),t.fill(),t.globalAlpha=1;continue}const n=Math.max(.2,l.z*(.35+.65*o));if(1===l.k){t.fillStyle=R(l.rgb,o),t.beginPath();for(let e=0;e<8;e++){const o=e*Math.PI/4,a=e%2?.32*n:n
;e?t.lineTo(l.x+Math.cos(o)*a,l.y+Math.sin(o)*a):t.moveTo(l.x+Math.cos(o)*a,l.y+Math.sin(o)*a)}t.closePath(),t.fill()}else 2===l.k?(t.fillStyle=R(l.rgb,.7*o),t.beginPath(),t.arc(l.x,l.y,n,0,a),t.fill(),t.fillStyle='rgba(255,255,255,'+(.4*o).toFixed(3)+')',t.beginPath(),t.arc(l.x-.28*n,l.y-.32*n,.3*n,0,a),t.fill()):3===l.k?(t.fillStyle=R(l.rgb,.14*o),t.beginPath(),t.arc(l.x,l.y,n,0,a),t.fill(),
t.strokeStyle=R(l.rgb,.85*o),t.lineWidth=.32,t.beginPath(),t.arc(l.x,l.y,n,0,a),t.stroke(),t.fillStyle='rgba(255,255,255,'+(.8*o).toFixed(3)+')',t.beginPath(),t.arc(l.x-.32*n,l.y-.34*n,.24*n,0,a),t.fill()):(t.fillStyle=R(l.rgb,o*o),t.beginPath(),t.arc(l.x,l.y,n,0,a),t.fill())}}(l),l.restore(),Mt>0){const t=Mt*(.55+.45*Math.sin(9*$));if(t>.01){
const e=l.createRadialGradient(x/2,M/2,.4*Math.min(x,M),x/2,M/2,.76*Math.max(x,M));e.addColorStop(0,'rgba(255,50,80,0)'),e.addColorStop(1,'rgba(255,50,80,'+(.13*t).toFixed(3)+')'),l.fillStyle=e,l.fillRect(0,0,x,M)}}ot>.01&&(l.fillStyle='rgba(255,50,80,'+(.3*ot).toFixed(3)+')',l.fillRect(0,0,x,M)),function(t,e,l){const{w:o,ui:n,ss:i}=L,r=function(){if(null===Ht)try{
Ht=!('undefined'==typeof document||!document.getElementById||!document.getElementById('hud-pot'))}catch(t){Ht=!1}return Ht}(),s=i.left+18*n,c=o-i.right-18*n,f=(s+c)/2,h='rgba(255,238,225,0.72)';t.save(),'over'===e.status&&(t.globalAlpha=.45);let d=L.hudY;if(!r){const l=i.top+10*n,o=Math.round(11*n),a=Math.round(26*n),r=Math.round(1.35*a);t.textBaseline='top',t.font='800 '+o+'px '+m,t.fillStyle=h,
t.textAlign='left',t.fillText('SCORE',s,l),t.textAlign='center',t.fillText('POT',f,l),t.textAlign='right',t.fillText('TIER',c,l);const u=l+o+5*n;t.save(),t.translate(s,u+a/2),t.scale(1+.14*at,1+.14*at),t.textAlign='left',t.textBaseline='middle',t.font='900 '+a+'px '+m,t.fillStyle='#fff6ee',t.fillText(String(Math.round(st)),0,0),t.restore(),t.save(),t.translate(f,u+r/2),t.scale(1+.16*nt,1+.16*nt),
t.textAlign='center',t.textBaseline='middle',t.font='900 '+r+'px '+m,t.fillStyle=R(D,ct<.5?.5:1),t.shadowColor=R(D,.55+.35*nt),t.shadowBlur=16*n+12*nt,t.fillText(String(Math.round(ct)),0,0),t.restore(),t.textAlign='right',t.textBaseline='middle',t.font='900 '+a+'px '+m,t.fillStyle=R(D,1),t.fillText(String(Math.max(0,Math.floor(Number(e.tier)||0))),c,u+a/2),d=u+r+8*n}
const u=Math.max(0,Number(e.fuse)||0),g=C(u/Math.max(.001,Number(e.fuseMax)||10),0,1),y=g<=.3,b=y?[255,70,90]:!y&&g<=.55?[255,175,60]:D,p=y?.7+.3*Math.sin(14*l):1,x=Math.min(c-s,430*n),M=f-x/2,S=Math.max(14,Math.round(16*n));I(t,M,d,x,S,S/2),t.fillStyle='rgba(20,6,16,0.55)',t.fill(),t.lineWidth=2,t.strokeStyle=y?R(b,.6):'rgba(255,235,220,0.16)',t.stroke();const k=x*g;if(k>.5*S){t.save(),
I(t,M,d,x,S,S/2),t.clip();const e=y?1.4*Math.sin(47*l)*n:0,o=t.createLinearGradient(M,0,M+x,0);o.addColorStop(C(g-.45,0,1),R(b,.7)),o.addColorStop(g,R(W(b,.25),1)),t.globalAlpha=p,t.fillStyle=o,I(t,M+e,d,Math.max(S,k),S,S/2),t.fill(),t.globalAlpha=1,t.fillStyle='rgba(255,255,255,0.32)',I(t,M+e+3*n,d+2.2*n,Math.max(0,k-6*n),.28*S,.14*S),t.fill(),t.restore(),t.fillStyle=R(b,.35*p),t.beginPath(),
t.arc(M+k,d+S/2,S*(.9+.35*it),0,a),t.fill(),t.fillStyle='rgba(255,255,255,'+(.92*p).toFixed(3)+')',t.beginPath(),t.arc(M+k,d+S/2,Math.max(2,.27*S),0,a),t.fill()}const P=Math.max(11,Math.round(11.5*n)),v=d+S+7*n+P/2;t.textAlign='left',t.textBaseline='middle',t.font='900 '+P+'px '+m,t.fillStyle=y?R(b,.7+.3*p):h,t.fillText('FUSE',M,v),t.textAlign='right',t.font='900 '+Math.round(1.1*P)+'px '+m,
t.fillStyle=y?R(b,.8+.2*p):'rgba(255,244,235,0.92)',t.fillText(u.toFixed(1)+'s',M+x,v),t.restore()}(l,t,d)},screenToWorld:function(t,e){return L||Tt(),{x:(t-L.ox-L.cx)/L.s,y:(e-L.oy-L.cy)/L.s}},setCosmetics:function(e){const l=e&&'object'==typeof e?e:{};for(const e in b){const n=l[e],a='string'==typeof n?n:n&&'string'==typeof n.id?n.id:null,i=a?t(a):null;o[e]=i&&i.category===e?i.id:b[e]}wt()}}}
export function createAudio(){let t=null,e=null,l=null,o=!1;const n='undefined'!=typeof window?window:null,a=n&&(n.AudioContext||n.webkitAudioContext);function i(){if(t||!a)return t;try{if(t=new a,e=t.createGain(),e.gain.value=.55,t.createDynamicsCompressor){const l=t.createDynamicsCompressor();try{l.threshold.value=-16,l.knee.value=20,l.ratio.value=8,l.attack.value=.003,l.release.value=.15
}catch(t){}e.connect(l),l.connect(t.destination)}else e.connect(t.destination)}catch(l){t=null,e=null}return t}function r(){const t=i();if(t){o=!0;try{if('suspended'===t.state&&t.resume){const e=t.resume();e&&e.catch&&e.catch((()=>{}))}const l=t.createBufferSource();l.buffer=t.createBuffer(1,1,22050),l.connect(e),l.start(0)}catch(t){}}}function s(t,e,l,o,n){t.gain.setValueAtTime(1e-4,e),
t.gain.exponentialRampToValueAtTime(Math.max(2e-4,n),e+Math.min(l,o/2)),t.gain.exponentialRampToValueAtTime(1e-4,e+o)}function c(l,o,n,a,i,r,c){const f=t.createOscillator(),h=t.createGain();f.type=o,f.frequency.setValueAtTime(Math.max(20,n),l),a!==n&&f.frequency.exponentialRampToValueAtTime(Math.max(20,a),l+i),s(h,l,c||.004,i,r),f.connect(h),h.connect(e),f.start(l),f.stop(l+i+.03)}
function f(o,n,a,i,r,c,f,h){if(!l){try{const e=Math.floor(.9*t.sampleRate);l=t.createBuffer(1,e,t.sampleRate);const o=l.getChannelData(0);for(let t=0;t<e;t++)o[t]=2*Math.random()-1}catch(t){l=null}if(!l)return}const d=t.createBufferSource(),u=t.createBiquadFilter(),g=t.createGain();d.buffer=l,u.type=n,u.Q.value=r,u.frequency.setValueAtTime(Math.max(30,a),o),
i!==a&&u.frequency.exponentialRampToValueAtTime(Math.max(30,i),o+c),s(g,o,h||.01,c,f),d.connect(u),u.connect(g),g.connect(e),d.start(o,.35*Math.random()),d.stop(o+c+.03)}if(n&&n.addEventListener){const t=()=>r(),e=['pointerdown','touchstart','mousedown','keydown','click'];for(let l=0;l<e.length;l++)try{n.addEventListener(e[l],t,{passive:!0})}catch(o){try{n.addEventListener(e[l],t)}catch(t){}}}
return{unlock:r,play:function(e,l){try{if(!o)return;if(!t&&!i())return;if('closed'===t.state)return;const n=l&&'object'==typeof l?l:{},a=C(Math.floor(Number(n.tier)||0),0,24);if('suspended'===t.state&&t.resume){const e=t.resume();e&&e.catch&&e.catch((()=>{}))}const r=t.currentTime+.008;if('coin'===e){const t=880*Math.pow(2,Math.min(a,12)/12);c(r,'sine',t,1.02*t,.12,.085,.003),
c(r,'sine',2*t,2*t,.07,.03,.002)}else if('bank'===e){f(r,'bandpass',420,2600,1.2,.32,.11,.07),f(r+.16,'bandpass',2400,700,1.4,.26,.07,.03);const t=392*Math.pow(2,2*Math.min(a,12)/12),e=[1,1.26,1.5,2];for(let l=0;l<4;l++){const o=t*e[l],n=r+.05+.055*l;c(n,'sine',o,o,.34,.075,.006),c(n,'triangle',2*o,2*o,.16,.018,.004)}}else if('hit'===e)c(r,'sine',150,42,.26,.3,.004),
c(r,'triangle',96,36,.2,.16,.003),f(r,'lowpass',900,180,.7,.2,.16,.004);else if('fuseout'===e)c(r,'sine',330,110,.5,.12,.01),c(r+.12,'triangle',165,70,.45,.08,.01);else if('tierup'===e)c(r,'sine',587,587,.14,.06,.004),c(r+.07,'sine',880,880,.2,.06,.004);else if('tick'===e){const t=1150+500*(1-C((Number(n.fuse)||1)/3,0,1));c(r,'triangle',t,.92*t,.045,.055,.001),c(r,'square',.5*t,.5*t,.02,.011,.001)
}}catch(t){}}}}
