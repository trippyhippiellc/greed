/*P1*/
















/*P2*/
















const e=g+o*l,a=.45*Math.sin(6.5*n+1.2*o+i),s=o%2?h:r,f=o%2?W(h,.42):W(r,.35);t.fillStyle=Ot(t,R(f,1),R(s,1),R(F(s,.72),1)),I(t,e+.55,.15-Gt+a,l-1.1,12.2,.72*Gt),t.fill(),t.fillStyle=R(W(c,.35),.55),I(t,e+1.9,1.5-Gt+a,Math.max(.6,l-3.8),1.05,.52),t.fill()}t.fillStyle=R(c,.85);for(let e=0;e<34;e++){const l=g+29.3*e%m,o=.98*(17.1*e%10-5);t.beginPath(),t.arc(l,o,.3,0,a),t.fill()}}else if(5===e){
t.fillStyle=Ot(t,R(W(r,.25),1),R(r,1),R(h,1)),t.fillRect(g,-Gt,m,d);for(let e=g-4;e<y+4;e+=6.4)t.fillStyle=R(W(c,.15),.94),t.beginPath(),t.moveTo(e+1.6,-Gt),t.lineTo(e+4,-Gt),t.lineTo(e+3.4,0),t.lineTo(e+4.1,Gt),t.lineTo(e+1.7,Gt),t.lineTo(e+1,0),t.closePath(),t.fill(),t.fillStyle=R(h,.6),t.fillRect(e+4.7,-Gt,.55,d),t.fillStyle='rgba(255,255,255,0.45)',t.fillRect(e+2.1,1.3-Gt,.8,9.9)
}else if(6===e){t.fillStyle=Ot(t,R(W(c,.6),1),R(r,1),R(h,1)),t.fillRect(g,-Gt,m,d),t.fillStyle='rgba(255,255,255,0.4)',t.fillRect(g,1.55-Gt,m,.85),t.fillStyle=R(h,.6),t.fillRect(g,Gt-2.3,m,.6);for(let e=0;e<3;e++)Vt(t,g+5+(.35*n+.37*e+.21*i)%1*Math.max(1,m-10),(e%2?1:-1)*(Gt-1.75),2.1*(1.25+.55*Math.sin(7*n+2.1*e)),'rgba(255,255,255,0.85)')}!function(t,e,l){
const o=C(f.gloss,0,1),n=Math.max(1,l-e-4.4);t.fillStyle='rgba(255,255,255,'+(.22+.32*o).toFixed(3)+')',I(t,e+2.2,1.2-Gt,n,1.25,.62),t.fill(),t.fillStyle='rgba(255,255,255,'+(.1+.14*o).toFixed(3)+')',I(t,e+5,.55-Gt,Math.max(1,n-6),.5,.25),t.fill(),t.fillStyle=R(f.l,.3),I(t,e+3,Gt-2.35,Math.max(1,l-e-6),.85,.42),t.fill()}(t,g,y),jt(t,l,o,n),t.restore()}function Ut(t,e,l,o){const n=e+1.6,a=l-1.6
;if(a-n<1.2)return;if(t.setLineDash([1.4,2.5]),t.strokeStyle=R(g,.62),t.lineWidth=1.25,t.beginPath(),t.moveTo(n,0),t.lineTo(a,0),t.stroke(),t.setLineDash([]),a-n<6)return;const i=(e+l)/2,r=o?-1:1;t.strokeStyle=R(g,.92),t.lineWidth=1.25,t.beginPath(),t.moveTo(i-2.1*r,-2.5),t.lineTo(i+.7*r,0),t.lineTo(i-2.1*r,2.5),t.moveTo(i+1*r,-2.5),t.lineTo(i+3.8*r,0),t.lineTo(i+1*r,2.5),t.stroke()}
function Yt(t){let e=Number(t.dir&&t.dir.x),l=Number(t.dir&&t.dir.y);if(!Number.isFinite(e)||!Number.isFinite(l)||0===e&&0===l){const o=Number(t.angle);Number.isFinite(o)&&0!==o?(e=Math.cos(o),l=Math.sin(o)):(e=1,l=0)}const o=Math.hypot(e,l)||1;return{x:e/o,y:l/o}}let Ht=null;return wt(),{resize:Tt,draw:function(t,e,o){if(!t)return;if(e=C(Number(e)||0,0,.05),L||Tt(),O||vt(),!L)return;$+=e
;const d=$,g=Number(t.timeSec)||0,y=Math.max(0,Math.floor(Number(t.tier)||0));if(V=y,y!==j&&(j=y,Ct()),(!X||g+.25<K)&&(X=!0,Z.length=0,_.length=0,ot=nt=at=it=0,lt=tt=et=0,rt=0,gt=0,yt=0,ft=null,ut=!1,mt.length=0,bt=0,pt=0,xt=0,St=0,st=Number(t.score)||0,ct=Number(t.pot)||0),K=g,Array.isArray(o))for(let e=0;e<o.length;e++)o[e]&&o[e].type&&It(o[e],t,d);lt>0&&(et+=e,et>=lt&&(lt=0,tt=0)),
ot>0&&(ot=Math.max(0,ot-3.5*e)),St>0&&(St=Math.max(0,St-e)),nt>0&&(nt=Math.max(0,nt-4.5*e)),at>0&&(at=Math.max(0,at-3.5*e)),it>0&&(it=Math.max(0,it-5*e)),bt>0&&(bt=Math.max(0,bt-e)),xt>0&&(xt=Math.max(0,xt-3.4*e));const b=Number(t.score)||0,p=Number(t.pot)||0;st+=(b-st)*Math.min(1,12*e),ct+=(p-ct)*Math.min(1,14*e),Math.abs(b-st)<.4&&(st=b),Math.abs(p-ct)<.4&&(ct=p);for(let t=Z.length-1;t>=0;t--){
const l=Z[t];if(5===l.k){if(l.age+=e,l.age<=l.dl){l.x=l.sx,l.y=l.sy,l.l=1;continue}const o=C((l.age-l.dl)/l.dur,0,1),n=o*o*(3-2*o),a=1-n;l.x=a*a*l.sx+2*a*n*l.bx+n*n*l.tx,l.y=a*a*l.sy+2*a*n*l.by+n*n*l.ty,l.l=1-o,o>=1&&(at=Math.max(at,.8),Wt(l.tx,l.ty,3,6,22,.14,.3,.9,1.6,W(D,.4),.9,1),Z.splice(t,1));continue}if(l.l-=e,l.l<=0){Z.splice(t,1);continue}l.x+=l.vx*e,l.y+=l.vy*e,3===l.k&&(l.vy-=14*e)
;const o=Math.pow(l.d,60*e);l.vx*=o,l.vy*=o;const n=l.x*l.x+l.y*l.y;if(n>9604){const t=98/Math.sqrt(n);l.x*=t,l.y*=t,l.vx*=.5,l.vy*=.5}}for(let t=_.length-1;t>=0;t--){const l=_[t];l.d>0?l.d-=e:(l.l-=e,l.l<=0&&_.splice(t,1))}const{w:x,h:M,dpr:S,cx:k,cy:P,s:v}=L;l.setTransform(S,0,0,S,0,0),l.globalAlpha=1,l.globalCompositeOperation='source-over',l.shadowBlur=0,l.shadowColor='transparent',
O?l.drawImage(O,0,0,x,M):(l.fillStyle=R(n[3],1),l.fillRect(0,0,x,M));let T=0,A=0;if(lt>0){const t=1-et/lt,e=tt*t*t,l=Math.random()*a;T=Math.cos(l)*e,A=Math.sin(l)*e}const B=Number(t.fuseMax)>0?C((Number(t.fuse)||0)/Number(t.fuseMax),0,1):1;if(Mt='playing'===t.status&&B<.3?C((.3-B)/.22,.12,1):0,l.save(),l.translate(k+T,P+A),l.scale(v,v),function(t,e){
const l=n[6],o=.55+.45*Math.sin(11*e),i=Mt>0?N(l,u,Mt*(.55+.35*o)):l;if(t.lineCap='butt',t.strokeStyle=R(i,.18+.1*Mt),t.lineWidth=11,t.beginPath(),t.arc(0,0,99.6,0,a),t.stroke(),t.strokeStyle='rgba(20,6,16,0.5)',t.lineWidth=7.4,t.beginPath(),t.arc(0,0,100.2,0,a),t.stroke(),t.strokeStyle=R(i,1),t.lineWidth=5.2,t.beginPath(),t.arc(0,0,100.2,0,a),t.stroke(),t.strokeStyle=R(F(i,.62),1),
t.lineWidth=1.3,t.beginPath(),t.arc(0,0,97.9,0,a),t.stroke(),xt>0){const e=xt*xt;t.strokeStyle=R(W(l,.35),.5*e),t.lineWidth=14,t.beginPath(),t.arc(0,0,99.6,0,a),t.stroke(),t.strokeStyle=R(D,.85*e),t.lineWidth=4.2,t.beginPath(),t.arc(0,0,100.2,0,a),t.stroke()}Mt>0&&(t.strokeStyle=R(u,(.2+.22*o)*Mt),t.lineWidth=15,t.beginPath(),t.arc(0,0,99.6,0,a),t.stroke(),t.strokeStyle=R(u,(.5+.4*o)*Mt),
t.lineWidth=4.4,t.beginPath(),t.arc(0,0,100.2,0,a),t.stroke(),t.strokeStyle='rgba(255,238,218,'+((.22+.4*o)*Mt).toFixed(3)+')',t.lineWidth=1.4,t.beginPath(),t.arc(0,0,100.2,0,a),t.stroke()),t.lineCap='round',t.strokeStyle=R(W(i,.55),.75),t.lineWidth=1.7,t.beginPath(),t.arc(0,0,100.9,-2.5,-1.35),t.stroke(),t.beginPath(),t.arc(0,0,100.9,.5,1),t.stroke()}(l,d),function(t){for(let e=0;e<_.length;e++){
const l=_[e];if(l.d>0)continue;const o=1-l.l/l.m,n=1-Math.pow(1-o,3);t.strokeStyle=R(l.rgb,.8*(1-o)),t.lineWidth=l.w*(1-.55*o),t.beginPath(),t.arc(l.x,l.y,l.r0+(l.r1-l.r0)*n,0,a),t.stroke()}}(l),function(t,e,l){if(!e||!e.length)return;const o=f.kind;for(let n=0;n<e.length;n++){const a=e[n];if(!a)continue
;let r=C(Number.isFinite(a.gapStart)?a.gapStart:0,0,i),c=C(Number.isFinite(a.gapEnd)?a.gapEnd:i,0,i);if(c<r){const t=r;r=c,c=t}t.save(),t.rotate(Number(a.angle)||0),c-r>.6&&Jt(t,o,r,c,l,n);const f=r-s,h=c+s;f>7&&Ut(t,0,f,!0),h<93&&Ut(t,h,i,!1),t.restore()}}(l,t.hazards,d),function(t,e,l,o){const n=e.coins;if(!n||!n.length)return;const i=(H&&Q===q.kind||(Q=q.kind,H=function(t,e){
if('undefined'==typeof document)return null;const l=document.createElement('canvas');l.width=128,l.height=128;const o=l.getContext('2d');if(!o)return null;o.lineJoin='round',o.lineCap='round';const n=e.m,i=e.l,r=e.d,s=(t,e,l,n)=>{o.fillStyle='rgba(255,255,255,'+n+')',o.beginPath(),o.arc(t,e,l,0,a),o.fill()},c=(t,e,l,n,i)=>{o.save(),o.translate(t,e),i&&o.rotate(i),o.scale(1,n/l),o.beginPath(),
o.arc(0,0,l,0,a),o.fill(),o.restore()};if(0===t){let t=o.createRadialGradient(50,48,4,64,74,58);t.addColorStop(0,R(W(i,.45),1)),t.addColorStop(.32,R(i,1)),t.addColorStop(.78,R(n,1)),t.addColorStop(1,R(r,1)),o.fillStyle=t,o.beginPath(),o.moveTo(64,8),o.bezierCurveTo(74,30,100,48,100,74),o.arc(64,74,36,0,Math.PI),o.bezierCurveTo(28,48,54,30,64,8),o.closePath(),o.fill(),o.lineWidth=4,
o.strokeStyle=R(F(r,.62),.55),o.stroke(),o.fillStyle='rgba(255,255,255,0.72)',c(50,60,13,7,-.65),s(76,84,4.5,.4)}else if(1===t){let t=o.createRadialGradient(54,52,4,64,64,46);t.addColorStop(0,R(W(i,.5),1)),t.addColorStop(.45,R(i,1)),t.addColorStop(.85,R(n,1)),t.addColorStop(1,R(r,1)),o.fillStyle=t,o.beginPath(),o.arc(64,64,43,0,a),o.fill(),o.lineWidth=5,o.strokeStyle=R(W(i,.65),1),o.beginPath(),
o.arc(64,64,33,0,a),o.stroke(),o.lineWidth=3,o.strokeStyle=R(F(r,.7),.7),o.beginPath(),o.arc(64,64,43,0,a),o.stroke(),o.strokeStyle=R(W(n,.2),1),o.lineWidth=3;for(let t=0;t<8;t++){const e=t*Math.PI/4+.2;o.beginPath(),o.moveTo(64+8*Math.cos(e),64+8*Math.sin(e)),o.lineTo(64+29*Math.cos(e),64+29*Math.sin(e)),o.stroke()}s(64,64,6,.75),o.fillStyle='rgba(255,255,255,0.5)',c(46,40,10,5,-.6)
}else if(2===t){const t=t=>{o.fillStyle=R(W(i,.15),1),o.beginPath(),o.moveTo(64+26*t,64),o.lineTo(64+52*t,40),o.lineTo(64+49*t,64),o.lineTo(64+52*t,88),o.closePath(),o.fill(),o.lineWidth=3,o.strokeStyle=R(F(r,.65),.55),o.stroke()};t(-1),t(1);let e=o.createRadialGradient(52,48,4,64,64,38);e.addColorStop(0,R(W(i,.35),1)),e.addColorStop(.4,R(n,1)),e.addColorStop(.85,R(F(n,.8),1)),
e.addColorStop(1,R(r,1)),o.save(),o.translate(64,64),o.scale(1,.8),o.fillStyle=e,o.beginPath(),o.arc(0,0,30,0,a),o.fill(),o.restore(),o.fillStyle='rgba(255,255,255,0.4)',o.beginPath(),o.moveTo(48,42),o.lineTo(56,38),o.lineTo(76,84),o.lineTo(68,88),o.closePath(),o.fill(),o.beginPath(),o.moveTo(64,38),o.lineTo(70,38),o.lineTo(88,78),o.lineTo(82,82),o.closePath(),o.fill(),
















/*P4*/
















/*P5*/
