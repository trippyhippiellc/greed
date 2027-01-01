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

function ye(t){if(Kt.glass&&t.drawImage(Kt.glass.cv,-110.5,-110.5,221,221),At>0){const e=At*At;t.save(),t.strokeStyle=_(E,.6*e),t.lineWidth=6,t.beginPath(),t.arc(0,0,101.8,0,r),t.stroke(),t.strokeStyle=_(Y(E,.5),.7*e),t.lineWidth=1.8,t.beginPath(),t.arc(0,0,101.8,0,r),t.stroke(),t.restore()
}
}
function Ce(t){Kt.rim&&t.drawImage(Kt.rim.cv,52,-135,34,34)
}
function xe(t,e,o,a,l){if(a){t.save();
const o=t.createLinearGradient(0,-132.6,0,-159.8);o.addColorStop(0,'rgba(232,224,214,0.75)'),o.addColorStop(.55,'rgba(214,206,196,0.4)'),o.addColorStop(1,'rgba(210,202,192,0)'),t.strokeStyle=o,t.lineWidth=1.15,t.lineCap='round',t.beginPath();
for(let o=0;o<=16;o++){const a=o/16,l=-132.6-27*a,r=66.3+Math.sin(1.6*e+5*a-.4)*(.35+2.9*a)+.7*a*Math.sin(2.7*e-2.2*a);o?t.lineTo(r,l):t.moveTo(r,l)
}
return t.stroke(),t.fillStyle='rgba(255,120,36,'+(.34+.2*Math.sin(5*e)).toFixed(3)+')',t.beginPath(),t.arc(66.3,-132.2,.85,0,r),t.fill(),t.fillStyle='rgba(120,104,92,0.5)',t.beginPath(),t.arc(66.3,-132.6,.55,0,r),t.fill(),void t.restore()
}
const n=R.flame||{top:[255,182,69],topD:[224,96,26],mid:[255,138,42],midD:[204,72,20],deep:[244,89,28],deepD:[172,42,18],inn:[255,232,140],innD:[255,170,74]},i=R.flame?U(R.glow,[255,255,255],.25):[255,176,86],d=R.flame?R.glow:[255,150,60],c=66.3,s=-132.6,f=O(o,0,1),h=O(1-f,0,1),g=O(l>0?1-l/2:(.25-f)/.25,0,1),p=(.3+.7*Math.pow(f,.8))*(1-.16*g),u=.42+.58*f,b=O((.34-f)/.34,0,1),S=.5+.5*Math.sin(12.7*e+1.4*Math.sin(5.3*e)),m=.5+.5*Math.sin(29*e+2.4*Math.sin(7.1*e)),y=11.2*p*(.86+.14*S)*(1-.38*g*m*m),C=(.14*Math.sin(6.4*e)+.36*b*Math.sin(14.7*e)+g*(.6*Math.sin(22.3*e)+.4*Math.sin(33.1*e+1.3)))*p,x=3.3*p*(.92+.08*S)*(1-.22*g*m);if(Kt.halo){const e=15*p+7;t.save(),t.globalAlpha=O(.26+.42*f+.06*S,0,.9),t.drawImage(Kt.halo,c-e,s-.42*y-e,2*e,2*e),t.restore()
}
const M=t.createRadialGradient(c,s-.42*y,0,c,s-.42*y,19*p+4);M.addColorStop(0,_(i,.08+.18*f+.05*S*f)),M.addColorStop(.5,_(d,.04+.08*f)),M.addColorStop(1,_(d,0)),t.fillStyle=M,t.beginPath(),t.arc(c,s-.42*y,19*p+4,0,r),t.fill(),t.save(),t.translate(c,s),t.fillStyle='rgba(130,180,255,'+(.2+.35*u).toFixed(3)+')',t.save(),t.scale(1,.6),t.beginPath(),t.arc(0,-.9,.52*x,0,r),t.fill(),t.restore();
const k=5.2*C,P=-y;t.beginPath(),t.moveTo(k,P),t.bezierCurveTo(.95*x+2.2*C,.6*-y,1.12*x,.26*-y,.52*x,.07*-y),t.quadraticCurveTo(0,1.6,.52*-x,.07*-y),t.bezierCurveTo(1.12*-x,.26*-y,.95*-x+2.2*C,.6*-y,k,P),t.closePath();
const v=t.createLinearGradient(0,0,0,P);if(v.addColorStop(0,_(U(n.top,n.topD,h),u)),v.addColorStop(.55,_(U(n.mid,n.midD,h),u)),v.addColorStop(1,_(U(n.deep,n.deepD,h),u)),t.fillStyle=v,t.fill(),t.beginPath(),t.moveTo(.5*k,.56*P),t.bezierCurveTo(.55*x,.34*-y,.62*x,.16*-y,.3*x,.05*-y),t.quadraticCurveTo(0,1,.3*-x,.05*-y),t.bezierCurveTo(.62*-x,.16*-y,.55*-x,.34*-y,.5*k,.56*P),t.closePath(),t.fillStyle=_(U(n.inn,n.innD,h),.96*(.5+.5*f)),t.fill(),t.fillStyle=_(R.flame?U([255,252,236],n.top,.35):[255,250,220],.32+.58*f),t.save(),t.scale(1,.8),t.beginPath(),t.arc(0,.16*-y,.28*x,0,r),t.fill(),t.restore(),t.fillStyle='rgba(255,255,246,'+(.3+.5*f).toFixed(3)+')',t.save(),t.scale(1,.9),t.beginPath(),t.arc(-.06*x,.28*-y,.13*x,0,r),t.fill(),t.restore(),g>.01){const o=-y-2;for(let a=0;a<3;a++){const l=(e*(.62+.14*a)+.37*a)%1,n=1.4*C+2.6*Math.sin(5*e+2.1*a)*l+l*l*2.6,i=o-l*(12+4*a),d=1+2.5*l,c=Math.min(.4,g*l*(1-l)*1.9);c<=.008||(t.fillStyle='rgba(216,206,194,'+c.toFixed(3)+')',t.beginPath(),t.arc(n,i,d,0,r),t.fill())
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
function Pe(t,e){if(zt)return;
const o=[];for(let t=0;t<It.length;t++){const e=Me(t);o.push({x:e.x,y:e.y,vx:0,vy:0,rot:V(-1,1),vr:0,rel:.1+V(0,.42),on:!1,rest:!1,z:V(.88,1.06)})
}
if(zt={t:0,coins:o,wasFuse:!!t,tip:0,done:!1},It.length=0,Et.length=0,Ot=0,We(),!jt&&'function'==typeof setTimeout&&'undefined'!=typeof document)try{jt=setTimeout(Ae,230)
}
catch(t){jt=0
}
}
function ve(t){const e=y,o=-e.x,a=-92-e.y,l=Math.cos(t),r=Math.sin(t);return{x:e.x+o*l-a*r,y:e.y+o*r+a*l}
}
function we(t,e){if(!zt)return;
zt.t+=t;

R11E16

R11E17

R11E18

R11E19

R11E20
