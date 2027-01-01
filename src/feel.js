R11E01

R11E02

R11E03

R11E04

R11E05

R11E06

R11E07

R11E08

R11E09

R11E10

R11E11

R11E12

R11E13

R11E14

R11E15

const o=zt.t,a=O(o/.42,0,1);zt.tip=1-Math.pow(1-a,3);
const l=.24*zt.tip,r=function(){if(!A)return 110;
if(A.h>.95*A.w){const t=(.4*A.h-12-A.oy-A.cy)/A.s;if(t>-96&&t<100)return t
}
return O((A.h-10*A.ui-A.oy-A.cy)/A.s-4,104,116)
}
(),n=A?(.5*A.w-10*A.ui-A.ox)/A.s:140;for(let e=0;e<zt.coins.length;e++){const a=zt.coins[e];if(!a.rest)if(a.on)a.vy+=460*t,a.x+=a.vx*t,a.y+=a.vy*t,a.rot+=a.vr*t,a.x>n-5&&(a.x=n-5,a.vx=.4*-Math.abs(a.vx),a.vr*=.6),a.x<5-n&&(a.x=5-n,a.vx=.4*Math.abs(a.vx),a.vr*=.6),a.y>r&&(a.y=r,Math.abs(a.vy)>26?(a.vy=.42*-a.vy,a.vx*=.72,a.vr=.12*a.vx+V(-3,3)):(a.vy=0,a.vx*=Math.max(0,1-5.5*t),a.vr*=Math.max(0,1-6*t),Math.abs(a.vx)<2.2&&(a.vx=0,a.rest=!0)));
else if(o>=a.rel){a.on=!0;
const t=ve(l);a.x=t.x+V(-5,5),a.y=t.y+V(-5,5),a.vx=V(-95,60),a.vy=V(-150,-30),a.vr=V(-9,9)
}
}
o>4.2&&(zt.done=!0)
}
function Te(t,e){const o=.24*zt.tip,a=y;t.save(),t.translate(a.x,a.y),t.rotate(o),t.translate(-a.x,-a.y),me(t),ye(t),Ce(t),xe(t,e,1,!!zt.wasFuse,0),t.restore(),Se(t)
}
function Re(t){for(let e=0;e<zt.coins.length;e++){const o=zt.coins[e];o.on&&ke(t,o.x,o.y,o.rot,b*o.z,1)
}
Ie(t)
}
function We(){if(Jt=!1,Ut)try{Ut.style.display='none'
}
catch(t){}
}
function Ge(){try{const t='undefined'!=typeof document&&document.getElementById?document.getElementById('screen-end'):null;return!(!t||!1!==t.hidden||!t.getBoundingClientRect)
}
catch(t){return!1
}
}
function Ae(){if(jt=0,zt&&!zt.done&&_t){if(Ge())return Ht=!0,function(){if(Ut||function(){if(!Ut&&'undefined'!=typeof document&&document.createElement&&document.body)try{Ut=document.createElement('canvas'),Ut.id='greed-spill',Ut.style.cssText='position:fixed;inset:0;width:100%;height:100%;display:none;pointer-events:none;z-index:25',(document.getElementById&&document.getElementById('app')||document.body).appendChild(Ut),Yt=Ut.getContext('2d')
}
catch(t){Ut=null,Yt=null
}
}
(),!Ut||!Yt||!A)return;
const t=Math.max(1,Math.round(A.w*A.dpr)),e=Math.max(1,Math.round(A.h*A.dpr));Ut.width!==t&&(Ut.width=t),Ut.height!==e&&(Ut.height=e);
try{Ut.style.display='block'
}
catch(t){}
Jt=!0
}
(),void('function'!=typeof requestAnimationFrame||qt||(Vt=0,qt=requestAnimationFrame(Le)));
if(Ot++,Ot<24&&'function'==typeof setTimeout)try{jt=setTimeout(Ae,80)
}
catch(t){jt=0
}
}
else Ht=!1
}
function Le(t){if(qt=0,!(zt&&_t&&A&&Ge()))return void Fe();
const e=Number.isFinite(t)?t:0,o=Vt?O((e-Vt)/1e3,0,.05):.016;Vt=e,zt.done||(rt+=o,function(t,e){if(!(Yt&&Jt&&A&&zt&&I))return;
const{w:o,h:a,dpr:l,cx:r,cy:n,s:i}=A;Yt.setTransform(l,0,0,l,0,0),Yt.globalAlpha=1,Yt.globalCompositeOperation='source-over',Yt.shadowBlur=0,Yt.clearRect(0,0,o,a),Yt.drawImage(I,0,0,o,a),Yt.save(),Yt.translate(r,n),Yt.scale(i,i),we(t),Te(Yt,e),Re(Yt),Yt.restore()
}
(o,rt)),'function'==typeof requestAnimationFrame?qt=requestAnimationFrame(Le):Fe()
}
function Fe(){if(qt&&'function'==typeof cancelAnimationFrame)try{cancelAnimationFrame(qt)
}
catch(t){}
if(qt=0,Ht=!1,jt){try{clearTimeout(jt)
}
catch(t){}
jt=0
}
We()
}
function Ne(t){let e=Number(t.dir&&t.dir.x),o=Number(t.dir&&t.dir.y);if(!Number.isFinite(e)||!Number.isFinite(o)||0===e&&0===o){const a=Number(t.angle);Number.isFinite(a)&&0!==a?(e=Math.cos(a),o=Math.sin(a)):(e=1,o=0)
}
const a=Math.hypot(e,o)||1;return{x:e/a,y:o/a}
}
function Be(t,e,o,a){const n=e.player;if(!n||!Number.isFinite(n.x)||!Number.isFinite(n.y))return;
const d=Ne(n),s=Math.atan2(d.y,d.x);null===Ct&&(Ct=s,kt=!1);
let f=s-Ct;for(;f>Math.PI;)f-=r;
for(;f<-Math.PI;)f+=r;
Ct+=f*Math.min(1,20*a);
let h=0;if(kt&&'playing'===e.status){const t=O(d.x*xt+d.y*Mt,-1,1);h=Math.abs(Math.atan2(xt*d.y-Mt*d.x,t));
const e=Math.hypot(Number(n.x)||0,Number(n.y)||0);t<.25&&e>93&&vt<.2&&(vt=1)
}
xt=d.x,Mt=d.y,kt=!0,h/=Math.max(.02,9*a),Pt=Math.max(O(h,0,1),Math.max(0,Pt-5*a)),vt=Math.max(0,vt-4.4*a);
const g=vt*Math.cos(15*(1-vt)),p='ready'===e.status?2.2:1,u=(.045*Math.sin(5.2*o)+.025*Math.sin(3.3*o+1))*p*(.35+.65*O(i.chew,0,1)),b=i.flag,S=ge(o),m=i.d,y=2===b,C=c*(Kt.dotSc||1),x=O(1-.2*Pt-.36*g+.5*u,.55,1.5),M=O(1+.24*Pt+.32*g-.45*u,.55,1.5),k=(l.shade,1===b?q:j),P=2.35*C*(1+.06*Math.sin(6.5*o))*(p>1?1.08:1);if(k&&(t.globalAlpha=y?.28:.5,t.drawImage(k,n.x-P,n.y-P,2*P,2*P),t.globalAlpha=1),'playing'!==e.status||y)'playing'!==e.status&&(Rt.length=0);
else{const e=Rt.length?Rt[Rt.length-1]:null;for((!e||Math.hypot(n.x-e.x,n.y-e.y)>.55)&&(Rt.push({x:n.x,y:n.y}),Rt.length>10&&Rt.shift());Rt.length>1&&Math.hypot(n.x-Rt[0].x,n.y-Rt[0].y)>2.6*C;)Rt.shift();
for(let e=0;e<Rt.length;e++){const o=Rt[e],a=(e+1)/Rt.length;t.globalAlpha=.2*Math.pow(a,1.5),t.fillStyle=_(U(S,i.l,.35),1),t.beginPath(),t.arc(o.x,o.y,C*(.4+.5*a),0,r),t.fill()
}
t.globalAlpha=1
}
t.fillStyle='rgba(6,3,1,0.42)',t.save(),t.translate(n.x+.1*C,n.y+.42*C),t.scale(1,.5),t.beginPath(),t.arc(0,0,1*C,0,r),t.fill(),t.restore(),t.save(),y&&(t.globalAlpha=.84),t.translate(n.x,n.y),t.rotate(Ct),t.scale(x,M);

R11E17

R11E18

R11E19

R11E20
