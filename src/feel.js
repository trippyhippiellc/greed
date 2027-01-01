R13E01

R13E02

R13E03

R13E04

R13E05

R13E06

R13E07

R13E08

R13E09

const l=Math.max(1.4,2.4*c);if(h.fillStyle='rgba(10,5,2,0.26)',h.fillRect(0,o,t,2.2*l),h.fillStyle='rgba(8,4,2,0.62)',h.fillRect(0,o+.45*l,t,l),h.fillStyle='rgba(255,214,160,0.11)',h.fillRect(0,o+1.75*l,t,Math.max(1,.5*l)),u()<.6){const e=t*(.1+.8*u());h.fillStyle='rgba(8,4,2,0.42)',h.fillRect(e,o,Math.max(1,1.5*c),S),h.fillStyle='rgba(255,214,160,0.08)',h.fillRect(e+Math.max(1,1.5*c),o,Math.max(1,c),S)
}
}
for(let o=0;o<14;o++){const o=u()*e,a=(3+8*u())*c,l=u()<.3;h.strokeStyle=l?_(g.grainLight,.04+.06*u()):_(g.grainDark,.08+.12*u()),h.lineWidth=.5+1.3*u(),h.lineCap='round',h.beginPath(),h.moveTo(.05*-t,o),h.bezierCurveTo(.28*t,o+(2*u()-1)*a,.64*t,o+(2*u()-1)*a,1.05*t,o+(2*u()-1)*a*.5),h.stroke()
}
const m=Math.round(80+52*c);for(let o=0;o<m;o++){const o=u()*e,a=.1*-t+u()*t*.9,l=t*(.16+.62*u()),r=(2.5+10*u())*c,n=u()<.3;h.strokeStyle=n?_(g.grainLight,.045+.075*u()):_(g.grainDark,.08+.2*u()),h.lineWidth=.5+2.4*u(),h.lineCap='round',h.beginPath(),h.moveTo(a,o),h.bezierCurveTo(a+.3*l,o+(2*u()-1)*r,a+.64*l,o+(2*u()-1)*r,a+l,o+(2*u()-1)*r*.4),h.stroke()
}
for(let o=0;o<5;o++){const o=t*(.07+.86*u()),a=e*(.08+.84*u()),l=(8+12*u())*c;h.save(),h.translate(o,a),h.scale(1,.58);
const n=h.createRadialGradient(0,0,0,0,0,1.15*l);n.addColorStop(0,_(g.grainDark,.78)),n.addColorStop(.42,_(g.grainDark,.5)),n.addColorStop(.7,_(g.grainDark,.16)),n.addColorStop(1,_(g.grainDark,0)),h.fillStyle=n,h.beginPath(),h.arc(0,0,1.15*l,0,r),h.fill();
for(let t=1;t<=5;t++)h.strokeStyle=t%2?_(g.grainDark,.34):_(g.grainLight,.16),h.lineWidth=.9+1.1*u(),h.beginPath(),h.arc(0,0,l*(.34+.3*t),0,r),h.stroke();
h.restore();
for(let t=0;t<4;t++){const e=a+(t-1.5)*l*.55+(2*u()-1)*l*.2,r=l*(3.4+2.4*u());h.strokeStyle=t%2?_(g.grainDark,.15+.1*u()):_(g.grainLight,.07+.05*u()),h.lineWidth=.8+1.4*u(),h.beginPath(),h.moveTo(o-r,e+(u()-.5)*l*.4),h.bezierCurveTo(o-.35*r,e-l*(.8+.5*u()),o+.35*r,e-l*(.8+.5*u()),o+r,e+(u()-.5)*l*.4),h.stroke()
}
}
if('gilded'===g.surface){for(let o=0;o<28;o++){const o=u()*e,a=.05*-t+u()*t*.8,l=t*(.12+.34*u()),r=(4+10*u())*c;h.strokeStyle=_(g.grainLight,.2+.26*u()),h.lineWidth=(1+1.6*u())*c,h.lineCap='round',h.beginPath(),h.moveTo(a,o),h.bezierCurveTo(a+.3*l,o+(2*u()-1)*r,a+.66*l,o+(2*u()-1)*r,a+l,o+(u()-.5)*r*.5),h.stroke()
}
for(let o=0;o<110;o++){const o=u()*t,a=u()*e;h.fillStyle=_([255,236,168],.18+.4*u()),h.beginPath(),h.arc(o,a,(.5+.9*u())*c,0,r),h.fill()
}
p=h.createRadialGradient(.5*t,.42*e,.1*Math.min(t,e),.5*t,.5*e,.7*Math.max(t,e)),p.addColorStop(0,_(g.lamp,.14)),p.addColorStop(.6,_(g.lamp,.04)),p.addColorStop(1,_(g.lamp,0)),h.fillStyle=p,h.fillRect(0,0,t,e)
}
else if('ruby'===g.surface){for(let o=0;o<260;o++){const o=u()*t,a=u()*e,l=(8+26*u())*c;h.strokeStyle=u()<.5?_([255,168,178],.05+.07*u()):_(g.grainDark,.1+.12*u()),h.lineWidth=(.6+.8*u())*c,h.beginPath(),h.moveTo(o,a),h.lineTo(o+3*(u()-.5)*c,a+l),h.stroke()
}
h.save(),h.translate(.18*t,.06*e),h.rotate(-.32),h.scale(1,.3),p=h.createRadialGradient(0,0,0,0,0,.52*Math.min(t,e)),p.addColorStop(0,_(g.lamp,.3)),p.addColorStop(.5,_(g.lamp,.1)),p.addColorStop(1,_(g.lamp,0)),h.fillStyle=p,h.beginPath(),h.arc(0,0,.52*Math.min(t,e),0,r),h.fill(),h.restore()
}
else if('jade'===g.surface)for(let o=0;o<14;o++){const o=e*(.04+.9*u()),a=.08*-t,l=t*(.7+.4*u()),r=(6+24*u())*c,n=h.createLinearGradient(a,o,a+l,o-.12*l);n.addColorStop(0,_([214,255,236],0)),n.addColorStop(.35,_([214,255,236],.07+.1*u())),n.addColorStop(.7,_([214,255,236],.02)),n.addColorStop(1,_([214,255,236],0)),h.fillStyle=n,h.save(),h.translate(a,o),h.rotate(-.07),h.fillRect(0,0,l,r),h.restore()
}
p=h.createRadialGradient(.16*t,.05*e,0,.18*t,.08*e,1*Math.max(t,e)),p.addColorStop(0,_(g.lamp,.95*g.lampA)),p.addColorStop(.34,_(g.lamp,.5*g.lampA)),p.addColorStop(.68,_(g.lamp,.16*g.lampA)),p.addColorStop(1,_(g.lamp,0)),h.fillStyle=p,h.fillRect(0,0,t,e),h.save(),h.translate(.2*t,.1*e),h.rotate(-.35),h.scale(1,.26),p=h.createRadialGradient(0,0,0,0,0,.42*Math.min(t,e)),p.addColorStop(0,_(Y(g.lamp,.35),.22)),p.addColorStop(.55,_(g.lamp,.07)),p.addColorStop(1,_(g.lamp,0)),h.fillStyle=p,h.beginPath(),h.arc(0,0,.42*Math.min(t,e),0,r),h.fill(),h.restore(),p=h.createRadialGradient(.5*t,.44*e,.28*Math.min(t,e),.5*t,.5*e,.82*Math.max(t,e)),p.addColorStop(0,'rgba(6,3,1,0)'),p.addColorStop(.62,'rgba(6,3,1,0.12)'),p.addColorStop(.86,'rgba(6,3,1,0.4)'),p.addColorStop(1,'rgba(4,2,1,0.72)'),h.fillStyle=p,h.fillRect(0,0,t,e),p=h.createLinearGradient(0,.72*e,0,e),p.addColorStop(0,'rgba(6,3,1,0)'),p.addColorStop(1,'rgba(4,2,1,0.42)'),h.fillStyle=p,h.fillRect(0,.72*e,t,.28*e),p=h.createLinearGradient(0,0,.12*t,0),p.addColorStop(0,'rgba(6,3,1,0.3)'),p.addColorStop(1,'rgba(6,3,1,0)'),h.fillStyle=p,h.fillRect(0,0,.12*t,e),p=h.createLinearGradient(t,0,.88*t,0),p.addColorStop(0,'rgba(6,3,1,0.3)'),p.addColorStop(1,'rgba(6,3,1,0)'),h.fillStyle=p,h.fillRect(.88*t,0,.12*t,e);

R13E11

R13E12

R13E13

R13E14

R13E15

R13E16

R13E17

R13E18
