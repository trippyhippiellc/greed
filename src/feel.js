/*A*/
















/*B*/
















u=Math.min(1,1.8*t)}if(h<.9){const t=v(h/.9,0,1);d*=.55+.45*t,u*=.3+.7*t}const g=1+.06*Math.sin(5*o+1.9*e),m=.85*Math.sin(2.5*o+1.7*e),y=s*d*g,b=1.05*y,p=c.x,x=c.y+m;Y&&(t.globalCompositeOperation='lighter',t.globalAlpha=.78*u,t.drawImage(Y,p-b,x-b,2*b,2*b),t.globalCompositeOperation='source-over'),t.fillStyle='rgba(18,5,14,'+(.3*u).toFixed(3)+')',t.save(),t.translate(c.x,c.y+.36*s+.25*m),
t.scale(1,.32),t.beginPath(),t.arc(0,0,.27*s*d,0,n),t.fill(),t.restore(),t.globalAlpha=u,t.save(),t.translate(p,x),t.rotate(.3*Math.sin(2.2*o+1.7*e)),t.scale(1-.12*Math.abs(Math.sin(3*o+e)),1),i?t.drawImage(i,-y/2,-y/2,y,y):(t.fillStyle=T(r,u),t.beginPath(),t.arc(0,0,.3*s,0,n),t.fill()),t.restore(),t.globalAlpha=1}}(l,e,g,d),function(t,e,l){const o=z.mode;if(!o||'playing'!==e.status)return
;const a=e.player||{};if(!Number.isFinite(a.x)||!Number.isFinite(a.y))return;const i=a.x,r=a.y,s=Yt(a);if(rt+=t,1===o)for(;rt>=.05;){rt-=.05;const t=Math.random();Nt({x:i-1.6*s.x+P(-.9,.9),y:r-1.6*s.y+P(-.9,.9),vx:6*-s.x+P(-9,9),vy:6*-s.y+P(-9,9),l:P(.45,.8),z:P(1.6,3.1),rgb:t<.45?z.l:t<.75?z.g:z.m,d:.92,k:1})}else if(2===o)for(;rt>=.085;)rt-=.085,Nt({x:i-1.4*s.x+P(-.6,.6),y:r-1.4*s.y+P(-.6,.6),
vx:P(-4,4),vy:P(-3,3),l:P(.8,1.3),z:P(1.7,2.7),rgb:Math.random()<.3?z.l:z.m,d:.9,k:2});else if(3===o)for(;rt>=.075;)rt-=.075,Nt({x:i+P(-1.2,1.2),y:r+P(-1.2,1.2),vx:P(-5,5),vy:P(-13,-7),l:P(.55,.9),z:P(1.4,2.8),rgb:Math.random()<.5?z.l:z.m,d:.95,k:3});else if(4===o)for(;rt>=.028;){rt-=.028;for(let t=0;t<2;t++){const t=Math.random()*n,e=P(18,48);Nt({x:i-1.2*s.x,y:r-1.2*s.y,vx:Math.cos(t)*e-14*s.x,
vy:Math.sin(t)*e-14*s.y,l:P(.16,.32),z:P(.7,1.5),rgb:Math.random()<.5?z.l:z.m,d:.86,k:4})}}rt>.3&&(rt=0)}(o,e),function(t,e,l,o){const a=e.player;if(!a||!Number.isFinite(a.x)||!Number.isFinite(a.y))return;const r=Yt(a),s=Math.atan2(r.y,r.x);null===ft&&(ft=s,ut=!1);let c=s-ft;for(;c>Math.PI;)c-=n;for(;c<-Math.PI;)c+=n;ft+=c*Math.min(1,20*o);let f=0;if(ut&&'playing'===e.status){
const t=v(r.x*ht+r.y*dt,-1,1);f=Math.abs(Math.atan2(ht*r.y-dt*r.x,t));const e=Math.hypot(Number(a.x)||0,Number(a.y)||0);t<.25&&e>93&&mt<.2&&(mt=1)}ht=r.x,dt=r.y,ut=!0,f/=Math.max(.02,9*o),gt=Math.max(v(f,0,1),Math.max(0,gt-5*o)),mt=Math.max(0,mt-4.4*o)
;const h=mt*Math.cos(15*(1-mt)),d='ready'===e.status?2.2:1,u=(.045*Math.sin(5.2*l)+.025*Math.sin(3.3*l+1))*d*(.35+.65*v(I.chew,0,1)),g=I.flag,m=Et(l),y=I.d,b=2===g,p=i,x=v(1-.2*gt-.36*h+.5*u,.55,1.5),M=v(1+.24*gt+.32*h-.45*u,.55,1.5),S=1===g?J:U,k=3.35*p*(1+.06*Math.sin(6.5*l))*(d>1?1.08:1);if(S&&(t.globalCompositeOperation='lighter',t.globalAlpha=b?.4:.95,t.drawImage(S,a.x-k,a.y-k,2*k,2*k),
t.globalCompositeOperation='source-over',t.globalAlpha=1),'playing'!==e.status||b)'playing'!==e.status&&(yt.length=0);else{const e=yt.length?yt[yt.length-1]:null;for((!e||Math.hypot(a.x-e.x,a.y-e.y)>.55)&&(yt.push({x:a.x,y:a.y}),yt.length>10&&yt.shift());yt.length>1&&Math.hypot(a.x-yt[0].x,a.y-yt[0].y)>3*p;)yt.shift();for(let e=0;e<yt.length;e++){const l=yt[e],o=(e+1)/yt.length
;t.globalAlpha=.4*Math.pow(o,1.5),t.fillStyle=T(C(m,I.g,.5),1),t.beginPath(),t.arc(l.x,l.y,p*(.4+.58*o),0,n),t.fill()}t.globalAlpha=1}t.fillStyle='rgba(14,4,12,0.32)',t.save(),t.translate(a.x+.1*p,a.y+.36*p),t.scale(1,.5),t.beginPath(),t.arc(0,0,.98*p,0,n),t.fill(),t.restore(),t.save(),b&&(t.globalAlpha=.8),t.translate(a.x,a.y),t.rotate(ft),t.scale(x,M),t.fillStyle=T(w(y,.55),.92),t.beginPath(),
t.arc(0,0,p+.55,0,n),t.fill();const P=t.createRadialGradient(.3*-p,.36*-p,.05*p,0,0,1.06*p);P.addColorStop(0,'#ffffff'),P.addColorStop(.2,T(C(m,I.l,.72),1)),P.addColorStop(.56,T(m,1)),P.addColorStop(.88,T(y,1)),P.addColorStop(1,T(w(y,.8),1)),t.fillStyle=P,t.beginPath(),t.arc(0,0,p,0,n),t.fill();const F=t.createRadialGradient(.08*p,.14*p,0,.08*p,.14*p,.78*p);if(F.addColorStop(0,T(R(m,.55),.5)),
F.addColorStop(1,T(m,0)),t.fillStyle=F,t.beginPath(),t.arc(0,0,.94*p,0,n),t.fill(),t.fillStyle='rgba(255,255,255,'+(.42+.45*v(I.gloss,0,1)).toFixed(3)+')',t.save(),t.translate(.28*-p,.4*-p),t.rotate(-.5),t.scale(1,.55),t.beginPath(),t.arc(0,0,.36*p,0,n),t.fill(),t.restore(),t.fillStyle='rgba(255,255,255,0.8)',t.beginPath(),t.arc(.22*p,.52*-p,.12*p,0,n),t.fill(),t.strokeStyle=T(R(m,.4),.4),
t.lineWidth=.42,t.beginPath(),t.arc(0,0,.8*p,.35,1.35),t.stroke(),I.grain>.12){t.fillStyle=T(y,.5);const e=Math.round(6*I.grain);for(let l=0;l<e;l++){const e=2.4*l+.6,o=p*(.3+l%3*.12);t.beginPath(),t.arc(Math.cos(e)*o,Math.sin(e)*o,.09*p,0,n),t.fill()}}const N=p+1+('playing'===e.status?.28*Math.sin(8*l):0),A=.62*p,W=.78*p;t.lineJoin='round',t.lineCap='round',t.beginPath(),t.moveTo(N,-A),
t.lineTo(N+W,0),t.lineTo(N,A),t.strokeStyle='rgba(22,6,18,0.78)',t.lineWidth=.52*p,t.stroke(),t.strokeStyle=T(R(I.l,.55),.98),t.lineWidth=.27*p,t.stroke(),t.restore(),function(t,e,l){if(bt<=0)return;const o=v(bt/pt,0,1),a=(.35+.65*v((1-o)/.1,0,1))*(.1+.68*o),r=i,s=r+3+.3*Math.sin(7*l);t.save(),t.translate(e.x,e.y);const c=t.createRadialGradient(0,0,.6*r,0,0,1.12*s)
;c.addColorStop(0,'rgba(190,246,255,0)'),c.addColorStop(.68,'rgba(176,238,255,'+(.1*a).toFixed(3)+')'),c.addColorStop(.9,'rgba(214,250,255,'+(.42*a).toFixed(3)+')'),c.addColorStop(1,'rgba(214,250,255,0)'),t.fillStyle=c,t.beginPath(),t.arc(0,0,1.12*s,0,n),t.fill(),t.strokeStyle=T(R(O,.45),.72*a+.06),t.lineWidth=1.8,t.beginPath(),t.arc(0,0,.88*s,0,n),t.stroke(),
t.strokeStyle='rgba(240,254,255,'+(.9*a+.08).toFixed(3)+')',t.lineWidth=.65,t.beginPath(),t.arc(0,0,.88*s,0,n),t.stroke(),t.strokeStyle='rgba(255,255,255,'+(.88*a).toFixed(3)+')',t.lineWidth=.8,t.lineCap='round',t.beginPath(),t.arc(0,0,.68*s,-2.55,-1.65),t.stroke(),t.beginPath(),t.arc(0,0,.68*s,-1.42,-1.22),t.stroke(),t.fillStyle='rgba(255,255,255,'+(.55*a).toFixed(3)+')',t.beginPath(),
t.arc(.42*-s,.52*-s,.75,0,n),t.fill(),t.restore()}(t,a,l)}(l,e,d,o),function(t){for(let e=0;e<Z.length;e++){const l=Z[e],o=v(l.l/l.m,0,1);if(5===l.k){const e=l.z*(.72+.28*Math.min(1,8*l.age)),o=l.age<.05?l.age/.05:1;t.globalAlpha=o,t.fillStyle='rgba(24,6,18,0.6)',t.beginPath(),t.arc(l.x,l.y,e+.5,0,n),t.fill(),t.fillStyle=T(l.rgb,1),t.beginPath(),t.arc(l.x,l.y,e,0,n),t.fill(),
t.fillStyle='rgba(255,255,255,0.8)',t.beginPath(),t.arc(l.x-.32*e,l.y-.36*e,.32*e,0,n),t.fill(),t.globalAlpha=1;continue}const a=Math.max(.2,l.z*(.35+.65*o));if(1===l.k){t.fillStyle=T(l.rgb,o),t.beginPath();for(let e=0;e<8;e++){const o=e*Math.PI/4,n=e%2?.32*a:a;e?t.lineTo(l.x+Math.cos(o)*n,l.y+Math.sin(o)*n):t.moveTo(l.x+Math.cos(o)*n,l.y+Math.sin(o)*n)}t.closePath(),t.fill()
}else 2===l.k?(t.fillStyle=T(l.rgb,.7*o),t.beginPath(),t.arc(l.x,l.y,a,0,n),t.fill(),t.fillStyle='rgba(255,255,255,'+(.4*o).toFixed(3)+')',t.beginPath(),t.arc(l.x-.28*a,l.y-.32*a,.3*a,0,n),t.fill()):3===l.k?(t.fillStyle=T(l.rgb,.14*o),t.beginPath(),t.arc(l.x,l.y,a,0,n),t.fill(),t.strokeStyle=T(l.rgb,.85*o),t.lineWidth=.32,t.beginPath(),t.arc(l.x,l.y,a,0,n),t.stroke(),
t.fillStyle='rgba(255,255,255,'+(.8*o).toFixed(3)+')',t.beginPath(),t.arc(l.x-.32*a,l.y-.34*a,.24*a,0,n),t.fill()):(t.fillStyle=T(l.rgb,o*o),t.beginPath(),t.arc(l.x,l.y,a,0,n),t.fill())}}(l),l.restore(),Mt>0){const t=Mt*(.55+.45*Math.sin(9*$));if(t>.01){const e=l.createRadialGradient(p/2,x/2,.4*Math.min(p,x),p/2,x/2,.76*Math.max(p,x));e.addColorStop(0,'rgba(255,50,80,0)'),
e.addColorStop(1,'rgba(255,50,80,'+(.13*t).toFixed(3)+')'),l.fillStyle=e,l.fillRect(0,0,p,x)}}if(ot>.01&&(l.fillStyle='rgba(255,50,80,'+(.3*ot).toFixed(3)+')',l.fillRect(0,0,p,x)),function(t,e,l){const{w:o,ui:a,ss:i}=L,r=function(){if(null===Ht)try{Ht=!('undefined'==typeof document||!document.getElementById||!document.getElementById('hud-pot'))}catch(t){Ht=!1}return Ht
}(),s=i.left+18*a,c=o-i.right-18*a,f=(s+c)/2,h='rgba(255,238,225,0.72)';t.save(),'over'===e.status&&(t.globalAlpha=.45);let d=L.hudY;if(!r){const l=i.top+10*a,o=Math.round(11*a),n=Math.round(26*a),r=Math.round(1.35*n);t.textBaseline='top',t.font='800 '+o+'px '+u,t.fillStyle=h,t.textAlign='left',t.fillText('SCORE',s,l),t.textAlign='center',t.fillText('POT',f,l),t.textAlign='right',
t.fillText('TIER',c,l);const g=l+o+5*a;t.save(),t.translate(s,g+n/2),t.scale(1+.14*at,1+.14*at),t.textAlign='left',t.textBaseline='middle',t.font='900 '+n+'px '+u,t.fillStyle='#fff6ee',t.fillText(String(Math.round(st)),0,0),t.restore(),t.save(),t.translate(f,g+r/2),t.scale(1+.16*nt,1+.16*nt),t.textAlign='center',t.textBaseline='middle',t.font='900 '+r+'px '+u,t.fillStyle=T(O,ct<.5?.5:1),
t.shadowColor=T(O,.55+.35*nt),t.shadowBlur=16*a+12*nt,t.fillText(String(Math.round(ct)),0,0),t.restore(),t.textAlign='right',t.textBaseline='middle',t.font='900 '+n+'px '+u,t.fillStyle=T(O,1),t.fillText(String(Math.max(0,Math.floor(Number(e.tier)||0))),c,g+n/2),d=g+r+8*a}
const g=Math.max(0,Number(e.fuse)||0),m=v(g/Math.max(.001,Number(e.fuseMax)||10),0,1),y=m<=.3,b=y?[255,70,90]:!y&&m<=.55?[255,175,60]:O,p=y?.7+.3*Math.sin(14*l):1,x=Math.min(c-s,430*a),M=f-x/2,S=Math.max(14,Math.round(16*a));W(t,M,d,x,S,S/2),t.fillStyle='rgba(20,6,16,0.55)',t.fill(),t.lineWidth=2,t.strokeStyle=y?T(b,.6):'rgba(255,235,220,0.16)',t.stroke();const k=x*m;if(k>.5*S){t.save(),
W(t,M,d,x,S,S/2),t.clip();const e=y?1.4*Math.sin(47*l)*a:0,o=t.createLinearGradient(M,0,M+x,0);o.addColorStop(v(m-.45,0,1),T(b,.7)),o.addColorStop(m,T(R(b,.25),1)),t.globalAlpha=p,t.fillStyle=o,W(t,M+e,d,Math.max(S,k),S,S/2),t.fill(),t.globalAlpha=1,t.fillStyle='rgba(255,255,255,0.32)',W(t,M+e+3*a,d+2.2*a,Math.max(0,k-6*a),.28*S,.14*S),t.fill(),t.restore(),t.fillStyle=T(b,.35*p),t.beginPath(),
t.arc(M+k,d+S/2,S*(.9+.35*it),0,n),t.fill(),t.fillStyle='rgba(255,255,255,'+(.92*p).toFixed(3)+')',t.beginPath(),t.arc(M+k,d+S/2,Math.max(2,.27*S),0,n),t.fill()}const P=Math.max(11,Math.round(11.5*a)),w=d+S+7*a+P/2;t.textAlign='left',t.textBaseline='middle',t.font='900 '+P+'px '+u,t.fillStyle=y?T(b,.7+.3*p):h,t.fillText('FUSE',M,w),t.textAlign='right',t.font='900 '+Math.round(1.1*P)+'px '+u,
t.fillStyle=y?T(b,.8+.2*p):'rgba(255,244,235,0.92)',t.fillText(g.toFixed(1)+'s',M+x,w),t.restore()}(l,e,d),St>0)if(('undefined'!=typeof performance&&performance.now?performance.now():Date.now())>=St)St=0,kt=null;else if(!h&&'function'==typeof requestAnimationFrame){const e=()=>{if(!(St<=0)&&kt)return('undefined'!=typeof performance&&performance.now?performance.now():Date.now())>=St?(St=0,
void(kt=null)):(t(kt,.016,[],!0),void requestAnimationFrame(e))};requestAnimationFrame(e)}},screenToWorld:function(t,e){return L||Tt(),{x:(t-L.ox-L.cx)/L.s,y:(e-L.oy-L.cy)/L.s}},setCosmetics:function(e){const l=e&&'object'==typeof e?e:{};for(const e in g){const n=l[e],a='string'==typeof n?n:n&&'string'==typeof n.id?n.id:null,i=a?t(a):null;o[e]=i&&i.category===e?i.id:g[e]}Ct()}}}
export function createAudio(){let t=null,e=null,l=null,o=!1;const n='undefined'!=typeof window?window:null,a=n&&(n.AudioContext||n.webkitAudioContext);function i(){if(t||!a)return t;try{if(t=new a,e=t.createGain(),e.gain.value=.55,t.createDynamicsCompressor){const l=t.createDynamicsCompressor();try{l.threshold.value=-16,l.knee.value=20,l.ratio.value=8,l.attack.value=.003,l.release.value=.15
}catch(t){}e.connect(l),l.connect(t.destination)}else e.connect(t.destination)}catch(l){t=null,e=null}return t}function r(){const t=i();if(t){o=!0;try{if('suspended'===t.state&&t.resume){const e=t.resume();e&&e.catch&&e.catch((()=>{}))}const l=t.createBufferSource();l.buffer=t.createBuffer(1,1,22050),l.connect(e),l.start(0)}catch(t){}}}function s(t,e,l,o,n){t.gain.setValueAtTime(1e-4,e),
t.gain.exponentialRampToValueAtTime(Math.max(2e-4,n),e+Math.min(l,o/2)),t.gain.exponentialRampToValueAtTime(1e-4,e+o)}function c(l,o,n,a,i,r,c){const f=t.createOscillator(),h=t.createGain();f.type=o,f.frequency.setValueAtTime(Math.max(20,n),l),a!==n&&f.frequency.exponentialRampToValueAtTime(Math.max(20,a),l+i),s(h,l,c||.004,i,r),f.connect(h),h.connect(e),f.start(l),f.stop(l+i+.03)}
function f(o,n,a,i,r,c,f,h){if(!l){try{const e=Math.floor(.9*t.sampleRate);l=t.createBuffer(1,e,t.sampleRate);const o=l.getChannelData(0);for(let t=0;t<e;t++)o[t]=2*Math.random()-1}catch(t){l=null}if(!l)return}const d=t.createBufferSource(),u=t.createBiquadFilter(),g=t.createGain();d.buffer=l,u.type=n,u.Q.value=r,u.frequency.setValueAtTime(Math.max(30,a),o),
i!==a&&u.frequency.exponentialRampToValueAtTime(Math.max(30,i),o+c),s(g,o,h||.01,c,f),d.connect(u),u.connect(g),g.connect(e),d.start(o,.35*Math.random()),d.stop(o+c+.03)}if(n&&n.addEventListener){const t=()=>r(),e=['pointerdown','touchstart','mousedown','keydown','click'];for(let l=0;l<e.length;l++)try{n.addEventListener(e[l],t,{passive:!0})}catch(o){try{n.addEventListener(e[l],t)}catch(t){}}}
return{unlock:r,play:function(e,l){try{if(!o)return;if(!t&&!i())return;if('closed'===t.state)return;const n=l&&'object'==typeof l?l:{},a=v(Math.floor(Number(n.tier)||0),0,24);if('suspended'===t.state&&t.resume){const e=t.resume();e&&e.catch&&e.catch((()=>{}))}const r=t.currentTime+.008;if('coin'===e){const t=880*Math.pow(2,Math.min(a,12)/12);c(r,'sine',t,1.02*t,.12,.085,.003),
c(r,'sine',2*t,2*t,.07,.03,.002)}else if('bank'===e){f(r,'bandpass',420,2600,1.2,.32,.11,.07),f(r+.16,'bandpass',2400,700,1.4,.26,.07,.03);const t=392*Math.pow(2,2*Math.min(a,12)/12),e=[1,1.26,1.5,2];for(let l=0;l<4;l++){const o=t*e[l],n=r+.05+.055*l;c(n,'sine',o,o,.34,.075,.006),c(n,'triangle',2*o,2*o,.16,.018,.004)}}else if('hit'===e)c(r,'sine',150,42,.26,.3,.004),
c(r,'triangle',96,36,.2,.16,.003),f(r,'lowpass',900,180,.7,.2,.16,.004);else if('fuseout'===e)c(r,'sine',330,110,.5,.12,.01),c(r+.12,'triangle',165,70,.45,.08,.01);else if('tierup'===e)c(r,'sine',587,587,.14,.06,.004),c(r+.07,'sine',880,880,.2,.06,.004);else if('tick'===e){const t=1150+500*(1-v((Number(n.fuse)||1)/3,0,1));c(r,'triangle',t,.92*t,.045,.055,.001),c(r,'square',.5*t,.5*t,.02,.011,.001)
}}catch(t){}}}}
