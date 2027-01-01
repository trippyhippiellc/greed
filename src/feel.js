R13E01

R13E02

R13E03

R13E04

R13E05

R13E06

R13E07

R13E08

R13E09

R13E10

R13E11

R13E12

function Ce(t){Kt.rim&&t.drawImage(Kt.rim.cv,52,-135,34,34)
}
function xe(t,e,o,a,n){const i=l;if(a){t.save();
const o=t.createLinearGradient(0,-132.6,0,-159.8);o.addColorStop(0,'rgba(232,224,214,0.75)'),o.addColorStop(.55,'rgba(214,206,196,0.4)'),o.addColorStop(1,'rgba(210,202,192,0)'),t.strokeStyle=o,t.lineWidth=1.15,t.lineCap='round',t.beginPath();
for(let o=0;o<=16;o++){const a=o/16,l=-132.6-27*a,r=66.3+Math.sin(1.6*e+5*a-.4)*(.35+2.9*a)+.7*a*Math.sin(2.7*e-2.2*a);o?t.lineTo(r,l):t.moveTo(r,l)
}
return t.stroke(),t.fillStyle='rgba(255,120,36,'+(.34+.2*Math.sin(5*e)).toFixed(3)+')',t.beginPath(),t.arc(66.3,-132.2,.85,0,r),t.fill(),t.fillStyle='rgba(120,104,92,0.5)',t.beginPath(),t.arc(66.3,-132.6,.55,0,r),t.fill(),void t.restore()
}
const d=i.flame||{top:[255,182,69],topD:[224,96,26],mid:[255,138,42],midD:[204,72,20],deep:[244,89,28],deepD:[172,42,18],inn:[255,232,140],innD:[255,170,74]},c=i.flame?U(i.glow,[255,255,255],.25):[255,176,86],f=i.flame?i.glow:[255,150,60],s=66.3,h=-132.6,g=O(o,0,1),u=O(1-g,0,1),p=O(n>0?1-n/2:(.25-g)/.25,0,1),b=(.3+.7*Math.pow(g,.8))*(1-.16*p),S=.42+.58*g,m=O((.34-g)/.34,0,1),y=.5+.5*Math.sin(12.7*e+1.4*Math.sin(5.3*e)),C=.5+.5*Math.sin(29*e+2.4*Math.sin(7.1*e)),x=11.2*b*(.86+.14*y)*(1-.38*p*C*C),M=(.14*Math.sin(6.4*e)+.36*m*Math.sin(14.7*e)+p*(.6*Math.sin(22.3*e)+.4*Math.sin(33.1*e+1.3)))*b,k=3.3*b*(.92+.08*y)*(1-.22*p*C);if(Kt.halo){const e=15*b+7;t.save(),t.globalAlpha=O(.26+.42*g+.06*y,0,.9),t.drawImage(Kt.halo,s-e,h-.42*x-e,2*e,2*e),t.restore()
}
const v=t.createRadialGradient(s,h-.42*x,0,s,h-.42*x,19*b+4);v.addColorStop(0,_(c,.08+.18*g+.05*y*g)),v.addColorStop(.5,_(f,.04+.08*g)),v.addColorStop(1,_(f,0)),t.fillStyle=v,t.beginPath(),t.arc(s,h-.42*x,19*b+4,0,r),t.fill(),t.save(),t.translate(s,h),t.fillStyle='rgba(130,180,255,'+(.2+.35*S).toFixed(3)+')',t.save(),t.scale(1,.6),t.beginPath(),t.arc(0,-.9,.52*k,0,r),t.fill(),t.restore();
const P=5.2*M,w=-x;t.beginPath(),t.moveTo(P,w),t.bezierCurveTo(.95*k+2.2*M,.6*-x,1.12*k,.26*-x,.52*k,.07*-x),t.quadraticCurveTo(0,1.6,.52*-k,.07*-x),t.bezierCurveTo(1.12*-k,.26*-x,.95*-k+2.2*M,.6*-x,P,w),t.closePath();
const T=t.createLinearGradient(0,0,0,w);if(T.addColorStop(0,_(U(d.top,d.topD,u),S)),T.addColorStop(.55,_(U(d.mid,d.midD,u),S)),T.addColorStop(1,_(U(d.deep,d.deepD,u),S)),t.fillStyle=T,t.fill(),t.beginPath(),t.moveTo(.5*P,.56*w),t.bezierCurveTo(.55*k,.34*-x,.62*k,.16*-x,.3*k,.05*-x),t.quadraticCurveTo(0,1,.3*-k,.05*-x),t.bezierCurveTo(.62*-k,.16*-x,.55*-k,.34*-x,.5*P,.56*w),t.closePath(),t.fillStyle=_(U(d.inn,d.innD,u),.96*(.5+.5*g)),t.fill(),t.fillStyle=_(i.flame?U([255,252,236],d.top,.35):[255,250,220],.32+.58*g),t.save(),t.scale(1,.8),t.beginPath(),t.arc(0,.16*-x,.28*k,0,r),t.fill(),t.restore(),t.fillStyle='rgba(255,255,246,'+(.3+.5*g).toFixed(3)+')',t.save(),t.scale(1,.9),t.beginPath(),t.arc(-.06*k,.28*-x,.13*k,0,r),t.fill(),t.restore(),p>.01){const o=-x-2;for(let a=0;a<3;a++){const l=(e*(.62+.14*a)+.37*a)%1,n=1.4*M+2.6*Math.sin(5*e+2.1*a)*l+l*l*2.6,i=o-l*(12+4*a),d=1+2.5*l,c=Math.min(.4,p*l*(1-l)*1.9);c<=.008||(t.fillStyle='rgba(216,206,194,'+c.toFixed(3)+')',t.beginPath(),t.arc(n,i,d,0,r),t.fill())
}
}
t.restore()
}
function Me(t){t=Math.max(0,Math.min(63,Math.floor(t)));
let e=0;for(;e<S.length-1&&t>=m[e+1];)e++;
const o=t-m[e],a=S[e],l=tt(7919*t+101),r=86-6.35*e;let n=0;return n=a%2==0?9.8*(o%2?-(.5+Math.floor(o/2)):.5+Math.floor(o/2)):0===o?0:9.8*(o%2?-1:1)*Math.ceil(o/2),{x:n+1*(l()-.5),y:r+.8*(l()-.5)}
}
function ke(t,e,o,a,l,n){if(!(l>.2))return;
const i=Kt.gold;if(t.save(),t.globalAlpha=n,t.fillStyle='rgba(8,4,2,0.42)',t.save(),t.translate(e+.16*l,o+.32*l),t.scale(1,.5),t.beginPath(),t.arc(0,0,1.02*l,0,r),t.fill(),t.restore(),t.translate(e,o),t.rotate(a),i){const e=1.1905;t.drawImage(i.cv,-l*e,-l*e,l*e*2,l*e*2)
}
else t.fillStyle='#e0a232',t.beginPath(),t.arc(0,0,l,0,r),t.fill(),t.lineWidth=Math.max(.5,.16*l),t.strokeStyle='rgba(74,40,8,0.9)',t.beginPath(),t.arc(0,0,l-.06*l,0,r),t.stroke(),t.fillStyle='rgba(255,255,255,0.4)',t.beginPath(),t.arc(-.3*l,-.34*l,.22*l,0,r),t.fill();
t.restore()
}
function ve(t,e){if(zt)return;
const o=[];for(let t=0;t<It.length;t++){const e=Me(t);o.push({x:e.x,y:e.y,vx:0,vy:0,rot:V(-1,1),vr:0,rel:.1+V(0,.42),on:!1,rest:!1,z:V(.88,1.06)})
}
if(zt={t:0,coins:o,wasFuse:!!t,tip:0,done:!1},It.length=0,Et.length=0,Ot=0,We(),!jt&&'function'==typeof setTimeout&&'undefined'!=typeof document)try{jt=setTimeout(Ae,230)
}
catch(t){jt=0
}
}
function Pe(t){const e=y,o=-e.x,a=-92-e.y,l=Math.cos(t),r=Math.sin(t);return{x:e.x+o*l-a*r,y:e.y+o*r+a*l}
}
function we(t,e){if(!zt)return;
zt.t+=t;
const o=zt.t,a=O(o/.42,0,1);zt.tip=1-Math.pow(1-a,3);
const l=.24*zt.tip,r=function(){if(!A)return 110;
if(A.h>.95*A.w){const t=(.4*A.h-12-A.oy-A.cy)/A.s;if(t>-96&&t<100)return t
}
return O((A.h-10*A.ui-A.oy-A.cy)/A.s-4,104,116)
}

R13E14

R13E15

R13E16

R13E17

R13E18
