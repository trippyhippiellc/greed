/*R7F1*/

/*R7F2*/

/*R7F3*/

/*R7F4*/

;const v=t.createLinearGradient(0,0,0,M);v.addColorStop(0,"#ffb645"),v.addColorStop(.55,"#ff8a2a"),v.addColorStop(1,"#f4591c"),t.fillStyle=v,t.fill(),t.beginPath(),t.moveTo(.5*S,.56*M),t.bezierCurveTo(.55*p,.34*-b,.62*p,.16*-b,.3*p,.05*-b),t.quadraticCurveTo(0,1,.3*-p,.05*-b),
t.bezierCurveTo(.62*-p,.16*-b,.55*-p,.34*-b,.5*S,.56*M),t.closePath(),t.fillStyle="rgba(255,232,140,0.96)",t.fill(),t.fillStyle="rgba(255,252,224,0.9)",t.save(),t.scale(1,.8),t.beginPath(),t.arc(0,.16*-b,.28*p,0,n),t.fill(),t.restore(),t.restore()}function Me(t){let e=0
;for(;e<p.length-1&&t>=m[e+1];)e++;const a=t-m[e],o=p[e],l=tt(7919*t+101),n=84-7.5*e;return{x:(1===o?0:9.4*(a-(o-1)/2))+1.4*(l()-.5),y:n+1.1*(l()-.5)}}function ve(t,e,a,o,l,r){if(!(l>.2))return;t.save(),t.globalAlpha=r,t.fillStyle="rgba(8,4,2,0.42)",t.save(),t.translate(e+.1*l,a+.34*l),
t.scale(1,.42),t.beginPath(),t.arc(0,0,.98*l,0,n),t.fill(),t.restore(),t.translate(e,a),t.rotate(o);const i=t.createLinearGradient(-l,-l,l,l);i.addColorStop(0,"#ffe7a0"),i.addColorStop(.45,"#e0a434"),i.addColorStop(1,"#8a5514"),t.fillStyle=i,t.beginPath(),t.arc(0,0,l,0,n),t.fill(),
t.lineWidth=Math.max(.5,.16*l),t.strokeStyle="rgba(74,40,8,0.9)",t.beginPath(),t.arc(0,0,l-.06*l,0,n),t.stroke();const s=t.createRadialGradient(.34*-l,.4*-l,.08*l,0,0,.86*l);s.addColorStop(0,"#fff4bc"),s.addColorStop(.42,"#ffd257"),s.addColorStop(.86,"#e09a26"),s.addColorStop(1,"#b4761c"),
t.fillStyle=s,t.beginPath(),t.arc(0,0,.78*l,0,n),t.fill(),t.lineWidth=Math.max(.4,.1*l),t.strokeStyle="rgba(150,92,20,0.75)",t.beginPath(),t.arc(0,0,.78*l,0,n),t.stroke();const c=(e,a,o)=>{t.fillStyle=o,t.beginPath();for(let o=0;o<10;o++){
const n=-Math.PI/2+o*Math.PI/5,r=o%2?.2*l:.46*l,i=Math.cos(n)*r+e,s=Math.sin(n)*r+a;o?t.lineTo(i,s):t.moveTo(i,s)}t.closePath(),t.fill()};c(.05*l,.08*l,"rgba(138,85,18,0.86)"),c(0,0,"rgba(255,244,190,0.9)"),t.fillStyle="rgba(255,255,255,0.8)",t.save(),t.translate(.3*-l,.42*-l),t.rotate(-.5),
t.scale(1,.5),t.beginPath(),t.arc(0,0,.34*l,0,n),t.fill(),t.restore(),t.restore()}function Ce(t,e){if(qt)return;const a=[];for(let t=0;t<Et.length;t++){const e=Me(t);a.push({x:e.x,y:e.y,vx:0,vy:0,rot:O(-1,1),vr:0,rel:.1+O(0,.42),on:!1,rest:!1,z:O(.88,1.06)})}if(qt={t:0,coins:a,wasFuse:!!t,tip:0,
done:!1},Et.length=0,Lt.length=0,jt=0,We(),!Vt&&"function"==typeof setTimeout&&"undefined"!=typeof document)try{Vt=setTimeout(Ne,230)}catch(t){Vt=0}}function Pe(t){const e=S,a=-e.x,o=-92-e.y,l=Math.cos(t),n=Math.sin(t);return{x:e.x+a*l-o*n,y:e.y+a*n+o*l}}function ke(t,e){if(!qt)return;qt.t+=t
;const a=qt.t,o=j(a/.42,0,1);qt.tip=1-Math.pow(1-o,3);const l=.24*qt.tip,n=function(){if(!B)return 110;if(B.h>.95*B.w){const t=(.4*B.h-12-B.oy-B.cy)/B.s;if(t>-96&&t<100)return t}return j((B.h-10*B.ui-B.oy-B.cy)/B.s-4,104,116)}(),r=B?(.5*B.w-10*B.ui-B.ox)/B.s:140;for(let e=0;e<qt.coins.length;e++){
const o=qt.coins[e];if(!o.rest)if(o.on)o.vy+=460*t,o.x+=o.vx*t,o.y+=o.vy*t,o.rot+=o.vr*t,o.x>r-5&&(o.x=r-5,o.vx=.4*-Math.abs(o.vx),o.vr*=.6),o.x<5-r&&(o.x=5-r,o.vx=.4*Math.abs(o.vx),o.vr*=.6),o.y>n&&(o.y=n,Math.abs(o.vy)>26?(o.vy=.42*-o.vy,o.vx*=.72,o.vr=.12*o.vx+O(-3,3)):(o.vy=0,
o.vx*=Math.max(0,1-5.5*t),o.vr*=Math.max(0,1-6*t),Math.abs(o.vx)<2.2&&(o.vx=0,o.rest=!0)));else if(a>=o.rel){o.on=!0;const t=Pe(l);o.x=t.x+O(-5,5),o.y=t.y+O(-5,5),o.vx=O(-95,60),o.vy=O(-150,-30),o.vr=O(-9,9)}}a>4.2&&(qt.done=!0)}function Te(t,e){const a=.24*qt.tip,o=S;if(t.save(),
t.translate(o.x,o.y),t.rotate(a),t.translate(-o.x,-o.y),pe(t),me(t),Se(t),xe(t,e,0,!0),t.restore(),!qt.wasFuse&&!zt&&qt.t<2.6){const l=34.3-o.x,r=-131.8-o.y,i=Math.cos(a),s=Math.sin(a),c=o.x+l*i-r*s,d=o.y+l*s+r*i;t.save(),t.translate(c,d),t.rotate(a)
;const f=.62+.08*Math.sin(12.7*e),h=t.createRadialGradient(0,-4.5,0,0,-4.5,20);h.addColorStop(0,"rgba(255,200,110,0.32)"),h.addColorStop(1,"rgba(255,150,60,0)"),t.fillStyle=h,t.beginPath(),t.arc(0,-4.5,20,0,n),t.fill(),t.beginPath(),t.moveTo(0,-11*f),
t.bezierCurveTo(3.2*f,-7*f,3.8*f,-3*f,1.7*f,-.9*f),t.quadraticCurveTo(0,.8,-1.7*f,-.9*f),t.bezierCurveTo(-3.8*f,-3*f,-3.2*f,-7*f,0,-11*f),t.closePath(),t.fillStyle="#ff9430",t.fill(),t.beginPath(),t.moveTo(0,-6.4*f),t.bezierCurveTo(1.9*f,-4.2*f,2.1*f,-1.9*f,1*f,-.6*f),
t.quadraticCurveTo(0,.5,-1*f,-.6*f),t.bezierCurveTo(-2.1*f,-1.9*f,-1.9*f,-4.2*f,0,-6.4*f),t.closePath(),t.fillStyle="rgba(255,236,150,0.96)",t.fill(),t.restore()}ye(t)}function we(t){for(let e=0;e<qt.coins.length;e++){const a=qt.coins[e];a.on&&ve(t,a.x,a.y,a.rot,y*a.z,1)}Le(t)}function Re(){
if(Yt||function(){if(!Yt&&"undefined"!=typeof document&&document.createElement&&document.body)try{Yt=document.createElement("canvas"),Yt.id="greed-spill",Yt.style.cssText="position:fixed;inset:0;width:100%;height:100%;display:none;pointer-events:none;z-index:25",
(document.getElementById&&document.getElementById("app")||document.body).appendChild(Yt),Ht=Yt.getContext("2d")}catch(t){Yt=null,Ht=null}}(),!Yt||!Ht||!B)return;const t=Math.max(1,Math.round(B.w*B.dpr)),e=Math.max(1,Math.round(B.h*B.dpr));Yt.width!==t&&(Yt.width=t),Yt.height!==e&&(Yt.height=e);try{
Yt.style.display="block"}catch(t){}Qt=!0}function We(){if(Qt=!1,Yt)try{Yt.style.display="none"}catch(t){}}function Ae(){try{const t="undefined"!=typeof document&&document.getElementById?document.getElementById("screen-end"):null;return!(!t||!1!==t.hidden||!t.getBoundingClientRect)}catch(t){return!1}
}function Ne(){if(Vt=0,qt&&!qt.done&&Jt){if(Ae())return Ut=!0,Re(),void("function"!=typeof requestAnimationFrame||Dt||(Ot=0,Dt=requestAnimationFrame(Fe)));if(jt++,jt<24&&"function"==typeof setTimeout)try{Vt=setTimeout(Ne,80)}catch(t){Vt=0}}else Ut=!1}function Fe(t){if(Dt=0,
!(qt&&Jt&&B&&Ae()))return void Be();const e=Number.isFinite(t)?t:0,a=Ot?j((e-Ot)/1e3,0,.05):.016;Ot=e,qt.done||(nt+=a,function(t,e){if(!(Ht&&Qt&&B&&qt&&E))return;const{w:a,h:o,dpr:l,cx:n,cy:r,s:i}=B;Ht.setTransform(l,0,0,l,0,0),Ht.globalAlpha=1,Ht.globalCompositeOperation="source-over",
Ht.shadowBlur=0,Ht.clearRect(0,0,a,o),Ht.drawImage(E,0,0,a,o),Ht.save(),Ht.translate(n,r),Ht.scale(i,i),ke(t),Te(Ht,e),we(Ht),Ht.restore()}(a,nt)),"function"==typeof requestAnimationFrame?Dt=requestAnimationFrame(Fe):Be()}function Be(){if(Dt&&"function"==typeof cancelAnimationFrame)try{
cancelAnimationFrame(Dt)}catch(t){}if(Dt=0,Ut=!1,Vt){try{clearTimeout(Vt)}catch(t){}Vt=0}We()}function Ge(){return ot&&lt===W.kind||(lt=W.kind,ot=function(t,e){if("undefined"==typeof document)return null;const a=document.createElement("canvas");a.width=128,a.height=128;const o=a.getContext("2d")
;if(!o)return null;o.lineJoin="round",o.lineCap="round";const l=e.m,r=e.l,i=e.d,s=(t,e,a,l)=>{o.fillStyle="rgba(255,255,255,"+l+")",o.beginPath(),o.arc(t,e,a,0,n),o.fill()},c=(t,e,a,l,r)=>{o.save(),o.translate(t,e),r&&o.rotate(r),o.scale(1,l/a),o.beginPath(),o.arc(0,0,a,0,n),o.fill(),o.restore()
},d=(t,e,a)=>{const n=o.createRadialGradient(t,e,3,64,68,a);return n.addColorStop(0,J(H(r,.8),1)),n.addColorStop(.17,J(r,1)),n.addColorStop(.46,J(l,1)),n.addColorStop(.84,J(U(l,.9),1)),n.addColorStop(1,J(i,1)),n},f=()=>J(Y(i,l,.18),.95);if(0===t){const t=56;o.fillStyle="rgba(30,15,4,0.35)",
o.beginPath(),o.arc(67,69,t,0,n),o.fill();const e=o.createLinearGradient(12,12,116,116);e.addColorStop(0,"#ffe9a4"),e.addColorStop(.35,"#f2b93c"),e.addColorStop(.7,"#c4801e"),e.addColorStop(1,"#7c4a12"),o.fillStyle=e,o.beginPath(),o.arc(64,64,t,0,n),o.fill(),o.lineWidth=3.4,o.strokeStyle="#6b3f10",
o.beginPath(),o.arc(64,64,t,0,n),o.stroke(),o.lineWidth=2.4,o.strokeStyle="rgba(92,52,10,0.55)";for(let t=0;t<40;t++){const e=t*n/40;o.beginPath(),o.moveTo(64+49.2*Math.cos(e),64+49.2*Math.sin(e)),o.lineTo(64+54.4*Math.cos(e),64+54.4*Math.sin(e)),o.stroke()}o.lineWidth=1.6,

/*R7F6*/

/*R7F7*/

/*R7F8*/

/*R7F9*/