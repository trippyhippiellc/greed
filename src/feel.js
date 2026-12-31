/*R8F1*/

/*R8F2*/

/*R8F3*/

/*R8F4*/

/*R8F5*/

t.translate(o.x,o.y),t.rotate(a),t.translate(-o.x,-o.y),pe(t),me(t),Se(t),xe(t,e,1,!!qt.wasFuse,0),t.restore();ye(t)}function we(t){for(let e=0;e<qt.coins.length;e++){const a=qt.coins[e];a.on&&ve(t,a.x,a.y,a.rot,y*a.z,1)}Le(t)}function Re(){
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

/*R8F7*/

/*R8F8*/

/*R8F9*/