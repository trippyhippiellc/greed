R9JS01

R9JS02

R9JS03

const c=l>0?n:n+i;
t.fillStyle='rgba(6,4,2,0.72)',t.fillRect(c-.7,-a,1.4,h),t.fillStyle='rgba(255,240,200,0.22)',t.fillRect(c+(l>0?1.3:-2),-a,.7,h);
const s=n+i/2,f=.5;
t.fillStyle='rgba(8,4,2,0.5)',t.beginPath(),t.arc(s+.3,f+.5,1.45,0,r),t.fill();
const g=t.createRadialGradient(s-.5,f-.6,.1,s,f,1.35);
g.addColorStop(0,_(e.hi,1)),g.addColorStop(.55,_(e.m,1)),g.addColorStop(1,_(e.e,1)),t.fillStyle=g,t.beginPath(),t.arc(s,f,1.25,0,r),t.fill(),t.lineWidth=.35,t.strokeStyle='rgba(30,16,4,0.78)',t.beginPath(),t.arc(s,f,1.25,0,r),t.stroke(),t.fillStyle='rgba(255,248,222,0.8)',t.beginPath(),t.arc(s-.4,f-.5,.38,0,r),t.fill()
}
t.restore(),t.lineWidth=1,t.strokeStyle='rgba(8,5,2,0.82)',t.beginPath(),pe(t,-50,50,h),t.stroke(),t.lineCap='round',t.lineWidth=.8,t.strokeStyle='rgba(255,250,228,0.5)',t.beginPath(),t.moveTo(-44,-4.85),t.lineTo(44,-4.85),t.stroke()
}),Kt.stud=function(){const t=$t(64,64);
if(!t)return null;
const e=t.cx,o=W.brass;
e.translate(32,32);
let a=e.createRadialGradient(-5,-6,1,0,0,24);
return a.addColorStop(0,_(o.hi,1)),a.addColorStop(.5,_(o.l,1)),a.addColorStop(1,_(o.d,1)),e.fillStyle=a,e.beginPath(),e.arc(0,0,22,0,r),e.fill(),e.lineWidth=2,e.strokeStyle='rgba(40,22,4,0.8)',e.beginPath(),e.arc(0,0,22,0,r),e.stroke(),e.fillStyle='rgba(255,252,226,0.9)',e.beginPath(),e.arc(-6.5,-7.5,5.2,0,r),e.fill(),t
}(),Kt.disc=function(){const t=$t(256,256);
if(!t)return null;
const e=t.cx,o=108,a=W.gold;
W.brass,e.translate(128,128),e.fillStyle='rgba(30,15,4,0.4)',e.beginPath(),e.arc(4,5,o,0,r),e.fill();
let l=e.createRadialGradient(-32,-34,8,0,0,o);
l.addColorStop(0,'#fff6c8'),l.addColorStop(.36,'#ffd85e'),l.addColorStop(.84,'#e09a26'),l.addColorStop(1,'#b4761c'),e.fillStyle=l,e.beginPath(),e.arc(0,0,100,0,r),e.fill(),l=e.createLinearGradient(-o,-o,o,o),l.addColorStop(0,_(a.hi,1)),l.addColorStop(.4,_(a.l,1)),l.addColorStop(.72,_(a.m,1)),l.addColorStop(1,_(a.d,1)),e.lineWidth=15,e.strokeStyle=l,e.beginPath(),e.arc(0,0,101,0,r),e.stroke(),e.lineWidth=3,e.strokeStyle='rgba(86,48,8,0.72)',e.beginPath(),e.arc(0,0,94,0,r),e.stroke(),e.lineWidth=2,e.strokeStyle='rgba(255,238,170,0.6)',e.beginPath(),e.arc(0,0,88,-2.7,-.55),e.stroke();
const n=function(t,o,a,l){e.beginPath();
for(let r=0;r<10;r++){const n=-Math.PI/2+r*Math.PI/5,i=r%2?l:a,d=t+Math.cos(n)*i,c=o+Math.sin(n)*i;
r?e.lineTo(d,c):e.moveTo(d,c)
}
e.closePath()
};
return n(5,7,46,20),e.fillStyle='rgba(120,72,12,0.86)',e.fill(),n(0,0,45,19.5),e.fillStyle='rgba(255,246,200,0.95)',e.fill(),e.lineCap='round',e.strokeStyle='rgba(255,255,255,0.7)',e.lineWidth=5,e.beginPath(),e.arc(0,0,80,-2.55,-1.6),e.stroke(),e.fillStyle='rgba(255,255,255,0.9)',e.beginPath(),e.arc(-44,-46,8,0,r),e.fill(),t
}(),Kt.gold=function(t){const e=$t(t,t);
if(!e)return null;
const o=e.cx,a=107.52;
o.translate(128,128),o.fillStyle='#5c3808',o.beginPath(),o.arc(5.16096,6.23616,a,0,r),o.fill();
let l=o.createLinearGradient(-a,-a,a,a);
l.addColorStop(0,'#8a5a18'),l.addColorStop(.5,'#c98a26'),l.addColorStop(1,'#4e2e06'),o.fillStyle=l,o.beginPath(),o.arc(.03*a,4.08576,a,0,r),o.fill(),l=o.createLinearGradient(-a,-a,a,a),l.addColorStop(0,'#fff2b8'),l.addColorStop(.22,'#ffd85e'),l.addColorStop(.48,'#e0a232'),l.addColorStop(.74,'#a86a16'),l.addColorStop(1,'#6e420e'),o.fillStyle=l,o.beginPath(),o.arc(0,0,a,0,r),o.fill(),o.lineWidth=5.9136,o.strokeStyle='rgba(86,48,8,0.72)',o.beginPath(),o.arc(0,0,99.456,0,r),o.stroke(),o.lineWidth=.03*a,o.strokeStyle='rgba(255,238,170,0.7)',o.beginPath(),o.arc(0,0,94.08,-2.75,-.55),o.stroke(),o.lineWidth=Math.max(.5,2.79552);
for(let t=0;t<44;t++){const e=t*r/44,l=Math.cos(e),n=Math.sin(e);
o.strokeStyle=t%2?'rgba(78,44,8,0.5)':'rgba(255,238,176,0.38)',o.beginPath(),o.moveTo(l*a*.785,n*a*.785),o.lineTo(l*a*.9,n*a*.9),o.stroke()
}
l=o.createRadialGradient(.3*-a,.34*-a,.06*a,0,0,.8*a),l.addColorStop(0,'#fff6cc'),l.addColorStop(.3,'#ffe07a'),l.addColorStop(.62,'#f0b03c'),l.addColorStop(.88,'#c8841e'),l.addColorStop(1,'#a46714'),o.fillStyle=l,o.beginPath(),o.arc(0,0,.78*a,0,r),o.fill(),o.lineWidth=.035*a,o.strokeStyle='rgba(128,78,16,0.75)',o.beginPath(),o.arc(0,0,.78*a,0,r),o.stroke(),o.lineWidth=3.01056,o.strokeStyle='rgba(255,243,190,0.55)',o.beginPath(),o.arc(0,0,.64*a,0,r),o.stroke(),o.lineWidth=2.36544,o.strokeStyle='rgba(124,74,14,0.5)',o.beginPath(),o.arc(-1.29024,-1.29024,.64*a,.2,2.6),o.stroke();
const n=function(t,e,a,l){o.beginPath();
for(let r=0;r<10;r++){const n=-Math.PI/2+r*Math.PI/5,i=r%2?l:a,d=t+Math.cos(n)*i,c=e+Math.sin(n)*i;
r?o.lineTo(d,c):o.moveTo(d,c)
}
o.closePath()
};
return n(4.3008,5.9136,.34*a,16.128),o.fillStyle='rgba(120,72,12,0.86)',o.fill(),n(0,0,.33*a,.145*a),l=o.createLinearGradient(.3*-a,.34*-a,.28*a,.3*a),l.addColorStop(0,'#fffbe0'),l.addColorStop(.45,'#ffe894'),l.addColorStop(1,'#e8a63a'),o.fillStyle=l,o.fill(),o.lineWidth=2.36544,o.strokeStyle='rgba(255,250,220,0.75)',o.beginPath(),o.moveTo(.2*-a,.2*-a),o.lineTo(-8.6016,.26*-a),o.stroke(),o.lineCap='round',o.lineWidth=9.1392,o.strokeStyle='rgba(255,255,255,0.62)',o.beginPath(),o.arc(0,0,.66*a,-2.58,-1.78),o.stroke(),o.lineWidth=4.3008,o.strokeStyle='rgba(255,255,255,0.5)',o.beginPath(),o.arc(0,0,71.5008,-1.55,-1.32),o.stroke(),o.fillStyle='rgba(255,255,255,0.86)',o.beginPath(),o.arc(.42*-a,.46*-a,9.1392,0,r),o.fill(),o.lineWidth=4.3008,o.strokeStyle='rgba(255,196,96,0.45)',o.beginPath(),o.arc(0,0,.8*a,.35,1.25),o.stroke(),e
}(256),Kt.coin=function(t,e,o){const a=$t(o,o);
if(!a)return null;
const l=a.cx;
l.scale(2,2);
const n=e.m,i=e.l,d=e.d,c=function(t,e,o,a){l.fillStyle='rgba(255,255,255,'+a+')',l.beginPath(),l.arc(t,e,o,0,r),l.fill()
},s=function(t,e,o,a,n){l.save(),l.translate(t,e),n&&l.rotate(n),l.scale(1,a/o),l.beginPath(),l.arc(0,0,o,0,r),l.fill(),l.restore()
},f=function(t,e,o){const a=l.createRadialGradient(t,e,3,64,68,o);
return a.addColorStop(0,_(Y(i,.8),1)),a.addColorStop(.17,_(i,1)),a.addColorStop(.46,_(n,1)),a.addColorStop(.84,_(H(n,.9),1)),a.addColorStop(1,_(d,1)),a
},h=function(){return _(U(d,n,.18),.95)
},g=function(t,e,o){const a=l.createRadialGradient(t+2,e+2.4,.2*o,t+3.2,e+3.8,1.12*o);
a.addColorStop(0,'rgba(10,5,2,0.46)'),a.addColorStop(.62,'rgba(10,5,2,0.22)'),a.addColorStop(1,'rgba(10,5,2,0)'),l.fillStyle=a,l.beginPath(),l.arc(t+3.2,e+3.8,1.12*o,0,r),l.fill()
};
if(0===t){const t=52;
g(64,64,54),l.fillStyle=_(H(d,.7),.95),l.beginPath(),l.arc(66,67,t,0,r),l.fill(),l.fillStyle=_(d,.95),l.beginPath(),l.arc(65.4,66.2,t,0,r),l.fill();
const e=l.createLinearGradient(12,12,116,116);
e.addColorStop(0,_(Y(i,.65),1)),e.addColorStop(.26,_(i,1)),e.addColorStop(.56,_(n,1)),e.addColorStop(.84,_(d,1)),e.addColorStop(1,_(H(d,.72),1)),l.fillStyle=e,l.beginPath(),l.arc(64,64,t,0,r),l.fill(),l.lineWidth=3.2,l.strokeStyle=_(d,.85),l.beginPath(),l.arc(64,63.4,t-1.4,0,r),l.stroke(),l.lineWidth=1.8,l.strokeStyle=_(Y(i,.45),.72),l.beginPath(),l.arc(64,63.4,t-6.4,-2.7,-.55),l.stroke(),l.lineWidth=1.5;
for(let t=0;t<44;t++){const e=t*r/44,o=Math.cos(e),a=Math.sin(e);
l.strokeStyle=t%2?_(d,.55):_(Y(i,.4),.42),l.beginPath(),l.moveTo(64+45.4*o,64+45.4*a),l.lineTo(64+50.2*o,64+50.2*a),l.stroke()
}
const o=l.createRadialGradient(48,45,3,64,66,46);
o.addColorStop(0,_(Y(i,.8),1)),o.addColorStop(.3,_(i,1)),o.addColorStop(.62,_(n,1)),o.addColorStop(.9,_(H(n,.82),1)),o.addColorStop(1,_(d,1)),l.fillStyle=o,l.beginPath(),l.arc(64,64,41,0,r),l.fill(),l.lineWidth=2.2,l.strokeStyle=_(d,.8),l.beginPath(),l.arc(64,64,41,0,r),l.stroke(),l.lineWidth=1.6,l.strokeStyle=_(Y(i,.35),.55),l.beginPath(),l.arc(64,64,36.4,0,r),l.stroke();
const a=function(t,e,o,a){l.beginPath();
for(let r=0;r<10;r++){const n=-Math.PI/2+r*Math.PI/5,i=r%2?a:o,d=t+Math.cos(n)*i,c=e+Math.sin(n)*i;
r?l.lineTo(d,c):l.moveTo(d,c)
}
l.closePath()
};
a(65.4,66.2,19.4,8.6),l.fillStyle=_(d,.88),l.fill(),a(64,64,19,8.4),l.fillStyle=_(Y(i,.62),.96),l.fill(),l.fillStyle='rgba(255,255,255,0.88)',s(44,37,15,6.2,-.6),c(86,86,3.4,.5),c(31,80,2.6,.4),l.lineCap='round',l.lineWidth=2.6,l.strokeStyle='rgba(255,255,255,0.55)',l.beginPath(),l.arc(64,64,45.5,-2.62,-1.95),l.stroke(),l.lineWidth=1.5,l.strokeStyle='rgba(255,196,110,0.45)',l.beginPath(),l.arc(64,64,44,.35,1.15),l.stroke()
}else if(1===t){g(64,64,46),l.fillStyle=f(50,48,56),l.beginPath(),l.arc(64,64,42,0,r),l.fill(),l.lineWidth=4.2,l.strokeStyle=h(),l.beginPath(),l.arc(64,64,42,0,r),l.stroke(),l.lineWidth=2,l.strokeStyle=_(Y(i,.5),.6),l.beginPath(),l.arc(64,64,39.4,-2.5,-1.6),l.stroke(),l.lineWidth=4.6,l.strokeStyle=_(Y(i,.6),1),l.beginPath(),l.arc(64,64,32,0,r),l.stroke(),l.strokeStyle=_(Y(n,.15),1),l.lineWidth=3;
for(let t=0;t<8;t++){const e=t*Math.PI/4+.2;
l.beginPath(),l.moveTo(64+8*Math.cos(e),64+8*Math.sin(e)),l.lineTo(64+28*Math.cos(e),64+28*Math.sin(e)),l.stroke()
}
l.fillStyle='rgba(255,255,255,0.93)',s(46,38,13.5,6.6,-.6),c(64,64,5.8,.85),c(82,82,3.6,.5)
}else if(2===t){g(64,64,48);
const t=function(t){l.fillStyle=_(Y(i,.12),1),l.beginPath(),l.moveTo(64+25*t,64),l.lineTo(64+46*t,44),l.lineTo(64+43*t,64),l.lineTo(64+46*t,84),l.closePath(),l.fill(),l.lineWidth=3.2,l.strokeStyle=h(),l.stroke()
};
t(-1),t(1);
const e=function(){l.save(),l.translate(64,64),l.scale(1,.84),l.beginPath(),l.arc(0,0,30.5,0,r),l.restore()
};
l.fillStyle=f(52,48,42),e(),l.fill(),l.lineWidth=4.2,l.strokeStyle=h(),e(),l.stroke(),l.lineWidth=1.8,l.strokeStyle=_(Y(i,.5),.55),l.beginPath(),l.arc(64,64,26,-2.5,-1.7),l.stroke(),l.fillStyle='rgba(255,255,255,0.5)',l.beginPath(),l.moveTo(50,44),l.lineTo(58,40),l.lineTo(75,84),l.lineTo(67,88),l.closePath(),l.fill(),l.beginPath(),l.moveTo(66,40),l.lineTo(72,40),l.lineTo(88,78),l.lineTo(82,82),l.closePath(),l.fill(),l.fillStyle='rgba(255,255,255,0.92)',s(50,50,14.5,7.4,-.6),c(79,79,4.2,.55)
}else if(3===t){g(64,64,48),l.save(),l.translate(64,65),l.rotate(-Math.PI/2),l.beginPath();
for(let t=0;t<10;t++){const e=t*Math.PI/5,o=t%2?23:44;
t?l.lineTo(Math.cos(e)*o,Math.sin(e)*o):l.moveTo(Math.cos(e)*o,Math.sin(e)*o)
}
l.closePath(),l.restore(),l.fillStyle=f(52,50,52),l.fill(),l.lineWidth=4.2,l.strokeStyle=h(),l.stroke(),l.lineWidth=1.8,l.strokeStyle=_(Y(i,.55),.5),l.beginPath(),l.arc(64,64,38,-2.45,-1.75),l.stroke(),l.fillStyle='rgba(255,255,255,0.85)',s(51,46,12.5,6.4,-.6);

R9JS05

R9JS06

R9JS07

R9JS08

R9JS09