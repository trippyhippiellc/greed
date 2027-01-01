R9JS01

R9JS02

R9JS03

R9JS04

R9JS05

R9JS06

for(let a=0;a<3;a++){const l=(e*(.62+.14*a)+.37*a)%1,n=1.4*C+2.6*Math.sin(5*e+2.1*a)*l+l*l*2.6,i=o-l*(12+4*a),d=1+2.5*l,c=Math.min(.4,g*l*(1-l)*1.9);
c<=.008||(t.fillStyle='rgba(216,206,194,'+c.toFixed(3)+')',t.beginPath(),t.arc(n,i,d,0,r),t.fill())
}
}
t.restore()
}
function ke(t){t=Math.max(0,Math.min(63,Math.floor(t)));
let e=0;
for(;e<S.length-1&&t>=m[e+1];)e++;
const o=t-m[e],a=S[e],l=tt(7919*t+101),r=86-6.35*e;
let n=0;
return n=a%2==0?9.8*(o%2?-(.5+Math.floor(o/2)):.5+Math.floor(o/2)):0===o?0:9.8*(o%2?-1:1)*Math.ceil(o/2),{x:n+1*(l()-.5),y:r+.8*(l()-.5)}
}
function Pe(t,e,o,a,l,n){if(!(l>.2))return;
const i=Kt.gold;
if(t.save(),t.globalAlpha=n,t.fillStyle='rgba(8,4,2,0.42)',t.save(),t.translate(e+.16*l,o+.32*l),t.scale(1,.5),t.beginPath(),t.arc(0,0,1.02*l,0,r),t.fill(),t.restore(),t.translate(e,o),t.rotate(a),i){const e=1.1905;
t.drawImage(i.cv,-l*e,-l*e,l*e*2,l*e*2)
}else t.fillStyle='#e0a232',t.beginPath(),t.arc(0,0,l,0,r),t.fill(),t.lineWidth=Math.max(.5,.16*l),t.strokeStyle='rgba(74,40,8,0.9)',t.beginPath(),t.arc(0,0,l-.06*l,0,r),t.stroke(),t.fillStyle='rgba(255,255,255,0.4)',t.beginPath(),t.arc(-.3*l,-.34*l,.22*l,0,r),t.fill();
t.restore()
}
function ve(t,e){if(zt)return;
const o=[];
for(let t=0;t<Lt.length;t++){const e=ke(t);
o.push({x:e.x,y:e.y,vx:0,vy:0,rot:V(-1,1),vr:0,rel:.1+V(0,.42),on:!1,rest:!1,z:V(.88,1.06)})
}
if(zt={t:0,coins:o,wasFuse:!!t,tip:0,done:!1},Lt.length=0,Et.length=0,Ot=0,Ge(),!jt&&'function'==typeof setTimeout&&'undefined'!=typeof document)try{jt=setTimeout(Ie,230)
}catch(t){jt=0
}
}
function we(t){const e=y,o=-e.x,a=-92-e.y,l=Math.cos(t),r=Math.sin(t);
return{x:e.x+o*l-a*r,y:e.y+o*r+a*l}
}
function Te(t,e){if(!zt)return;
zt.t+=t;
const o=zt.t,a=O(o/.42,0,1);
zt.tip=1-Math.pow(1-a,3);
const l=.24*zt.tip,r=function(){if(!I)return 110;
if(I.h>.95*I.w){const t=(.4*I.h-12-I.oy-I.cy)/I.s;
if(t>-96&&t<100)return t
}
return O((I.h-10*I.ui-I.oy-I.cy)/I.s-4,104,116)
}(),n=I?(.5*I.w-10*I.ui-I.ox)/I.s:140;
for(let e=0;e<zt.coins.length;e++){const a=zt.coins[e];
if(!a.rest)if(a.on)a.vy+=460*t,a.x+=a.vx*t,a.y+=a.vy*t,a.rot+=a.vr*t,a.x>n-5&&(a.x=n-5,a.vx=.4*-Math.abs(a.vx),a.vr*=.6),a.x<5-n&&(a.x=5-n,a.vx=.4*Math.abs(a.vx),a.vr*=.6),a.y>r&&(a.y=r,Math.abs(a.vy)>26?(a.vy=.42*-a.vy,a.vx*=.72,a.vr=.12*a.vx+V(-3,3)):(a.vy=0,a.vx*=Math.max(0,1-5.5*t),a.vr*=Math.max(0,1-6*t),Math.abs(a.vx)<2.2&&(a.vx=0,a.rest=!0)));else if(o>=a.rel){a.on=!0;
const t=we(l);
a.x=t.x+V(-5,5),a.y=t.y+V(-5,5),a.vx=V(-95,60),a.vy=V(-150,-30),a.vr=V(-9,9)
}
}
o>4.2&&(zt.done=!0)
}
function Re(t,e){const o=.24*zt.tip,a=y;
t.save(),t.translate(a.x,a.y),t.rotate(o),t.translate(-a.x,-a.y),ye(t),Ce(t),xe(t),Me(t,e,1,!!zt.wasFuse,0),t.restore(),me(t)
}
function We(t){for(let e=0;e<zt.coins.length;e++){const o=zt.coins[e];
o.on&&Pe(t,o.x,o.y,o.rot,b*o.z,1)
}
Ee(t)
}
function Ge(){if(Jt=!1,Ut)try{Ut.style.display='none'
}catch(t){}
}
function Ae(){try{const t='undefined'!=typeof document&&document.getElementById?document.getElementById('screen-end'):null;
return!(!t||!1!==t.hidden||!t.getBoundingClientRect)
}catch(t){return!1
}
}
function Ie(){if(jt=0,zt&&!zt.done&&_t){if(Ae())return Ht=!0,function(){if(Ut||function(){if(!Ut&&'undefined'!=typeof document&&document.createElement&&document.body)try{Ut=document.createElement('canvas'),Ut.id='greed-spill',Ut.style.cssText='position:fixed;inset:0;width:100%;height:100%;display:none;pointer-events:none;z-index:25',(document.getElementById&&document.getElementById('app')||document.body).appendChild(Ut),Yt=Ut.getContext('2d')
}catch(t){Ut=null,Yt=null
}
}(),!Ut||!Yt||!I)return;
const t=Math.max(1,Math.round(I.w*I.dpr)),e=Math.max(1,Math.round(I.h*I.dpr));
Ut.width!==t&&(Ut.width=t),Ut.height!==e&&(Ut.height=e);
try{Ut.style.display='block'
}catch(t){}
Jt=!0
}(),void('function'!=typeof requestAnimationFrame||qt||(Vt=0,qt=requestAnimationFrame(Be)));
if(Ot++,Ot<24&&'function'==typeof setTimeout)try{jt=setTimeout(Ie,80)
}catch(t){jt=0
}
}else Ht=!1
}
function Be(t){if(qt=0,!(zt&&_t&&I&&Ae()))return void Fe();
const e=Number.isFinite(t)?t:0,o=Vt?O((e-Vt)/1e3,0,.05):.016;
Vt=e,zt.done||(rt+=o,function(t,e){if(!(Yt&&Jt&&I&&zt&&L))return;
const{w:o,h:a,dpr:l,cx:r,cy:n,s:i}=I;
Yt.setTransform(l,0,0,l,0,0),Yt.globalAlpha=1,Yt.globalCompositeOperation='source-over',Yt.shadowBlur=0,Yt.clearRect(0,0,o,a),Yt.drawImage(L,0,0,o,a),Yt.save(),Yt.translate(r,n),Yt.scale(i,i),Te(t),Re(Yt,e),We(Yt),Yt.restore()
}(o,rt)),'function'==typeof requestAnimationFrame?qt=requestAnimationFrame(Be):Fe()
}
function Fe(){if(qt&&'function'==typeof cancelAnimationFrame)try{cancelAnimationFrame(qt)
}catch(t){}
if(qt=0,Ht=!1,jt){try{clearTimeout(jt)
}catch(t){}
jt=0
}
Ge()
}
function Ne(t){let e=Number(t.dir&&t.dir.x),o=Number(t.dir&&t.dir.y);
if(!Number.isFinite(e)||!Number.isFinite(o)||0===e&&0===o){const a=Number(t.angle);
Number.isFinite(a)&&0!==a?(e=Math.cos(a),o=Math.sin(a)):(e=1,o=0)
}
const a=Math.hypot(e,o)||1;
return{x:e/a,y:o/a}
}
function Le(t,e,o,a){const n=e.player;
if(!n||!Number.isFinite(n.x)||!Number.isFinite(n.y))return;
const d=Ne(n),s=Math.atan2(d.y,d.x);
null===Ct&&(Ct=s,kt=!1);
let f=s-Ct;
for(;f>Math.PI;)f-=r;
for(;f<-Math.PI;)f+=r;
Ct+=f*Math.min(1,20*a);
let h=0;
if(kt&&'playing'===e.status){const t=O(d.x*xt+d.y*Mt,-1,1);
h=Math.abs(Math.atan2(xt*d.y-Mt*d.x,t));
const e=Math.hypot(Number(n.x)||0,Number(n.y)||0);
t<.25&&e>93&&vt<.2&&(vt=1)
}
xt=d.x,Mt=d.y,kt=!0,h/=Math.max(.02,9*a),Pt=Math.max(O(h,0,1),Math.max(0,Pt-5*a)),vt=Math.max(0,vt-4.4*a);
const g=vt*Math.cos(15*(1-vt)),u='ready'===e.status?2.2:1,p=(.045*Math.sin(5.2*o)+.025*Math.sin(3.3*o+1))*u*(.35+.65*O(i.chew,0,1)),b=i.flag,S=ge(o),m=i.d,y=2===b,C=c*(Kt.dotSc||1),x=O(1-.2*Pt-.36*g+.5*p,.55,1.5),M=O(1+.24*Pt+.32*g-.45*p,.55,1.5),k=(l.shade,1===b?q:j),P=2.35*C*(1+.06*Math.sin(6.5*o))*(u>1?1.08:1);
if(k&&(t.globalAlpha=y?.28:.5,t.drawImage(k,n.x-P,n.y-P,2*P,2*P),t.globalAlpha=1),'playing'!==e.status||y)'playing'!==e.status&&(Rt.length=0);else{const e=Rt.length?Rt[Rt.length-1]:null;
for((!e||Math.hypot(n.x-e.x,n.y-e.y)>.55)&&(Rt.push({x:n.x,y:n.y}),Rt.length>10&&Rt.shift());Rt.length>1&&Math.hypot(n.x-Rt[0].x,n.y-Rt[0].y)>2.6*C;)Rt.shift();
for(let e=0;e<Rt.length;e++){const o=Rt[e],a=(e+1)/Rt.length;
t.globalAlpha=.2*Math.pow(a,1.5),t.fillStyle=_(U(S,i.l,.35),1),t.beginPath(),t.arc(o.x,o.y,C*(.4+.5*a),0,r),t.fill()
}
t.globalAlpha=1
}
t.fillStyle='rgba(6,3,1,0.42)',t.save(),t.translate(n.x+.1*C,n.y+.42*C),t.scale(1,.5),t.beginPath(),t.arc(0,0,1*C,0,r),t.fill(),t.restore(),t.save(),y&&(t.globalAlpha=.84),t.translate(n.x,n.y),t.rotate(Ct),t.scale(x,M);
let v=Kt.gummy;
if(1===b&&Kt.rainbows&&Kt.rainbows.length&&(v=Kt.rainbows[Math.floor((.14*o%1+1)%1*Kt.rainbows.length)%Kt.rainbows.length]),v){const e=v.box*(Kt.dotSc||1);
t.drawImage(v.cv,-e,-e,2*e,2*e)
}else{t.fillStyle=_(U(m,[28,14,8],.12),.96),t.beginPath(),t.arc(0,0,C+1.25,0,r),t.fill(),t.lineWidth=.5,t.strokeStyle='rgba(18,9,4,0.6)',t.beginPath(),t.arc(0,0,C+1.5,0,r),t.stroke();
const e=t.createRadialGradient(.34*-C,.4*-C,.04*C,0,0,1.06*C);
e.addColorStop(0,'#ffffff'),e.addColorStop(.14,_(U(S,i.l,.8),1)),e.addColorStop(.46,_(U(S,i.l,.18),1)),e.addColorStop(.8,_(S,1)),e.addColorStop(.93,_(m,1)),e.addColorStop(1,_(H(m,.8),1)),t.fillStyle=e,t.beginPath(),t.arc(0,0,C,0,r),t.fill()
}
const w=.02*-C,T=.44*C,R=.4*C,W=.43*C;
for(let e=-1;e<=1;e+=2)t.fillStyle='rgba(34,16,10,0.97)',t.save(),t.translate(w,e*T),t.scale(1,W/R),t.beginPath(),t.arc(0,0,R,0,r),t.fill(),t.restore(),t.fillStyle='rgba(255,255,255,0.97)',t.beginPath(),t.arc(w-.3*R,e*T-.34*W,.46*R,0,r),t.fill(),t.fillStyle='rgba(255,255,255,0.74)',t.beginPath(),t.arc(w+.36*R,e*T+.32*W,.2*R,0,r),t.fill();
const G=O(.16+.84*wt+.22*Tt,0,1.18),A=.68*C,I=C*(.15+.09*G),B=C*(.055+.33*G);
t.save(),t.translate(A,0),t.fillStyle='rgba(30,12,8,0.97)',t.save(),t.scale(1,B/I),t.beginPath(),t.arc(0,0,I,0,r),t.restore(),t.fill(),G>.42&&(t.fillStyle='rgba(224,86,106,0.92)',t.save(),t.translate(.1,.42*B),t.scale(1,.62),t.beginPath(),t.arc(0,0,.62*I,0,r),t.restore(),t.fill(),t.strokeStyle=_(Y(i.l,.4),.5),t.lineWidth=.45,t.lineCap='round',t.beginPath(),t.arc(0,0,I,.5,1.3),t.stroke()),t.restore(),t.restore(),function(t,e,o){const a=Y(E,.55),n=Y(E,.82);
if(Bt>0){const e=O(Bt/.24,0,1),o=e*e,a=c+2.5+15*(1-e);
t.save();
const l=t.createRadialGradient(Ft,Nt,0,Ft,Nt,a);
l.addColorStop(0,'rgba(255,252,244,'+(.8*o).toFixed(3)+')'),l.addColorStop(.55,_(n,(.45*o).toFixed(3))),l.addColorStop(1,_(n,0)),t.fillStyle=l,t.beginPath(),t.arc(Ft,Nt,a,0,r),t.fill(),t.strokeStyle='rgba(255,252,244,'+(.9*e).toFixed(3)+')',t.lineWidth=1.2+1.4*e,t.beginPath(),t.arc(Ft,Nt,c+1.6+8*(1-e),0,r),t.stroke(),t.restore()
}
if(Wt<=0)return;
const i=O(Wt/Gt,0,1),d=O((1-i)/.06,0,1)*O((i-.03)/.24,0,1);
if(d<=.01)return;
const s=c,f=s+4.4+.35*Math.sin(7*o);
t.save(),t.translate(e.x,e.y);
const h=t.createRadialGradient(0,0,.55*s,0,0,1.06*f);
h.addColorStop(0,_(n,(.08*d).toFixed(3))),h.addColorStop(.78,_(n,(.28*d).toFixed(3))),h.addColorStop(.94,_(Y(E,.75),(.55*d).toFixed(3))),h.addColorStop(1,_(n,0)),t.fillStyle=h,t.beginPath(),t.arc(0,0,1.06*f,0,r),t.fill(),t.strokeStyle=_(l.shade,(.2*d).toFixed(3)),t.lineWidth=6.4,t.beginPath(),t.arc(0,0,f,0,r),t.stroke(),t.strokeStyle=_(a,.92*d+.04),t.lineWidth=2.6,t.beginPath(),t.arc(0,0,f,0,r),t.stroke(),t.strokeStyle='rgba(255,252,244,'+(.95*d+.03).toFixed(3)+')',t.lineWidth=1,t.beginPath(),t.arc(0,0,f,0,r),t.stroke(),t.strokeStyle='rgba(255,255,255,'+(.9*d).toFixed(3)+')',t.lineWidth=.9,t.lineCap='round',t.beginPath(),t.arc(0,0,.74*f,-2.55,-1.65),t.stroke(),t.beginPath(),t.arc(0,0,.74*f,-1.42,-1.22),t.stroke(),t.fillStyle='rgba(255,255,255,'+(.7*d).toFixed(3)+')',t.beginPath(),t.arc(.48*-f,.56*-f,.8,0,r),t.fill(),t.restore()
}(t,n,o)
}
function Ee(t){for(let e=0;e<dt.length;e++){const o=dt[e],a=O(o.l/o.m,0,1);
if(5===o.k){const e=o.z*(.72+.28*Math.min(1,8*o.age)),a=o.age<.05?o.age/.05:1;
t.globalAlpha=a,t.fillStyle='rgba(8,4,2,0.35)',t.beginPath(),t.arc(o.x+.14*e,o.y+.3*e,e+.4,0,r),t.fill(),t.fillStyle='#b4761c',t.beginPath(),t.arc(o.x,o.y,e,0,r),t.fill(),t.fillStyle=_(o.rgb,1),t.beginPath(),t.arc(o.x,o.y,.8*e,0,r),t.fill(),t.fillStyle='rgba(255,255,255,0.85)',t.beginPath(),t.arc(o.x-.3*e,o.y-.34*e,.28*e,0,r),t.fill(),t.globalAlpha=1;

R9JS08

R9JS09