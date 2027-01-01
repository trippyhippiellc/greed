R9JS01

if(d>1600){const t=1600/d;
n=Math.max(1,Math.round(n*t)),i=Math.max(1,Math.round(i*t)),r*=t
}
const c=$t(n,i);
if(!c)return null;
const s=n/(o-t),f=i/(a-e);
return c.cx.setTransform(s,0,0,f,-t*s,-e*f),l(c.cx,r),c.x=t,c.y=e,c.w=o-t,c.h=a-e,c.ppu=r,c
}
function te(t,e,o,a){const l=$t(256,256);
if(!l)return null;
const n=l.cx,i=256/19.2;
n.translate(128,128),n.scale(i,i);
const d=U(t,[28,14,8],.26);
let c=n.createRadialGradient(0,0,5.4,0,0,7.6);
return c.addColorStop(0,_(d,.96)),c.addColorStop(.68,_(d,.9)),c.addColorStop(.86,_(d,.42)),c.addColorStop(1,_(d,0)),n.fillStyle=c,n.beginPath(),n.arc(0,0,7.6,0,r),n.fill(),n.fillStyle=_(U(t,[28,14,8],.12),.96),n.beginPath(),n.arc(0,0,7.25,0,r),n.fill(),n.lineWidth=.5,n.strokeStyle='rgba(18,9,4,0.6)',n.beginPath(),n.arc(0,0,7.5,0,r),n.stroke(),c=n.createRadialGradient(-2.2,-2.5,.4,0,0,6.15),c.addColorStop(0,_(Y(e,.88),1)),c.addColorStop(.17,_(U(e,t,.16),1)),c.addColorStop(.4,_(t,1)),c.addColorStop(.7,_(t,1)),c.addColorStop(.87,_(U(t,o,.52),1)),c.addColorStop(.97,_(H(o,.82),1)),c.addColorStop(1,_(o,.92)),n.fillStyle=c,n.beginPath(),n.arc(0,0,6,0,r),n.fill(),n.save(),n.beginPath(),n.arc(0,0,5.9,0,r),n.clip(),c=n.createRadialGradient(1.7,2.5,.2,1.2,2.1,4.5),c.addColorStop(0,_(Y(t,.35),.6)),c.addColorStop(.5,_(Y(t,.2),.24)),c.addColorStop(1,_(Y(t,.2),0)),n.fillStyle=c,n.fillRect(-6,-6,12,12),c=n.createRadialGradient(-2.6,2.9,.1,-2.4,2.8,2.6),c.addColorStop(0,_(Y(e,.5),.28)),c.addColorStop(1,_(e,0)),n.fillStyle=c,n.fillRect(-6,-1,7,7),n.restore(),c=n.createRadialGradient(-1.4,-1.6,4.3,0,0,6.05),c.addColorStop(0,_(o,0)),c.addColorStop(.7,_(o,.05)),c.addColorStop(1,_(o,.48)),n.fillStyle=c,n.beginPath(),n.arc(0,0,6,0,r),n.fill(),n.strokeStyle=_(Y(e,.55),.55),n.lineWidth=.5,n.beginPath(),n.arc(0,0,5.5,0,r),n.stroke(),n.save(),n.beginPath(),n.arc(0,0,5.9,0,r),n.clip(),c=n.createLinearGradient(-3,-4,2.4,5.2),c.addColorStop(0,_(o,0)),c.addColorStop(.6,_(o,0)),c.addColorStop(1,_(o,.3)),n.fillStyle=c,n.fillRect(-6,-6,12,12),n.restore(),n.fillStyle='rgba(255,255,255,'+(.58+.3*O(a,0,1)).toFixed(3)+')',n.save(),n.translate(-2.74,-2.28),n.rotate(-.9),n.scale(1,.4),n.beginPath(),n.arc(0,0,2.9,0,r),n.fill(),n.restore(),n.fillStyle='rgba(255,255,255,0.9)',n.beginPath(),n.arc(-3.84,.12,.72,0,r),n.fill(),n.fillStyle='rgba(255,255,255,0.35)',n.beginPath(),n.arc(2.5,-3.5,.45,0,r),n.fill(),n.strokeStyle=_(Y(t,.8),.55),n.lineWidth=.55,n.lineCap='round',n.beginPath(),n.arc(0,0,4.66,.5,1.25),n.stroke(),l
}
function ee(t,e,o,a){const l=Math.cos(e),r=Math.sin(e);
for(let e=0;e<4;e++)t.strokeStyle='rgba(5,2,1,'+(.11+.065*e).toFixed(3)+')',t.lineWidth=17.9-1.35*e,t.lineCap='round',t.beginPath(),t.moveTo(l*o+1.8,r*o+3.1),t.lineTo(l*a+1.8,r*a+3.1),t.stroke()
}
function oe(){if(!I)return void(Kt.ppu=2);
Kt.ppu=Zt(),Kt.dotSc=O(46/(6*Kt.ppu),1.05,1.5),Kt.floor=Xt(-100,-100,100,100,function(t){!function(t){const e=l,o=tt(Qt(String(a.theme)+'|floor-v9')),n=e.surface||'wood',i=e.grainDark,d=e.grainLight;
t.save(),t.beginPath(),t.arc(0,0,99.3,0,r),t.clip();
let c=t.createLinearGradient(-64,-74,60,94);
c.addColorStop(0,_(U(e.innerTop,e.lamp,.2*e.lampA/.42+.05),1)),c.addColorStop(.42,_(e.innerTop,1)),c.addColorStop(.8,_(e.innerBot,1)),c.addColorStop(1,_(H(e.innerBot,.72),1)),t.fillStyle=c,t.fillRect(-100,-100,200,200);
let s=-101,f=0;
for(;s<101;){const e=s,a=s+(('jade'===n?21:15)+11*o()),l=a-e;
t.save(),t.beginPath(),t.rect(-104,e,208,l),t.clip();
const c=o();
t.fillStyle=c<.5?_(U(d,[255,255,255],.18),.06+.12*c):_(i,.08+.16*(c-.5)),t.fillRect(-104,e,208,l);
const h=.09*(o()-.5),g=Math.cos(h),u=Math.sin(h),p=5+Math.floor(6*o());
for(let a=0;a<p;a++){const a=e+2+o()*(l-4),r=160*o()-96,n=46+132*o(),c=1.2+2.6*o(),s=5*(o()-.5),f=o()<.3;
t.strokeStyle=f?_(d,.1+.13*o()):_(i,.14+.22*o()),t.lineWidth=.45+1.15*o(),t.beginPath(),t.moveTo(r,a),t.bezierCurveTo(r+.3*n*g-s*u,a+.3*n*u+s*g+c,r+.66*n*g,a+.66*n*u-c,r+n*g,a+n*u+2*(o()-.5)),t.stroke()
}
if(o()<.5){const a=e+3+o()*(l-6),r=120*o()-90,n=30+62*o();
t.strokeStyle=_(i,.36+.22*o()),t.lineWidth=1.2+1.7*o(),t.lineCap='round',t.beginPath(),t.moveTo(r,a),t.lineTo(r+n,a+h*n),t.stroke()
}
if(o()<.22){const a=160*o()-80,n=e+4+o()*(l-8),c=8+14*o();
t.fillStyle=_(i,.5),t.beginPath(),t.ellipse(a,n,c,1.3+o(),0,0,r),t.fill(),t.strokeStyle=_(d,.12),t.lineWidth=.5,t.beginPath(),t.ellipse(a,n-1.4,1.05*c,1.6+o(),0,0,r),t.stroke()
}
t.restore();
const b=o()<.74?1+(o()<.3?1:0):0;
for(let l=0;l<b;l++){const l=176*o()-88,r=1.15;
t.strokeStyle=_(i,.66),t.lineWidth=r,t.beginPath(),t.moveTo(l,e+.6),t.lineTo(l+1.2*(o()-.5),a-.6),t.stroke(),t.strokeStyle=_(d,.18),t.lineWidth=.7,t.beginPath(),t.moveTo(l+1.35,e+.6),t.lineTo(l+1.35,a-.6),t.stroke(),t.fillStyle=_(i,.4),t.fillRect(l-.5,e+.5,2.2,1.2)
}
f>0&&(t.strokeStyle=_(i,.78),t.lineWidth=1.35,t.beginPath(),t.moveTo(-102,e+.8*(o()-.5)),t.bezierCurveTo(-36,e+1.7*(o()-.5),34,e+1.7*(o()-.5),102,e+.8*(o()-.5)),t.stroke(),t.strokeStyle=_(i,.22),t.lineWidth=3.2,t.beginPath(),t.moveTo(-102,e+1.8),t.lineTo(102,e+1.8),t.stroke(),t.strokeStyle=_(d,.2),t.lineWidth=.65,t.beginPath(),t.moveTo(-102,e+2.5),t.lineTo(102,e+2.5),t.stroke()),s=a,f++
}
for(let e=0;e<5;e++){const e=152*o()-76,a=152*o()-76,l=2.2+3.4*o();
t.save(),t.translate(e,a),t.scale(1,.62);
const n=t.createRadialGradient(0,0,0,0,0,2.5*l);
n.addColorStop(0,_(i,.86)),n.addColorStop(.36,_(i,.5)),n.addColorStop(1,_(i,0)),t.fillStyle=n,t.beginPath(),t.arc(0,0,2.5*l,0,r),t.fill();
for(let e=1;e<=4;e++)t.strokeStyle=e%2?_(i,.5):_(d,.2),t.lineWidth=.5+.35*o(),t.beginPath(),t.arc(0,0,l*(.35+.34*e),0,r),t.stroke();
t.restore()
}
if('gilded'===n){for(let e=0;e<24;e++){const e=188*o()-94,a=128*o()-92,l=40+112*o();
t.strokeStyle=_(d,.18+.22*o()),t.lineWidth=.5+.8*o(),t.lineCap='round',t.beginPath(),t.moveTo(a,e),t.bezierCurveTo(a+.3*l,e+4*(o()-.5),a+.7*l,e+4*(o()-.5),a+l,e+2*(o()-.5)),t.stroke()
}
for(let e=0;e<110;e++){const e=190*o()-95,a=190*o()-95;
t.fillStyle=_([255,236,168],.18+.42*o()),t.beginPath(),t.arc(e,a,.3+.5*o(),0,r),t.fill()
}
c=t.createLinearGradient(-70,-80,50,80),c.addColorStop(0,_(e.lamp,.2)),c.addColorStop(.42,_(e.lamp,.06)),c.addColorStop(1,_(e.lamp,0)),t.fillStyle=c,t.fillRect(-100,-100,200,200)
}else if('ruby'===n){for(let e=0;e<150;e++){const e=192*o()-96,a=188*o()-94,l=4+10*o();
t.strokeStyle=o()<.5?_([255,168,178],.05+.07*o()):_(i,.09+.11*o()),t.lineWidth=.5+.5*o(),t.beginPath(),t.moveTo(e,a),t.lineTo(e+1.6*(o()-.5),a+l),t.stroke()
}
c=t.createLinearGradient(-74,-82,46,76),c.addColorStop(0,_(e.lamp,.22)),c.addColorStop(.36,_(e.lamp,.08)),c.addColorStop(.7,_(e.lamp,.02)),c.addColorStop(1,_(i,.18)),t.fillStyle=c,t.fillRect(-100,-100,200,200)
}else if('jade'===n){c=t.createLinearGradient(-92,-74,72,66),c.addColorStop(0,'rgba(228,255,242,0.2)'),c.addColorStop(.26,'rgba(228,255,242,0.04)'),c.addColorStop(.48,'rgba(228,255,242,0.15)'),c.addColorStop(.64,'rgba(228,255,242,0)'),c.addColorStop(1,'rgba(2,22,15,0.34)'),t.fillStyle=c,t.fillRect(-100,-100,200,200);
for(let e=0;e<8;e++){const a=23*e-84+9*o();
t.strokeStyle=_([214,255,236],.07+.1*o()),t.lineWidth=1.8+3.2*o(),t.lineCap='round',t.beginPath(),t.moveTo(-88,a+10),t.bezierCurveTo(-40,a-6,30,a+8,88,a-8),t.stroke()
}
}
c=t.createRadialGradient(-42,-54,2,-38,-48,136),c.addColorStop(0,_(e.lamp,.92*e.lampA)),c.addColorStop(.45,_(e.lamp,.16*e.lampA/.42)),c.addColorStop(1,_(e.lamp,0)),t.fillStyle=c,t.fillRect(-100,-100,200,200),c=t.createRadialGradient(28,-78,0,22,-68,78),c.addColorStop(0,_(e.glow,.24*(.55+e.lampA))),c.addColorStop(.5,_(e.glow,.1*(.55+e.lampA))),c.addColorStop(1,_(e.glow,0)),t.fillStyle=c,t.fillRect(-100,-100,200,200),c=t.createRadialGradient(-18,90,0,-14,86,70),c.addColorStop(0,_(e.lamp,.18)),c.addColorStop(1,_(e.lamp,0)),t.fillStyle=c,t.fillRect(-100,14,200,90),c=t.createRadialGradient(-16,-20,56,0,0,100.2),c.addColorStop(0,'rgba(8,4,2,0)'),c.addColorStop(.62,'rgba(8,4,2,0.10)'),c.addColorStop(.84,'rgba(8,4,2,0.42)'),c.addColorStop(.95,'rgba(6,3,1,0.7)'),c.addColorStop(1,'rgba(4,2,1,0.88)'),t.fillStyle=c,t.beginPath(),t.arc(0,0,100.2,0,r),t.fill(),t.strokeStyle='rgba(5,2,1,0.55)',t.lineWidth=2.4,t.beginPath(),t.arc(0,0,98.4,0,r),t.stroke(),t.restore()
}(t)
}),Kt.glass=Xt(-108.5,-108.5,108.5,108.5,function(t){!function(t){const e=l,o=e.glass,a=e.lamp,n=e.premium,i=e.wax,d=e.flame,c=n?Y(o,.8):[255,255,255];
t.save();
const s=t.createLinearGradient(-72,-72,72,72);
s.addColorStop(0,_(Y(o,.7),.92)),s.addColorStop(.2,_(o,.96)),s.addColorStop(.44,_(U(o,[255,255,255],.18),.8)),s.addColorStop(.68,_(U(o,a,.44),.72)),s.addColorStop(.88,_(U(o,[30,32,40],.5),.82)),s.addColorStop(1,_(U(o,[18,20,26],.6),.86)),t.lineWidth=6.9,t.strokeStyle=s,t.beginPath(),t.arc(0,0,102.75,0,r),t.stroke(),t.lineWidth=1,t.strokeStyle='rgba(20,11,5,0.62)',t.beginPath(),t.arc(0,0,106.2,0,r),t.stroke(),t.lineWidth=.9,t.strokeStyle='rgba(16,9,4,0.5)',t.beginPath(),t.arc(0,0,99.3,0,r),t.stroke(),t.lineWidth=.7,t.strokeStyle=_(Y(o,.62),.52),t.beginPath(),t.arc(0,0,100.1,-2.7,-.55),t.stroke(),t.lineWidth=.8,t.strokeStyle='rgba(10,6,3,0.42)',t.beginPath(),t.arc(0,0,105.4,.2,1.75),t.stroke(),t.lineCap='round',t.lineWidth=1.6,t.strokeStyle=_(Y(o,.86),.5),t.beginPath(),t.arc(0,0,98.2,-2.6,-1.25),t.stroke(),t.lineWidth=1,t.strokeStyle=_(Y(o,.7),.3),t.beginPath(),t.arc(0,0,97.1,-2.45,-1.5),t.stroke(),t.save(),t.beginPath(),t.arc(0,0,99.3,0,r),t.clip(),t.fillStyle=_(n?o:U(o,[255,255,255],.5),n?.1:.05),t.fillRect(-100,-100,200,200);
let f=t.createRadialGradient(-22,-26,52,-6,-8,100.6);
f.addColorStop(0,'rgba(10,6,3,0)'),f.addColorStop(.64,'rgba(10,6,3,0.05)'),f.addColorStop(.83,'rgba(10,6,3,0.28)'),f.addColorStop(.94,'rgba(8,4,2,0.5)'),f.addColorStop(1,'rgba(4,2,1,0.74)'),t.fillStyle=f,t.beginPath(),t.arc(0,0,100.6,0,r),t.fill(),t.strokeStyle='rgba(8,4,2,0.5)',t.lineWidth=2.6,t.beginPath(),t.arc(0,0,98.2,0,r),t.stroke(),t.save(),t.translate(-42,-54),t.rotate(-.66),t.scale(1,.42),f=t.createRadialGradient(0,0,2,0,0,54),f.addColorStop(0,'rgba(255,255,255,0.17)'),f.addColorStop(.5,'rgba(255,255,255,0.06)'),f.addColorStop(1,'rgba(255,255,255,0)'),t.fillStyle=f,t.beginPath(),t.arc(0,0,54,0,r),t.fill(),t.restore();

R9JS03

R9JS04

R9JS05

R9JS06

R9JS07

R9JS08

R9JS09