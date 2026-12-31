/*P1*/
















s=e&&null!=x[e.shape]?x[e.shape]:0,q={kind:s,m:B(l.main)||B(P[s][0]),l:B(l.light)||B(P[s][1]),d:B(l.dark)||B(P[s][2]),glow:B(l.glow)||B(P[s][1])},e=t(o.theme),l=e&&e.colors||{},a=e&&e.texture||{};const c=B(l.main)||v.m,h=B(l.light)||v.l,d=B(l.dark)||v.d,u=B(l.glow)||v.g;n=[0,N(c,h,.3),N(d,c,.45),F(d,.5),N(c,h,.34),N(d,c,.25),h,u,u,null==a.grain?v.grain:a.grain],e=t(o.trail),l=e&&e.colors||{},
s=e&&null!=M[e.shape]?M[e.shape]:0,z={mode:s,m:B(l.main)||T.m,l:B(l.light)||T.l,g:B(l.glow)||T.g},U=G(r.g),Y=G(q.glow),H=null,Q=-1,L&&(vt(),Ct())}let Rt=!1;function Ft(){if(Rt)return;Rt=!0;const t=()=>{Rt=!1;try{Tt()}catch(t){}};'function'==typeof requestAnimationFrame?requestAnimationFrame(t):setTimeout(t,50)}if('undefined'!=typeof window&&window.addEventListener)try{
window.addEventListener('resize',Ft,{passive:!0}),window.addEventListener('orientationchange',Ft,{passive:!0})}catch(t){}function Nt(t){Z.length>=150&&Z.shift(),t.m=t.l,Z.push(t)}function Wt(t,e,l,o,n,i,r,s,c,f,h,d){for(let u=0;u<l;u++){const l=Math.random()*a,u=w(o,n);Nt({x:t,y:e,vx:Math.cos(l)*u,vy:Math.sin(l)*u,l:w(i,r),z:w(s,c),rgb:f,d:h,k:d||0})}}function At(t,e,l,o,n,a,i,r){_.push({x:t,y:e,
r0:l,r1:o,l:n,m:n,rgb:a,w:i,d:r||0})}function Bt(t,e){t>=(lt>0?tt*Math.pow(Math.max(0,1-et/lt),2):0)&&(tt=t,et=0,lt=e)}function Et(t){return 1===r.flag?A(.14*t%1,.95,.62):r.m}function It(t,e,l){const o=e.player||{},i=Number.isFinite(t.x)?t.x:Number(o.x)||0,r=Number.isFinite(t.y)?t.y:Number(o.y)||0,s=t.type,c=Et(l);if('coin'===s){At(i,r,2.4,18,.42,q.glow,2),At(i,r,1.6,11,.3,W(q.l,.5),1.2,.04),
At(i,r,1.2,6,.18,y,1.5),Wt(i,r,12,18,66,.26,.56,1.2,2.7,W(q.m,.12),.9,1),Wt(i,r,6,10,38,.3,.6,1.1,2.2,y,.9,1);for(let t=0;t<4;t++){const e=Math.random()*a,l=w(16,40);Nt({x:i,y:r,vx:Math.cos(e)*l,vy:Math.sin(e)*l,l:w(.38,.6),z:w(1.8,2.6),rgb:t%2?q.l:q.m,d:.9,k:2})}nt=1,it=1}else if('bank'===s){Bt(9,.36),Wt(i,r,18,20,82,.35,.75,1.2,2.7,D,.9,1),Wt(i,r,9,12,48,.3,.65,1,2.2,n[8],.9,1),
Wt(i,r,7,10,42,.3,.6,1,2,y,.9,1),At(i,r,4,28,.4,D,1.3),At(i,r,2,17,.3,y,.7);const t=function(){if(L&&'undefined'!=typeof document)try{const t=document.getElementById&&document.getElementById('hud-score')||document.querySelector&&document.querySelector('.hud-cell--left');if(t&&t.getBoundingClientRect){const e=t.getBoundingClientRect();if(e&&e.width>0&&e.height>4)return{
x:(e.left+.5*e.width-L.ox-L.cx)/L.s,y:(e.top+.5*e.height-L.oy-L.cy)/L.s}}}catch(t){}return L?{x:.7*-L.R/L.s,y:-(L.R+26*L.ui)/L.s}:{x:-60,y:-110}}(),e=8;for(let l=0;l<e;l++){const e=Math.random()*a,o=w(0,1.6),n=i+Math.cos(e)*o,s=r+Math.sin(e)*o,f=t.x+w(-2.6,2.6),h=t.y+w(-2.4,2.4),d=f-n,u=h-s,g=Math.hypot(d,u)||1;let y=-u/g,m=d/g;m>0&&(y=-y,m=-m);const b=.16*g,p=l%3==0?W(q.l,.3):l%3==1?q.m:l%2?D:c
;Nt({x:n,y:s,vx:0,vy:0,l:1,m:1,z:w(2,2.9),rgb:p,d:.95,k:5,sx:n,sy:s,tx:f,ty:h,bx:(n+f)/2+y*b,by:(s+h)/2+m*b,dl:.03*l,dur:w(.46,.64),age:0})}at=1,nt=0}else if('tierup'===s)xt=1,At(0,0,8,100,.66,D,1.9),At(0,0,4,70,.52,W(D,.4),1.1,.08),At(0,0,2,40,.4,y,.8,.16),Wt(i,r,14,18,70,.32,.7,1.1,2.4,D,.9,1),Wt(i,r,6,12,44,.3,.66,1.2,2.4,n[8],.9,1),at=1;else if('bounce'===s){yt=1;for(let t=0;t<4;t++){
const e=Math.random()*a,l=w(16,42);Nt({x:i,y:r,vx:Math.cos(e)*l,vy:Math.sin(e)*l,l:w(.26,.42),z:w(1.7,2.6),rgb:t%2?W(D,.5):y,d:.9,k:1})}}else if('grace'===s){let e=Number(t.ms);(!Number.isFinite(e)||e<=0)&&(e=1400),pt=C(e>25?e/1e3:e,.2,12),bt=pt,St=Math.min(.24,.45*pt),kt=i,Pt=r}else'hit'===s?(Bt(15,.25),bt=0,St=0,yt=0,Wt(i,r,26,18,96,.12,.25,1.2,3,u,.9,1),Wt(i,r,10,10,60,.1,.24,1,2.2,y,.9,1),
At(i,r,5,44,.25,u,1.8),At(i,r,2,26,.2,y,.9,.03),ot=.86):'fuseout'===s&&(Bt(8,.22),Wt(i,r,16,8,44,.12,.25,1,2.2,[255,150,80],.92,1),At(i,r,4,28,.25,[255,90,80],1.1),ot=Math.max(ot,.62))}const Gt=6.25;function qt(t,e,l){t.beginPath(),t.moveTo(e,0),t.lineTo(l,0),t.stroke()}function zt(t,e,l,o){const n=Math.max(.2,l-e),a=Math.min(o/2,n/2),i=-o/2;t.moveTo(e+a,i),t.lineTo(e+n-a,i),
t.arcTo(e+n,i,e+n,i+a,a),t.lineTo(e+n,i+o-a),t.arcTo(e+n,i+o,e+n-a,i+o,a),t.lineTo(e+a,i+o),t.arcTo(e,i+o,e,i+o-a,a),t.lineTo(e,i+a),t.arcTo(e,i,e+a,i,a),t.closePath()}function Lt(t,e,l,o){t.beginPath(),zt(t,e,l,o)}function Ot(t,e,l,o){const n=t.createLinearGradient(0,-Gt,0,Gt);return n.addColorStop(0,e),n.addColorStop(.45,l),n.addColorStop(1,o),n}function Dt(t,e,l,o,n,a,i){t.fillStyle=o
;const r=Gt;for(let o=e-Math.abs(i)-n;o<l+n;o+=n)t.beginPath(),t.moveTo(o,-r),t.lineTo(o+a,-r),t.lineTo(o+a+i,r),t.lineTo(o+i,r),t.closePath(),t.fill()}function Vt(t,e,l,o,n){t.fillStyle=n,t.beginPath();for(let n=0;n<8;n++){const a=n*Math.PI/4,i=n%2?.3*o:o;n?t.lineTo(e+Math.cos(a)*i,l+Math.sin(a)*i):t.moveTo(e+Math.cos(a)*i,l+Math.sin(a)*i)}t.closePath(),t.fill()}function jt(t,e,l,o){
const n=s,i=.74*n;t.lineCap='round',t.setLineDash([]),t.strokeStyle=R(u,.36),t.lineWidth=2*n,qt(t,e,l);const r=t.createLinearGradient(0,-i,0,i);r.addColorStop(0,'rgba(255,120,104,0.96)'),r.addColorStop(.28,'rgba(255,64,92,0.97)'),r.addColorStop(.7,'rgba(255,52,88,0.97)'),r.addColorStop(1,'rgba(212,24,70,0.96)'),t.strokeStyle=r,t.lineWidth=2*i,qt(t,e,l),t.strokeStyle='rgba(255,204,176,0.6)',
t.lineWidth=.5,t.beginPath(),t.moveTo(e+.4,-i),t.lineTo(l-.4,-i),t.moveTo(e+.4,i),t.lineTo(l-.4,i),t.stroke(),t.strokeStyle='rgba(255,250,242,0.97)',t.lineWidth=1.3,qt(t,e+.4,Math.max(e+.5,l-.4));const c=.6+.4*Math.sin(6*o+e);t.fillStyle='rgba(255,250,240,'+(.55+.35*c).toFixed(3)+')',t.beginPath(),t.arc(e,0,1,0,a),t.fill(),t.beginPath(),t.arc(l,0,1,0,a),t.fill()}function Jt(t,e,l,o,n,i){
const r=f.m,c=f.l,h=f.d,g=l-s,y=o+s,m=Math.max(.2,y-g);if(t.lineCap='round',t.lineJoin='round',t.setLineDash([]),t.fillStyle=R(u,.1),Lt(t,g-2.4,y+2.4,18.1),t.fill(),t.fillStyle='rgba(20,5,16,0.92)',Lt(t,g,y,15.2),t.fill(),4===e){const e=Gt+4.9,s=y-e,f=y-(e+1.35),d=y-(e+2.9),m=8.6;t.fillStyle=R(u,.1),t.beginPath(),t.arc(d,0,e+2.9,0,a),t.fill(),Lt(t,g-1.8,s+2,m+5.4),t.fill(),
t.fillStyle='rgba(20,5,16,0.92)',t.beginPath(),t.arc(f,0,e+1.35,0,a),t.fill(),s>g+3&&(Lt(t,g,s+1.5,m+2.7),t.fill()),t.save(),t.beginPath(),zt(t,g,s+1.5,m),t.clip(),t.fillStyle=Ot(t,R(W(c,.4),1),R(c,1),R(N(c,h,.25),1)),t.fillRect(g-2,-m,s-g+6,2*m),Dt(t,g,s+2,R(r,.85),5.2,2.1,6.2),t.fillStyle='rgba(255,255,255,0.42)',t.fillRect(g,-m/2+1,Math.max(1,s-g),.95),t.restore(),t.save(),t.beginPath(),
t.arc(s,0,e,0,a),t.clip();const b=t.createRadialGradient(s-.35*e,.4*-e,.06*e,s,0,1.06*e);b.addColorStop(0,R(W(c,.5),1)),b.addColorStop(.4,R(r,1)),b.addColorStop(.86,R(F(r,.82),1)),b.addColorStop(1,R(h,1)),t.fillStyle=b,t.fillRect(s-e-1,-e-1,2*e+2,2*e+2),t.save(),t.translate(s,0),t.rotate(.9*n+i),t.beginPath();for(let l=0;l<=44;l++){const o=.3*l,n=1.6+l*(e-2.4)/44,a=Math.cos(o)*n,i=Math.sin(o)*n
;l?t.lineTo(a,i):t.moveTo(a,i)}return t.strokeStyle=R(h,.55),t.lineWidth=2.7,t.stroke(),t.strokeStyle=R(W(c,.25),.96),t.lineWidth=1.8,t.stroke(),t.restore(),t.strokeStyle='rgba(255,255,255,0.5)',t.lineWidth=1.2,t.beginPath(),t.arc(s,0,.72*e,-2.55,-1.6),t.stroke(),t.fillStyle='rgba(255,255,255,0.7)',t.beginPath(),t.arc(s-.42*e,.46*-e,.13*e,0,a),t.fill(),t.restore(),t.save(),t.beginPath(),
s>g+3&&zt(t,g,s+1.5,m),t.moveTo(s+e,0),t.arc(s,0,e,0,a),t.closePath(),t.clip(),jt(t,l,o,n),void t.restore()}if(t.save(),Lt(t,g,y,d),t.clip(),t.fillStyle=Ot(t,R(W(c,.22),1),R(r,1),R(F(h,.9),1)),t.fillRect(g,-Gt,m,d),0===e){t.fillStyle=Ot(t,R(W(r,.3),1),R(N(r,c,.12),1),R(F(h,.9),1)),t.fillRect(g,-Gt,m,d);for(let e=g-d-4;e<y+4;e+=3.1)t.fillStyle=R(h,.9),t.beginPath(),t.moveTo(e,-Gt),
t.lineTo(e+1,-Gt),t.lineTo(e+3.6,Gt),t.lineTo(e+2.6,Gt),t.closePath(),t.fill(),t.fillStyle=R(W(c,.08),.78),t.beginPath(),t.moveTo(e+1.75,-Gt),t.lineTo(e+2.35,-Gt),t.lineTo(e+4.95,Gt),t.lineTo(e+4.35,Gt),t.closePath(),t.fill();t.fillStyle=R(c,.5);for(let e=0;e<26;e++){const l=g+37.7*e%m,o=.9*(13.3*e%10-5);t.beginPath(),t.arc(l,o,.26,0,a),t.fill()}
}else if(1===e||3===e)t.fillStyle=Ot(t,'#ffffff',R(c,1),R(N(c,h,.22),1)),t.fillRect(g,-Gt,m,d),1===e?(Dt(t,g,y,R(r,1),5.4,2.4,7.4),Dt(t,g,y,R(h,.45),5.4,.5,7.4)):(Dt(t,g,y,R(r,1),5.2,2.3,-7.2),Dt(t,g,y,R(h,.6),5.2,.55,-7.2));else if(2===e){t.fillStyle=R(F(h,.7),1),t.fillRect(g,-Gt,m,d);const e=Math.max(2,Math.round(m/8.6)),l=m/e;for(let o=0;o<e;o++){
















/*P3*/
















/*P4*/
















/*P5*/
