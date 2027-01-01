R13E01

R13E02

R13E03

R13E04

h=t.createLinearGradient(-86,-90,74,84),h.addColorStop(0,_(Y(e.lamp,.45),.09*(.6+e.lampA))),h.addColorStop(.4,_(e.lamp,.025)),h.addColorStop(.66,'rgba(0,0,0,0)'),h.addColorStop(1,'rgba(0,0,0,0.22)'),t.fillStyle=h,t.fillRect(-102,-102,204,204),h=t.createRadialGradient(-42,-54,2,-38,-48,128),h.addColorStop(0,_(e.lamp,.56*e.lampA)),h.addColorStop(.42,_(e.lamp,.13*e.lampA)),h.addColorStop(1,_(e.lamp,0)),t.fillStyle=h,t.fillRect(-102,-102,204,204),h=t.createRadialGradient(56,-82,0,50,-74,46),h.addColorStop(0,_(e.glow,.16*(.55+e.lampA))),h.addColorStop(.5,_(e.glow,.06*(.55+e.lampA))),h.addColorStop(1,_(e.glow,0)),t.fillStyle=h,t.fillRect(-102,-102,204,204),h=t.createRadialGradient(-10,-12,60,0,0,100.4),h.addColorStop(0,'rgba(6,3,2,0)'),h.addColorStop(.64,'rgba(6,3,2,0.10)'),h.addColorStop(.84,'rgba(5,3,1,0.26)'),h.addColorStop(.95,'rgba(4,2,1,0.44)'),h.addColorStop(1,'rgba(3,2,1,0.62)'),t.fillStyle=h,t.beginPath(),t.arc(0,0,100.4,0,r),t.fill(),t.restore()
}
(t)
}
),Kt.tray=Xt(-109.5,-109.5,109.5,109.5,function(t){!function(t){const e=l,o=e.metal||W.brass,n=e.woodTop,i=e.woodMid,d=e.woodBot,c=e.grainLight,f=e.grainDark,s=U(n,c,.55),h=U(i,n,.62),g=U(i,d,.16),u=U(d,f,.25),p=H(U(d,f,.5),.58),b=U([255,248,236],e.lamp,.32),S=106.6,m=98.2,y=tt(Qt(String(a.theme)+'|trayrim-v1'));t.save(),t.save(),t.beginPath(),t.arc(0,0,m,0,r),t.clip();
let C=t.createRadialGradient(-10,-12,62,0,0,m+.4);C.addColorStop(0,'rgba(5,3,1,0)'),C.addColorStop(.66,'rgba(5,3,1,0.08)'),C.addColorStop(.86,'rgba(4,2,1,0.28)'),C.addColorStop(1,'rgba(3,2,1,0.5)'),t.fillStyle=C,t.beginPath(),t.arc(0,0,m+.4,0,r),t.fill(),t.restore(),C=t.createLinearGradient(-64,-68,64,68),C.addColorStop(0,_(H(u,.58),1)),C.addColorStop(.3,_(H(u,.74),1)),C.addColorStop(.56,_(H(u,.9),1)),C.addColorStop(.82,_(U(u,n,.22),1)),C.addColorStop(1,_(U(u,n,.34),1)),t.strokeStyle=C,t.lineWidth=101-m+.3,t.beginPath(),t.arc(0,0,99.6,0,r),t.stroke(),t.lineCap='round',t.strokeStyle=_(U(g,n,.3),.46),t.lineWidth=1.5,t.beginPath(),t.arc(0,0,99.2,.34,1.5),t.stroke(),t.strokeStyle='rgba(4,2,1,0.42)',t.lineWidth=1.6,t.beginPath(),t.arc(0,0,99.2,-2.9,-1.45),t.stroke(),t.lineCap='butt',t.strokeStyle='rgba(4,2,1,0.72)',t.lineWidth=1.1,t.beginPath(),t.arc(0,0,98.25,0,r),t.stroke(),C=t.createLinearGradient(-66,-70,70,72),C.addColorStop(0,_(U(s,b,.18),1)),C.addColorStop(.2,_(s,1)),C.addColorStop(.44,_(h,1)),C.addColorStop(.66,_(g,1)),C.addColorStop(.86,_(U(g,u,.62),1)),C.addColorStop(1,_(U(g,u,.32),1)),t.strokeStyle=C,t.lineWidth=S-101,t.beginPath(),t.arc(0,0,103.8,0,r),t.stroke();
for(let e=0;e<16;e++){const e=101.6+4.4*y(),o=y()*r,a=.35+1.3*y(),l=y()<.42;t.strokeStyle=l?_(c,.08+.12*y()):_(f,.14+.18*y()),t.lineWidth=.35+.45*y(),t.beginPath(),t.arc(0,0,e,o,o+a),t.stroke()
}
C=t.createLinearGradient(-60,-64,62,66),C.addColorStop(0,_(o.hi,1)),C.addColorStop(.2,_(o.l,1)),C.addColorStop(.46,_(o.m,1)),C.addColorStop(.74,_(o.d,1)),C.addColorStop(1,_(U(o.d,o.m,.35),1)),t.strokeStyle=C,t.lineWidth=1.5,t.beginPath(),t.arc(0,0,103.8,0,r),t.stroke(),t.strokeStyle='rgba(6,3,2,0.58)',t.lineWidth=.34,t.beginPath(),t.arc(0,0,103.05-.12,0,r),t.stroke(),t.beginPath(),t.arc(0,0,104.67,0,r),t.stroke(),t.lineCap='round',t.strokeStyle=_(o.hi,.9),t.lineWidth=.72,t.beginPath(),t.arc(0,0,103.92,-2.72,-1.38),t.stroke(),t.strokeStyle=_(o.hi,.5),t.lineWidth=.42,t.beginPath(),t.arc(0,0,103.46,-2.5,-1.62),t.stroke(),t.strokeStyle='rgba(6,3,2,0.4)',t.lineWidth=.7,t.beginPath(),t.arc(0,0,103.64,.3,1.42),t.stroke(),t.lineCap='butt',t.lineCap='round',t.strokeStyle=_(b,.6),t.lineWidth=.7,t.beginPath(),t.arc(0,0,106.05,-2.96,-1.28),t.stroke(),t.strokeStyle=_(b,.5),t.lineWidth=.62,t.beginPath(),t.arc(0,0,101.52,-2.86,-1.5),t.stroke(),t.strokeStyle='rgba(6,3,2,0.42)',t.lineWidth=1.35,t.beginPath(),t.arc(0,0,106.1,.2,1.46),t.stroke(),t.strokeStyle='rgba(6,3,2,0.5)',t.lineWidth=.95,t.beginPath(),t.arc(0,0,101.46,.16,1.5),t.stroke(),t.lineCap='butt',t.lineCap='round',t.strokeStyle=_(b,.18),t.lineWidth=1.9,t.beginPath(),t.arc(0,0,105.35,-2.84,-1.5),t.stroke(),t.strokeStyle=_(b,.5),t.lineWidth=.85,t.beginPath(),t.arc(0,0,105.4,-2.72,-1.62),t.stroke(),t.strokeStyle='rgba(6,3,2,0.2)',t.lineWidth=2,t.beginPath(),t.arc(0,0,102.25,.3,1.44),t.stroke(),t.strokeStyle='rgba(6,3,2,0.3)',t.lineWidth=1.1,t.beginPath(),t.arc(0,0,102.2,.42,1.34),t.stroke(),t.strokeStyle='rgba(6,3,2,0.24)',t.lineWidth=1.4,t.beginPath(),t.arc(0,0,105.8,.34,1.42),t.stroke(),t.lineCap='butt',t.strokeStyle='rgba(6,3,2,0.5)',t.lineWidth=.6,t.beginPath(),t.arc(0,0,101.05,0,r),t.stroke(),t.strokeStyle=_(p,.94),t.lineWidth=1.15,t.beginPath(),t.arc(0,0,S-.12,0,r),t.stroke(),t.lineCap='round',t.strokeStyle=_(U(u,g,.5),.96),t.lineWidth=1.35,t.beginPath(),t.arc(0,0,S+.46,.16,1.5),t.stroke(),t.strokeStyle=_(g,.68),t.lineWidth=.55,t.beginPath(),t.arc(0,0,S+.96,.34,1.36),t.stroke(),t.lineCap='butt',t.restore()
}
(t)
}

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
