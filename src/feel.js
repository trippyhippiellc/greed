/*R8F1*/

/*R8F2*/

/*R8F3*/

/*R8F4*/

t.lineWidth=.9,t.strokeStyle="rgba(92,56,16,0.55)",t.save(),t.translate(0,l),t.scale(1,o/a),t.beginPath(),t.arc(0,0,46,0,n),t.restore(),t.stroke(),t.lineWidth=1,t.strokeStyle="rgba(255,226,160,0.55)",t.save(),t.translate(0,r),t.scale(1,o/a),t.beginPath(),t.arc(0,0,54.3,.35,Math.PI-.35),t.restore(),
t.stroke();for(let e=-1;e<=1;e++){const a=31*e,o=1.4-106.3,l=t.createRadialGradient(a-.7,o-.8,.2,a,o,2.3);l.addColorStop(0,"#fff3c2"),l.addColorStop(.55,"#c89438"),l.addColorStop(1,"#5e3a12"),t.fillStyle=l,t.beginPath(),t.arc(a,o,2.2,0,n),t.fill(),t.lineWidth=.5,t.strokeStyle="rgba(48,26,6,0.7)",
t.beginPath(),t.arc(a,o,2.2,0,n),t.stroke()}t.restore()}function xe(t,e,a,o,fs){const l=34,r=4.6,i=x;t.save(),t.fillStyle="rgba(20,10,4,0.4)",t.save(),t.translate(35.2,-109.4),t.scale(1,.32),t.beginPath(),t.arc(0,0,r+1.6,0,n),t.fill(),t.restore();const s=t.createLinearGradient(29.4,0,38.6,0)
;s.addColorStop(0,"#fff2cf"),s.addColorStop(.42,"#f4d79d"),s.addColorStop(.8,"#d2a468"),s.addColorStop(1,"#a67a44"),t.fillStyle=s,_(t,29.4,i,9.2,18.3,2.2),t.fill(),t.fillStyle="#fff0cc",_(t,29.4+.4,-125.3,2.4,8.4,1.2),t.fill(),_(t,36,-123.1,2.3,6,1.15),t.fill(),t.fillStyle="#fff6dc",t.save(),
t.translate(l,i),t.scale(1,.34),t.beginPath(),t.arc(0,0,r,0,n),t.fill(),t.restore(),t.fillStyle="rgba(255,255,255,0.45)",_(t,30.5,-125.9,1.25,12.1,.6),t.fill(),t.strokeStyle="#2a1810",t.lineWidth=1.05,t.lineCap="round",t.beginPath(),t.moveTo(l,i),t.lineTo(34.3,-131.8),t.stroke(),t.restore();if(o){t.save();const g2=t.createLinearGradient(0,-131.8,0,-159);g2.addColorStop(0,"rgba(232,224,214,0.75)"),g2.addColorStop(.55,"rgba(214,206,196,0.4)"),g2.addColorStop(1,"rgba(210,202,192,0)");t.strokeStyle=g2,t.lineWidth=1.15,t.lineCap="round",t.beginPath();for(let f2=0;f2<=16;f2++){const y2=f2/16,py2=-131.8-27*y2,px2=34.3+Math.sin(1.6*e+y2*5-.4)*(.35+2.9*y2)+.7*y2*Math.sin(2.7*e-2.2*y2);f2?t.lineTo(px2,py2):t.moveTo(px2,py2)}t.stroke(),t.fillStyle="rgba(255,120,36,"+(.34+.2*Math.sin(5*e)).toFixed(3)+")",t.beginPath(),t.arc(34.3,-131.4,.85,0,n),t.fill(),t.restore();return}
const c=34.3,d=-131.8,f=j(a,0,1),rd=j(1-f,0,1),w=fs>0?j(1-fs/2,0,1):j((.25-f)/.25,0,1),h=(.3+.7*Math.pow(f,.8))*(1-.16*w),dim=.42+.58*f,u=j((.34-f)/.34,0,1),g=.5+.5*Math.sin(12.7*e+1.4*Math.sin(5.3*e)),G2=.5+.5*Math.sin(29*e+2.4*Math.sin(7.1*e)),gb=1-.38*w*G2*G2,b=11.2*h*(.86+.14*g)*gb,y=(.14*Math.sin(6.4*e)+.36*u*Math.sin(14.7*e)+w*(.6*Math.sin(22.3*e)+.4*Math.sin(33.1*e+1.3)))*h,p=3.3*h*(.92+.08*g)*(1-.22*w*G2),m=t.createRadialGradient(c,d-.42*b,0,c,d-.42*b,19*h+4)
;m.addColorStop(0,"rgba(255,176,86,"+(.16+.3*f+.07*g*f).toFixed(3)+")"),m.addColorStop(.5,"rgba(255,150,60,"+(.04+.1*f).toFixed(3)+")"),m.addColorStop(1,"rgba(255,120,40,0)"),t.fillStyle=m,t.beginPath(),t.arc(c,d-.42*b,19*h+4,0,n),t.fill(),t.save(),t.translate(c,d),t.fillStyle="rgba(130,180,255,"+(.2+.35*dim).toFixed(3)+")",t.save(),t.scale(1,.6),
t.beginPath(),t.arc(0,-.9,.52*p,0,n),t.fill(),t.restore();const S=5.2*y,M=-b;t.beginPath(),t.moveTo(S,M),t.bezierCurveTo(.95*p+2.2*y,.6*-b,1.12*p,.26*-b,.52*p,.07*-b),t.quadraticCurveTo(0,1.6,.52*-p,.07*-b),t.bezierCurveTo(1.12*-p,.26*-b,.95*-p+2.2*y,.6*-b,S,M),t.closePath()

;const v=t.createLinearGradient(0,0,0,M);v.addColorStop(0,J(Y([255,182,69],[224,96,26],rd),dim)),v.addColorStop(.55,J(Y([255,138,42],[204,72,20],rd),dim)),v.addColorStop(1,J(Y([244,89,28],[172,42,18],rd),dim)),t.fillStyle=v,t.fill(),t.beginPath(),t.moveTo(.5*S,.56*M),t.bezierCurveTo(.55*p,.34*-b,.62*p,.16*-b,.3*p,.05*-b),t.quadraticCurveTo(0,1,.3*-p,.05*-b),
t.bezierCurveTo(.62*-p,.16*-b,.55*-p,.34*-b,.5*S,.56*M),t.closePath(),t.fillStyle=J(Y([255,232,140],[255,170,74],rd),(.5+.5*f)*.96),t.fill(),t.fillStyle=J([255,250,220],(.32+.58*f)),t.save(),t.scale(1,.8),t.beginPath(),t.arc(0,.16*-b,.28*p,0,n),t.fill(),t.restore();if(w>.01){const ty=-b-2;for(let k=0;k<3;k++){const ph=(e*(.62+.14*k)+k*.37)%1,px=y*1.4+Math.sin(5*e+k*2.1)*2.6*ph+ph*ph*2.6,py=ty-ph*(12+4*k),rr=1+2.5*ph,al=Math.min(.4,w*ph*(1-ph)*1.9);if(al<=.008)continue;t.fillStyle="rgba(216,206,194,"+al.toFixed(3)+")",t.beginPath(),t.arc(px,py,rr,0,n),t.fill()}}t.restore()}function Me(t){t=Math.max(0,Math.min(63,Math.floor(t)));let e=0
;for(;e<p.length-1&&t>=m[e+1];)e++;const a=t-m[e],o=p[e],l=tt(7919*t+101),n=86-6.35*e;let r=0;o%2==0?r=9.8*(a%2?-(.5+Math.floor(a/2)):.5+Math.floor(a/2)):r=0===a?0:9.8*(a%2?-1:1)*Math.ceil(a/2);return{x:r+1*(l()-.5),y:n+.8*(l()-.5)}}function ve(t,e,a,o,l,r){if(!(l>.2))return;t.save(),t.globalAlpha=r,t.fillStyle="rgba(8,4,2,0.42)",t.save(),t.translate(e+.1*l,a+.34*l),
t.scale(1,.42),t.beginPath(),t.arc(0,0,.98*l,0,n),t.fill(),t.restore(),t.translate(e,a),t.rotate(o);const i=t.createLinearGradient(-l,-l,l,l);i.addColorStop(0,"#ffe7a0"),i.addColorStop(.45,"#e0a434"),i.addColorStop(1,"#8a5514"),t.fillStyle=i,t.beginPath(),t.arc(0,0,l,0,n),t.fill(),
t.lineWidth=Math.max(.5,.16*l),t.strokeStyle="rgba(74,40,8,0.9)",t.beginPath(),t.arc(0,0,l-.06*l,0,n),t.stroke();const s=t.createRadialGradient(.34*-l,.4*-l,.08*l,0,0,.86*l);s.addColorStop(0,"#fff4bc"),s.addColorStop(.42,"#ffd257"),s.addColorStop(.86,"#e09a26"),s.addColorStop(1,"#b4761c"),
t.fillStyle=s,t.beginPath(),t.arc(0,0,.78*l,0,n),t.fill(),t.lineWidth=Math.max(.4,.1*l),t.strokeStyle="rgba(150,92,20,0.75)",t.beginPath(),t.arc(0,0,.78*l,0,n),t.stroke();const c=(e,a,o)=>{t.fillStyle=o,t.beginPath();for(let o=0;o<10;o++){
const n=-Math.PI/2+o*Math.PI/5,r=o%2?.2*l:.46*l,i=Math.cos(n)*r+e,s=Math.sin(n)*r+a;o?t.lineTo(i,s):t.moveTo(i,s)}t.closePath(),t.fill()};c(.05*l,.08*l,"rgba(138,85,18,0.86)"),c(0,0,"rgba(255,244,190,0.9)"),t.fillStyle="rgba(255,255,255,0.8)",t.save(),t.translate(.3*-l,.42*-l),t.rotate(-.5),
t.scale(1,.5),t.beginPath(),t.arc(0,0,.34*l,0,n),t.fill(),t.restore(),t.restore()}function Ce(t,e){if(qt)return;const a=[];for(let t=0;t<Et.length;t++){const e=Me(t);a.push({x:e.x,y:e.y,vx:0,vy:0,rot:O(-1,1),vr:0,rel:.1+O(0,.42),on:!1,rest:!1,z:O(.88,1.06)})}if(qt={t:0,coins:a,wasFuse:!!t,tip:0,
done:!1},Et.length=0,Lt.length=0,jt=0,We(),!Vt&&"function"==typeof setTimeout&&"undefined"!=typeof document)try{Vt=setTimeout(Ne,230)}catch(t){Vt=0}}function Pe(t){const e=S,a=-e.x,o=-92-e.y,l=Math.cos(t),n=Math.sin(t);return{x:e.x+a*l-o*n,y:e.y+a*n+o*l}}function ke(t,e){if(!qt)return;qt.t+=t
;const a=qt.t,o=j(a/.42,0,1);qt.tip=1-Math.pow(1-o,3);const l=.24*qt.tip,n=function(){if(!B)return 110;if(B.h>.95*B.w){const t=(.4*B.h-12-B.oy-B.cy)/B.s;if(t>-96&&t<100)return t}return j((B.h-10*B.ui-B.oy-B.cy)/B.s-4,104,116)}(),r=B?(.5*B.w-10*B.ui-B.ox)/B.s:140;for(let e=0;e<qt.coins.length;e++){
const o=qt.coins[e];if(!o.rest)if(o.on)o.vy+=460*t,o.x+=o.vx*t,o.y+=o.vy*t,o.rot+=o.vr*t,o.x>r-5&&(o.x=r-5,o.vx=.4*-Math.abs(o.vx),o.vr*=.6),o.x<5-r&&(o.x=5-r,o.vx=.4*Math.abs(o.vx),o.vr*=.6),o.y>n&&(o.y=n,Math.abs(o.vy)>26?(o.vy=.42*-o.vy,o.vx*=.72,o.vr=.12*o.vx+O(-3,3)):(o.vy=0,
o.vx*=Math.max(0,1-5.5*t),o.vr*=Math.max(0,1-6*t),Math.abs(o.vx)<2.2&&(o.vx=0,o.rest=!0)));else if(a>=o.rel){o.on=!0;const t=Pe(l);o.x=t.x+O(-5,5),o.y=t.y+O(-5,5),o.vx=O(-95,60),o.vy=O(-150,-30),o.vr=O(-9,9)}}a>4.2&&(qt.done=!0)}function Te(t,e){const a=.24*qt.tip,o=S;t.save(),

/*R8F6*/

/*R8F7*/

/*R8F8*/

/*R8F9*/