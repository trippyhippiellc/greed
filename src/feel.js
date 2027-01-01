R9JS01

R9JS02

R9JS03

R9JS04

const t=[[58,52,4.6,'#ff5c8a'],[76,58,4.2,'#6ee7ff'],[66,70,4.6,'#8dff6a'],[50,70,3.8,'#ff9a3c'],[74,82,4.2,'#c08bff'],[58,88,4,'#ff5c8a'],[82,74,3.2,'#6ee7ff']];
for(let e=0;e<t.length;e++)l.fillStyle='rgba(40,20,6,0.32)',l.beginPath(),l.arc(t[e][0]+.8,t[e][1]+1,t[e][2],0,r),l.fill(),l.fillStyle=t[e][3],l.beginPath(),l.arc(t[e][0],t[e][1],t[e][2],0,r),l.fill(),c(t[e][0]-1.2,t[e][1]-1.4,1.3,.65)
}else{g(64,68,42),l.strokeStyle='#3fbf5e',l.lineWidth=5,l.beginPath(),l.moveTo(51,62),l.quadraticCurveTo(57,32,69,24),l.stroke(),l.beginPath(),l.moveTo(85,60),l.quadraticCurveTo(77,34,69,24),l.stroke();
const t=function(t,e,o){l.save(),l.translate(t,e),l.rotate(o),l.scale(1,.55),l.beginPath(),l.arc(0,0,15,0,r),l.restore()
};
l.fillStyle='#63e07c',t(82,33,.45),l.fill(),l.lineWidth=3,l.strokeStyle='rgba(30,120,60,0.7)',t(82,33,.45),l.stroke();
const e=function(t,e,o){const a=l.createRadialGradient(t-.36*o,e-.4*o,.1*o,t,e,o);
a.addColorStop(0,_(Y(i,.6),1)),a.addColorStop(.26,_(i,1)),a.addColorStop(.5,_(n,1)),a.addColorStop(.82,_(H(n,.86),1)),a.addColorStop(1,_(d,1)),l.fillStyle=a,l.beginPath(),l.arc(t,e,o,0,r),l.fill(),l.lineWidth=4.2,l.strokeStyle=h(),l.beginPath(),l.arc(t,e,o,0,r),l.stroke(),c(t-.34*o,e-.4*o,.32*o,.92),c(t+.32*o,e+.3*o,.13*o,.5),l.fillStyle='rgba(255,255,255,0.85)',s(t-.36*o,e-.06*o,.36*o,.17*o,-.6)
};
e(49,85,23.5),e(85,80,19)
}
return a
}(R.kind,R,256),Kt.halo=et(l.glow);
const t=te(i.m,i.l,i.d,i.gloss);
if(Kt.gummy=t?{cv:t.cv,box:9.6}:null,1===i.flag){Kt.rainbows=[];
for(let t=0;t<12;t++){const e=Q(t/12,.95,.62),o=te(e,U(e,u,.72),H(e,.62),i.gloss);
o&&Kt.rainbows.push({cv:o.cv,box:9.6})
}
}else Kt.rainbows=null
}
function ae(){if(L=null,'undefined'==typeof document||!I)return;
const{w:t,h:e,dpr:o,cx:n,cy:i,R:d,ui:c,s:s}=I,f=document.createElement('canvas');
f.width=Math.max(1,Math.round(t*o)),f.height=Math.max(1,Math.round(e*o));
const h=f.getContext('2d');
if(!h)return;
h.setTransform(o,0,0,o,0,0);
const g=l,u=tt(Qt(String(a.theme)+(g.surface?'|wood-v9':'|wood-v8')));
let p=h.createLinearGradient(0,0,0,e);
p.addColorStop(0,_(Y(g.woodTop,.13),1)),p.addColorStop(.22,_(g.woodTop,1)),p.addColorStop(.52,_(g.woodMid,1)),p.addColorStop(.82,_(H(g.woodBot,1.05),1)),p.addColorStop(1,_(H(g.woodBot,.72),1)),h.fillStyle=p,h.fillRect(0,0,t,e);
const b=Math.max(4,Math.round(e/(150*c))),S=e/b;
for(let e=0;e<b;e++){const o=e*S;
h.fillStyle=e%2?'rgba(0,0,0,0.055)':'rgba(255,214,160,0.032)',h.fillRect(0,o,t,S);
const a=u();
h.fillStyle=a<.5?'rgba(255,210,150,'+(.02+.04*a).toFixed(3)+')':'rgba(12,6,2,'+(.025+.05*(a-.5)).toFixed(3)+')',h.fillRect(0,o,t,S);
const l=Math.max(1.4,2.4*c);
if(h.fillStyle='rgba(10,5,2,0.26)',h.fillRect(0,o,t,2.2*l),h.fillStyle='rgba(8,4,2,0.62)',h.fillRect(0,o+.45*l,t,l),h.fillStyle='rgba(255,214,160,0.11)',h.fillRect(0,o+1.75*l,t,Math.max(1,.5*l)),u()<.6){const e=t*(.1+.8*u());
h.fillStyle='rgba(8,4,2,0.42)',h.fillRect(e,o,Math.max(1,1.5*c),S),h.fillStyle='rgba(255,214,160,0.08)',h.fillRect(e+Math.max(1,1.5*c),o,Math.max(1,c),S)
}
}
for(let o=0;o<14;o++){const o=u()*e,a=(3+8*u())*c,l=u()<.3;
h.strokeStyle=l?_(g.grainLight,.04+.06*u()):_(g.grainDark,.08+.12*u()),h.lineWidth=.5+1.3*u(),h.lineCap='round',h.beginPath(),h.moveTo(.05*-t,o),h.bezierCurveTo(.28*t,o+(2*u()-1)*a,.64*t,o+(2*u()-1)*a,1.05*t,o+(2*u()-1)*a*.5),h.stroke()
}
const m=Math.round(80+52*c);
for(let o=0;o<m;o++){const o=u()*e,a=.1*-t+u()*t*.9,l=t*(.16+.62*u()),r=(2.5+10*u())*c,n=u()<.3;
h.strokeStyle=n?_(g.grainLight,.045+.075*u()):_(g.grainDark,.08+.2*u()),h.lineWidth=.5+2.4*u(),h.lineCap='round',h.beginPath(),h.moveTo(a,o),h.bezierCurveTo(a+.3*l,o+(2*u()-1)*r,a+.64*l,o+(2*u()-1)*r,a+l,o+(2*u()-1)*r*.4),h.stroke()
}
for(let o=0;o<5;o++){const o=t*(.07+.86*u()),a=e*(.08+.84*u()),l=(8+12*u())*c;
h.save(),h.translate(o,a),h.scale(1,.58);
const n=h.createRadialGradient(0,0,0,0,0,1.15*l);
n.addColorStop(0,_(g.grainDark,.78)),n.addColorStop(.42,_(g.grainDark,.5)),n.addColorStop(.7,_(g.grainDark,.16)),n.addColorStop(1,_(g.grainDark,0)),h.fillStyle=n,h.beginPath(),h.arc(0,0,1.15*l,0,r),h.fill();
for(let t=1;t<=5;t++)h.strokeStyle=t%2?_(g.grainDark,.34):_(g.grainLight,.16),h.lineWidth=.9+1.1*u(),h.beginPath(),h.arc(0,0,l*(.34+.3*t),0,r),h.stroke();
h.restore();
for(let t=0;t<4;t++){const e=a+(t-1.5)*l*.55+(2*u()-1)*l*.2,r=l*(3.4+2.4*u());
h.strokeStyle=t%2?_(g.grainDark,.15+.1*u()):_(g.grainLight,.07+.05*u()),h.lineWidth=.8+1.4*u(),h.beginPath(),h.moveTo(o-r,e+(u()-.5)*l*.4),h.bezierCurveTo(o-.35*r,e-l*(.8+.5*u()),o+.35*r,e-l*(.8+.5*u()),o+r,e+(u()-.5)*l*.4),h.stroke()
}
}
if('gilded'===g.surface){for(let o=0;o<28;o++){const o=u()*e,a=.05*-t+u()*t*.8,l=t*(.12+.34*u()),r=(4+10*u())*c;
h.strokeStyle=_(g.grainLight,.2+.26*u()),h.lineWidth=(1+1.6*u())*c,h.lineCap='round',h.beginPath(),h.moveTo(a,o),h.bezierCurveTo(a+.3*l,o+(2*u()-1)*r,a+.66*l,o+(2*u()-1)*r,a+l,o+(u()-.5)*r*.5),h.stroke()
}
for(let o=0;o<110;o++){const o=u()*t,a=u()*e;
h.fillStyle=_([255,236,168],.18+.4*u()),h.beginPath(),h.arc(o,a,(.5+.9*u())*c,0,r),h.fill()
}
p=h.createRadialGradient(.5*t,.42*e,.1*Math.min(t,e),.5*t,.5*e,.7*Math.max(t,e)),p.addColorStop(0,_(g.lamp,.14)),p.addColorStop(.6,_(g.lamp,.04)),p.addColorStop(1,_(g.lamp,0)),h.fillStyle=p,h.fillRect(0,0,t,e)
}else if('ruby'===g.surface){for(let o=0;o<260;o++){const o=u()*t,a=u()*e,l=(8+26*u())*c;
h.strokeStyle=u()<.5?_([255,168,178],.05+.07*u()):_(g.grainDark,.1+.12*u()),h.lineWidth=(.6+.8*u())*c,h.beginPath(),h.moveTo(o,a),h.lineTo(o+3*(u()-.5)*c,a+l),h.stroke()
}
h.save(),h.translate(.18*t,.06*e),h.rotate(-.32),h.scale(1,.3),p=h.createRadialGradient(0,0,0,0,0,.52*Math.min(t,e)),p.addColorStop(0,_(g.lamp,.3)),p.addColorStop(.5,_(g.lamp,.1)),p.addColorStop(1,_(g.lamp,0)),h.fillStyle=p,h.beginPath(),h.arc(0,0,.52*Math.min(t,e),0,r),h.fill(),h.restore()
}else if('jade'===g.surface)for(let o=0;o<14;o++){const o=e*(.04+.9*u()),a=.08*-t,l=t*(.7+.4*u()),r=(6+24*u())*c,n=h.createLinearGradient(a,o,a+l,o-.12*l);
n.addColorStop(0,_([214,255,236],0)),n.addColorStop(.35,_([214,255,236],.07+.1*u())),n.addColorStop(.7,_([214,255,236],.02)),n.addColorStop(1,_([214,255,236],0)),h.fillStyle=n,h.save(),h.translate(a,o),h.rotate(-.07),h.fillRect(0,0,l,r),h.restore()
}
p=h.createRadialGradient(.16*t,.05*e,0,.18*t,.08*e,1*Math.max(t,e)),p.addColorStop(0,_(g.lamp,.95*g.lampA)),p.addColorStop(.34,_(g.lamp,.5*g.lampA)),p.addColorStop(.68,_(g.lamp,.16*g.lampA)),p.addColorStop(1,_(g.lamp,0)),h.fillStyle=p,h.fillRect(0,0,t,e),h.save(),h.translate(.2*t,.1*e),h.rotate(-.35),h.scale(1,.26),p=h.createRadialGradient(0,0,0,0,0,.42*Math.min(t,e)),p.addColorStop(0,_(Y(g.lamp,.35),.22)),p.addColorStop(.55,_(g.lamp,.07)),p.addColorStop(1,_(g.lamp,0)),h.fillStyle=p,h.beginPath(),h.arc(0,0,.42*Math.min(t,e),0,r),h.fill(),h.restore();
const y=n+34*s,C=i-118*s;
p=h.createRadialGradient(y,C,0,y,C,Math.max(70,.64*d)),p.addColorStop(0,_(g.glow,.3*(.6+g.lampA))),p.addColorStop(.36,_(g.glow,.12*(.6+g.lampA))),p.addColorStop(1,_(g.glow,0)),h.fillStyle=p,h.fillRect(0,0,t,e),p=h.createRadialGradient(.5*t,.44*e,.28*Math.min(t,e),.5*t,.5*e,.82*Math.max(t,e)),p.addColorStop(0,'rgba(6,3,1,0)'),p.addColorStop(.62,'rgba(6,3,1,0.12)'),p.addColorStop(.86,'rgba(6,3,1,0.4)'),p.addColorStop(1,'rgba(4,2,1,0.72)'),h.fillStyle=p,h.fillRect(0,0,t,e),p=h.createLinearGradient(0,.72*e,0,e),p.addColorStop(0,'rgba(6,3,1,0)'),p.addColorStop(1,'rgba(4,2,1,0.42)'),h.fillStyle=p,h.fillRect(0,.72*e,t,.28*e),p=h.createLinearGradient(0,0,.12*t,0),p.addColorStop(0,'rgba(6,3,1,0.3)'),p.addColorStop(1,'rgba(6,3,1,0)'),h.fillStyle=p,h.fillRect(0,0,.12*t,e),p=h.createLinearGradient(t,0,.88*t,0),p.addColorStop(0,'rgba(6,3,1,0.3)'),p.addColorStop(1,'rgba(6,3,1,0)'),h.fillStyle=p,h.fillRect(.88*t,0,.12*t,e),h.save(),h.translate(n+.1*d,i+.12*d),h.scale(1,.3),p=h.createRadialGradient(0,0,.6*d,0,0,1.36*d),p.addColorStop(0,'rgba(6,3,1,0.62)'),p.addColorStop(.55,'rgba(6,3,1,0.42)'),p.addColorStop(.82,'rgba(6,3,1,0.16)'),p.addColorStop(1,'rgba(6,3,1,0)'),h.fillStyle=p,h.beginPath(),h.arc(0,0,1.36*d,0,r),h.fill(),h.restore(),h.save(),h.translate(n+.02*d,i+.03*d),h.scale(1,.28),p=h.createRadialGradient(0,0,.78*d,0,0,1.1*d),p.addColorStop(0,'rgba(6,3,1,0)'),p.addColorStop(.66,'rgba(6,3,1,0)'),p.addColorStop(.82,'rgba(6,3,1,0.34)'),p.addColorStop(.93,'rgba(6,3,1,0.55)'),p.addColorStop(1,'rgba(6,3,1,0)'),h.fillStyle=p,h.beginPath(),h.arc(0,0,1.1*d,0,r),h.fill(),h.restore(),h.save(),h.translate(n+.04*d,i-.86*d),h.scale(1,.22),p=h.createRadialGradient(0,0,.2*d,0,0,.9*d),p.addColorStop(0,'rgba(5,2,1,0.5)'),p.addColorStop(.7,'rgba(5,2,1,0.24)'),p.addColorStop(1,'rgba(5,2,1,0)'),h.fillStyle=p,h.beginPath(),h.arc(0,0,.9*d,0,r),h.fill(),h.restore(),L=f,oe()
}
function le(){let t='undefined'!=typeof window&&window.innerWidth||360,o='undefined'!=typeof window&&window.innerHeight||640,a=0,l=0;
try{const r=e.getBoundingClientRect();
r&&r.width>0&&r.height>0&&(t=r.width,o=r.height,a=r.left||0,l=r.top||0)
}catch(t){}
t=Math.max(200,Math.round(t)),o=Math.max(200,Math.round(o));
const r=Math.min(2,Math.max(1,'undefined'!=typeof window&&window.devicePixelRatio||1)),i=Math.round(t*r),d=Math.round(o*r);
e.width!==i&&(e.width=i),e.height!==d&&(e.height=d);
const c=function(){const t={top:0,right:0,bottom:0,left:0};
if('undefined'==typeof document||!document.body)return t;
try{const t=document.createElement('div');
t.style.cssText='position:fixed;top:0;left:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);',document.body.appendChild(t);
const e=getComputedStyle(t),o={top:parseFloat(e.paddingTop)||0,right:parseFloat(e.paddingRight)||0,bottom:parseFloat(e.paddingBottom)||0,left:parseFloat(e.paddingLeft)||0};
return t.parentNode.removeChild(t),o
}catch(e){return t
}
}(),s=O(Math.min(t,o)/390,.8,1.3),f=o>=.95*t,h=Math.max(12,16*s),g=function(){try{if('undefined'==typeof document)return 0;
const t=document.querySelector&&document.querySelector('.hud-top')||document.getElementById&&document.getElementById('hud-pot');

R9JS06

R9JS07

R9JS08

R9JS09