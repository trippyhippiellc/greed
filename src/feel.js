/*F1*/

















/*F2*/

















/*F3*/

















;for(let t=0;t<10;t++){const e=t*Math.PI/5,n=t%2?23:44;t?a.lineTo(Math.cos(e)*n,Math.sin(e)*n):a.moveTo(Math.cos(e)*n,Math.sin(e)*n)}a.closePath(),a.restore(),a.fillStyle=c(52,50,52),a.fill(),a.lineWidth=4.2,a.strokeStyle=d(),a.stroke(),a.fillStyle='rgba(255,255,255,0.85)',s(51,46,12.5,6.4,-.6)
;const t=[[58,52,4.6,'#ff5c8a'],[76,58,4.2,'#6ee7ff'],[66,70,4.6,'#8dff6a'],[50,70,3.8,'#ff9a3c'],[74,82,4.2,'#c08bff'],[58,88,4,'#ff5c8a'],[82,74,3.2,'#6ee7ff']];for(let e=0;e<t.length;e++)a.fillStyle=t[e][3],a.beginPath(),a.arc(t[e][0],t[e][1],t[e][2],0,l),a.fill(),f(t[e][0]-1.2,t[e][1]-1.4,1.3,.65)}else{a.strokeStyle='#3fbf5e',a.lineWidth=5,a.beginPath(),a.moveTo(51,62),
a.quadraticCurveTo(57,32,69,24),a.stroke(),a.beginPath(),a.moveTo(85,60),a.quadraticCurveTo(77,34,69,24),a.stroke();const t=(t,e,n)=>{a.save(),a.translate(t,e),a.rotate(n),a.scale(1,.55),a.beginPath(),a.arc(0,0,15,0,l),a.restore()};a.fillStyle='#63e07c',t(82,33,.45),a.fill(),a.lineWidth=3,a.strokeStyle='rgba(30,120,60,0.7)',t(82,33,.45),a.stroke();const e=(t,e,n)=>{
const c=a.createRadialGradient(t-.36*n,e-.4*n,.1*n,t,e,n);c.addColorStop(0,G(L(i,.6),1)),c.addColorStop(.26,G(i,1)),c.addColorStop(.5,G(o,1)),c.addColorStop(.82,G(z(o,.86),1)),c.addColorStop(1,G(r,1)),a.fillStyle=c,a.beginPath(),a.arc(t,e,n,0,l),a.fill(),a.lineWidth=4.2,a.strokeStyle=d(),a.beginPath(),a.arc(t,e,n,0,l),a.stroke(),f(t-.34*n,e-.4*n,.32*n,.92),f(t+.32*n,e+.3*n,.13*n,.5),
a.fillStyle='rgba(255,255,255,0.85)',s(t-.36*n,e-.06*n,.36*n,.17*n,-.6)};e(49,85,23.5),e(85,80,19)}return n}(w.kind,w)),X}function _t(t){let e=Number(t.dir&&t.dir.x),n=Number(t.dir&&t.dir.y);if(!Number.isFinite(e)||!Number.isFinite(n)||0===e&&0===n){const a=Number(t.angle);Number.isFinite(a)&&0!==a?(e=Math.cos(a),n=Math.sin(a)):(e=1,n=0)}const a=Math.hypot(e,n)||1;return{x:e/a,y:n/a}}
function te(t,e,n,a){const i=e.player;if(!i||!Number.isFinite(i.x)||!Number.isFinite(i.y))return;const f=_t(i),c=Math.atan2(f.y,f.x);null===gt&&(gt=c,yt=!1);let d=c-gt;for(;d>Math.PI;)d-=l;for(;d<-Math.PI;)d+=l;gt+=d*Math.min(1,20*a);let h=0;if(yt&&'playing'===e.status){const t=E(f.x*bt+f.y*mt,-1,1);h=Math.abs(Math.atan2(bt*f.y-mt*f.x,t));const e=Math.hypot(Number(i.x)||0,Number(i.y)||0)
;t<.25&&e>93&&xt<.2&&(xt=1)}bt=f.x,mt=f.y,yt=!0,h/=Math.max(.02,9*a),pt=Math.max(E(h,0,1),Math.max(0,pt-5*a)),xt=Math.max(0,xt-4.4*a)
;const u=xt*Math.cos(15*(1-xt)),g='ready'===e.status?2.2:1,b=(.045*Math.sin(5.2*n)+.025*Math.sin(3.3*n+1))*g*(.35+.65*E(r.chew,0,1)),m=r.flag,y=qt(n),p=r.d,x=2===m,M=s,S=E(1-.2*pt-.36*u+.5*b,.55,1.5),P=E(1+.24*pt+.32*u-.45*b,.55,1.5),k=o.shade,v=1===m?Q:$,w=2.55*M*(1+.06*Math.sin(6.5*n))*(g>1?1.08:1);if(v&&(t.globalAlpha=x?.3:.62,t.drawImage(v,i.x-w,i.y-w,2*w,2*w),t.globalAlpha=1),
'playing'!==e.status||x)'playing'!==e.status&&(Mt.length=0);else{const e=Mt.length?Mt[Mt.length-1]:null;for((!e||Math.hypot(i.x-e.x,i.y-e.y)>.55)&&(Mt.push({x:i.x,y:i.y}),Mt.length>10&&Mt.shift());Mt.length>1&&Math.hypot(i.x-Mt[0].x,i.y-Mt[0].y)>2.6*M;)Mt.shift();for(let e=0;e<Mt.length;e++){const n=Mt[e],a=(e+1)/Mt.length;t.globalAlpha=.26*Math.pow(a,1.5),t.fillStyle=G(q(y,r.l,.35),1),
t.beginPath(),t.arc(n.x,n.y,M*(.4+.5*a),0,l),t.fill()}t.globalAlpha=1}t.fillStyle=G(k,.28),t.save(),t.translate(i.x+.08*M,i.y+.38*M),t.scale(1,.5),t.beginPath(),t.arc(0,0,1*M,0,l),t.fill(),t.restore(),t.save(),x&&(t.globalAlpha=.84),t.translate(i.x,i.y),t.rotate(gt),t.scale(S,P);const T=q(p,k,.16);t.fillStyle=G(T,.96),t.beginPath(),t.arc(0,0,M+1.85,0,l),t.fill()
;const C=t.createRadialGradient(.32*-M,.4*-M,.04*M,0,0,1.06*M);C.addColorStop(0,'#ffffff'),C.addColorStop(.16,G(q(y,r.l,.78),1)),C.addColorStop(.5,G(y,1)),C.addColorStop(.85,G(p,1)),C.addColorStop(1,G(z(p,.82),1)),t.fillStyle=C,t.beginPath(),t.arc(0,0,M,0,l),t.fill(),t.strokeStyle=G(L(r.l,.5),.55),t.lineWidth=.5,t.beginPath(),t.arc(0,0,M-.35,0,l),t.stroke()
;const R=t.createRadialGradient(.1*M,.16*M,0,.1*M,.16*M,.8*M);if(R.addColorStop(0,G(L(y,.5),.45)),R.addColorStop(1,G(y,0)),t.fillStyle=R,t.beginPath(),t.arc(0,0,.94*M,0,l),t.fill(),t.fillStyle='rgba(255,255,255,'+(.62+.34*E(r.gloss,0,1)).toFixed(3)+')',t.save(),t.translate(.3*-M,.44*-M),t.rotate(-.5),t.scale(1,.55),t.beginPath(),t.arc(0,0,.4*M,0,l),t.fill(),t.restore(),
t.fillStyle='rgba(255,255,255,0.9)',t.beginPath(),t.arc(.04*-M,.64*-M,.13*M,0,l),t.fill(),t.strokeStyle=G(L(y,.55),.5),t.lineWidth=.55,t.beginPath(),t.arc(0,0,.76*M,.38,1.3),t.stroke(),r.grain>.12){t.fillStyle=G(p,.4);const e=Math.round(6*r.grain);for(let n=0;n<e;n++){const e=.62*Math.PI+1.9*n,a=M*(.42+n%3*.1);t.beginPath(),t.arc(Math.cos(e)*a,Math.sin(e)*a,.08*M,0,l),t.fill()}}
const N=.26*M,F=.37*M,A=.265*M,B=.375*M;for(let e=-1;e<=1;e+=2)t.fillStyle='rgba(42,20,16,0.96)',t.save(),t.translate(N,e*F),t.scale(1,B/A),t.beginPath(),t.arc(0,0,A,0,l),t.fill(),t.restore(),t.fillStyle='rgba(255,255,255,0.97)',t.beginPath(),t.arc(N-.3*A,e*F-.42*B,.52*A,0,l),t.fill(),t.fillStyle='rgba(255,255,255,0.72)',t.beginPath(),t.arc(N+.32*A,e*F+.36*B,.22*A,0,l),t.fill()
;const I=M+.9+('playing'===e.status?.2*Math.sin(8*n):0),V=.36*M,j=.46*M;t.lineJoin='round',t.lineCap='round',t.beginPath(),t.moveTo(I,-V),t.lineTo(I+j,0),t.lineTo(I,V),t.strokeStyle=G(T,.9),t.lineWidth=.34*M,t.stroke(),t.strokeStyle='rgba(255,248,236,0.98)',t.lineWidth=.17*M,t.stroke(),t.restore(),function(t,e,n){const a=L(W,.55),i=L(W,.82);if(wt>0){const e=E(wt/.24,0,1),n=e*e,a=s+2.5+15*(1-e)
;t.save();const o=t.createRadialGradient(Tt,Ct,0,Tt,Ct,a);o.addColorStop(0,'rgba(255,252,244,'+(.8*n).toFixed(3)+')'),o.addColorStop(.55,G(i,(.45*n).toFixed(3))),o.addColorStop(1,G(i,0)),t.fillStyle=o,t.beginPath(),t.arc(Tt,Ct,a,0,l),t.fill(),t.strokeStyle='rgba(255,252,244,'+(.9*e).toFixed(3)+')',t.lineWidth=1.2+1.4*e,t.beginPath(),t.arc(Tt,Ct,s+1.6+8*(1-e),0,l),t.stroke(),t.restore()}
if(St<=0)return;const r=E(St/Pt,0,1),f=E((1-r)/.06,0,1)*E((r-.03)/.24,0,1);if(f<=.01)return;const c=s,d=c+4.4+.35*Math.sin(7*n);t.save(),t.translate(e.x,e.y);const h=t.createRadialGradient(0,0,.55*c,0,0,1.06*d);h.addColorStop(0,G(i,(.08*f).toFixed(3))),h.addColorStop(.78,G(i,(.28*f).toFixed(3))),h.addColorStop(.94,G(L(W,.75),(.55*f).toFixed(3))),h.addColorStop(1,G(i,0)),t.fillStyle=h,
t.beginPath(),t.arc(0,0,1.06*d,0,l),t.fill(),t.strokeStyle=G(o.shade,(.14*f).toFixed(3)),t.lineWidth=6.4,t.beginPath(),t.arc(0,0,d,0,l),t.stroke(),t.strokeStyle=G(a,.92*f+.04),t.lineWidth=3,t.beginPath(),t.arc(0,0,d,0,l),t.stroke(),t.strokeStyle='rgba(255,252,244,'+(.95*f+.03).toFixed(3)+')',t.lineWidth=1.05,t.beginPath(),t.arc(0,0,d,0,l),t.stroke(),
t.strokeStyle='rgba(255,255,255,'+(.9*f).toFixed(3)+')',t.lineWidth=.9,t.lineCap='round',t.beginPath(),t.arc(0,0,.74*d,-2.55,-1.65),t.stroke(),t.beginPath(),t.arc(0,0,.74*d,-1.42,-1.22),t.stroke(),t.fillStyle='rgba(255,255,255,'+(.7*f).toFixed(3)+')',t.beginPath(),t.arc(.48*-d,.56*-d,.8,0,l),t.fill(),t.restore()}(t,i,n)}let ee=null;function ne(t,e,n){const{w:a,ui:i,ss:r}=N,f=function(){
if(null===ee)try{ee=!('undefined'==typeof document||!document.getElementById||!document.getElementById('hud-pot'))}catch(t){ee=!1}return ee}(),s=r.left+18*i,c=a-r.right-18*i,d=(s+c)/2,h=G(b,.88),u=G(b,.72);t.save(),'over'===e.status&&(t.globalAlpha=.45);let g=N.hudY;if(!f){const n=r.top+10*i,a=Math.round(11*i),l=Math.round(26*i),f=Math.round(1.35*l);t.textBaseline='top',t.font='800 '+a+'px '+m,
t.fillStyle=u,t.textAlign='left',t.fillText('SCORE',s,n),t.textAlign='center',t.fillText('POT',d,n),t.textAlign='right',t.fillText('TIER',c,n);const h=n+a+5*i;t.save(),t.translate(s,h+l/2),t.scale(1+.14*st,1+.14*st),t.textAlign='left',t.textBaseline='middle',t.font='900 '+l+'px '+m,t.fillStyle=G(b,1),t.fillText(String(Math.round(ht)),0,0),t.restore(),t.save(),t.translate(d,h+f/2),

















/*F5*/

















/*F6*/
