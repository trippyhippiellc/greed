R11E01

R11E02

R11E03

const d=U(t,[28,14,8],.26);let c=n.createRadialGradient(0,0,5.4,0,0,7.6);return c.addColorStop(0,_(d,.96)),c.addColorStop(.68,_(d,.9)),c.addColorStop(.86,_(d,.42)),c.addColorStop(1,_(d,0)),n.fillStyle=c,n.beginPath(),n.arc(0,0,7.6,0,r),n.fill(),n.fillStyle=_(U(t,[28,14,8],.12),.96),n.beginPath(),n.arc(0,0,7.25,0,r),n.fill(),n.lineWidth=.5,n.strokeStyle='rgba(18,9,4,0.6)',n.beginPath(),n.arc(0,0,7.5,0,r),n.stroke(),c=n.createRadialGradient(-2.2,-2.5,.4,0,0,6.15),c.addColorStop(0,_(Y(e,.88),1)),c.addColorStop(.17,_(U(e,t,.16),1)),c.addColorStop(.4,_(t,1)),c.addColorStop(.7,_(t,1)),c.addColorStop(.87,_(U(t,o,.52),1)),c.addColorStop(.97,_(H(o,.82),1)),c.addColorStop(1,_(o,.92)),n.fillStyle=c,n.beginPath(),n.arc(0,0,6,0,r),n.fill(),n.save(),n.beginPath(),n.arc(0,0,5.9,0,r),n.clip(),c=n.createRadialGradient(1.7,2.5,.2,1.2,2.1,4.5),c.addColorStop(0,_(Y(t,.35),.6)),c.addColorStop(.5,_(Y(t,.2),.24)),c.addColorStop(1,_(Y(t,.2),0)),n.fillStyle=c,n.fillRect(-6,-6,12,12),c=n.createRadialGradient(-2.6,2.9,.1,-2.4,2.8,2.6),c.addColorStop(0,_(Y(e,.5),.28)),c.addColorStop(1,_(e,0)),n.fillStyle=c,n.fillRect(-6,-1,7,7),n.restore(),c=n.createRadialGradient(-1.4,-1.6,4.3,0,0,6.05),c.addColorStop(0,_(o,0)),c.addColorStop(.7,_(o,.05)),c.addColorStop(1,_(o,.48)),n.fillStyle=c,n.beginPath(),n.arc(0,0,6,0,r),n.fill(),n.strokeStyle=_(Y(e,.55),.55),n.lineWidth=.5,n.beginPath(),n.arc(0,0,5.5,0,r),n.stroke(),n.save(),n.beginPath(),n.arc(0,0,5.9,0,r),n.clip(),c=n.createLinearGradient(-3,-4,2.4,5.2),c.addColorStop(0,_(o,0)),c.addColorStop(.6,_(o,0)),c.addColorStop(1,_(o,.3)),n.fillStyle=c,n.fillRect(-6,-6,12,12),n.restore(),n.fillStyle='rgba(255,255,255,'+(.58+.3*O(a,0,1)).toFixed(3)+')',n.save(),n.translate(-2.74,-2.28),n.rotate(-.9),n.scale(1,.4),n.beginPath(),n.arc(0,0,2.9,0,r),n.fill(),n.restore(),n.fillStyle='rgba(255,255,255,0.9)',n.beginPath(),n.arc(-3.84,.12,.72,0,r),n.fill(),n.fillStyle='rgba(255,255,255,0.35)',n.beginPath(),n.arc(2.5,-3.5,.45,0,r),n.fill(),n.strokeStyle=_(Y(t,.8),.55),n.lineWidth=.55,n.lineCap='round',n.beginPath(),n.arc(0,0,4.66,.5,1.25),n.stroke(),l
}
function ee(t,e,o,a){const l=Math.cos(e),r=Math.sin(e);for(let e=0;e<6;e++){const n=e/5,i=2-1.2*n,d=3.2-1.3*n,c=h+3.4-3*n,s=.1+.12*n+.28*n*n;t.strokeStyle='rgba(3,4,6,'+s.toFixed(3)+')',t.lineWidth=Math.max(.8,c),t.lineCap='round',t.beginPath(),t.moveTo(l*o+i,r*o+d),t.lineTo(l*a+i,r*a+d),t.stroke()
}
}
function oe(){if(!A)return void(Kt.ppu=2);
Kt.ppu=Zt(),Kt.dotSc=O(46/(6*Kt.ppu),1.05,1.5),Kt.floor=Xt(-100,-100,100,100,function(t){!function(t){const e=l,o=tt(Qt(String(a.theme)+'|floor-v9')),n=e.surface||'wood',i=e.grainDark,d=e.grainLight;t.save(),t.beginPath(),t.arc(0,0,99.3,0,r),t.clip();
const c=function(t,e,o){const a=.3*t[0]+.59*t[1]+.11*t[2];return H(U(t,[a,a,a],e),o)
}
,s=c(e.innerTop,.58,.72),f=c(e.innerBot,.58,.66);let h=t.createLinearGradient(-64,-74,60,94);h.addColorStop(0,_(U(s,e.lamp,.16*e.lampA/.42+.04),1)),h.addColorStop(.42,_(s,1)),h.addColorStop(.8,_(f,1)),h.addColorStop(1,_(H(f,.72),1)),t.fillStyle=h,t.fillRect(-100,-100,200,200);
let g=-101,p=0;for(;g<101;){const e=g,a=g+(('jade'===n?21:15)+11*o()),l=a-e;t.save(),t.beginPath(),t.rect(-104,e,208,l),t.clip();
const c=o();t.fillStyle=c<.5?_(U(d,[255,255,255],.18),.06+.12*c):_(i,.08+.16*(c-.5)),t.fillRect(-104,e,208,l);
const s=.09*(o()-.5),f=Math.cos(s),h=Math.sin(s),u=5+Math.floor(6*o());for(let a=0;a<u;a++){const a=e+2+o()*(l-4),r=160*o()-96,n=46+132*o(),c=1.2+2.6*o(),s=5*(o()-.5),g=o()<.3;t.strokeStyle=g?_(d,.1+.13*o()):_(i,.14+.22*o()),t.lineWidth=.45+1.15*o(),t.beginPath(),t.moveTo(r,a),t.bezierCurveTo(r+.3*n*f-s*h,a+.3*n*h+s*f+c,r+.66*n*f,a+.66*n*h-c,r+n*f,a+n*h+2*(o()-.5)),t.stroke()
}
if(o()<.5){const a=e+3+o()*(l-6),r=120*o()-90,n=30+62*o();t.strokeStyle=_(i,.36+.22*o()),t.lineWidth=1.2+1.7*o(),t.lineCap='round',t.beginPath(),t.moveTo(r,a),t.lineTo(r+n,a+s*n),t.stroke()
}
if(o()<.22){const a=160*o()-80,n=e+4+o()*(l-8),c=8+14*o();t.fillStyle=_(i,.5),t.beginPath(),t.ellipse(a,n,c,1.3+o(),0,0,r),t.fill(),t.strokeStyle=_(d,.12),t.lineWidth=.5,t.beginPath(),t.ellipse(a,n-1.4,1.05*c,1.6+o(),0,0,r),t.stroke()
}
t.restore();
const b=o()<.74?1+(o()<.3?1:0):0;for(let l=0;l<b;l++){const l=176*o()-88,r=1.15;t.strokeStyle=_(i,.66),t.lineWidth=r,t.beginPath(),t.moveTo(l,e+.6),t.lineTo(l+1.2*(o()-.5),a-.6),t.stroke(),t.strokeStyle=_(d,.18),t.lineWidth=.7,t.beginPath(),t.moveTo(l+1.35,e+.6),t.lineTo(l+1.35,a-.6),t.stroke(),t.fillStyle=_(i,.4),t.fillRect(l-.5,e+.5,2.2,1.2)
}
p>0&&(t.strokeStyle=_(i,.78),t.lineWidth=1.35,t.beginPath(),t.moveTo(-102,e+.8*(o()-.5)),t.bezierCurveTo(-36,e+1.7*(o()-.5),34,e+1.7*(o()-.5),102,e+.8*(o()-.5)),t.stroke(),t.strokeStyle=_(i,.22),t.lineWidth=3.2,t.beginPath(),t.moveTo(-102,e+1.8),t.lineTo(102,e+1.8),t.stroke(),t.strokeStyle=_(d,.2),t.lineWidth=.65,t.beginPath(),t.moveTo(-102,e+2.5),t.lineTo(102,e+2.5),t.stroke()),g=a,p++
}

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

R11E16

R11E17

R11E18

R11E19

R11E20
