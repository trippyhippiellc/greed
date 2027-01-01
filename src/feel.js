R11E01

R11E02

R11E03

R11E04

R11E05

R11E06

R11E07

R11E08

R11E09

for(let t=0;t<44;t++){const e=t*r/44,l=Math.cos(e),n=Math.sin(e);o.strokeStyle=t%2?'rgba(78,44,8,0.5)':'rgba(255,238,176,0.38)',o.beginPath(),o.moveTo(l*a*.785,n*a*.785),o.lineTo(l*a*.9,n*a*.9),o.stroke()
}
l=o.createRadialGradient(.3*-a,.34*-a,.06*a,0,0,.8*a),l.addColorStop(0,'#fff6cc'),l.addColorStop(.3,'#ffe07a'),l.addColorStop(.62,'#f0b03c'),l.addColorStop(.88,'#c8841e'),l.addColorStop(1,'#a46714'),o.fillStyle=l,o.beginPath(),o.arc(0,0,.78*a,0,r),o.fill(),o.lineWidth=.035*a,o.strokeStyle='rgba(128,78,16,0.75)',o.beginPath(),o.arc(0,0,.78*a,0,r),o.stroke(),o.lineWidth=3.01056,o.strokeStyle='rgba(255,243,190,0.55)',o.beginPath(),o.arc(0,0,.64*a,0,r),o.stroke(),o.lineWidth=2.36544,o.strokeStyle='rgba(124,74,14,0.5)',o.beginPath(),o.arc(-1.29024,-1.29024,.64*a,.2,2.6),o.stroke();
const n=function(t,e,a,l){o.beginPath();
for(let r=0;r<10;r++){const n=-Math.PI/2+r*Math.PI/5,i=r%2?l:a,d=t+Math.cos(n)*i,c=e+Math.sin(n)*i;r?o.lineTo(d,c):o.moveTo(d,c)
}
o.closePath()
}
;return n(4.3008,5.9136,.34*a,16.128),o.fillStyle='rgba(120,72,12,0.86)',o.fill(),n(0,0,.33*a,.145*a),l=o.createLinearGradient(.3*-a,.34*-a,.28*a,.3*a),l.addColorStop(0,'#fffbe0'),l.addColorStop(.45,'#ffe894'),l.addColorStop(1,'#e8a63a'),o.fillStyle=l,o.fill(),o.lineWidth=2.36544,o.strokeStyle='rgba(255,250,220,0.75)',o.beginPath(),o.moveTo(.2*-a,.2*-a),o.lineTo(-8.6016,.26*-a),o.stroke(),o.lineCap='round',o.lineWidth=9.1392,o.strokeStyle='rgba(255,255,255,0.62)',o.beginPath(),o.arc(0,0,.66*a,-2.58,-1.78),o.stroke(),o.lineWidth=4.3008,o.strokeStyle='rgba(255,255,255,0.5)',o.beginPath(),o.arc(0,0,71.5008,-1.55,-1.32),o.stroke(),o.fillStyle='rgba(255,255,255,0.86)',o.beginPath(),o.arc(.42*-a,.46*-a,9.1392,0,r),o.fill(),o.lineWidth=4.3008,o.strokeStyle='rgba(255,196,96,0.45)',o.beginPath(),o.arc(0,0,.8*a,.35,1.25),o.stroke(),e
}
(256),Kt.coin=function(t,e,o){const a=$t(o,o);if(!a)return null;
const l=a.cx;l.scale(2,2);
const n=e.m,i=e.l,d=e.d,c=function(t,e,o,a){l.fillStyle='rgba(255,255,255,'+a+')',l.beginPath(),l.arc(t,e,o,0,r),l.fill()
}
,s=function(t,e,o,a,n){l.save(),l.translate(t,e),n&&l.rotate(n),l.scale(1,a/o),l.beginPath(),l.arc(0,0,o,0,r),l.fill(),l.restore()
}
,f=function(t,e,o){const a=l.createRadialGradient(t,e,3,64,68,o);return a.addColorStop(0,_(Y(i,.8),1)),a.addColorStop(.17,_(i,1)),a.addColorStop(.46,_(n,1)),a.addColorStop(.84,_(H(n,.9),1)),a.addColorStop(1,_(d,1)),a
}
,h=function(){return _(U(d,n,.18),.95)
}
,g=function(t,e,o){const a=l.createRadialGradient(t+2,e+2.4,.2*o,t+3.2,e+3.8,1.12*o);a.addColorStop(0,'rgba(10,5,2,0.46)'),a.addColorStop(.62,'rgba(10,5,2,0.22)'),a.addColorStop(1,'rgba(10,5,2,0)'),l.fillStyle=a,l.beginPath(),l.arc(t+3.2,e+3.8,1.12*o,0,r),l.fill()
}
;if(0===t){const t=52;g(64,64,54),l.fillStyle=_(H(d,.7),.95),l.beginPath(),l.arc(66,67,t,0,r),l.fill(),l.fillStyle=_(d,.95),l.beginPath(),l.arc(65.4,66.2,t,0,r),l.fill();
const e=l.createLinearGradient(12,12,116,116);e.addColorStop(0,_(Y(i,.65),1)),e.addColorStop(.26,_(i,1)),e.addColorStop(.56,_(n,1)),e.addColorStop(.84,_(d,1)),e.addColorStop(1,_(H(d,.72),1)),l.fillStyle=e,l.beginPath(),l.arc(64,64,t,0,r),l.fill(),l.lineWidth=3.2,l.strokeStyle=_(d,.85),l.beginPath(),l.arc(64,63.4,t-1.4,0,r),l.stroke(),l.lineWidth=1.8,l.strokeStyle=_(Y(i,.45),.72),l.beginPath(),l.arc(64,63.4,t-6.4,-2.7,-.55),l.stroke(),l.lineWidth=1.5;
for(let t=0;t<44;t++){const e=t*r/44,o=Math.cos(e),a=Math.sin(e);l.strokeStyle=t%2?_(d,.55):_(Y(i,.4),.42),l.beginPath(),l.moveTo(64+45.4*o,64+45.4*a),l.lineTo(64+50.2*o,64+50.2*a),l.stroke()
}
const o=l.createRadialGradient(48,45,3,64,66,46);o.addColorStop(0,_(Y(i,.8),1)),o.addColorStop(.3,_(i,1)),o.addColorStop(.62,_(n,1)),o.addColorStop(.9,_(H(n,.82),1)),o.addColorStop(1,_(d,1)),l.fillStyle=o,l.beginPath(),l.arc(64,64,41,0,r),l.fill(),l.lineWidth=2.2,l.strokeStyle=_(d,.8),l.beginPath(),l.arc(64,64,41,0,r),l.stroke(),l.lineWidth=1.6,l.strokeStyle=_(Y(i,.35),.55),l.beginPath(),l.arc(64,64,36.4,0,r),l.stroke();
const a=function(t,e,o,a){l.beginPath();
for(let r=0;r<10;r++){const n=-Math.PI/2+r*Math.PI/5,i=r%2?a:o,d=t+Math.cos(n)*i,c=e+Math.sin(n)*i;r?l.lineTo(d,c):l.moveTo(d,c)
}
l.closePath()
}
;a(65.4,66.2,19.4,8.6),l.fillStyle=_(d,.88),l.fill(),a(64,64,19,8.4),l.fillStyle=_(Y(i,.62),.96),l.fill(),l.fillStyle='rgba(255,255,255,0.88)',s(44,37,15,6.2,-.6),c(86,86,3.4,.5),c(31,80,2.6,.4),l.lineCap='round',l.lineWidth=2.6,l.strokeStyle='rgba(255,255,255,0.55)',l.beginPath(),l.arc(64,64,45.5,-2.62,-1.95),l.stroke(),l.lineWidth=1.5,l.strokeStyle='rgba(255,196,110,0.45)',l.beginPath(),l.arc(64,64,44,.35,1.15),l.stroke()
}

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
