/*P1*/
















/*P2*/
















/*P3*/
















;const T=t.createRadialGradient(.08*x,.14*x,0,.08*x,.14*x,.78*x);if(T.addColorStop(0,R(N(m,.55),.5)),T.addColorStop(1,R(m,0)),t.fillStyle=T,t.beginPath(),t.arc(0,0,.94*x,0,a),t.fill(),t.fillStyle='rgba(255,255,255,'+(.5+.42*w(r.gloss,0,1)).toFixed(3)+')',t.save(),t.translate(.34*-x,.44*-x),t.rotate(-.55),t.scale(1,.56),t.beginPath(),t.arc(0,0,.4*x,0,a),t.fill(),t.restore(),
t.fillStyle='rgba(255,255,255,0.85)',t.beginPath(),t.arc(.12*-x,.62*-x,.12*x,0,a),t.fill(),t.strokeStyle=R(N(m,.4),.45),t.lineWidth=.5,t.beginPath(),t.arc(0,0,.78*x,.35,1.35),t.stroke(),r.grain>.12){t.fillStyle=R(b,.45);const e=Math.round(6*r.grain);for(let l=0;l<e;l++){const e=.55*Math.PI+1.9*l,o=x*(.42+l%3*.1);t.beginPath(),t.arc(Math.cos(e)*o,Math.sin(e)*o,.085*x,0,a),t.fill()}}
const C=.3*x,A=.35*x,B=.2*x,E=.295*x;for(let e=-1;e<=1;e+=2)t.fillStyle='rgba(16,8,18,0.94)',t.save(),t.translate(C,e*A),t.scale(1,E/B),t.beginPath(),t.arc(0,0,B,0,a),t.fill(),t.restore(),t.fillStyle='rgba(255,255,255,0.96)',t.beginPath(),t.arc(C-.28*B,e*A-.4*E,.5*B,0,a),t.fill();const I=x+.7+('playing'===e.status?.22*Math.sin(8*l):0),G=.42*x,q=.52*x;t.lineJoin='round',t.lineCap='round',
t.beginPath(),t.moveTo(I,-G),t.lineTo(I+q,0),t.lineTo(I,G),t.strokeStyle='rgba(22,6,18,0.82)',t.lineWidth=.42*x,t.stroke(),t.strokeStyle=R(N(r.l,.55),.98),t.lineWidth=.22*x,t.stroke(),t.restore(),function(t,e,l){if(St>0){const e=w(St/.24,0,1),l=e*e,o=c+2.5+15*(1-e);t.save(),t.globalCompositeOperation='lighter';const n=t.createRadialGradient(kt,Pt,0,kt,Pt,o)
;n.addColorStop(0,'rgba(230,252,255,'+(.75*l).toFixed(3)+')'),n.addColorStop(.55,'rgba(150,236,255,'+(.3*l).toFixed(3)+')'),n.addColorStop(1,'rgba(150,236,255,0)'),t.fillStyle=n,t.beginPath(),t.arc(kt,Pt,o,0,a),t.fill(),t.globalCompositeOperation='source-over',t.strokeStyle='rgba(240,254,255,'+(.9*e).toFixed(3)+')',t.lineWidth=1.2+1.4*e,t.beginPath(),t.arc(kt,Pt,c+1.6+8*(1-e),0,a),t.stroke(),
t.restore()}if(bt<=0)return;const o=w(bt/pt,0,1),n=w((1-o)/.06,0,1)*w((o-.03)/.24,0,1);if(n<=.01)return;const i=c,r=i+4.4+.35*Math.sin(7*l);t.save(),t.translate(e.x,e.y);const s=t.createRadialGradient(0,0,.55*i,0,0,1.06*r);s.addColorStop(0,'rgba(170,236,255,'+(.06*n).toFixed(3)+')'),s.addColorStop(.78,'rgba(176,238,255,'+(.26*n).toFixed(3)+')'),
s.addColorStop(.94,'rgba(214,250,255,'+(.5*n).toFixed(3)+')'),s.addColorStop(1,'rgba(214,250,255,0)'),t.fillStyle=s,t.beginPath(),t.arc(0,0,1.06*r,0,a),t.fill(),t.strokeStyle='rgba(160,236,255,'+(.26*n).toFixed(3)+')',t.lineWidth=6.4,t.beginPath(),t.arc(0,0,r,0,a),t.stroke(),t.strokeStyle=R(N(D,.55),.92*n+.04),t.lineWidth=3,t.beginPath(),t.arc(0,0,r,0,a),t.stroke(),
t.strokeStyle='rgba(244,254,255,'+(.95*n+.03).toFixed(3)+')',t.lineWidth=1.05,t.beginPath(),t.arc(0,0,r,0,a),t.stroke(),t.strokeStyle='rgba(255,255,255,'+(.9*n).toFixed(3)+')',t.lineWidth=.9,t.lineCap='round',t.beginPath(),t.arc(0,0,.74*r,-2.55,-1.65),t.stroke(),t.beginPath(),t.arc(0,0,.74*r,-1.42,-1.22),t.stroke(),t.fillStyle='rgba(255,255,255,'+(.6*n).toFixed(3)+')',t.beginPath(),
t.arc(.48*-r,.56*-r,.8,0,a),t.fill(),t.restore()}(t,n,l)}let Kt=null;function Xt(t,e,l){const{w:o,ui:n,ss:i}=L,r=function(){if(null===Kt)try{Kt=!('undefined'==typeof document||!document.getElementById||!document.getElementById('hud-pot'))}catch(t){Kt=!1}return Kt}(),s=i.left+18*n,c=o-i.right-18*n,f=(s+c)/2,h='rgba(255,238,225,0.72)';t.save(),'over'===e.status&&(t.globalAlpha=.45);let d=L.hudY
;if(!r){const l=i.top+10*n,o=Math.round(11*n),a=Math.round(26*n),r=Math.round(1.35*a);t.textBaseline='top',t.font='800 '+o+'px '+m,t.fillStyle=h,t.textAlign='left',t.fillText('SCORE',s,l),t.textAlign='center',t.fillText('POT',f,l),t.textAlign='right',t.fillText('TIER',c,l);const u=l+o+5*n;t.save(),t.translate(s,u+a/2),t.scale(1+.14*at,1+.14*at),t.textAlign='left',t.textBaseline='middle',
t.font='900 '+a+'px '+m,t.fillStyle='#fff6ee',t.fillText(String(Math.round(st)),0,0),t.restore(),t.save(),t.translate(f,u+r/2),t.scale(1+.16*nt,1+.16*nt),t.textAlign='center',t.textBaseline='middle',t.font='900 '+r+'px '+m,t.fillStyle=R(D,ct<.5?.5:1),t.shadowColor=R(D,.55+.35*nt),t.shadowBlur=16*n+12*nt,t.fillText(String(Math.round(ct)),0,0),t.restore(),t.textAlign='right',t.textBaseline='middle',
t.font='900 '+a+'px '+m,t.fillStyle=R(D,1),t.fillText(String(Math.max(0,Math.floor(Number(e.tier)||0))),c,u+a/2),d=u+r+8*n}const u=Math.max(0,Number(e.fuse)||0),g=w(u/Math.max(.001,Number(e.fuseMax)||10),0,1),y=g<=.3,b=y?[255,70,90]:!y&&g<=.55?[255,175,60]:D,p=y?.7+.3*Math.sin(14*l):1,x=Math.min(c-s,430*n),M=f-x/2,S=Math.max(14,Math.round(16*n));I(t,M,d,x,S,S/2),t.fillStyle='rgba(20,6,16,0.55)',
t.fill(),t.lineWidth=2,t.strokeStyle=y?R(b,.6):'rgba(255,235,220,0.16)',t.stroke();const k=x*g;if(k>.5*S){t.save(),I(t,M,d,x,S,S/2),t.clip();const e=y?1.4*Math.sin(47*l)*n:0,o=t.createLinearGradient(M,0,M+x,0);o.addColorStop(w(g-.45,0,1),R(b,.7)),o.addColorStop(g,R(N(b,.25),1)),t.globalAlpha=p,t.fillStyle=o,I(t,M+e,d,Math.max(S,k),S,S/2),t.fill(),t.globalAlpha=1,
t.fillStyle='rgba(255,255,255,0.32)',I(t,M+e+3*n,d+2.2*n,Math.max(0,k-6*n),.28*S,.14*S),t.fill(),t.restore(),t.fillStyle=R(b,.35*p),t.beginPath(),t.arc(M+k,d+S/2,S*(.9+.35*it),0,a),t.fill(),t.fillStyle='rgba(255,255,255,'+(.92*p).toFixed(3)+')',t.beginPath(),t.arc(M+k,d+S/2,Math.max(2,.27*S),0,a),t.fill()}const P=Math.max(11,Math.round(11.5*n)),v=d+S+7*n+P/2;t.textAlign='left',
t.textBaseline='middle',t.font='900 '+P+'px '+m,t.fillStyle=y?R(b,.7+.3*p):h,t.fillText('FUSE',M,v),t.textAlign='right',t.font='900 '+Math.round(1.1*P)+'px '+m,t.fillStyle=y?R(b,.8+.2*p):'rgba(255,244,235,0.92)',t.fillText(u.toFixed(1)+'s',M+x,v),t.restore()}return Rt(),{resize:Tt,draw:function(t,e,o){if(!t)return;if(e=w(Number(e)||0,0,.05),L||Tt(),O||vt(),!L)return;$+=e
;const r=$,c=Number(t.timeSec)||0,d=Math.max(0,Math.floor(Number(t.tier)||0));if(V=d,d!==j&&(j=d,Ct()),(!X||c+.25<K)&&(X=!0,Z.length=0,_.length=0,ot=nt=at=it=0,lt=tt=et=0,rt=0,gt=0,yt=0,ft=null,ut=!1,mt.length=0,bt=0,pt=0,xt=0,St=0,st=Number(t.score)||0,ct=Number(t.pot)||0),K=c,Array.isArray(o))for(let e=0;e<o.length;e++)o[e]&&o[e].type&&Gt(o[e],t,r);lt>0&&(et+=e,et>=lt&&(lt=0,tt=0)),
ot>0&&(ot=Math.max(0,ot-3.5*e)),St>0&&(St=Math.max(0,St-e)),nt>0&&(nt=Math.max(0,nt-4.5*e)),at>0&&(at=Math.max(0,at-3.5*e)),it>0&&(it=Math.max(0,it-5*e)),bt>0&&(bt=Math.max(0,bt-e)),xt>0&&(xt=Math.max(0,xt-3.4*e));const g=Number(t.score)||0,y=Number(t.pot)||0;st+=(g-st)*Math.min(1,12*e),ct+=(y-ct)*Math.min(1,14*e),Math.abs(g-st)<.4&&(st=g),Math.abs(y-ct)<.4&&(ct=y);for(let t=Z.length-1;t>=0;t--){
const l=Z[t];if(5===l.k){if(l.age+=e,l.age<=l.dl){l.x=l.sx,l.y=l.sy,l.l=1;continue}const o=w((l.age-l.dl)/l.dur,0,1),n=o*o*(3-2*o),a=1-n;l.x=a*a*l.sx+2*a*n*l.bx+n*n*l.tx,l.y=a*a*l.sy+2*a*n*l.by+n*n*l.ty,l.l=1-o,o>=1&&(at=Math.max(at,.8),At(l.tx,l.ty,3,6,22,.14,.3,.9,1.6,N(D,.4),.9,1),Z.splice(t,1));continue}if(l.l-=e,l.l<=0){Z.splice(t,1);continue}l.x+=l.vx*e,l.y+=l.vy*e,3===l.k&&(l.vy-=14*e)
;const o=Math.pow(l.d,60*e);l.vx*=o,l.vy*=o;const n=l.x*l.x+l.y*l.y;if(n>9604){const t=98/Math.sqrt(n);l.x*=t,l.y*=t,l.vx*=.5,l.vy*=.5}}for(let t=_.length-1;t>=0;t--){const l=_[t];l.d>0?l.d-=e:(l.l-=e,l.l<=0&&_.splice(t,1))}const{w:m,h:b,dpr:p,cx:x,cy:M,s:S}=L;l.setTransform(p,0,0,p,0,0),l.globalAlpha=1,l.globalCompositeOperation='source-over',l.shadowBlur=0,l.shadowColor='transparent',
O?l.drawImage(O,0,0,m,b):(l.fillStyle=R(n[3],1),l.fillRect(0,0,m,b));let k=0,P=0;if(lt>0){const t=1-et/lt,e=tt*t*t,l=Math.random()*a;k=Math.cos(l)*e,P=Math.sin(l)*e}const v=Number(t.fuseMax)>0?w((Number(t.fuse)||0)/Number(t.fuseMax),0,1):1;if(Mt='playing'===t.status&&v<.3?w((.3-v)/.22,.12,1):0,l.save(),l.translate(x+k,M+P),l.scale(S,S),function(t,e){
const l=n[6],o=.55+.45*Math.sin(11*e),i=Mt>0?W(l,u,Mt*(.55+.35*o)):l;if(t.lineCap='butt',t.strokeStyle=R(i,.18+.1*Mt),t.lineWidth=11,t.beginPath(),t.arc(0,0,99.6,0,a),t.stroke(),t.strokeStyle='rgba(20,6,16,0.5)',t.lineWidth=7.4,t.beginPath(),t.arc(0,0,100.2,0,a),t.stroke(),t.strokeStyle=R(i,1),t.lineWidth=5.2,t.beginPath(),t.arc(0,0,100.2,0,a),t.stroke(),t.strokeStyle=R(F(i,.62),1),
t.lineWidth=1.3,t.beginPath(),t.arc(0,0,97.9,0,a),t.stroke(),xt>0){const e=xt*xt;t.strokeStyle=R(N(l,.35),.5*e),t.lineWidth=14,t.beginPath(),t.arc(0,0,99.6,0,a),t.stroke(),t.strokeStyle=R(D,.85*e),t.lineWidth=4.2,t.beginPath(),t.arc(0,0,100.2,0,a),t.stroke()}Mt>0&&(t.strokeStyle=R(u,(.2+.22*o)*Mt),t.lineWidth=15,t.beginPath(),t.arc(0,0,99.6,0,a),t.stroke(),t.strokeStyle=R(u,(.5+.4*o)*Mt),
















/*P5*/
