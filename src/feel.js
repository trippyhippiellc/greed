/*R7F1*/

/*R7F2*/

/*R7F3*/

/*R7F4*/

/*R7F5*/

o.strokeStyle="rgba(255,240,190,0.5)";for(let t=0;t<40;t++){const e=(t+.5)*n/40;o.beginPath(),o.moveTo(64+49.2*Math.cos(e),64+49.2*Math.sin(e)),o.lineTo(64+54.4*Math.cos(e),64+54.4*Math.sin(e)),o.stroke()}const a=o.createRadialGradient(48,44,4,64,66,47);a.addColorStop(0,J(H(r,.55),1)),
a.addColorStop(.3,J(r,1)),a.addColorStop(.62,J(l,1)),a.addColorStop(.9,J(U(l,.86),1)),a.addColorStop(1,J(i,1)),o.fillStyle=a,o.beginPath(),o.arc(64,64,45,0,n),o.fill(),o.lineWidth=2.6,o.strokeStyle=J(i,.85),o.beginPath(),o.arc(64,64,45,0,n),o.stroke(),o.lineWidth=1.8,o.strokeStyle=J(H(r,.4),.55),
o.beginPath(),o.arc(64,64,39.5,0,n),o.stroke();const d=(t,e,a,l)=>{o.fillStyle=l,o.beginPath();for(let l=0;l<10;l++){const n=-Math.PI/2+l*Math.PI/5,r=l%2?.44*a:a,i=64+t+Math.cos(n)*r,s=64+e+Math.sin(n)*r;l?o.lineTo(i,s):o.moveTo(i,s)}o.closePath(),o.fill()};d(1.6,2,24,J(i,.7)),
d(0,0,22,J(H(r,.58),.95)),o.fillStyle="rgba(255,255,255,0.85)",c(44,36,15,6.4,-.6),s(86,86,4.2,.4),s(32,78,3,.35)}else if(1===t){o.fillStyle=d(50,48,56),o.beginPath(),o.arc(64,64,42,0,n),o.fill(),o.lineWidth=4.2,o.strokeStyle=f(),o.beginPath(),o.arc(64,64,42,0,n),o.stroke(),o.lineWidth=4.6,
o.strokeStyle=J(H(r,.6),1),o.beginPath(),o.arc(64,64,32,0,n),o.stroke(),o.strokeStyle=J(H(l,.15),1),o.lineWidth=3;for(let t=0;t<8;t++){const e=t*Math.PI/4+.2;o.beginPath(),o.moveTo(64+8*Math.cos(e),64+8*Math.sin(e)),o.lineTo(64+28*Math.cos(e),64+28*Math.sin(e)),o.stroke()}
o.fillStyle="rgba(255,255,255,0.93)",c(46,38,13.5,6.6,-.6),s(64,64,5.8,.85),s(82,82,3.6,.5)}else if(2===t){const t=t=>{o.fillStyle=J(H(r,.12),1),o.beginPath(),o.moveTo(64+25*t,64),o.lineTo(64+46*t,44),o.lineTo(64+43*t,64),o.lineTo(64+46*t,84),o.closePath(),o.fill(),o.lineWidth=3.2,o.strokeStyle=f(),
o.stroke()};t(-1),t(1);const e=()=>{o.save(),o.translate(64,64),o.scale(1,.84),o.beginPath(),o.arc(0,0,30.5,0,n),o.restore()};o.fillStyle=d(52,48,42),e(),o.fill(),o.lineWidth=4.2,o.strokeStyle=f(),e(),o.stroke(),o.fillStyle="rgba(255,255,255,0.5)",o.beginPath(),o.moveTo(50,44),o.lineTo(58,40),
o.lineTo(75,84),o.lineTo(67,88),o.closePath(),o.fill(),o.beginPath(),o.moveTo(66,40),o.lineTo(72,40),o.lineTo(88,78),o.lineTo(82,82),o.closePath(),o.fill(),o.fillStyle="rgba(255,255,255,0.92)",c(50,50,14.5,7.4,-.6),s(79,79,4.2,.55)}else if(3===t){o.save(),o.translate(64,65),o.rotate(-Math.PI/2),
o.beginPath();for(let t=0;t<10;t++){const e=t*Math.PI/5,a=t%2?23:44;t?o.lineTo(Math.cos(e)*a,Math.sin(e)*a):o.moveTo(Math.cos(e)*a,Math.sin(e)*a)}o.closePath(),o.restore(),o.fillStyle=d(52,50,52),o.fill(),o.lineWidth=4.2,o.strokeStyle=f(),o.stroke(),o.fillStyle="rgba(255,255,255,0.85)",
c(51,46,12.5,6.4,-.6);const t=[[58,52,4.6,"#ff5c8a"],[76,58,4.2,"#6ee7ff"],[66,70,4.6,"#8dff6a"],[50,70,3.8,"#ff9a3c"],[74,82,4.2,"#c08bff"],[58,88,4,"#ff5c8a"],[82,74,3.2,"#6ee7ff"]];for(let e=0;e<t.length;e++)o.fillStyle=t[e][3],o.beginPath(),o.arc(t[e][0],t[e][1],t[e][2],0,n),o.fill(),
s(t[e][0]-1.2,t[e][1]-1.4,1.3,.65)}else{o.strokeStyle="#3fbf5e",o.lineWidth=5,o.beginPath(),o.moveTo(51,62),o.quadraticCurveTo(57,32,69,24),o.stroke(),o.beginPath(),o.moveTo(85,60),o.quadraticCurveTo(77,34,69,24),o.stroke();const t=(t,e,a)=>{o.save(),o.translate(t,e),o.rotate(a),o.scale(1,.55),
o.beginPath(),o.arc(0,0,15,0,n),o.restore()};o.fillStyle="#63e07c",t(82,33,.45),o.fill(),o.lineWidth=3,o.strokeStyle="rgba(30,120,60,0.7)",t(82,33,.45),o.stroke();const e=(t,e,a)=>{const d=o.createRadialGradient(t-.36*a,e-.4*a,.1*a,t,e,a);d.addColorStop(0,J(H(r,.6),1)),d.addColorStop(.26,J(r,1)),
d.addColorStop(.5,J(l,1)),d.addColorStop(.82,J(U(l,.86),1)),d.addColorStop(1,J(i,1)),o.fillStyle=d,o.beginPath(),o.arc(t,e,a,0,n),o.fill(),o.lineWidth=4.2,o.strokeStyle=f(),o.beginPath(),o.arc(t,e,a,0,n),o.stroke(),s(t-.34*a,e-.4*a,.32*a,.92),s(t+.32*a,e+.3*a,.13*a,.5),
o.fillStyle="rgba(255,255,255,0.85)",c(t-.36*a,e-.06*a,.36*a,.17*a,-.6)};e(49,85,23.5),e(85,80,19)}return a}(W.kind,W)),ot}function Ie(t){let e=Number(t.dir&&t.dir.x),a=Number(t.dir&&t.dir.y);if(!Number.isFinite(e)||!Number.isFinite(a)||0===e&&0===a){const o=Number(t.angle)
;Number.isFinite(o)&&0!==o?(e=Math.cos(o),a=Math.sin(o)):(e=1,a=0)}const o=Math.hypot(e,a)||1;return{x:e/o,y:a/o}}function Ee(t,e,a,o){const r=e.player;if(!r||!Number.isFinite(r.x)||!Number.isFinite(r.y))return;const s=Ie(r),d=Math.atan2(s.y,s.x);null===xt&&(xt=d,Ct=!1);let f=d-xt
;for(;f>Math.PI;)f-=n;for(;f<-Math.PI;)f+=n;xt+=f*Math.min(1,20*o);let h=0;if(Ct&&"playing"===e.status){const t=j(s.x*Mt+s.y*vt,-1,1);h=Math.abs(Math.atan2(Mt*s.y-vt*s.x,t));const e=Math.hypot(Number(r.x)||0,Number(r.y)||0);t<.25&&e>93&&kt<.2&&(kt=1)}Mt=s.x,vt=s.y,Ct=!0,h/=Math.max(.02,9*o),
Pt=Math.max(j(h,0,1),Math.max(0,Pt-5*o)),kt=Math.max(0,kt-4.4*o)
;const u=kt*Math.cos(15*(1-kt)),g="ready"===e.status?2.2:1,b=(.045*Math.sin(5.2*a)+.025*Math.sin(3.3*a+1))*g*(.35+.65*j(i.chew,0,1)),y=i.flag,p=ne(a),m=i.d,S=2===y,x=c,M=j(1-.2*Pt-.36*u+.5*b,.55,1.5),v=j(1+.24*Pt+.32*u-.45*b,.55,1.5),C=(l.shade,
1===y?D:V),P=2.35*x*(1+.06*Math.sin(6.5*a))*(g>1?1.08:1);if(C&&(t.globalAlpha=S?.28:.5,t.drawImage(C,r.x-P,r.y-P,2*P,2*P),t.globalAlpha=1),"playing"!==e.status||S)"playing"!==e.status&&(Rt.length=0);else{const e=Rt.length?Rt[Rt.length-1]:null;for((!e||Math.hypot(r.x-e.x,r.y-e.y)>.55)&&(Rt.push({
x:r.x,y:r.y}),Rt.length>10&&Rt.shift());Rt.length>1&&Math.hypot(r.x-Rt[0].x,r.y-Rt[0].y)>2.6*x;)Rt.shift();for(let e=0;e<Rt.length;e++){const a=Rt[e],o=(e+1)/Rt.length;t.globalAlpha=.2*Math.pow(o,1.5),t.fillStyle=J(Y(p,i.l,.35),1),t.beginPath(),t.arc(a.x,a.y,x*(.4+.5*o),0,n),t.fill()}t.globalAlpha=1
}t.fillStyle="rgba(6,3,1,0.42)",t.save(),t.translate(r.x+.1*x,r.y+.42*x),t.scale(1,.5),t.beginPath(),t.arc(0,0,1*x,0,n),t.fill(),t.restore(),t.save(),S&&(t.globalAlpha=.84),t.translate(r.x,r.y),t.rotate(xt),t.scale(M,v);const k=Y(m,[28,14,8],.12);t.fillStyle=J(k,.96),t.beginPath(),
t.arc(0,0,x+1.25,0,n),t.fill(),t.lineWidth=.5,t.strokeStyle="rgba(18,9,4,0.6)",t.beginPath(),t.arc(0,0,x+1.5,0,n),t.stroke();const T=t.createRadialGradient(.34*-x,.4*-x,.04*x,0,0,1.06*x);T.addColorStop(0,"#ffffff"),T.addColorStop(.14,J(Y(p,i.l,.8),1)),T.addColorStop(.46,J(Y(p,i.l,.18),1)),
T.addColorStop(.8,J(p,1)),T.addColorStop(.93,J(m,1)),T.addColorStop(1,J(U(m,.8),1)),t.fillStyle=T,t.beginPath(),t.arc(0,0,x,0,n),t.fill(),t.strokeStyle=J(H(i.l,.5),.5),t.lineWidth=.5,t.beginPath(),t.arc(0,0,x-.4,0,n),t.stroke(),t.fillStyle="rgba(255,255,255,"+(.6+.34*j(i.gloss,0,1)).toFixed(3)+")",
t.save(),t.translate(.46*-x,.38*-x),t.rotate(-.9),t.scale(1,.4),t.beginPath(),t.arc(0,0,.48*x,0,n),t.fill(),t.restore(),t.fillStyle="rgba(255,255,255,0.9)",t.beginPath(),t.arc(.64*-x,.02*-x,.12*x,0,n),t.fill(),t.strokeStyle=J(H(p,.55),.45),t.lineWidth=.55,t.beginPath(),t.arc(0,0,.78*x,.5,1.25),
t.stroke();const w=.02*-x,R=.44*x,W=.4*x,A=.43*x;for(let e=-1;e<=1;e+=2)t.fillStyle="rgba(34,16,10,0.97)",t.save(),t.translate(w,e*R),t.scale(1,A/W),t.beginPath(),t.arc(0,0,W,0,n),t.fill(),t.restore(),t.fillStyle="rgba(255,255,255,0.97)",t.beginPath(),t.arc(w-.3*W,e*R-.34*A,.46*W,0,n),t.fill(),
t.fillStyle="rgba(255,255,255,0.74)",t.beginPath(),t.arc(w+.36*W,e*R+.32*A,.2*W,0,n),t.fill();const N=j(.16+.84*Tt+.22*wt,0,1.18),F=.68*x,B=x*(.15+.09*N),G=x*(.055+.33*N);t.save(),t.translate(F,0),t.fillStyle="rgba(30,12,8,0.97)",t.save(),t.scale(1,G/B),t.beginPath(),t.arc(0,0,B,0,n),t.restore(),
t.fill(),N>.42&&(t.fillStyle="rgba(224,86,106,0.92)",t.save(),t.translate(.1,.42*G),t.scale(1,.62),t.beginPath(),t.arc(0,0,.62*B,0,n),t.restore(),t.fill(),t.strokeStyle=J(H(i.l,.4),.5),t.lineWidth=.45,t.lineCap="round",t.beginPath(),t.arc(0,0,B,.5,1.3),t.stroke()),t.restore(),t.restore(),

/*R7F7*/

/*R7F8*/

/*R7F9*/