R12E01

R12E02

R12E03

R12E04

for(let e=0;e<5;e++){const e=152*o()-76,a=152*o()-76,l=2.2+3.4*o();t.save(),t.translate(e,a),t.scale(1,.62);
const n=t.createRadialGradient(0,0,0,0,0,2.5*l);n.addColorStop(0,_(i,.86)),n.addColorStop(.36,_(i,.5)),n.addColorStop(1,_(i,0)),t.fillStyle=n,t.beginPath(),t.arc(0,0,2.5*l,0,r),t.fill();
for(let e=1;e<=4;e++)t.strokeStyle=e%2?_(i,.5):_(d,.2),t.lineWidth=.5+.35*o(),t.beginPath(),t.arc(0,0,l*(.35+.34*e),0,r),t.stroke();
t.restore()
}
if('gilded'===n){for(let e=0;e<24;e++){const e=188*o()-94,a=128*o()-92,l=40+112*o();t.strokeStyle=_(d,.18+.22*o()),t.lineWidth=.5+.8*o(),t.lineCap='round',t.beginPath(),t.moveTo(a,e),t.bezierCurveTo(a+.3*l,e+4*(o()-.5),a+.7*l,e+4*(o()-.5),a+l,e+2*(o()-.5)),t.stroke()
}
for(let e=0;e<110;e++){const e=190*o()-95,a=190*o()-95;t.fillStyle=_([255,236,168],.18+.42*o()),t.beginPath(),t.arc(e,a,.3+.5*o(),0,r),t.fill()
}
h=t.createLinearGradient(-70,-80,50,80),h.addColorStop(0,_(e.lamp,.2)),h.addColorStop(.42,_(e.lamp,.06)),h.addColorStop(1,_(e.lamp,0)),t.fillStyle=h,t.fillRect(-100,-100,200,200)
}
else if('ruby'===n){for(let e=0;e<150;e++){const e=192*o()-96,a=188*o()-94,l=4+10*o();t.strokeStyle=o()<.5?_([255,168,178],.05+.07*o()):_(i,.09+.11*o()),t.lineWidth=.5+.5*o(),t.beginPath(),t.moveTo(e,a),t.lineTo(e+1.6*(o()-.5),a+l),t.stroke()
}
h=t.createLinearGradient(-74,-82,46,76),h.addColorStop(0,_(e.lamp,.22)),h.addColorStop(.36,_(e.lamp,.08)),h.addColorStop(.7,_(e.lamp,.02)),h.addColorStop(1,_(i,.18)),t.fillStyle=h,t.fillRect(-100,-100,200,200)
}
else if('jade'===n){h=t.createLinearGradient(-92,-74,72,66),h.addColorStop(0,'rgba(228,255,242,0.2)'),h.addColorStop(.26,'rgba(228,255,242,0.04)'),h.addColorStop(.48,'rgba(228,255,242,0.15)'),h.addColorStop(.64,'rgba(228,255,242,0)'),h.addColorStop(1,'rgba(2,22,15,0.34)'),t.fillStyle=h,t.fillRect(-100,-100,200,200);
for(let e=0;e<8;e++){const a=23*e-84+9*o();t.strokeStyle=_([214,255,236],.07+.1*o()),t.lineWidth=1.8+3.2*o(),t.lineCap='round',t.beginPath(),t.moveTo(-88,a+10),t.bezierCurveTo(-40,a-6,30,a+8,88,a-8),t.stroke()
}
}
t.fillStyle='rgba(20,18,16,0.15)',t.fillRect(-104,-104,208,208),h=t.createRadialGradient(-42,-54,2,-38,-48,136),h.addColorStop(0,_(e.lamp,.92*e.lampA)),h.addColorStop(.45,_(e.lamp,.16*e.lampA/.42)),h.addColorStop(1,_(e.lamp,0)),t.fillStyle=h,t.fillRect(-100,-100,200,200),h=t.createRadialGradient(48,-74,0,42,-64,78),h.addColorStop(0,_(e.glow,.24*(.55+e.lampA))),h.addColorStop(.5,_(e.glow,.1*(.55+e.lampA))),h.addColorStop(1,_(e.glow,0)),t.fillStyle=h,t.fillRect(-100,-100,200,200),h=t.createRadialGradient(-18,90,0,-14,86,70),h.addColorStop(0,_(e.lamp,.18)),h.addColorStop(1,_(e.lamp,0)),t.fillStyle=h,t.fillRect(-100,14,200,90),h=t.createRadialGradient(-16,-20,56,0,0,100.2),h.addColorStop(0,'rgba(8,4,2,0)'),h.addColorStop(.62,'rgba(8,4,2,0.06)'),h.addColorStop(.84,'rgba(8,4,2,0.30)'),h.addColorStop(.95,'rgba(6,3,1,0.54)'),h.addColorStop(1,'rgba(4,2,1,0.8)'),t.fillStyle=h,t.beginPath(),t.arc(0,0,100.2,0,r),t.fill(),t.strokeStyle='rgba(5,2,1,0.45)',t.lineWidth=2,t.beginPath(),t.arc(0,0,98.6,0,r),t.stroke(),t.restore()
}
(t)
}
),Kt.glass=Xt(-110.5,-110.5,110.5,110.5,function(t){!function(t){const e=l,o=e.glass,a=e.lamp,n=e.premium,i=e.wax,d=e.flame,c=n?Y(o,.8):[255,255,255];t.save();
const s=e.metal||W.brass,f=U(o,[34,52,42],.66),h=U(f,[150,175,158],.3),g=U(f,[10,16,14],.5),p=t.createLinearGradient(-72,-72,72,72);p.addColorStop(0,_(h,.74)),p.addColorStop(.24,_(U(f,o,.14),.78)),p.addColorStop(.52,_(f,.82)),p.addColorStop(.78,_(g,.86)),p.addColorStop(1,_(U(g,[8,12,10],.45),.9)),t.lineCap='butt',t.lineWidth=1.9,t.strokeStyle=p,t.beginPath(),t.arc(0,0,103.9,0,r),t.stroke(),t.lineWidth=1,t.strokeStyle='rgba(18,26,22,0.34)',t.beginPath(),t.arc(0,0,102.5,0,r),t.stroke(),t.lineCap='round',t.lineWidth=1.2,t.strokeStyle='rgba(214,230,220,0.26)',t.beginPath(),t.arc(0,0,104,-2.7,-1.25),t.stroke(),t.lineCap='butt',t.lineWidth=.9,t.strokeStyle='rgba(18,14,10,0.42)',t.beginPath(),t.arc(0,0,105.1,0,r),t.stroke(),t.lineCap='round',t.lineWidth=1.4,t.strokeStyle=_(Y(o,.86),.3),t.beginPath(),t.arc(0,0,98.2,-2.6,-1.25),t.stroke(),t.lineWidth=1,t.strokeStyle=_(Y(o,.7),.18),t.beginPath(),t.arc(0,0,97.1,-2.45,-1.5),t.stroke(),t.save(),t.beginPath(),t.arc(0,0,99.3,0,r),t.clip(),t.fillStyle=_(n?o:U(o,[255,255,255],.5),n?.1:.05),t.fillRect(-100,-100,200,200);

R12E06

R12E07

R12E08

R12E09

R12E10

R12E11

R12E12

R12E13

R12E14

R12E15

R12E16

R12E17

R12E18

R12E19
