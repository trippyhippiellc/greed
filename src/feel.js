R13E01

R13E02

R13E03

R13E04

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

else{t.fillStyle=_(U(m,[28,14,8],.12),.96),t.beginPath(),t.arc(0,0,C+1.25,0,r),t.fill(),t.lineWidth=.5,t.strokeStyle='rgba(18,9,4,0.6)',t.beginPath(),t.arc(0,0,C+1.5,0,r),t.stroke();
const e=t.createRadialGradient(.34*-C,.4*-C,.04*C,0,0,1.06*C);e.addColorStop(0,'#ffffff'),e.addColorStop(.14,_(U(S,i.l,.8),1)),e.addColorStop(.46,_(U(S,i.l,.18),1)),e.addColorStop(.8,_(S,1)),e.addColorStop(.93,_(m,1)),e.addColorStop(1,_(H(m,.8),1)),t.fillStyle=e,t.beginPath(),t.arc(0,0,C,0,r),t.fill()
}
const w=.02*-C,T=.44*C,R=.4*C,W=.43*C;for(let e=-1;e<=1;e+=2)t.fillStyle='rgba(34,16,10,0.97)',t.save(),t.translate(w,e*T),t.scale(1,W/R),t.beginPath(),t.arc(0,0,R,0,r),t.fill(),t.restore(),t.fillStyle='rgba(255,255,255,0.97)',t.beginPath(),t.arc(w-.3*R,e*T-.34*W,.46*R,0,r),t.fill(),t.fillStyle='rgba(255,255,255,0.74)',t.beginPath(),t.arc(w+.36*R,e*T+.32*W,.2*R,0,r),t.fill();
const G=O(.16+.84*wt+.22*Tt,0,1.18),A=.68*C,L=C*(.15+.09*G),B=C*(.055+.33*G);t.save(),t.translate(A,0),t.fillStyle='rgba(30,12,8,0.97)',t.save(),t.scale(1,B/L),t.beginPath(),t.arc(0,0,L,0,r),t.restore(),t.fill(),G>.42&&(t.fillStyle='rgba(224,86,106,0.92)',t.save(),t.translate(.1,.42*B),t.scale(1,.62),t.beginPath(),t.arc(0,0,.62*L,0,r),t.restore(),t.fill(),t.strokeStyle=_(Y(i.l,.4),.5),t.lineWidth=.45,t.lineCap='round',t.beginPath(),t.arc(0,0,L,.5,1.3),t.stroke()),t.restore(),t.restore(),function(t,e,o){const a=Y(E,.55),n=Y(E,.82);if(Bt>0){const e=O(Bt/.24,0,1),o=e*e,a=c+2.5+15*(1-e);t.save();
const l=t.createRadialGradient(Ft,Nt,0,Ft,Nt,a);l.addColorStop(0,'rgba(255,252,244,'+(.8*o).toFixed(3)+')'),l.addColorStop(.55,_(n,(.45*o).toFixed(3))),l.addColorStop(1,_(n,0)),t.fillStyle=l,t.beginPath(),t.arc(Ft,Nt,a,0,r),t.fill(),t.strokeStyle='rgba(255,252,244,'+(.9*e).toFixed(3)+')',t.lineWidth=1.2+1.4*e,t.beginPath(),t.arc(Ft,Nt,c+1.6+8*(1-e),0,r),t.stroke(),t.restore()
}
if(Wt<=0)return;
const i=O(Wt/Gt,0,1),d=O((1-i)/.06,0,1)*O((i-.03)/.24,0,1);if(d<=.01)return;
const f=c,s=f+4.4+.35*Math.sin(7*o);t.save(),t.translate(e.x,e.y);
const h=t.createRadialGradient(0,0,.55*f,0,0,1.06*s);h.addColorStop(0,_(n,(.08*d).toFixed(3))),h.addColorStop(.78,_(n,(.28*d).toFixed(3))),h.addColorStop(.94,_(Y(E,.75),(.55*d).toFixed(3))),h.addColorStop(1,_(n,0)),t.fillStyle=h,t.beginPath(),t.arc(0,0,1.06*s,0,r),t.fill(),t.strokeStyle=_(l.shade,(.2*d).toFixed(3)),t.lineWidth=6.4,t.beginPath(),t.arc(0,0,s,0,r),t.stroke(),t.strokeStyle=_(a,.92*d+.04),t.lineWidth=2.6,t.beginPath(),t.arc(0,0,s,0,r),t.stroke(),t.strokeStyle='rgba(255,252,244,'+(.95*d+.03).toFixed(3)+')',t.lineWidth=1,t.beginPath(),t.arc(0,0,s,0,r),t.stroke(),t.strokeStyle='rgba(255,255,255,'+(.9*d).toFixed(3)+')',t.lineWidth=.9,t.lineCap='round',t.beginPath(),t.arc(0,0,.74*s,-2.55,-1.65),t.stroke(),t.beginPath(),t.arc(0,0,.74*s,-1.42,-1.22),t.stroke(),t.fillStyle='rgba(255,255,255,'+(.7*d).toFixed(3)+')',t.beginPath(),t.arc(.48*-s,.56*-s,.8,0,r),t.fill(),t.restore()
}
(t,n,o)
}
function Ie(t){for(let e=0;e<dt.length;e++){const o=dt[e],a=O(o.l/o.m,0,1);if(5===o.k){const e=o.z*(.72+.28*Math.min(1,8*o.age)),a=o.age<.05?o.age/.05:1;t.globalAlpha=a,t.fillStyle='rgba(8,4,2,0.35)',t.beginPath(),t.arc(o.x+.14*e,o.y+.3*e,e+.4,0,r),t.fill(),t.fillStyle='#b4761c',t.beginPath(),t.arc(o.x,o.y,e,0,r),t.fill(),t.fillStyle=_(o.rgb,1),t.beginPath(),t.arc(o.x,o.y,.8*e,0,r),t.fill(),t.fillStyle='rgba(255,255,255,0.85)',t.beginPath(),t.arc(o.x-.3*e,o.y-.34*e,.28*e,0,r),t.fill(),t.globalAlpha=1;
continue
}
if(7===o.k){const e=Math.max(.4,o.z*(.5+.85*(1-a)));t.fillStyle=_(o.rgb,Math.min(.42,.36*a*a)),t.beginPath(),t.arc(o.x,o.y,e,0,r),t.fill(),t.fillStyle='rgba(255,255,255,'+(.1*a).toFixed(3)+')',t.beginPath(),t.arc(o.x-.25*e,o.y-.3*e,.5*e,0,r),t.fill();
continue
}
const l=Math.max(.2,o.z*(.35+.65*a));if(1===o.k){t.fillStyle=_(o.rgb,a),t.beginPath();
for(let e=0;e<8;e++){const a=e*Math.PI/4,r=e%2?.32*l:l;e?t.lineTo(o.x+Math.cos(a)*r,o.y+Math.sin(a)*r):t.moveTo(o.x+Math.cos(a)*r,o.y+Math.sin(a)*r)
}
t.closePath(),t.fill()
}
else 2===o.k?(t.fillStyle=_(o.rgb,.7*a),t.beginPath(),t.arc(o.x,o.y,l,0,r),t.fill(),t.fillStyle='rgba(255,255,255,'+(.4*a).toFixed(3)+')',t.beginPath(),t.arc(o.x-.28*l,o.y-.32*l,.3*l,0,r),t.fill()):3===o.k?(t.fillStyle=_(o.rgb,.14*a),t.beginPath(),t.arc(o.x,o.y,l,0,r),t.fill(),t.strokeStyle=_(o.rgb,.85*a),t.lineWidth=.32,t.beginPath(),t.arc(o.x,o.y,l,0,r),t.stroke(),t.fillStyle='rgba(255,255,255,'+(.8*a).toFixed(3)+')',t.beginPath(),t.arc(o.x-.32*l,o.y-.34*l,.24*l,0,r),t.fill()):(t.fillStyle=_(o.rgb,a*a),t.beginPath(),t.arc(o.x,o.y,l,0,r),t.fill())
}
}
let Ee=null;function De(t,e,o){const{w:a,ui:l,ss:n}=A,i=function(){if(null===Ee)try{Ee=!('undefined'==typeof document||!document.getElementById||!document.getElementById('hud-pot'))
}
catch(t){Ee=!1
}
return Ee
}
(),d=n.left+18*l,c=a-n.right-18*l,f=(d+c)/2,s='rgba(255,236,208,0.95)',h='rgba(255,226,192,0.8)';t.save(),'over'===e.status&&(t.globalAlpha=.45);

R13E16

R13E17

R13E18
