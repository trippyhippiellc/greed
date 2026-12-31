/*P1*/
















/*P2*/
















/*P3*/
















o.fillStyle='rgba(255,255,255,0.78)',c(50,52,11,5.5,-.6)}else if(3===t){o.save(),o.translate(64,66),o.rotate(-Math.PI/2),o.beginPath();for(let t=0;t<10;t++){const e=t*Math.PI/5,l=t%2?22:46;t?o.lineTo(Math.cos(e)*l,Math.sin(e)*l):o.moveTo(Math.cos(e)*l,Math.sin(e)*l)}o.closePath(),o.restore();const t=o.createRadialGradient(52,50,4,64,66,50);t.addColorStop(0,R(W(i,.5),1)),t.addColorStop(.42,R(i,1)),
t.addColorStop(.8,R(n,1)),t.addColorStop(1,R(r,1)),o.fillStyle=t,o.fill(),o.lineWidth=4,o.strokeStyle=R(F(r,.7),.8),o.stroke();const e=[[58,52,5,'#ff5c8a'],[76,58,4.4,'#6ee7ff'],[66,70,5,'#8dff6a'],[50,70,4,'#ff9a3c'],[74,82,4.4,'#c08bff'],[58,88,4.2,'#ff5c8a'],[82,74,3.4,'#6ee7ff']];for(let t=0;t<e.length;t++)o.fillStyle=e[t][3],o.beginPath(),o.arc(e[t][0],e[t][1],e[t][2],0,a),o.fill(),
s(e[t][0]-1.2,e[t][1]-1.4,1.3,.6)}else{o.strokeStyle='#3fbf5e',o.lineWidth=4.5,o.beginPath(),o.moveTo(50,60),o.quadraticCurveTo(56,30,68,22),o.stroke(),o.beginPath(),o.moveTo(86,58),o.quadraticCurveTo(78,32,68,22),o.stroke(),o.fillStyle='#63e07c',o.save(),o.translate(84,28),o.rotate(.45),o.scale(1,.55),o.beginPath(),o.arc(0,0,15,0,a),o.fill(),o.restore(),o.lineWidth=3,
o.strokeStyle='rgba(30,120,60,0.6)',o.save(),o.translate(84,28),o.rotate(.45),o.scale(1,.55),o.beginPath(),o.arc(0,0,15,0,a),o.stroke(),o.restore();const t=(t,e,l)=>{const c=o.createRadialGradient(t-.35*l,e-.4*l,.1*l,t,e,l);c.addColorStop(0,R(W(i,.25),1)),c.addColorStop(.4,R(n,1)),c.addColorStop(.85,R(F(n,.78),1)),c.addColorStop(1,R(r,1)),o.fillStyle=c,o.beginPath(),o.arc(t,e,l,0,a),o.fill(),
o.lineWidth=3.5,o.strokeStyle=R(F(r,.62),.55),o.stroke(),s(t-.35*l,e-.38*l,.22*l,.78),s(t+.34*l,e+.3*l,.1*l,.35)};t(47,86,25),t(86,80,21)}return l}(q.kind,q)),H),r=q.m;for(let e=0;e<n.length;e++){const s=n[e];if(!s||!Number.isFinite(s.x)||!Number.isFinite(s.y))continue;const c=l-(Number(s.born)||0),f=4-c;if(c<-.05||f<=-.05)continue;let d=1,u=1;if(c<.22){const t=C(c/.22,0,1);d=.35+.65*E(t),
u=Math.min(1,1.8*t)}if(f<.9){const t=C(f/.9,0,1);d*=.55+.45*t,u*=.3+.7*t}const g=1+.06*Math.sin(5*o+1.9*e),y=.5*Math.sin(2.5*o+1.7*e),m=h*d*g,b=1.05*m,p=s.x,x=s.y+y;Y&&(t.globalCompositeOperation='lighter',t.globalAlpha=.78*u,t.drawImage(Y,p-b,x-b,2*b,2*b),t.globalCompositeOperation='source-over'),t.fillStyle='rgba(18,5,14,'+(.3*u).toFixed(3)+')',t.save(),t.translate(s.x,s.y+.36*h+.25*y),
t.scale(1,.32),t.beginPath(),t.arc(0,0,.27*h*d,0,a),t.fill(),t.restore(),t.globalAlpha=u,t.save(),t.translate(p,x),t.rotate(.3*Math.sin(2.2*o+1.7*e)),t.scale(1-.12*Math.abs(Math.sin(3*o+e)),1),i?t.drawImage(i,-m/2,-m/2,m,m):(t.fillStyle=R(r,u),t.beginPath(),t.arc(0,0,.3*h,0,a),t.fill()),t.restore(),t.globalAlpha=1}}(l,t,g,d),function(t,e,l){const o=z.mode;if(!o||'playing'!==e.status)return
;const n=e.player||{};if(!Number.isFinite(n.x)||!Number.isFinite(n.y))return;const i=n.x,r=n.y,s=Yt(n);if(rt+=t,1===o)for(;rt>=.05;){rt-=.05;const t=Math.random();Nt({x:i-1.6*s.x+w(-.9,.9),y:r-1.6*s.y+w(-.9,.9),vx:6*-s.x+w(-9,9),vy:6*-s.y+w(-9,9),l:w(.45,.8),z:w(1.6,3.1),rgb:t<.45?z.l:t<.75?z.g:z.m,d:.92,k:1})}else if(2===o)for(;rt>=.085;)rt-=.085,Nt({x:i-1.4*s.x+w(-.6,.6),y:r-1.4*s.y+w(-.6,.6),
vx:w(-4,4),vy:w(-3,3),l:w(.8,1.3),z:w(1.7,2.7),rgb:Math.random()<.3?z.l:z.m,d:.9,k:2});else if(3===o)for(;rt>=.075;)rt-=.075,Nt({x:i+w(-1.2,1.2),y:r+w(-1.2,1.2),vx:w(-5,5),vy:w(-13,-7),l:w(.55,.9),z:w(1.4,2.8),rgb:Math.random()<.5?z.l:z.m,d:.95,k:3});else if(4===o)for(;rt>=.028;){rt-=.028;for(let t=0;t<2;t++){const t=Math.random()*a,e=w(18,48);Nt({x:i-1.2*s.x,y:r-1.2*s.y,vx:Math.cos(t)*e-14*s.x,
vy:Math.sin(t)*e-14*s.y,l:w(.16,.32),z:w(.7,1.5),rgb:Math.random()<.5?z.l:z.m,d:.86,k:4})}}rt>.3&&(rt=0)}(e,t),function(t,e,l,o){const n=e.player;if(!n||!Number.isFinite(n.x)||!Number.isFinite(n.y))return;const i=Yt(n),s=Math.atan2(i.y,i.x);null===ft&&(ft=s,ut=!1);let f=s-ft;for(;f>Math.PI;)f-=a;for(;f<-Math.PI;)f+=a;ft+=f*Math.min(1,20*o);let h=0;if(ut&&'playing'===e.status){
const t=C(i.x*ht+i.y*dt,-1,1);h=Math.abs(Math.atan2(ht*i.y-dt*i.x,t));const e=Math.hypot(Number(n.x)||0,Number(n.y)||0);t<.25&&e>93&&yt<.2&&(yt=1)}ht=i.x,dt=i.y,ut=!0,h/=Math.max(.02,9*o),gt=Math.max(C(h,0,1),Math.max(0,gt-5*o)),yt=Math.max(0,yt-4.4*o)
;const d=yt*Math.cos(15*(1-yt)),u='ready'===e.status?2.2:1,g=(.045*Math.sin(5.2*l)+.025*Math.sin(3.3*l+1))*u*(.35+.65*C(r.chew,0,1)),y=r.flag,m=Et(l),b=r.d,p=2===y,x=c,M=C(1-.2*gt-.36*d+.5*g,.55,1.5),S=C(1+.24*gt+.32*d-.45*g,.55,1.5),k=1===y?J:U,P=3.6*x*(1+.07*Math.sin(6.5*l))*(u>1?1.08:1);if(k&&(t.globalCompositeOperation='lighter',t.globalAlpha=p?.45:1,t.drawImage(k,n.x-P,n.y-P,2*P,2*P),
t.globalCompositeOperation='source-over',t.globalAlpha=1),'playing'!==e.status||p)'playing'!==e.status&&(mt.length=0);else{const e=mt.length?mt[mt.length-1]:null;for((!e||Math.hypot(n.x-e.x,n.y-e.y)>.55)&&(mt.push({x:n.x,y:n.y}),mt.length>10&&mt.shift());mt.length>1&&Math.hypot(n.x-mt[0].x,n.y-mt[0].y)>3*x;)mt.shift();for(let e=0;e<mt.length;e++){const l=mt[e],o=(e+1)/mt.length
;t.globalAlpha=.4*Math.pow(o,1.5),t.fillStyle=R(N(m,r.g,.5),1),t.beginPath(),t.arc(l.x,l.y,x*(.4+.58*o),0,a),t.fill()}t.globalAlpha=1}t.fillStyle='rgba(14,4,12,0.32)',t.save(),t.translate(n.x+.1*x,n.y+.36*x),t.scale(1,.5),t.beginPath(),t.arc(0,0,.98*x,0,a),t.fill(),t.restore(),t.save(),p&&(t.globalAlpha=.8),t.translate(n.x,n.y),t.rotate(ft),t.scale(M,S),t.fillStyle=R(F(b,.5),.96),t.beginPath(),
t.arc(0,0,x+1.25,0,a),t.fill();const v=t.createRadialGradient(.3*-x,.36*-x,.05*x,0,0,1.06*x);v.addColorStop(0,'#ffffff'),v.addColorStop(.2,R(N(m,r.l,.72),1)),v.addColorStop(.56,R(m,1)),v.addColorStop(.88,R(b,1)),v.addColorStop(1,R(F(b,.8),1)),t.fillStyle=v,t.beginPath(),t.arc(0,0,x,0,a),t.fill(),t.strokeStyle=R(W(r.l,.6),.96),t.lineWidth=.62,t.beginPath(),t.arc(0,0,x+.42,0,a),t.stroke()
;const T=t.createRadialGradient(.08*x,.14*x,0,.08*x,.14*x,.78*x);if(T.addColorStop(0,R(W(m,.55),.5)),T.addColorStop(1,R(m,0)),t.fillStyle=T,t.beginPath(),t.arc(0,0,.94*x,0,a),t.fill(),t.fillStyle='rgba(255,255,255,'+(.42+.45*C(r.gloss,0,1)).toFixed(3)+')',t.save(),t.translate(.28*-x,.4*-x),t.rotate(-.5),t.scale(1,.55),t.beginPath(),t.arc(0,0,.36*x,0,a),t.fill(),t.restore(),
t.fillStyle='rgba(255,255,255,0.8)',t.beginPath(),t.arc(.22*x,.52*-x,.12*x,0,a),t.fill(),t.strokeStyle=R(W(m,.4),.4),t.lineWidth=.42,t.beginPath(),t.arc(0,0,.8*x,.35,1.35),t.stroke(),r.grain>.12){t.fillStyle=R(b,.5);const e=Math.round(6*r.grain);for(let l=0;l<e;l++){const e=2.4*l+.6,o=x*(.3+l%3*.12);t.beginPath(),t.arc(Math.cos(e)*o,Math.sin(e)*o,.09*x,0,a),t.fill()}}
const w=x+1+('playing'===e.status?.28*Math.sin(8*l):0),A=.62*x,B=.78*x;t.lineJoin='round',t.lineCap='round',t.beginPath(),t.moveTo(w,-A),t.lineTo(w+B,0),t.lineTo(w,A),t.strokeStyle='rgba(22,6,18,0.78)',t.lineWidth=.52*x,t.stroke(),t.strokeStyle=R(W(r.l,.55),.98),t.lineWidth=.27*x,t.stroke(),t.restore(),function(t,e,l){if(St>0){const e=C(St/.24,0,1),l=e*e,o=c+2.5+15*(1-e);t.save(),
t.globalCompositeOperation='lighter';const n=t.createRadialGradient(kt,Pt,0,kt,Pt,o);n.addColorStop(0,'rgba(230,252,255,'+(.75*l).toFixed(3)+')'),n.addColorStop(.55,'rgba(150,236,255,'+(.3*l).toFixed(3)+')'),n.addColorStop(1,'rgba(150,236,255,0)'),t.fillStyle=n,t.beginPath(),t.arc(kt,Pt,o,0,a),t.fill(),t.globalCompositeOperation='source-over',
t.strokeStyle='rgba(240,254,255,'+(.9*e).toFixed(3)+')',t.lineWidth=1.2+1.4*e,t.beginPath(),t.arc(kt,Pt,c+1.6+8*(1-e),0,a),t.stroke(),t.restore()}if(bt<=0)return;const o=C(bt/pt,0,1),n=C((1-o)/.06,0,1)*C((o-.03)/.24,0,1);if(n<=.01)return;const i=c,r=i+4.4+.35*Math.sin(7*l);t.save(),t.translate(e.x,e.y);const s=t.createRadialGradient(0,0,.55*i,0,0,1.06*r)
;s.addColorStop(0,'rgba(170,236,255,'+(.06*n).toFixed(3)+')'),s.addColorStop(.78,'rgba(176,238,255,'+(.26*n).toFixed(3)+')'),s.addColorStop(.94,'rgba(214,250,255,'+(.5*n).toFixed(3)+')'),s.addColorStop(1,'rgba(214,250,255,0)'),t.fillStyle=s,t.beginPath(),t.arc(0,0,1.06*r,0,a),t.fill(),t.strokeStyle='rgba(160,236,255,'+(.26*n).toFixed(3)+')',t.lineWidth=6.4,t.beginPath(),t.arc(0,0,r,0,a),
















/*P5*/
