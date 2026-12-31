/*A*/
















t.beginPath(),t.moveTo(e+.4,-i),t.lineTo(l-.4,-i),t.moveTo(e+.4,i),t.lineTo(l-.4,i),t.stroke(),t.strokeStyle='rgba(255,250,242,0.97)',t.lineWidth=1.3,Gt(t,e+.4,Math.max(e+.5,l-.4));const c=.6+.4*Math.sin(6*o+e);t.fillStyle='rgba(255,250,240,'+(.55+.35*c).toFixed(3)+')',t.beginPath(),t.arc(e,0,1,0,n),t.fill(),t.beginPath(),t.arc(l,0,1,0,n),t.fill()}function Jt(t,e,l,o,a,i){
const s=q.m,h=q.l,d=q.d,u=l-r,g=o+r,m=Math.max(.2,g-u);if(t.lineCap='round',t.lineJoin='round',t.setLineDash([]),t.fillStyle=T(f,.1),Lt(t,u-2.4,g+2.4,18.1),t.fill(),t.fillStyle='rgba(20,5,16,0.92)',Lt(t,u,g,15.2),t.fill(),4===e){const e=qt+4.9,r=g-e,c=g-(e+1.35),m=g-(e+2.9),y=8.6;t.fillStyle=T(f,.1),t.beginPath(),t.arc(m,0,e+2.9,0,n),t.fill(),Lt(t,u-1.8,r+2,y+5.4),t.fill(),
t.fillStyle='rgba(20,5,16,0.92)',t.beginPath(),t.arc(c,0,e+1.35,0,n),t.fill(),r>u+3&&(Lt(t,u,r+1.5,y+2.7),t.fill()),t.save(),t.beginPath(),zt(t,u,r+1.5,y),t.clip(),t.fillStyle=Dt(t,T(R(h,.4),1),T(h,1),T(C(h,d,.25),1)),t.fillRect(u-2,-y,r-u+6,2*y),Ot(t,u,r+2,T(s,.85),5.2,2.1,6.2),t.fillStyle='rgba(255,255,255,0.42)',t.fillRect(u,-y/2+1,Math.max(1,r-u),.95),t.restore(),t.save(),t.beginPath(),
t.arc(r,0,e,0,n),t.clip();const b=t.createRadialGradient(r-.35*e,.4*-e,.06*e,r,0,1.06*e);b.addColorStop(0,T(R(h,.5),1)),b.addColorStop(.4,T(s,1)),b.addColorStop(.86,T(w(s,.82),1)),b.addColorStop(1,T(d,1)),t.fillStyle=b,t.fillRect(r-e-1,-e-1,2*e+2,2*e+2),t.save(),t.translate(r,0),t.rotate(.9*a+i),t.beginPath();for(let l=0;l<=44;l++){const o=.3*l,n=1.6+l*(e-2.4)/44,a=Math.cos(o)*n,i=Math.sin(o)*n
;l?t.lineTo(a,i):t.moveTo(a,i)}return t.strokeStyle=T(d,.55),t.lineWidth=2.7,t.stroke(),t.strokeStyle=T(R(h,.25),.96),t.lineWidth=1.8,t.stroke(),t.restore(),t.strokeStyle='rgba(255,255,255,0.5)',t.lineWidth=1.2,t.beginPath(),t.arc(r,0,.72*e,-2.55,-1.6),t.stroke(),t.fillStyle='rgba(255,255,255,0.7)',t.beginPath(),t.arc(r-.42*e,.46*-e,.13*e,0,n),t.fill(),t.restore(),t.save(),t.beginPath(),
r>u+3&&zt(t,u,r+1.5,y),t.moveTo(r+e,0),t.arc(r,0,e,0,n),t.closePath(),t.clip(),jt(t,l,o,a),void t.restore()}if(t.save(),Lt(t,u,g,c),t.clip(),t.fillStyle=Dt(t,T(R(h,.22),1),T(s,1),T(w(d,.9),1)),t.fillRect(u,-qt,m,c),0===e){t.fillStyle=Dt(t,T(R(s,.3),1),T(C(s,h,.12),1),T(w(d,.9),1)),t.fillRect(u,-qt,m,c);for(let e=u-c-4;e<g+4;e+=3.1)t.fillStyle=T(d,.9),t.beginPath(),t.moveTo(e,-qt),
t.lineTo(e+1,-qt),t.lineTo(e+3.6,qt),t.lineTo(e+2.6,qt),t.closePath(),t.fill(),t.fillStyle=T(R(h,.08),.78),t.beginPath(),t.moveTo(e+1.75,-qt),t.lineTo(e+2.35,-qt),t.lineTo(e+4.95,qt),t.lineTo(e+4.35,qt),t.closePath(),t.fill();t.fillStyle=T(h,.5);for(let e=0;e<26;e++){const l=u+37.7*e%m,o=.9*(13.3*e%10-5);t.beginPath(),t.arc(l,o,.26,0,n),t.fill()}
}else if(1===e||3===e)t.fillStyle=Dt(t,'#ffffff',T(h,1),T(C(h,d,.22),1)),t.fillRect(u,-qt,m,c),1===e?(Ot(t,u,g,T(s,1),5.4,2.4,7.4),Ot(t,u,g,T(d,.45),5.4,.5,7.4)):(Ot(t,u,g,T(s,1),5.2,2.3,-7.2),Ot(t,u,g,T(d,.6),5.2,.55,-7.2));else if(2===e){t.fillStyle=T(w(d,.7),1),t.fillRect(u,-qt,m,c);const e=Math.max(2,Math.round(m/8.6)),l=m/e;for(let o=0;o<e;o++){
const e=u+o*l,n=.45*Math.sin(6.5*a+1.2*o+i),r=o%2?d:s,c=o%2?R(d,.42):R(s,.35);t.fillStyle=Dt(t,T(c,1),T(r,1),T(w(r,.72),1)),W(t,e+.55,.15-qt+n,l-1.1,12.2,.72*qt),t.fill(),t.fillStyle=T(R(h,.35),.55),W(t,e+1.9,1.5-qt+n,Math.max(.6,l-3.8),1.05,.52),t.fill()}t.fillStyle=T(h,.85);for(let e=0;e<34;e++){const l=u+29.3*e%m,o=.98*(17.1*e%10-5);t.beginPath(),t.arc(l,o,.3,0,n),t.fill()}}else if(5===e){
t.fillStyle=Dt(t,T(R(s,.25),1),T(s,1),T(d,1)),t.fillRect(u,-qt,m,c);for(let e=u-4;e<g+4;e+=6.4)t.fillStyle=T(R(h,.15),.94),t.beginPath(),t.moveTo(e+1.6,-qt),t.lineTo(e+4,-qt),t.lineTo(e+3.4,0),t.lineTo(e+4.1,qt),t.lineTo(e+1.7,qt),t.lineTo(e+1,0),t.closePath(),t.fill(),t.fillStyle=T(d,.6),t.fillRect(e+4.7,-qt,.55,c),t.fillStyle='rgba(255,255,255,0.45)',t.fillRect(e+2.1,1.3-qt,.8,9.9)
}else if(6===e){t.fillStyle=Dt(t,T(R(h,.6),1),T(s,1),T(d,1)),t.fillRect(u,-qt,m,c),t.fillStyle='rgba(255,255,255,0.4)',t.fillRect(u,1.55-qt,m,.85),t.fillStyle=T(d,.6),t.fillRect(u,qt-2.3,m,.6);for(let e=0;e<3;e++)Vt(t,u+5+(.35*a+.37*e+.21*i)%1*Math.max(1,m-10),(e%2?1:-1)*(qt-1.75),2.1*(1.25+.55*Math.sin(7*a+2.1*e)),'rgba(255,255,255,0.85)')}!function(t,e,l){
const o=v(q.gloss,0,1),n=Math.max(1,l-e-4.4);t.fillStyle='rgba(255,255,255,'+(.22+.32*o).toFixed(3)+')',W(t,e+2.2,1.2-qt,n,1.25,.62),t.fill(),t.fillStyle='rgba(255,255,255,'+(.1+.14*o).toFixed(3)+')',W(t,e+5,.55-qt,Math.max(1,n-6),.5,.25),t.fill(),t.fillStyle=T(q.l,.3),W(t,e+3,qt-2.35,Math.max(1,l-e-6),.85,.42),t.fill()}(t,u,g),jt(t,l,o,a),t.restore()}function Ut(t,e,l,o){const n=e+1.6,a=l-1.6
;if(a-n<1.2)return;if(t.setLineDash([1.4,2.5]),t.strokeStyle=T(h,.62),t.lineWidth=1.25,t.beginPath(),t.moveTo(n,0),t.lineTo(a,0),t.stroke(),t.setLineDash([]),a-n<6)return;const i=(e+l)/2,r=o?-1:1;t.strokeStyle=T(h,.92),t.lineWidth=1.25,t.beginPath(),t.moveTo(i-2.1*r,-2.5),t.lineTo(i+.7*r,0),t.lineTo(i-2.1*r,2.5),t.moveTo(i+1*r,-2.5),t.lineTo(i+3.8*r,0),t.lineTo(i+1*r,2.5),t.stroke()}
function Yt(t){let e=Number(t.dir&&t.dir.x),l=Number(t.dir&&t.dir.y);if(!Number.isFinite(e)||!Number.isFinite(l)||0===e&&0===l){const o=Number(t.angle);Number.isFinite(o)&&0!==o?(e=Math.cos(o),l=Math.sin(o)):(e=1,l=0)}const o=Math.hypot(e,l)||1;return{x:e/o,y:l/o}}let Ht=null;return Ct(),{resize:Tt,draw:function t(e,o,c,h){if(!e)return;if(h||(St=0,kt=null),o=v(Number(o)||0,0,.05),L||Tt(),D||Pt(),
!L)return;$+=o;const d=$,g=Number(e.timeSec)||0,m=Math.max(0,Math.floor(Number(e.tier)||0));if(V=m,m!==j&&(j=m,wt()),(!X||g+.25<K)&&(X=!0,Z.length=0,_.length=0,ot=nt=at=it=0,lt=tt=et=0,rt=0,gt=0,mt=0,ft=null,ut=!1,yt.length=0,bt=0,pt=0,xt=0,st=Number(e.score)||0,ct=Number(e.pot)||0),K=g,Array.isArray(c))for(let t=0;t<c.length;t++)c[t]&&c[t].type&&It(c[t],e,d);lt>0&&(et+=o,et>=lt&&(lt=0,tt=0)),
ot>0&&(ot=Math.max(0,ot-2.6*o)),nt>0&&(nt=Math.max(0,nt-4.5*o)),at>0&&(at=Math.max(0,at-3.5*o)),it>0&&(it=Math.max(0,it-5*o)),bt>0&&(bt=Math.max(0,bt-o)),xt>0&&(xt=Math.max(0,xt-3.4*o));const y=Number(e.score)||0,b=Number(e.pot)||0;st+=(y-st)*Math.min(1,12*o),ct+=(b-ct)*Math.min(1,14*o),Math.abs(y-st)<.4&&(st=y),Math.abs(b-ct)<.4&&(ct=b);for(let t=Z.length-1;t>=0;t--){const e=Z[t];if(5===e.k){
if(e.age+=o,e.age<=e.dl){e.x=e.sx,e.y=e.sy,e.l=1;continue}const l=v((e.age-e.dl)/e.dur,0,1),n=l*l*(3-2*l),a=1-n;e.x=a*a*e.sx+2*a*n*e.bx+n*n*e.tx,e.y=a*a*e.sy+2*a*n*e.by+n*n*e.ty,e.l=1-l,l>=1&&(at=Math.max(at,.8),At(e.tx,e.ty,3,6,22,.14,.3,.9,1.6,R(O,.4),.9,1),Z.splice(t,1));continue}if(e.l-=o,e.l<=0){Z.splice(t,1);continue}e.x+=e.vx*o,e.y+=e.vy*o,3===e.k&&(e.vy-=14*o);const l=Math.pow(e.d,60*o)
;e.vx*=l,e.vy*=l;const n=e.x*e.x+e.y*e.y;if(n>9604){const t=98/Math.sqrt(n);e.x*=t,e.y*=t,e.vx*=.5,e.vy*=.5}}for(let t=_.length-1;t>=0;t--){const e=_[t];e.d>0?e.d-=o:(e.l-=o,e.l<=0&&_.splice(t,1))}const{w:p,h:x,dpr:M,cx:S,cy:k,s:F}=L;l.setTransform(M,0,0,M,0,0),l.globalAlpha=1,l.globalCompositeOperation='source-over',l.shadowBlur=0,l.shadowColor='transparent',
D?l.drawImage(D,0,0,p,x):(l.fillStyle=T(E[3],1),l.fillRect(0,0,p,x));let N=0,B=0;if(lt>0){const t=1-et/lt,e=tt*t*t,l=Math.random()*n;N=Math.cos(l)*e,B=Math.sin(l)*e}const vt=Number(e.fuseMax)>0?v((Number(e.fuse)||0)/Number(e.fuseMax),0,1):1;if(Mt='playing'===e.status&&vt<.3?v((.3-vt)/.22,.12,1):0,l.save(),l.translate(S+N,k+B),l.scale(F,F),function(t,e){
const l=E[6],o=.55+.45*Math.sin(11*e),a=Mt>0?C(l,f,Mt*(.55+.35*o)):l;if(t.lineCap='butt',t.strokeStyle=T(a,.18+.1*Mt),t.lineWidth=11,t.beginPath(),t.arc(0,0,99.6,0,n),t.stroke(),t.strokeStyle='rgba(20,6,16,0.5)',t.lineWidth=7.4,t.beginPath(),t.arc(0,0,100.2,0,n),t.stroke(),t.strokeStyle=T(a,1),t.lineWidth=5.2,t.beginPath(),t.arc(0,0,100.2,0,n),t.stroke(),t.strokeStyle=T(w(a,.62),1),
t.lineWidth=1.3,t.beginPath(),t.arc(0,0,97.9,0,n),t.stroke(),xt>0){const e=xt*xt;t.strokeStyle=T(R(l,.35),.5*e),t.lineWidth=14,t.beginPath(),t.arc(0,0,99.6,0,n),t.stroke(),t.strokeStyle=T(O,.85*e),t.lineWidth=4.2,t.beginPath(),t.arc(0,0,100.2,0,n),t.stroke()}Mt>0&&(t.strokeStyle=T(f,(.2+.22*o)*Mt),t.lineWidth=15,t.beginPath(),t.arc(0,0,99.6,0,n),t.stroke(),t.strokeStyle=T(f,(.5+.4*o)*Mt),
t.lineWidth=4.4,t.beginPath(),t.arc(0,0,100.2,0,n),t.stroke(),t.strokeStyle='rgba(255,238,218,'+((.22+.4*o)*Mt).toFixed(3)+')',t.lineWidth=1.4,t.beginPath(),t.arc(0,0,100.2,0,n),t.stroke()),t.lineCap='round',t.strokeStyle=T(R(a,.55),.75),t.lineWidth=1.7,t.beginPath(),t.arc(0,0,100.9,-2.5,-1.35),t.stroke(),t.beginPath(),t.arc(0,0,100.9,.5,1),t.stroke()}(l,d),function(t){for(let e=0;e<_.length;e++){
const l=_[e];if(l.d>0)continue;const o=1-l.l/l.m,a=1-Math.pow(1-o,3);t.strokeStyle=T(l.rgb,.8*(1-o)),t.lineWidth=l.w*(1-.55*o),t.beginPath(),t.arc(l.x,l.y,l.r0+(l.r1-l.r0)*a,0,n),t.stroke()}}(l),function(t,e,l){if(!e||!e.length)return;const o=q.kind;for(let n=0;n<e.length;n++){const i=e[n];if(!i)continue
;let s=v(Number.isFinite(i.gapStart)?i.gapStart:0,0,a),c=v(Number.isFinite(i.gapEnd)?i.gapEnd:a,0,a);if(c<s){const t=s;s=c,c=t}t.save(),t.rotate(Number(i.angle)||0),c-s>.6&&Jt(t,o,s,c,l,n);const f=s-r,h=c+r;f>7&&Ut(t,0,f,!0),h<93&&Ut(t,h,a,!1),t.restore()}}(l,e.hazards,d),function(t,e,l,o){const a=e.coins;if(!a||!a.length)return;const i=(H&&Q===G.kind||(Q=G.kind,H=function(t,e){
if('undefined'==typeof document)return null;const l=document.createElement('canvas');l.width=128,l.height=128;const o=l.getContext('2d');if(!o)return null;o.lineJoin='round',o.lineCap='round';const a=e.m,i=e.l,r=e.d,s=(t,e,l,a)=>{o.fillStyle='rgba(255,255,255,'+a+')',o.beginPath(),o.arc(t,e,l,0,n),o.fill()},c=(t,e,l,a,i)=>{o.save(),o.translate(t,e),i&&o.rotate(i),o.scale(1,a/l),o.beginPath(),
o.arc(0,0,l,0,n),o.fill(),o.restore()};if(0===t){let t=o.createRadialGradient(50,48,4,64,74,58);t.addColorStop(0,T(R(i,.45),1)),t.addColorStop(.32,T(i,1)),t.addColorStop(.78,T(a,1)),t.addColorStop(1,T(r,1)),o.fillStyle=t,o.beginPath(),o.moveTo(64,8),o.bezierCurveTo(74,30,100,48,100,74),o.arc(64,74,36,0,Math.PI),o.bezierCurveTo(28,48,54,30,64,8),o.closePath(),o.fill(),o.lineWidth=4,
o.strokeStyle=T(w(r,.62),.55),o.stroke(),o.fillStyle='rgba(255,255,255,0.72)',c(50,60,13,7,-.65),s(76,84,4.5,.4)}else if(1===t){let t=o.createRadialGradient(54,52,4,64,64,46);t.addColorStop(0,T(R(i,.5),1)),t.addColorStop(.45,T(i,1)),t.addColorStop(.85,T(a,1)),t.addColorStop(1,T(r,1)),o.fillStyle=t,o.beginPath(),o.arc(64,64,43,0,n),o.fill(),o.lineWidth=5,o.strokeStyle=T(R(i,.65),1),o.beginPath(),
o.arc(64,64,33,0,n),o.stroke(),o.lineWidth=3,o.strokeStyle=T(w(r,.7),.7),o.beginPath(),o.arc(64,64,43,0,n),o.stroke(),o.strokeStyle=T(R(a,.2),1),o.lineWidth=3;for(let t=0;t<8;t++){const e=t*Math.PI/4+.2;o.beginPath(),o.moveTo(64+8*Math.cos(e),64+8*Math.sin(e)),o.lineTo(64+29*Math.cos(e),64+29*Math.sin(e)),o.stroke()}s(64,64,6,.75),o.fillStyle='rgba(255,255,255,0.5)',c(46,40,10,5,-.6)
}else if(2===t){const t=t=>{o.fillStyle=T(R(i,.15),1),o.beginPath(),o.moveTo(64+26*t,64),o.lineTo(64+58*t,38),o.lineTo(64+54*t,64),o.lineTo(64+58*t,90),o.closePath(),o.fill(),o.lineWidth=3,o.strokeStyle=T(w(r,.65),.55),o.stroke()};t(-1),t(1);let e=o.createRadialGradient(52,48,4,64,64,38);e.addColorStop(0,T(R(i,.35),1)),e.addColorStop(.4,T(a,1)),e.addColorStop(.85,T(w(a,.8),1)),
e.addColorStop(1,T(r,1)),o.save(),o.translate(64,64),o.scale(1,.8),o.fillStyle=e,o.beginPath(),o.arc(0,0,30,0,n),o.fill(),o.restore(),o.fillStyle='rgba(255,255,255,0.4)',o.beginPath(),o.moveTo(48,42),o.lineTo(56,38),o.lineTo(76,84),o.lineTo(68,88),o.closePath(),o.fill(),o.beginPath(),o.moveTo(64,38),o.lineTo(70,38),o.lineTo(88,78),o.lineTo(82,82),o.closePath(),o.fill(),
o.fillStyle='rgba(255,255,255,0.78)',c(50,52,11,5.5,-.6)}else if(3===t){o.save(),o.translate(64,66),o.rotate(-Math.PI/2),o.beginPath();for(let t=0;t<10;t++){const e=t*Math.PI/5,l=t%2?22:46;t?o.lineTo(Math.cos(e)*l,Math.sin(e)*l):o.moveTo(Math.cos(e)*l,Math.sin(e)*l)}o.closePath(),o.restore();const t=o.createRadialGradient(52,50,4,64,66,50);t.addColorStop(0,T(R(i,.5),1)),t.addColorStop(.42,T(i,1)),
t.addColorStop(.8,T(a,1)),t.addColorStop(1,T(r,1)),o.fillStyle=t,o.fill(),o.lineWidth=4,o.strokeStyle=T(w(r,.7),.8),o.stroke();const e=[[58,52,5,'#ff5c8a'],[76,58,4.4,'#6ee7ff'],[66,70,5,'#8dff6a'],[50,70,4,'#ff9a3c'],[74,82,4.4,'#c08bff'],[58,88,4.2,'#ff5c8a'],[82,74,3.4,'#6ee7ff']];for(let t=0;t<e.length;t++)o.fillStyle=e[t][3],o.beginPath(),o.arc(e[t][0],e[t][1],e[t][2],0,n),o.fill(),
s(e[t][0]-1.2,e[t][1]-1.4,1.3,.6)}else{o.strokeStyle='#3fbf5e',o.lineWidth=4.5,o.beginPath(),o.moveTo(50,60),o.quadraticCurveTo(56,30,68,22),o.stroke(),o.beginPath(),o.moveTo(86,58),o.quadraticCurveTo(78,32,68,22),o.stroke(),o.fillStyle='#63e07c',o.save(),o.translate(88,24),o.rotate(.45),o.scale(1,.55),o.beginPath(),o.arc(0,0,15,0,n),o.fill(),o.restore(),o.lineWidth=3,
o.strokeStyle='rgba(30,120,60,0.6)',o.save(),o.translate(88,24),o.rotate(.45),o.scale(1,.55),o.beginPath(),o.arc(0,0,15,0,n),o.stroke(),o.restore();const t=(t,e,l)=>{const c=o.createRadialGradient(t-.35*l,e-.4*l,.1*l,t,e,l);c.addColorStop(0,T(R(i,.25),1)),c.addColorStop(.4,T(a,1)),c.addColorStop(.85,T(w(a,.78),1)),c.addColorStop(1,T(r,1)),o.fillStyle=c,o.beginPath(),o.arc(t,e,l,0,n),o.fill(),
o.lineWidth=3.5,o.strokeStyle=T(w(r,.62),.55),o.stroke(),s(t-.35*l,e-.38*l,.22*l,.78),s(t+.34*l,e+.3*l,.1*l,.35)};t(47,86,25),t(86,80,21)}return l}(G.kind,G)),H),r=G.m;for(let e=0;e<a.length;e++){const c=a[e];if(!c||!Number.isFinite(c.x)||!Number.isFinite(c.y))continue;const f=l-(Number(c.born)||0),h=4-f;if(f<-.05||h<=-.05)continue;let d=1,u=1;if(f<.22){const t=v(f/.22,0,1);d=.35+.65*A(t),

















/*C*/
