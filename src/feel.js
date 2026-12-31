/*P1*/
















/*P2*/
















t.fillStyle=Dt(t,R(N(r,.25),1),R(r,1),R(h,1)),t.fillRect(g,-qt,m,d);for(let e=g-4;e<y+4;e+=6.4)t.fillStyle=R(N(c,.15),.94),t.beginPath(),t.moveTo(e+1.6,-qt),t.lineTo(e+4,-qt),t.lineTo(e+3.4,0),t.lineTo(e+4.1,qt),t.lineTo(e+1.7,qt),t.lineTo(e+1,0),t.closePath(),t.fill(),t.fillStyle=R(h,.6),t.fillRect(e+4.7,-qt,.55,d),t.fillStyle='rgba(255,255,255,0.45)',t.fillRect(e+2.1,1.3-qt,.8,9.9)
}else if(6===e){t.fillStyle=Dt(t,R(N(c,.6),1),R(r,1),R(h,1)),t.fillRect(g,-qt,m,d),t.fillStyle='rgba(255,255,255,0.4)',t.fillRect(g,1.55-qt,m,.85),t.fillStyle=R(h,.6),t.fillRect(g,qt-2.3,m,.6);for(let e=0;e<3;e++){jt(t,g+5+(.35*n+.37*e+.21*i)%1*Math.max(1,m-10),(e%2?1:-1)*(qt-1.75),2.1*(1.25+.55*Math.sin(7*n+2.1*e)),'rgba(255,255,255,0.85)')}}!function(t,e,l){
const o=w(f.gloss,0,1),n=Math.max(1,l-e-4.4);t.fillStyle='rgba(255,255,255,'+(.22+.32*o).toFixed(3)+')',I(t,e+2.2,1.2-qt,n,1.25,.62),t.fill(),t.fillStyle='rgba(255,255,255,'+(.1+.14*o).toFixed(3)+')',I(t,e+5,.55-qt,Math.max(1,n-6),.5,.25),t.fill(),t.fillStyle=R(f.l,.3),I(t,e+3,qt-2.35,Math.max(1,l-e-6),.85,.42),t.fill()}(t,g,y),Jt(t,l,o,n),t.restore()}function Yt(t,e,l,o){const n=e+1.6,a=l-1.6
;if(a-n<1.2)return;if(t.setLineDash([1.4,2.5]),t.strokeStyle=R(g,.62),t.lineWidth=1.25,t.beginPath(),t.moveTo(n,0),t.lineTo(a,0),t.stroke(),t.setLineDash([]),a-n<6)return;const i=(e+l)/2,r=o?-1:1;t.strokeStyle=R(g,.92),t.lineWidth=1.25,t.beginPath(),t.moveTo(i-2.1*r,-2.5),t.lineTo(i+.7*r,0),t.lineTo(i-2.1*r,2.5),t.moveTo(i+1*r,-2.5),t.lineTo(i+3.8*r,0),t.lineTo(i+1*r,2.5),t.stroke()}function Ht(){
return H&&Q===q.kind||(Q=q.kind,H=function(t,e){if('undefined'==typeof document)return null;const l=document.createElement('canvas');l.width=128,l.height=128;const o=l.getContext('2d');if(!o)return null;o.lineJoin='round',o.lineCap='round';const n=e.m,i=e.l,r=e.d,s=(t,e,l,n)=>{o.fillStyle='rgba(255,255,255,'+n+')',o.beginPath(),o.arc(t,e,l,0,a),o.fill()},c=(t,e,l,n,i)=>{o.save(),o.translate(t,e),
i&&o.rotate(i),o.scale(1,n/l),o.beginPath(),o.arc(0,0,l,0,a),o.fill(),o.restore()},f=(t,e,l)=>{const a=o.createRadialGradient(t,e,3,64,68,l);return a.addColorStop(0,R(N(i,.72),1)),a.addColorStop(.16,R(i,1)),a.addColorStop(.44,R(n,1)),a.addColorStop(.82,R(F(n,.86),1)),a.addColorStop(1,R(r,1)),a},h=()=>R(F(r,.5),.92);if(0===t){const t=()=>{o.beginPath(),o.moveTo(64,13),
o.bezierCurveTo(71,27,103,46,103,72),o.arc(64,72,39,0,Math.PI),o.bezierCurveTo(25,46,57,27,64,13),o.closePath()};o.fillStyle=f(46,44,62),t(),o.fill(),o.lineWidth=5,o.strokeStyle=h(),t(),o.stroke(),o.lineWidth=1.6,o.strokeStyle=R(N(i,.5),.55),o.beginPath(),o.arc(64,72,34.5,.3,1.15),o.stroke(),o.fillStyle='rgba(255,255,255,0.86)',c(48,58,16.5,8.5,-.65),s(76,86,5,.5),s(39,78,3.4,.45)}else if(1===t){
o.fillStyle=f(50,48,56),o.beginPath(),o.arc(64,64,42,0,a),o.fill(),o.lineWidth=5,o.strokeStyle=h(),o.beginPath(),o.arc(64,64,42,0,a),o.stroke(),o.lineWidth=4.5,o.strokeStyle=R(N(i,.6),1),o.beginPath(),o.arc(64,64,32,0,a),o.stroke(),o.strokeStyle=R(N(n,.15),1),o.lineWidth=3;for(let t=0;t<8;t++){const e=t*Math.PI/4+.2;o.beginPath(),o.moveTo(64+8*Math.cos(e),64+8*Math.sin(e)),
o.lineTo(64+28*Math.cos(e),64+28*Math.sin(e)),o.stroke()}o.fillStyle='rgba(255,255,255,0.9)',c(46,39,13,6.2,-.6),s(64,64,5.5,.8),s(82,82,3.4,.45)}else if(2===t){const t=t=>{o.fillStyle=R(N(i,.1),1),o.beginPath(),o.moveTo(64+25*t,64),o.lineTo(64+46*t,44),o.lineTo(64+43*t,64),o.lineTo(64+46*t,84),o.closePath(),o.fill(),o.lineWidth=3.5,o.strokeStyle=R(F(r,.5),.9),o.stroke()};t(-1),t(1);const e=()=>{
o.save(),o.translate(64,64),o.scale(1,.84),o.beginPath(),o.arc(0,0,30.5,0,a),o.restore()};o.fillStyle=f(52,48,42),e(),o.fill(),o.lineWidth=4.5,o.strokeStyle=h(),e(),o.stroke(),o.fillStyle='rgba(255,255,255,0.45)',o.beginPath(),o.moveTo(50,44),o.lineTo(58,40),o.lineTo(75,84),o.lineTo(67,88),o.closePath(),o.fill(),o.beginPath(),o.moveTo(66,40),o.lineTo(72,40),o.lineTo(88,78),o.lineTo(82,82),
o.closePath(),o.fill(),o.fillStyle='rgba(255,255,255,0.88)',c(50,51,14,7,-.6),s(79,79,4,.5)}else if(3===t){o.save(),o.translate(64,65),o.rotate(-Math.PI/2),o.beginPath();for(let t=0;t<10;t++){const e=t*Math.PI/5,l=t%2?23:44;t?o.lineTo(Math.cos(e)*l,Math.sin(e)*l):o.moveTo(Math.cos(e)*l,Math.sin(e)*l)}o.closePath(),o.restore(),o.fillStyle=f(52,50,52),o.fill(),o.lineWidth=5,o.strokeStyle=h(),
o.stroke(),o.fillStyle='rgba(255,255,255,0.8)',c(51,47,12,6,-.6);const t=[[58,52,4.6,'#ff5c8a'],[76,58,4.2,'#6ee7ff'],[66,70,4.6,'#8dff6a'],[50,70,3.8,'#ff9a3c'],[74,82,4.2,'#c08bff'],[58,88,4,'#ff5c8a'],[82,74,3.2,'#6ee7ff']];for(let e=0;e<t.length;e++)o.fillStyle=t[e][3],o.beginPath(),o.arc(t[e][0],t[e][1],t[e][2],0,a),o.fill(),s(t[e][0]-1.2,t[e][1]-1.4,1.3,.6)}else{o.strokeStyle='#3fbf5e',
o.lineWidth=5,o.beginPath(),o.moveTo(51,62),o.quadraticCurveTo(57,32,69,24),o.stroke(),o.beginPath(),o.moveTo(85,60),o.quadraticCurveTo(77,34,69,24),o.stroke();const t=(t,e,l)=>{o.save(),o.translate(t,e),o.rotate(l),o.scale(1,.55),o.beginPath(),o.arc(0,0,15,0,a),o.restore()};o.fillStyle='#63e07c',t(82,33,.45),o.fill(),o.lineWidth=3,o.strokeStyle='rgba(30,120,60,0.7)',t(82,33,.45),o.stroke()
;const e=(t,e,l)=>{const f=o.createRadialGradient(t-.36*l,e-.4*l,.1*l,t,e,l);f.addColorStop(0,R(N(i,.55),1)),f.addColorStop(.26,R(i,1)),f.addColorStop(.5,R(n,1)),f.addColorStop(.82,R(F(n,.82),1)),f.addColorStop(1,R(r,1)),o.fillStyle=f,o.beginPath(),o.arc(t,e,l,0,a),o.fill(),o.lineWidth=5,o.strokeStyle=h(),o.beginPath(),o.arc(t,e,l,0,a),o.stroke(),s(t-.34*l,e-.4*l,.3*l,.9),
s(t+.32*l,e+.3*l,.12*l,.45),o.fillStyle='rgba(255,255,255,0.8)',c(t-.36*l,e-.06*l,.34*l,.16*l,-.6)};e(49,85,23.5),e(85,80,19)}return l}(q.kind,q)),H}function Qt(t){let e=Number(t.dir&&t.dir.x),l=Number(t.dir&&t.dir.y);if(!Number.isFinite(e)||!Number.isFinite(l)||0===e&&0===l){const o=Number(t.angle);Number.isFinite(o)&&0!==o?(e=Math.cos(o),l=Math.sin(o)):(e=1,l=0)}const o=Math.hypot(e,l)||1
;return{x:e/o,y:l/o}}function $t(t,e,l,o){const n=e.player;if(!n||!Number.isFinite(n.x)||!Number.isFinite(n.y))return;const i=Qt(n),s=Math.atan2(i.y,i.x);null===ft&&(ft=s,ut=!1);let f=s-ft;for(;f>Math.PI;)f-=a;for(;f<-Math.PI;)f+=a;ft+=f*Math.min(1,20*o);let h=0;if(ut&&'playing'===e.status){const t=w(i.x*ht+i.y*dt,-1,1);h=Math.abs(Math.atan2(ht*i.y-dt*i.x,t))
;const e=Math.hypot(Number(n.x)||0,Number(n.y)||0);t<.25&&e>93&&yt<.2&&(yt=1)}ht=i.x,dt=i.y,ut=!0,h/=Math.max(.02,9*o),gt=Math.max(w(h,0,1),Math.max(0,gt-5*o)),yt=Math.max(0,yt-4.4*o)
;const d=yt*Math.cos(15*(1-yt)),u='ready'===e.status?2.2:1,g=(.045*Math.sin(5.2*l)+.025*Math.sin(3.3*l+1))*u*(.35+.65*w(r.chew,0,1)),y=r.flag,m=It(l),b=r.d,p=2===y,x=c,M=w(1-.2*gt-.36*d+.5*g,.55,1.5),S=w(1+.24*gt+.32*d-.45*g,.55,1.5),k=1===y?J:U,P=2.8*x*(1+.07*Math.sin(6.5*l))*(u>1?1.08:1);if(k&&(t.globalCompositeOperation='lighter',t.globalAlpha=p?.4:.88,t.drawImage(k,n.x-P,n.y-P,2*P,2*P),
t.globalCompositeOperation='source-over',t.globalAlpha=1),'playing'!==e.status||p)'playing'!==e.status&&(mt.length=0);else{const e=mt.length?mt[mt.length-1]:null;for((!e||Math.hypot(n.x-e.x,n.y-e.y)>.55)&&(mt.push({x:n.x,y:n.y}),mt.length>10&&mt.shift());mt.length>1&&Math.hypot(n.x-mt[0].x,n.y-mt[0].y)>2.6*x;)mt.shift();for(let e=0;e<mt.length;e++){const l=mt[e],o=(e+1)/mt.length
;t.globalAlpha=.34*Math.pow(o,1.5),t.fillStyle=R(W(m,r.g,.5),1),t.beginPath(),t.arc(l.x,l.y,x*(.4+.52*o),0,a),t.fill()}t.globalAlpha=1}t.fillStyle='rgba(14,4,12,0.32)',t.save(),t.translate(n.x+.1*x,n.y+.36*x),t.scale(1,.5),t.beginPath(),t.arc(0,0,.98*x,0,a),t.fill(),t.restore(),t.save(),p&&(t.globalAlpha=.8),t.translate(n.x,n.y),t.rotate(ft),t.scale(M,S),t.fillStyle=R(F(b,.42),.97),t.beginPath(),
t.arc(0,0,x+2,0,a),t.fill();const v=t.createRadialGradient(.3*-x,.36*-x,.05*x,0,0,1.06*x);v.addColorStop(0,'#ffffff'),v.addColorStop(.18,R(W(m,r.l,.72),1)),v.addColorStop(.54,R(m,1)),v.addColorStop(.86,R(b,1)),v.addColorStop(1,R(F(b,.76),1)),t.fillStyle=v,t.beginPath(),t.arc(0,0,x,0,a),t.fill(),t.strokeStyle=R(N(r.l,.6),.85),t.lineWidth=.55,t.beginPath(),t.arc(0,0,x+.35,0,a),t.stroke()
















/*P4*/
















/*P5*/
