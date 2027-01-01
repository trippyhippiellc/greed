R13E01

R13E02

R13E03

const d=U(t,[28,14,8],.26);let c=n.createRadialGradient(0,0,5.4,0,0,7.6);return c.addColorStop(0,_(d,.96)),c.addColorStop(.68,_(d,.9)),c.addColorStop(.86,_(d,.42)),c.addColorStop(1,_(d,0)),n.fillStyle=c,n.beginPath(),n.arc(0,0,7.6,0,r),n.fill(),n.fillStyle=_(U(t,[28,14,8],.12),.96),n.beginPath(),n.arc(0,0,7.25,0,r),n.fill(),n.lineWidth=.5,n.strokeStyle='rgba(18,9,4,0.6)',n.beginPath(),n.arc(0,0,7.5,0,r),n.stroke(),c=n.createRadialGradient(-2.2,-2.5,.4,0,0,6.15),c.addColorStop(0,_(Y(e,.88),1)),c.addColorStop(.17,_(U(e,t,.16),1)),c.addColorStop(.4,_(t,1)),c.addColorStop(.7,_(t,1)),c.addColorStop(.87,_(U(t,o,.52),1)),c.addColorStop(.97,_(H(o,.82),1)),c.addColorStop(1,_(o,.92)),n.fillStyle=c,n.beginPath(),n.arc(0,0,6,0,r),n.fill(),n.save(),n.beginPath(),n.arc(0,0,5.9,0,r),n.clip(),c=n.createRadialGradient(1.7,2.5,.2,1.2,2.1,4.5),c.addColorStop(0,_(Y(t,.35),.6)),c.addColorStop(.5,_(Y(t,.2),.24)),c.addColorStop(1,_(Y(t,.2),0)),n.fillStyle=c,n.fillRect(-6,-6,12,12),c=n.createRadialGradient(-2.6,2.9,.1,-2.4,2.8,2.6),c.addColorStop(0,_(Y(e,.5),.28)),c.addColorStop(1,_(e,0)),n.fillStyle=c,n.fillRect(-6,-1,7,7),n.restore(),c=n.createRadialGradient(-1.4,-1.6,4.3,0,0,6.05),c.addColorStop(0,_(o,0)),c.addColorStop(.7,_(o,.05)),c.addColorStop(1,_(o,.48)),n.fillStyle=c,n.beginPath(),n.arc(0,0,6,0,r),n.fill(),n.strokeStyle=_(Y(e,.55),.55),n.lineWidth=.5,n.beginPath(),n.arc(0,0,5.5,0,r),n.stroke(),n.save(),n.beginPath(),n.arc(0,0,5.9,0,r),n.clip(),c=n.createLinearGradient(-3,-4,2.4,5.2),c.addColorStop(0,_(o,0)),c.addColorStop(.6,_(o,0)),c.addColorStop(1,_(o,.3)),n.fillStyle=c,n.fillRect(-6,-6,12,12),n.restore(),n.fillStyle='rgba(255,255,255,'+(.58+.3*O(a,0,1)).toFixed(3)+')',n.save(),n.translate(-2.74,-2.28),n.rotate(-.9),n.scale(1,.4),n.beginPath(),n.arc(0,0,2.9,0,r),n.fill(),n.restore(),n.fillStyle='rgba(255,255,255,0.9)',n.beginPath(),n.arc(-3.84,.12,.72,0,r),n.fill(),n.fillStyle='rgba(255,255,255,0.35)',n.beginPath(),n.arc(2.5,-3.5,.45,0,r),n.fill(),n.strokeStyle=_(Y(t,.8),.55),n.lineWidth=.55,n.lineCap='round',n.beginPath(),n.arc(0,0,4.66,.5,1.25),n.stroke(),l
}
function ee(t,e,o,a){const l=Math.cos(e),r=Math.sin(e);for(let e=0;e<6;e++){const n=e/5,i=2-1.2*n,d=3.2-1.3*n,c=h+3.4-3*n,f=.1+.12*n+.28*n*n;t.strokeStyle='rgba(3,4,6,'+f.toFixed(3)+')',t.lineWidth=Math.max(.8,c),t.lineCap='round',t.beginPath(),t.moveTo(l*o+i,r*o+d),t.lineTo(l*a+i,r*a+d),t.stroke()
}
}
function oe(){if(!A)return void(Kt.ppu=2);
Kt.ppu=Zt(),Kt.dotSc=O(46/(6*Kt.ppu),1.05,1.5),Kt.floor=Xt(-100,-100,100,100,function(t){!function(t){const e=l,o=tt(Qt(String(a.theme)+'|tray-v1')),n=e.surface||'wood',i=e.grainDark,d=e.grainLight,c=function(t,e,o){const a=.3*t[0]+.59*t[1]+.11*t[2];return H(U(t,[a,a,a],e),o)
}
,f=c(e.innerTop,.56,.7),s=c(e.innerBot,.56,.62);t.save(),t.beginPath(),t.arc(0,0,100.2,0,r),t.clip();
let h=t.createLinearGradient(-64,-76,60,94);h.addColorStop(0,_(U(f,e.lamp,.1+.08*e.lampA/.42),1)),h.addColorStop(.36,_(f,1)),h.addColorStop(.74,_(s,1)),h.addColorStop(1,_(H(s,.7),1)),t.fillStyle=h,t.fillRect(-102,-102,204,204);
for(let e=0;e<170;e++){const e=190*o()-95,a=190*o()-95,l=o()*r,n=1.4+4*o(),i=o()<.46;t.strokeStyle=i?_(U(f,d,.5),.035+.05*o()):_([0,0,0],.045+.075*o()),t.lineWidth=.35+.3*o(),t.lineCap='round',t.beginPath(),t.moveTo(e,a),t.lineTo(e+Math.cos(l)*n,a+Math.sin(l)*n),t.stroke()
}
for(let e=0;e<240;e++){const e=190*o()-95,a=190*o()-95;t.fillStyle=o()<.5?_(U(f,d,.6),.035+.04*o()):_([0,0,0],.05+.065*o()),t.beginPath(),t.arc(e,a,.35+.55*o(),0,r),t.fill()
}
if('gilded'===n){for(let e=0;e<90;e++){const e=188*o()-94,a=188*o()-94;t.fillStyle=_([255,226,140],.2+.42*o()),t.beginPath(),t.arc(e,a,.35+.5*o(),0,r),t.fill()
}
h=t.createLinearGradient(-74,-84,48,78),h.addColorStop(0,_(d,.14)),h.addColorStop(.42,_(d,.04)),h.addColorStop(1,_(d,0)),t.fillStyle=h,t.fillRect(-102,-102,204,204)
}
else if('ruby'===n){for(let e=0;e<190;e++){const e=190*o()-95,a=186*o()-93,l=3.4+8*o();t.strokeStyle=o()<.5?_([255,150,164],.04+.06*o()):_(i,.08+.1*o()),t.lineWidth=.45+.5*o(),t.lineCap='round',t.beginPath(),t.moveTo(e,a),t.lineTo(e+1.4*(o()-.5),a+l),t.stroke()
}
h=t.createLinearGradient(-76,-84,48,78),h.addColorStop(0,_(e.lamp,.16)),h.addColorStop(.4,_(e.lamp,.05)),h.addColorStop(.74,_(e.lamp,.01)),h.addColorStop(1,_(i,.24)),t.fillStyle=h,t.fillRect(-102,-102,204,204)
}
else if('jade'===n){h=t.createLinearGradient(-90,-74,72,68),h.addColorStop(0,'rgba(214,255,236,0.13)'),h.addColorStop(.28,'rgba(214,255,236,0.02)'),h.addColorStop(.5,'rgba(214,255,236,0.09)'),h.addColorStop(.66,'rgba(214,255,236,0)'),h.addColorStop(1,'rgba(2,20,14,0.34)'),t.fillStyle=h,t.fillRect(-102,-102,204,204);
for(let e=0;e<7;e++){const a=25*e-82+9*o();t.strokeStyle=_([200,255,230],.05+.07*o()),t.lineWidth=1.6+2.8*o(),t.lineCap='round',t.beginPath(),t.moveTo(-88,a+10),t.bezierCurveTo(-40,a-6,30,a+8,88,a-8),t.stroke()
}
}

R13E05

R13E06

R13E07

R13E08

R13E09

R13E10

R13E11

R13E12

R13E13

R13E14

R13E15

R13E16

R13E17

R13E18
