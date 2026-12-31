/*R8F1*/

/*R8F2*/

/*R8F3*/

/*R8F4*/

/*R8F5*/

/*R8F6*/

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

function(t,e,a){const o=H(L,.55),r=H(L,.82);if(Bt>0){const e=j(Bt/.24,0,1),a=e*e,o=c+2.5+15*(1-e);t.save();const l=t.createRadialGradient(Gt,It,0,Gt,It,o);l.addColorStop(0,"rgba(255,252,244,"+(.8*a).toFixed(3)+")"),l.addColorStop(.55,J(r,(.45*a).toFixed(3))),l.addColorStop(1,J(r,0)),t.fillStyle=l,
t.beginPath(),t.arc(Gt,It,o,0,n),t.fill(),t.strokeStyle="rgba(255,252,244,"+(.9*e).toFixed(3)+")",t.lineWidth=1.2+1.4*e,t.beginPath(),t.arc(Gt,It,c+1.6+8*(1-e),0,n),t.stroke(),t.restore()}if(Wt<=0)return;const i=j(Wt/At,0,1),s=j((1-i)/.06,0,1)*j((i-.03)/.24,0,1);if(s<=.01)return
;const d=c,f=d+4.4+.35*Math.sin(7*a);t.save(),t.translate(e.x,e.y);const h=t.createRadialGradient(0,0,.55*d,0,0,1.06*f);h.addColorStop(0,J(r,(.08*s).toFixed(3))),h.addColorStop(.78,J(r,(.28*s).toFixed(3))),h.addColorStop(.94,J(H(L,.75),(.55*s).toFixed(3))),h.addColorStop(1,J(r,0)),t.fillStyle=h,
t.beginPath(),t.arc(0,0,1.06*f,0,n),t.fill(),t.strokeStyle=J(l.shade,(.2*s).toFixed(3)),t.lineWidth=6.4,t.beginPath(),t.arc(0,0,f,0,n),t.stroke(),t.strokeStyle=J(o,.92*s+.04),t.lineWidth=2.6,t.beginPath(),t.arc(0,0,f,0,n),t.stroke(),t.strokeStyle="rgba(255,252,244,"+(.95*s+.03).toFixed(3)+")",
t.lineWidth=1,t.beginPath(),t.arc(0,0,f,0,n),t.stroke(),t.strokeStyle="rgba(255,255,255,"+(.9*s).toFixed(3)+")",t.lineWidth=.9,t.lineCap="round",t.beginPath(),t.arc(0,0,.74*f,-2.55,-1.65),t.stroke(),t.beginPath(),t.arc(0,0,.74*f,-1.42,-1.22),t.stroke(),
t.fillStyle="rgba(255,255,255,"+(.7*s).toFixed(3)+")",t.beginPath(),t.arc(.48*-f,.56*-f,.8,0,n),t.fill(),t.restore()}(t,r,a)}function Le(t){for(let e=0;e<st.length;e++){const a=st[e],o=j(a.l/a.m,0,1);if(5===a.k){const e=a.z*(.72+.28*Math.min(1,8*a.age)),o=a.age<.05?a.age/.05:1;t.globalAlpha=o,
t.fillStyle="rgba(8,4,2,0.35)",t.beginPath(),t.arc(a.x+.14*e,a.y+.3*e,e+.4,0,n),t.fill(),t.fillStyle="#b4761c",t.beginPath(),t.arc(a.x,a.y,e,0,n),t.fill(),t.fillStyle=J(a.rgb,1),t.beginPath(),t.arc(a.x,a.y,.8*e,0,n),t.fill(),t.fillStyle="rgba(255,255,255,0.85)",t.beginPath(),
t.arc(a.x-.3*e,a.y-.34*e,.28*e,0,n),t.fill(),t.globalAlpha=1;continue}if(7===a.k){const e=Math.max(.4,a.z*(.5+.85*(1-o)));t.fillStyle=J(a.rgb,Math.min(.42,.36*o*o)),t.beginPath(),t.arc(a.x,a.y,e,0,n),t.fill(),t.fillStyle="rgba(255,255,255,"+(.1*o).toFixed(3)+")",t.beginPath(),
t.arc(a.x-.25*e,a.y-.3*e,.5*e,0,n),t.fill();continue}const l=Math.max(.2,a.z*(.35+.65*o));if(1===a.k){t.fillStyle=J(a.rgb,o),t.beginPath();for(let e=0;e<8;e++){const o=e*Math.PI/4,n=e%2?.32*l:l;e?t.lineTo(a.x+Math.cos(o)*n,a.y+Math.sin(o)*n):t.moveTo(a.x+Math.cos(o)*n,a.y+Math.sin(o)*n)}
t.closePath(),t.fill()}else 2===a.k?(t.fillStyle=J(a.rgb,.7*o),t.beginPath(),t.arc(a.x,a.y,l,0,n),t.fill(),t.fillStyle="rgba(255,255,255,"+(.4*o).toFixed(3)+")",t.beginPath(),t.arc(a.x-.28*l,a.y-.32*l,.3*l,0,n),t.fill()):3===a.k?(t.fillStyle=J(a.rgb,.14*o),t.beginPath(),t.arc(a.x,a.y,l,0,n),
t.fill(),t.strokeStyle=J(a.rgb,.85*o),t.lineWidth=.32,t.beginPath(),t.arc(a.x,a.y,l,0,n),t.stroke(),t.fillStyle="rgba(255,255,255,"+(.8*o).toFixed(3)+")",t.beginPath(),t.arc(a.x-.32*l,a.y-.34*l,.24*l,0,n),t.fill()):(t.fillStyle=J(a.rgb,o*o),t.beginPath(),t.arc(a.x,a.y,l,0,n),t.fill())}}let ze=null

/*R8F8*/

/*R8F9*/