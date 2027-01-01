R10JS01

R10JS02

R10JS03

R10JS04

if(qt={t:0,coins:o,wasFuse:!!t,tip:0,done:!1},Et.length=0,Dt.length=0,Vt=0,We(),!Ot&&'function'==typeof setTimeout&&'undefined'!=typeof document)try{Ot=setTimeout(Ge,230)
}
catch(t){Ot=0
}
}
function Pe(t){const e=y,o=-e.x,a=-92-e.y,l=Math.cos(t),r=Math.sin(t);return{x:e.x+o*l-a*r,y:e.y+o*r+a*l}
}
function we(t,e){if(!qt)return;
qt.t+=t;
const o=qt.t,a=V(o/.42,0,1);qt.tip=1-Math.pow(1-a,3);
const l=.24*qt.tip,r=function(){if(!B)return 110;
if(B.h>.95*B.w){const t=(.4*B.h-12-B.oy-B.cy)/B.s;if(t>-96&&t<100)return t
}
return V((B.h-10*B.ui-B.oy-B.cy)/B.s-4,104,116)
}
(),n=B?(.5*B.w-10*B.ui-B.ox)/B.s:140;for(let e=0;e<qt.coins.length;e++){const a=qt.coins[e];if(!a.rest)if(a.on)a.vy+=460*t,a.x+=a.vx*t,a.y+=a.vy*t,a.rot+=a.vr*t,a.x>n-5&&(a.x=n-5,a.vx=.4*-Math.abs(a.vx),a.vr*=.6),a.x<5-n&&(a.x=5-n,a.vx=.4*Math.abs(a.vx),a.vr*=.6),a.y>r&&(a.y=r,Math.abs(a.vy)>26?(a.vy=.42*-a.vy,a.vx*=.72,a.vr=.12*a.vx+_(-3,3)):(a.vy=0,a.vx*=Math.max(0,1-5.5*t),a.vr*=Math.max(0,1-6*t),Math.abs(a.vx)<2.2&&(a.vx=0,a.rest=!0)));
else if(o>=a.rel){a.on=!0;
const t=Pe(l);a.x=t.x+_(-5,5),a.y=t.y+_(-5,5),a.vx=_(-95,60),a.vy=_(-150,-30),a.vr=_(-9,9)
}
}
o>4.2&&(qt.done=!0)
}
function Te(t,e){const o=.24*qt.tip,a=y;t.save(),t.translate(a.x,a.y),t.rotate(o),t.translate(-a.x,-a.y),Se(t),ye(t),xe(t),Ce(t,e,1,!!qt.wasFuse,0),t.restore(),me(t)
}
function Re(t){for(let e=0;e<qt.coins.length;e++){const o=qt.coins[e];o.on&&ke(t,o.x,o.y,o.rot,b*o.z,1)
}
Ie(t)
}
function We(){if(Kt=!1,Yt)try{Yt.style.display='none'
}
catch(t){}
}
function Ae(){try{const t='undefined'!=typeof document&&document.getElementById?document.getElementById('screen-end'):null;return!(!t||!1!==t.hidden||!t.getBoundingClientRect)
}
catch(t){return!1
}
}
function Ge(){if(Ot=0,qt&&!qt.done&&Ht){if(Ae())return Ut=!0,function(){if(Yt||function(){if(!Yt&&'undefined'!=typeof document&&document.createElement&&document.body)try{Yt=document.createElement('canvas'),Yt.id='greed-spill',Yt.style.cssText='position:fixed;inset:0;width:100%;height:100%;display:none;pointer-events:none;z-index:25',(document.getElementById&&document.getElementById('app')||document.body).appendChild(Yt),Jt=Yt.getContext('2d')
}
catch(t){Yt=null,Jt=null
}
}
(),!Yt||!Jt||!B)return;
const t=Math.max(1,Math.round(B.w*B.dpr)),e=Math.max(1,Math.round(B.h*B.dpr));Yt.width!==t&&(Yt.width=t),Yt.height!==e&&(Yt.height=e);
try{Yt.style.display='block'
}
catch(t){}
Kt=!0
}
(),void('function'!=typeof requestAnimationFrame||jt||(_t=0,jt=requestAnimationFrame(Be)));
if(Vt++,Vt<24&&'function'==typeof setTimeout)try{Ot=setTimeout(Ge,80)
}
catch(t){Ot=0
}
}
else Ut=!1
}
function Be(t){if(jt=0,!(qt&&Ht&&B&&Ae()))return void Fe();
const e=Number.isFinite(t)?t:0,o=_t?V((e-_t)/1e3,0,.05):.016;_t=e,qt.done||(nt+=o,function(t,e){if(!(Jt&&Kt&&B&&qt&&E))return;
const{w:o,h:a,dpr:l,cx:r,cy:n,s:i}=B;Jt.setTransform(l,0,0,l,0,0),Jt.globalAlpha=1,Jt.globalCompositeOperation='source-over',Jt.shadowBlur=0,Jt.clearRect(0,0,o,a),Jt.drawImage(E,0,0,o,a),Jt.save(),Jt.translate(r,n),Jt.scale(i,i),we(t),Te(Jt,e),Re(Jt),Jt.restore()
}
(o,nt)),'function'==typeof requestAnimationFrame?jt=requestAnimationFrame(Be):Fe()
}
function Fe(){if(jt&&'function'==typeof cancelAnimationFrame)try{cancelAnimationFrame(jt)
}
catch(t){}
if(jt=0,Ut=!1,Ot){try{clearTimeout(Ot)
}
catch(t){}
Ot=0
}
We()
}
function Ne(t){let e=Number(t.dir&&t.dir.x),o=Number(t.dir&&t.dir.y);if(!Number.isFinite(e)||!Number.isFinite(o)||0===e&&0===o){const a=Number(t.angle);Number.isFinite(a)&&0!==a?(e=Math.cos(a),o=Math.sin(a)):(e=1,o=0)
}
const a=Math.hypot(e,o)||1;return{x:e/a,y:o/a}
}
function Le(t,e,o,a){const n=e.player;if(!n||!Number.isFinite(n.x)||!Number.isFinite(n.y))return;
const d=Ne(n),s=Math.atan2(d.y,d.x);null===Ct&&(Ct=s,vt=!1);
let f=s-Ct;for(;f>Math.PI;)f-=r;
for(;f<-Math.PI;)f+=r;
Ct+=f*Math.min(1,20*a);
let h=0;if(vt&&'playing'===e.status){const t=V(d.x*Mt+d.y*kt,-1,1);h=Math.abs(Math.atan2(Mt*d.y-kt*d.x,t));
const e=Math.hypot(Number(n.x)||0,Number(n.y)||0);t<.25&&e>93&&wt<.2&&(wt=1)
}
Mt=d.x,kt=d.y,vt=!0,h/=Math.max(.02,9*a),Pt=Math.max(V(h,0,1),Math.max(0,Pt-5*a)),wt=Math.max(0,wt-4.4*a);
const g=wt*Math.cos(15*(1-wt)),u='ready'===e.status?2.2:1,p=(.045*Math.sin(5.2*o)+.025*Math.sin(3.3*o+1))*u*(.35+.65*V(i.chew,0,1)),b=i.flag,m=ue(o),S=i.d,y=2===b,x=c*(Qt.dotSc||1),C=V(1-.2*Pt-.36*g+.5*p,.55,1.5),M=V(1+.24*Pt+.32*g-.45*p,.55,1.5),k=(l.shade,1===b?j:O),v=2.35*x*(1+.06*Math.sin(6.5*o))*(u>1?1.08:1);if(k&&(t.globalAlpha=y?.28:.5,t.drawImage(k,n.x-v,n.y-v,2*v,2*v),t.globalAlpha=1),'playing'!==e.status||y)'playing'!==e.status&&(Wt.length=0);
else{const e=Wt.length?Wt[Wt.length-1]:null;for((!e||Math.hypot(n.x-e.x,n.y-e.y)>.55)&&(Wt.push({x:n.x,y:n.y}),Wt.length>10&&Wt.shift());Wt.length>1&&Math.hypot(n.x-Wt[0].x,n.y-Wt[0].y)>2.6*x;)Wt.shift();
for(let e=0;e<Wt.length;e++){const o=Wt[e],a=(e+1)/Wt.length;t.globalAlpha=.2*Math.pow(a,1.5),t.fillStyle=H(Y(m,i.l,.35),1),t.beginPath(),t.arc(o.x,o.y,x*(.4+.5*a),0,r),t.fill()
}
t.globalAlpha=1
}
t.fillStyle='rgba(6,3,1,0.42)',t.save(),t.translate(n.x+.1*x,n.y+.42*x),t.scale(1,.5),t.beginPath(),t.arc(0,0,1*x,0,r),t.fill(),t.restore(),t.save(),y&&(t.globalAlpha=.84),t.translate(n.x,n.y),t.rotate(Ct),t.scale(C,M);
let P=Qt.gummy;if(1===b&&Qt.rainbows&&Qt.rainbows.length&&(P=Qt.rainbows[Math.floor((.14*o%1+1)%1*Qt.rainbows.length)%Qt.rainbows.length]),P){const e=P.box*(Qt.dotSc||1);t.drawImage(P.cv,-e,-e,2*e,2*e)
}
else{t.fillStyle=H(Y(S,[28,14,8],.12),.96),t.beginPath(),t.arc(0,0,x+1.25,0,r),t.fill(),t.lineWidth=.5,t.strokeStyle='rgba(18,9,4,0.6)',t.beginPath(),t.arc(0,0,x+1.5,0,r),t.stroke();
const e=t.createRadialGradient(.34*-x,.4*-x,.04*x,0,0,1.06*x);e.addColorStop(0,'#ffffff'),e.addColorStop(.14,H(Y(m,i.l,.8),1)),e.addColorStop(.46,H(Y(m,i.l,.18),1)),e.addColorStop(.8,H(m,1)),e.addColorStop(.93,H(S,1)),e.addColorStop(1,H(U(S,.8),1)),t.fillStyle=e,t.beginPath(),t.arc(0,0,x,0,r),t.fill()
}
const w=.02*-x,T=.44*x,R=.4*x,W=.43*x;for(let e=-1;e<=1;e+=2)t.fillStyle='rgba(34,16,10,0.97)',t.save(),t.translate(w,e*T),t.scale(1,W/R),t.beginPath(),t.arc(0,0,R,0,r),t.fill(),t.restore(),t.fillStyle='rgba(255,255,255,0.97)',t.beginPath(),t.arc(w-.3*R,e*T-.34*W,.46*R,0,r),t.fill(),t.fillStyle='rgba(255,255,255,0.74)',t.beginPath(),t.arc(w+.36*R,e*T+.32*W,.2*R,0,r),t.fill();
const A=V(.16+.84*Tt+.22*Rt,0,1.18),G=.68*x,B=x*(.15+.09*A),F=x*(.055+.33*A);t.save(),t.translate(G,0),t.fillStyle='rgba(30,12,8,0.97)',t.save(),t.scale(1,F/B),t.beginPath(),t.arc(0,0,B,0,r),t.restore(),t.fill(),A>.42&&(t.fillStyle='rgba(224,86,106,0.92)',t.save(),t.translate(.1,.42*F),t.scale(1,.62),t.beginPath(),t.arc(0,0,.62*B,0,r),t.restore(),t.fill(),t.strokeStyle=H(J(i.l,.4),.5),t.lineWidth=.45,t.lineCap='round',t.beginPath(),t.arc(0,0,B,.5,1.3),t.stroke()),t.restore(),t.restore(),function(t,e,o){const a=J(D,.55),n=J(D,.82);if(Nt>0){const e=V(Nt/.24,0,1),o=e*e,a=c+2.5+15*(1-e);t.save();
const l=t.createRadialGradient(Lt,It,0,Lt,It,a);l.addColorStop(0,'rgba(255,252,244,'+(.8*o).toFixed(3)+')'),l.addColorStop(.55,H(n,(.45*o).toFixed(3))),l.addColorStop(1,H(n,0)),t.fillStyle=l,t.beginPath(),t.arc(Lt,It,a,0,r),t.fill(),t.strokeStyle='rgba(255,252,244,'+(.9*e).toFixed(3)+')',t.lineWidth=1.2+1.4*e,t.beginPath(),t.arc(Lt,It,c+1.6+8*(1-e),0,r),t.stroke(),t.restore()
}
if(At<=0)return;
const i=V(At/Gt,0,1),d=V((1-i)/.06,0,1)*V((i-.03)/.24,0,1);if(d<=.01)return;
const s=c,f=s+4.4+.35*Math.sin(7*o);t.save(),t.translate(e.x,e.y);
const h=t.createRadialGradient(0,0,.55*s,0,0,1.06*f);h.addColorStop(0,H(n,(.08*d).toFixed(3))),h.addColorStop(.78,H(n,(.28*d).toFixed(3))),h.addColorStop(.94,H(J(D,.75),(.55*d).toFixed(3))),h.addColorStop(1,H(n,0)),t.fillStyle=h,t.beginPath(),t.arc(0,0,1.06*f,0,r),t.fill(),t.strokeStyle=H(l.shade,(.2*d).toFixed(3)),t.lineWidth=6.4,t.beginPath(),t.arc(0,0,f,0,r),t.stroke(),t.strokeStyle=H(a,.92*d+.04),t.lineWidth=2.6,t.beginPath(),t.arc(0,0,f,0,r),t.stroke(),t.strokeStyle='rgba(255,252,244,'+(.95*d+.03).toFixed(3)+')',t.lineWidth=1,t.beginPath(),t.arc(0,0,f,0,r),t.stroke(),t.strokeStyle='rgba(255,255,255,'+(.9*d).toFixed(3)+')',t.lineWidth=.9,t.lineCap='round',t.beginPath(),t.arc(0,0,.74*f,-2.55,-1.65),t.stroke(),t.beginPath(),t.arc(0,0,.74*f,-1.42,-1.22),t.stroke(),t.fillStyle='rgba(255,255,255,'+(.7*d).toFixed(3)+')',t.beginPath(),t.arc(.48*-f,.56*-f,.8,0,r),t.fill(),t.restore()
}
(t,n,o)
}
function Ie(t){for(let e=0;e<ct.length;e++){const o=ct[e],a=V(o.l/o.m,0,1);if(5===o.k){const e=o.z*(.72+.28*Math.min(1,8*o.age)),a=o.age<.05?o.age/.05:1;t.globalAlpha=a,t.fillStyle='rgba(8,4,2,0.35)',t.beginPath(),t.arc(o.x+.14*e,o.y+.3*e,e+.4,0,r),t.fill(),t.fillStyle='#b4761c',t.beginPath(),t.arc(o.x,o.y,e,0,r),t.fill(),t.fillStyle=H(o.rgb,1),t.beginPath(),t.arc(o.x,o.y,.8*e,0,r),t.fill(),t.fillStyle='rgba(255,255,255,0.85)',t.beginPath(),t.arc(o.x-.3*e,o.y-.34*e,.28*e,0,r),t.fill(),t.globalAlpha=1;
continue
}
if(7===o.k){const e=Math.max(.4,o.z*(.5+.85*(1-a)));t.fillStyle=H(o.rgb,Math.min(.42,.36*a*a)),t.beginPath(),t.arc(o.x,o.y,e,0,r),t.fill(),t.fillStyle='rgba(255,255,255,'+(.1*a).toFixed(3)+')',t.beginPath(),t.arc(o.x-.25*e,o.y-.3*e,.5*e,0,r),t.fill();
continue
}
const l=Math.max(.2,o.z*(.35+.65*a));if(1===o.k){t.fillStyle=H(o.rgb,a),t.beginPath();
for(let e=0;e<8;e++){const a=e*Math.PI/4,r=e%2?.32*l:l;e?t.lineTo(o.x+Math.cos(a)*r,o.y+Math.sin(a)*r):t.moveTo(o.x+Math.cos(a)*r,o.y+Math.sin(a)*r)
}
t.closePath(),t.fill()
}
else 2===o.k?(t.fillStyle=H(o.rgb,.7*a),t.beginPath(),t.arc(o.x,o.y,l,0,r),t.fill(),t.fillStyle='rgba(255,255,255,'+(.4*a).toFixed(3)+')',t.beginPath(),t.arc(o.x-.28*l,o.y-.32*l,.3*l,0,r),t.fill()):3===o.k?(t.fillStyle=H(o.rgb,.14*a),t.beginPath(),t.arc(o.x,o.y,l,0,r),t.fill(),t.strokeStyle=H(o.rgb,.85*a),t.lineWidth=.32,t.beginPath(),t.arc(o.x,o.y,l,0,r),t.stroke(),t.fillStyle='rgba(255,255,255,'+(.8*a).toFixed(3)+')',t.beginPath(),t.arc(o.x-.32*l,o.y-.34*l,.24*l,0,r),t.fill()):(t.fillStyle=H(o.rgb,a*a),t.beginPath(),t.arc(o.x,o.y,l,0,r),t.fill())
}
}
let Ee=null;function De(t,e,o){const{w:a,ui:l,ss:n}=B,i=function(){if(null===Ee)try{Ee=!('undefined'==typeof document||!document.getElementById||!document.getElementById('hud-pot'))
}
catch(t){Ee=!1
}
return Ee
}
(),d=n.left+18*l,c=a-n.right-18*l,s=(d+c)/2,f='rgba(255,236,208,0.95)',h='rgba(255,226,192,0.8)';t.save(),'over'===e.status&&(t.globalAlpha=.45);
let g=B.hudY;if(!i){const o=n.top+10*l,a=Math.round(11*l),r=Math.round(26*l),i=Math.round(1.35*r);t.textBaseline='top',t.font='800 '+a+'px '+p,t.fillStyle=h,t.textAlign='left',t.fillText('SCORE',d,o),t.textAlign='center',t.fillText('POT',s,o),t.textAlign='right',t.fillText('TIER',c,o);
const u=o+a+5*l;t.save(),t.translate(d,u+r/2),t.scale(1+.14*bt,1+.14*bt),t.textAlign='left',t.textBaseline='middle',t.font='900 '+r+'px '+p,t.fillStyle=f,t.fillText(String(Math.round(yt)),0,0),t.restore(),t.save(),t.translate(s,u+i/2),t.scale(1+.16*pt,1+.16*pt),t.textAlign='center',t.textBaseline='middle',t.font='900 '+i+'px '+p,t.fillStyle=H(J(D,.35),xt<.5?.6:1),t.fillText(String(Math.round(xt)),0,0),t.restore(),t.textAlign='right',t.textBaseline='middle',t.font='900 '+r+'px '+p,t.fillStyle=H(J(D,.35),1),t.fillText(String(Math.max(0,Math.floor(Number(e.tier)||0))),c,u+r/2),g=u+i+8*l
}
const u=Math.max(0,Number(e.fuse)||0),b=V(u/Math.max(.001,Number(e.fuseMax)||8),0,1),m=b<=.3,S=m?[234,72,62]:!m&&b<=.55?[255,164,60]:D,y=m?.72+.28*Math.sin(14*o):1,x=Math.min(c-d,430*l),C=s-x/2,M=Math.max(14,Math.round(16*l));tt(t,C,g,x,M,M/2),t.fillStyle='rgba(255,246,230,0.92)',t.fill(),t.lineWidth=1.8,t.strokeStyle=m?H(S,.8):'rgba(48,26,10,0.55)',t.stroke(),t.save(),tt(t,C,g,x,M,M/2),t.clip(),t.fillStyle='rgba(80,44,18,0.16)',tt(t,C+2,g+1.2,x-4,.34*M,.17*M),t.fill(),t.restore();
const k=x*b;if(k>.5*M){t.save(),tt(t,C,g,x,M,M/2),t.clip();
const e=m?1.2*Math.sin(47*o)*l:0,a=t.createLinearGradient(C,0,C+x,0);a.addColorStop(V(b-.45,0,1),H(S,.72)),a.addColorStop(b,H(J(S,.22),1)),t.globalAlpha=y,t.fillStyle=a,tt(t,C+e,g,Math.max(M,k),M,M/2),t.fill(),t.globalAlpha=1,t.fillStyle='rgba(255,255,255,0.5)',tt(t,C+e+3*l,g+2*l,Math.max(0,k-6*l),.28*M,.14*M),t.fill(),t.restore(),t.fillStyle='rgba(255,255,255,0.92)',t.beginPath(),t.arc(C+k,g+M/2,M*(.42+.16*mt),0,r),t.fill(),t.fillStyle=H(S,.95*y),t.beginPath(),t.arc(C+k,g+M/2,Math.max(2,.27*M),0,r),t.fill()
}
const v=Math.max(11,Math.round(11.5*l)),P=g+M+7*l+v/2;t.textAlign='left',t.textBaseline='middle',t.font='900 '+v+'px '+p,t.fillStyle=m?H([255,132,110],.78+.22*y):h,t.fillText('FUSE',C,P),t.textAlign='right',t.font='900 '+Math.round(1.1*v)+'px '+p,t.fillStyle=m?H([255,150,124],.88+.12*y):f,t.fillText(u.toFixed(1)+'s',C+x,P),t.restore()
}
function ze(t,e,a,l,i){const{w:c,h:h,dpr:g,cx:u,cy:p,s:m}=B;o.setTransform(g,0,0,g,0,0),o.globalAlpha=1,o.globalCompositeOperation='source-over',o.shadowBlur=0,o.shadowColor='transparent',E?o.drawImage(E,0,0,c,h):(o.fillStyle='#2f180b',o.fillRect(0,0,c,h));
let S=0,y=0;if(gt>0){const t=1-ht/gt,e=ft*t*t,o=Math.random()*r;S=Math.cos(o)*e,y=Math.sin(o)*e
}
const x=String(t.status||''),C=Number(t.fuseMax)>0?V((Number(t.fuse)||0)/Number(t.fuseMax),0,1):1;if(o.save(),o.translate(u+S,p+y),o.scale(m,m),qt&&'over'===x?function(t,e,o){we(e),Te(t,o),Re(t)
}
(o,e,a):(Se(o),function(t,e){t.save(),t.beginPath(),t.arc(0,0,98.6,0,r),t.clip();
for(let e=Et.length-1;e>=0;e--){const o=Et[e];if(!o.set)continue;
const a=Me(e),l=b*(.95+7*e%5/4*.1);ke(t,a.x,a.y,o.rot,l,1)
}
t.restore();
for(let o=Dt.length-1;o>=0;o--){const a=Dt[o];if(a.age+=e,a.age<a.dl)continue;
const l=V((a.age-a.dl)/a.dur,0,1),r=l*l*(3-2*l),n=(a.sx+a.tx)/2,i=Math.min(a.sy,a.ty)-16,d=1-r,c=d*d*a.sx+2*d*r*n+r*r*a.tx,s=d*d*a.sy+2*d*r*i+r*r*a.ty;l>=1?(Et[a.slot]&&(Et[a.slot].set=!0),fe(a.tx,a.ty,2,4,16,.12,.24,.8,1.4,[255,236,170],.9,1),pt=Math.max(pt,.8),Dt.splice(o,1)):ke(t,c,s,9*a.age,b*(1+.25*Math.sin(Math.PI*l)),.96)
}
}
(o,e),me(o),function(t,e){if(!e||!e.length)return;
const o=s.kind;for(let a=0;a<e.length;a++){const l=e[a];if(!l)continue;
let r=V(Number.isFinite(l.gapStart)?l.gapStart:0,0,n),i=V(Number.isFinite(l.gapEnd)?l.gapEnd:n,0,n);if(i<r){const t=r;r=i,i=t
}
const c=Number(l.angle)||0;i-r>.6&&(oe(t,c,r-d,i+d),t.save(),t.rotate(c),be(t,o,r,i),t.restore())
}
}
(o,t.hazards),function(t,e,o,a){const l=e.coins;if(!l||!l.length)return;
const n=Qt.coin&&Qt.coin.cv?Qt.coin.cv:null,i=R.m;for(let e=0;e<l.length;e++){const d=l[e];if(!d||!Number.isFinite(d.x)||!Number.isFinite(d.y))continue;
const c=o-(Number(d.born)||0),s=4-c;if(c<-.05||s<=-.05)continue;
let h=1,g=1;if(c<.22){const t=V(c/.22,0,1);h=.6+.4*X(t),g=Math.min(1,1.8*t)
}

R10JS06

