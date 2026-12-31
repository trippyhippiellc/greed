/*R7F1*/

/*R7F2*/

/*R7F3*/

t.fill()}}function ye(t){for(let e=0;e<ct.length;e++){const a=ct[e];if(a.d>0)continue;const o=1-a.l/a.m,l=1-Math.pow(1-o,3);t.strokeStyle=J(a.rgb,.8*(1-o)),t.lineWidth=a.w*(1-.55*o),t.beginPath(),t.arc(a.x,a.y,a.r0+(a.r1-a.r0)*l,0,n),t.stroke()}}function pe(t,e){const a=l.lamp,o=l.lampA;t.save(),
t.beginPath(),t.arc(0,0,99.3,0,n);const r=t.createLinearGradient(-60,-92,48,96);r.addColorStop(0,J(Y(l.innerTop,a,.16*o/.42),1)),r.addColorStop(.55,J(l.innerTop,1)),r.addColorStop(1,J(l.innerBot,1)),t.fillStyle=r,t.fill(),t.save(),t.beginPath(),t.arc(0,0,99.3,0,n),t.clip()
;const i=t.createRadialGradient(-48,-58,2,-42,-52,132);i.addColorStop(0,J(a,.42*o/.42)),i.addColorStop(.45,J(a,.16*o/.42)),i.addColorStop(1,J(a,0)),t.fillStyle=i,t.fillRect(-100,-100,200,200);const s=tt(97);for(let e=0;e<5;e++){const a=35*e-76+8*s()
;t.fillStyle=e%2?"rgba(255,214,160,0.05)":"rgba(8,4,2,0.11)",t.beginPath(),t.moveTo(-100,a),t.bezierCurveTo(-40,a-6-4*s(),30,a+7+4*s(),100,a-2),t.lineTo(100,a+9+5*s()),t.bezierCurveTo(30,a+17,-40,a+4,-100,a+10),t.closePath(),t.fill()}const c=t.createRadialGradient(-8,-10,52,0,0,99.3)
;c.addColorStop(0,"rgba(8,4,2,0)"),c.addColorStop(.7,"rgba(8,4,2,0.10)"),c.addColorStop(.92,"rgba(8,4,2,0.46)"),c.addColorStop(1,"rgba(6,3,1,0.8)"),t.fillStyle=c,t.beginPath(),t.arc(0,0,99.3,0,n),t.fill();const d=t.createRadialGradient(-18,90,0,-18,88,62);if(d.addColorStop(0,J(a,.16)),
d.addColorStop(1,J(a,0)),t.fillStyle=d,t.fillRect(-100,20,200,82),Ft>0){const e=t.createRadialGradient(34,-66,4,34,-56,150);e.addColorStop(0,J(u,.17*Ft)),e.addColorStop(1,J(u,0)),t.fillStyle=e,t.fillRect(-100,-100,200,200)}t.restore(),t.restore()}function me(t,e){const a=l.glass,o=l.lamp;t.save()
;const r=t.createLinearGradient(-72,-72,72,72);r.addColorStop(0,J(H(a,.55),.85)),r.addColorStop(.3,J(a,.55)),r.addColorStop(.62,J(Y(a,o,.4),.36)),r.addColorStop(1,J(Y(a,[34,34,40],.45),.62)),t.lineWidth=105.6-99.3,t.strokeStyle=r,t.beginPath(),t.arc(0,0,(105.6+99.3)/2,0,n),t.stroke(),
t.lineWidth=1.15,t.strokeStyle="rgba(22,12,6,0.75)",t.beginPath(),t.arc(0,0,105.6,0,n),t.stroke(),t.lineWidth=1,t.strokeStyle="rgba(16,9,4,0.55)",t.beginPath(),t.arc(0,0,99.3,0,n),t.stroke(),t.lineCap="round",t.strokeStyle="rgba(255,255,255,0.86)",t.lineWidth=2.1,t.beginPath(),
t.arc(0,0,102.6,-2.62,-1.34),t.stroke(),t.lineWidth=1.7,t.beginPath(),t.arc(0,0,102.6,-1.2,-.94),t.stroke(),t.strokeStyle="rgba(255,255,255,0.34)",t.lineWidth=1.3,t.beginPath(),t.arc(0,0,103.5,.46,.94),t.stroke(),t.strokeStyle=J(o,.5),t.lineWidth=1.7,t.beginPath(),t.arc(0,0,102.3,1.9,2.52),
t.stroke(),t.save(),t.beginPath(),t.arc(0,0,99.3,0,n),t.clip(),t.save(),t.translate(-42,-54),t.rotate(-.66),t.scale(1,.42);const i=t.createRadialGradient(0,0,2,0,0,46);if(i.addColorStop(0,"rgba(255,255,255,0.24)"),i.addColorStop(.6,"rgba(255,255,255,0.08)"),i.addColorStop(1,"rgba(255,255,255,0)"),
t.fillStyle=i,t.beginPath(),t.arc(0,0,46,0,n),t.fill(),t.restore(),t.strokeStyle="rgba(255,255,255,0.24)",t.lineWidth=1.5,t.beginPath(),t.arc(0,0,86,-2.52,-1.95),t.stroke(),t.strokeStyle="rgba(255,255,255,0.12)",t.lineWidth=1,t.beginPath(),t.arc(0,0,80,-2.3,-1.95),t.stroke(),t.restore(),Nt>0){
const e=Nt*Nt;t.strokeStyle=J(L,.6*e),t.lineWidth=6,t.beginPath(),t.arc(0,0,101.8,0,n),t.stroke(),t.strokeStyle=J(H(L,.5),.7*e),t.lineWidth=1.8,t.beginPath(),t.arc(0,0,101.8,0,n),t.stroke()}t.lineCap="butt",t.restore()}function Se(t,e){const a=55,o=5.2,l=-110.6,r=-102;t.save(),t.save(),
t.translate(0,-95.5),t.scale(1,.22);const i=t.createRadialGradient(0,0,6,0,0,62);i.addColorStop(0,"rgba(8,4,2,0.6)"),i.addColorStop(.7,"rgba(8,4,2,0.28)"),i.addColorStop(1,"rgba(8,4,2,0)"),t.fillStyle=i,t.beginPath(),t.arc(0,0,62,0,n),t.fill(),t.restore();const s=()=>{t.beginPath(),t.moveTo(a,l),
t.lineTo(a,r),t.save(),t.translate(0,r),t.scale(1,o/a),t.arc(0,0,a,0,Math.PI),t.restore(),t.lineTo(-55,l),t.save(),t.translate(0,l),t.scale(1,o/a),t.arc(0,0,a,Math.PI,n),t.restore(),t.closePath()};s();const c=t.createLinearGradient(-55,0,a,0);c.addColorStop(0,"#6a4114"),c.addColorStop(.2,"#b07a2c"),
c.addColorStop(.4,"#e8bc60"),c.addColorStop(.52,"#ffeeb0"),c.addColorStop(.64,"#d6a044"),c.addColorStop(.84,"#9a6824"),c.addColorStop(1,"#5c3810"),t.fillStyle=c,t.fill(),t.save(),s(),t.clip();const d=t.createLinearGradient(0,l-o,0,-96.8);d.addColorStop(0,"rgba(255,246,206,0.34)"),
d.addColorStop(.5,"rgba(255,220,150,0)"),d.addColorStop(1,"rgba(40,22,6,0.42)"),t.fillStyle=d,t.fillRect(-57,-117.8,114,r-l+10.4+4);for(let e=-50.6;e<=50.6;e+=6.3)t.strokeStyle="rgba(58,32,8,0.42)",t.lineWidth=1.25,t.beginPath(),t.moveTo(e,l-o),t.lineTo(e,-96.8),t.stroke(),
t.strokeStyle="rgba(255,240,190,0.28)",t.lineWidth=.75,t.beginPath(),t.moveTo(e+1.5,l-o),t.lineTo(e+1.5,-96.8),t.stroke();t.restore(),t.save(),t.translate(0,l),t.scale(1,o/a);const f=t.createLinearGradient(-55,0,a,0);f.addColorStop(0,"#8a5a1c"),f.addColorStop(.3,"#d6a044"),
f.addColorStop(.52,"#fff0b8"),f.addColorStop(.78,"#b8822e"),f.addColorStop(1,"#6e4414"),t.fillStyle=f,t.beginPath(),t.arc(0,0,a,0,n),t.fill(),t.restore(),t.lineWidth=1.1,t.strokeStyle="rgba(52,28,6,0.7)",t.save(),t.translate(0,l),t.scale(1,o/a),t.beginPath(),t.arc(0,0,a,0,n),t.restore(),t.stroke(),
t.lineWidth=.9,t.strokeStyle="rgba(92,56,16,0.55)",t.save(),t.translate(0,l),t.scale(1,o/a),t.beginPath(),t.arc(0,0,46,0,n),t.restore(),t.stroke(),t.lineWidth=1,t.strokeStyle="rgba(255,226,160,0.55)",t.save(),t.translate(0,r),t.scale(1,o/a),t.beginPath(),t.arc(0,0,54.3,.35,Math.PI-.35),t.restore(),
t.stroke();for(let e=-1;e<=1;e++){const a=31*e,o=1.4-106.3,l=t.createRadialGradient(a-.7,o-.8,.2,a,o,2.3);l.addColorStop(0,"#fff3c2"),l.addColorStop(.55,"#c89438"),l.addColorStop(1,"#5e3a12"),t.fillStyle=l,t.beginPath(),t.arc(a,o,2.2,0,n),t.fill(),t.lineWidth=.5,t.strokeStyle="rgba(48,26,6,0.7)",
t.beginPath(),t.arc(a,o,2.2,0,n),t.stroke()}t.restore()}function xe(t,e,a,o){const l=34,r=4.6,i=x;t.save(),t.fillStyle="rgba(20,10,4,0.4)",t.save(),t.translate(35.2,-109.4),t.scale(1,.32),t.beginPath(),t.arc(0,0,r+1.6,0,n),t.fill(),t.restore();const s=t.createLinearGradient(29.4,0,38.6,0)
;if(s.addColorStop(0,"#fff2cf"),s.addColorStop(.42,"#f4d79d"),s.addColorStop(.8,"#d2a468"),s.addColorStop(1,"#a67a44"),t.fillStyle=s,_(t,29.4,i,9.2,18.3,2.2),t.fill(),t.fillStyle="#fff0cc",_(t,29.4+.4,-125.3,2.4,8.4,1.2),t.fill(),_(t,36,-123.1,2.3,6,1.15),t.fill(),t.fillStyle="#fff6dc",t.save(),
t.translate(l,i),t.scale(1,.34),t.beginPath(),t.arc(0,0,r,0,n),t.fill(),t.restore(),t.fillStyle="rgba(255,255,255,0.45)",_(t,30.5,-125.9,1.25,12.1,.6),t.fill(),t.strokeStyle="#2a1810",t.lineWidth=1.05,t.lineCap="round",t.beginPath(),t.moveTo(l,i),t.lineTo(34.3,-131.8),t.stroke(),t.restore(),o)return
;const c=34.3,d=-131.8,f=j(a,0,1),h=.52+.48*f,u=j((.3-f)/.3,0,1),g=.5+.5*Math.sin(12.7*e+1.4*Math.sin(5.3*e)),b=11.2*h*(.88+.12*g)*(1-.34*u*Math.pow(.5+.5*Math.sin(17.3*e+1.1),3)),y=(.16*Math.sin(6.4*e)+.5*u*Math.sin(14.7*e))*h,p=3.3*h*(.92+.08*g),m=t.createRadialGradient(c,d-.42*b,0,c,d-.42*b,21*h+5)
;m.addColorStop(0,"rgba(255,206,120,"+(.34+.08*g).toFixed(3)+")"),m.addColorStop(.5,"rgba(255,170,80,0.14)"),m.addColorStop(1,"rgba(255,150,60,0)"),t.fillStyle=m,t.beginPath(),t.arc(c,d-.42*b,21*h+5,0,n),t.fill(),t.save(),t.translate(c,d),t.fillStyle="rgba(130,180,255,0.55)",t.save(),t.scale(1,.6),
t.beginPath(),t.arc(0,-.9,.52*p,0,n),t.fill(),t.restore();const S=5.2*y,M=-b;t.beginPath(),t.moveTo(S,M),t.bezierCurveTo(.95*p+2.2*y,.6*-b,1.12*p,.26*-b,.52*p,.07*-b),t.quadraticCurveTo(0,1.6,.52*-p,.07*-b),t.bezierCurveTo(1.12*-p,.26*-b,.95*-p+2.2*y,.6*-b,S,M),t.closePath()

/*R7F5*/

/*R7F6*/

/*R7F7*/

/*R7F8*/

/*R7F9*/