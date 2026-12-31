/*F1*/

















/*F2*/

















t.moveTo(a,-r),t.lineTo(a+l,-r),t.lineTo(a+l+i,r),t.lineTo(a+i,r),t.closePath(),t.fill()}function Yt(t,e,n,a,o){t.fillStyle=o,t.beginPath();for(let o=0;o<8;o++){const l=o*Math.PI/4,i=o%2?.3*a:a;o?t.lineTo(e+Math.cos(l)*i,n+Math.sin(l)*i):t.moveTo(e+Math.cos(l)*i,n+Math.sin(l)*i)}t.closePath(),t.fill()}function Ht(t,e,n,a,l){t.fillStyle=G(o.shade,.16),Ot(t,e-1.9,n+1.9,a+3.8),t.fill(),
t.fillStyle=G(l,.92),Ot(t,e-.7,n+.7,a+1.4),t.fill()}function Qt(t,e,n,a){const o=f,i=.72*o;t.lineCap='round',t.setLineDash([]);const r=.5+.5*Math.sin(6*a+e);t.strokeStyle=G(u,.13+.05*r),t.lineWidth=2*o+1.6,jt(t,e,n);const s=t.createLinearGradient(0,-i,0,i);s.addColorStop(0,'rgba(255,146,120,0.96)'),s.addColorStop(.3,'rgba(242,78,86,0.97)'),s.addColorStop(.72,'rgba(228,56,84,0.97)'),
s.addColorStop(1,'rgba(190,36,66,0.96)'),t.strokeStyle=s,t.lineWidth=2*i,jt(t,e,n),t.strokeStyle='rgba(255,246,226,0.88)',t.lineWidth=.95,jt(t,e+.4,Math.max(e+.5,n-.4));const c=1.05+.35*r;for(let a=0;a<2;a++){const o=a?n:e;t.fillStyle='rgba(255,240,226,0.9)',t.beginPath(),t.arc(o,0,c+.7,0,l),t.fill(),t.fillStyle=G(u,.96),t.beginPath(),t.arc(o,0,c,0,l),t.fill(),t.fillStyle='rgba(255,255,255,0.85)',
t.beginPath(),t.arc(o-.35,-.4,.34*c,0,l),t.fill()}}function $t(t,e,n){const a=E(null==c.gloss?.8:c.gloss,0,1),o=Math.max(1,n-e-4.6);t.fillStyle='rgba(255,255,255,'+(.34+.3*a).toFixed(3)+')',U(t,e+2,-5.1,o,1.45,.72),t.fill(),t.fillStyle='rgba(255,255,255,'+(.16+.16*a).toFixed(3)+')',U(t,e+5,-5.75,Math.max(1,o-6),.55,.26),t.fill(),t.fillStyle='rgba(255,255,255,0.2)',
U(t,e+3,4.05,Math.max(1,n-e-6),.8,.4),t.fill()}function Kt(t,e,n,a,i,r){const s=c.m,d=c.l,u=c.d,g=c.g||d,b=n-f,m=a+f,y=Math.max(.2,m-b);if(t.lineCap='round',t.lineJoin='round',t.setLineDash([]),4===e){const e=11.15,f=m-e,c=8.6;t.fillStyle=G(o.shade,.16),t.beginPath(),t.arc(f,0,e+3.2,0,l),t.fill(),Ot(t,b-1.9,f+2,c+5.4),t.fill(),t.fillStyle=G(q(u,s,.2),.92),t.beginPath(),t.arc(f,0,e+1.4,0,l),
t.fill(),f>b+3&&(Ot(t,b-.7,f+1.5,c+1.4),t.fill()),t.save(),t.beginPath(),Dt(t,b,f+1.5,c),t.clip(),t.fillStyle=Jt(t,G(L(d,.5),1),G(d,1),G(q(d,u,.25),1),-c,c),t.fillRect(b-2,-c,f-b+6,2*c),Ut(t,b,f+2,G(s,.9),5.2,2.1,6.2),t.fillStyle='rgba(255,255,255,0.5)',t.fillRect(b,-c/2+1,Math.max(1,f-b),1),t.restore(),t.save(),t.beginPath(),t.arc(f,0,e,0,l),t.clip()
;const h=t.createRadialGradient(f-.35*e,.4*-e,.06*e,f,0,1.06*e);h.addColorStop(0,G(L(d,.6),1)),h.addColorStop(.4,G(s,1)),h.addColorStop(.86,G(z(s,.86),1)),h.addColorStop(1,G(u,1)),t.fillStyle=h,t.fillRect(f-e-1,-e-1,2*e+2,2*e+2),t.save(),t.translate(f,0),t.rotate(.9*i+r),t.beginPath();for(let n=0;n<=44;n++){const a=.3*n,o=1.6+n*(e-2.4)/44,l=Math.cos(a)*o,i=Math.sin(a)*o
;n?t.lineTo(l,i):t.moveTo(l,i)}return t.strokeStyle=G(u,.5),t.lineWidth=2.7,t.stroke(),t.strokeStyle=G(L(d,.3),.96),t.lineWidth=1.8,t.stroke(),t.restore(),t.strokeStyle='rgba(255,255,255,0.6)',t.lineWidth=1.4,t.beginPath(),t.arc(f,0,.72*e,-2.55,-1.6),t.stroke(),t.fillStyle='rgba(255,255,255,0.8)',t.beginPath(),t.arc(f-.42*e,.46*-e,.14*e,0,l),t.fill(),t.restore(),t.save(),t.beginPath(),
f>b+3&&Dt(t,b,f+1.5,c),t.moveTo(f+e,0),t.arc(f,0,e,0,l),t.closePath(),t.clip(),Qt(t,n,a,i),void t.restore()}if(0===e||1===e||3===e||5===e){const l=[255,247,236];let r=s,f=u,c=5.4,p=2.5,x=7.2;if(0===e&&(r=g,f=z(s,1.15),c=5.6,p=2.6,x=7.4),3===e&&(r=s,f=u,c=5.2,p=2.4,x=-7.2),5===e&&(r=s,f=q(s,u,.4),c=6.6,p=2.8,x=5.4),Ht(t,b,m,h,q(q(f,o.shade,.2),r,.2)),t.save(),Ot(t,b,m,h),t.clip(),
t.fillStyle=Jt(t,'#ffffff',G(l,1),G(q(l,d,.3),1)),t.fillRect(b,-6.25,y,h),Ut(t,b,m,G(r,.94),c,p,x),Ut(t,b,m,G(f,.35),c,.45,x),5===e)for(let e=b-4;e<m+4;e+=13.2)t.fillStyle='rgba(255,255,255,0.34)',t.beginPath(),t.moveTo(e+1.6,-6.25),t.lineTo(e+4,-6.25),t.lineTo(e+3.4,0),t.lineTo(e+4.1,Vt),t.lineTo(e+1.7,Vt),t.lineTo(e+1,0),t.closePath(),t.fill();return $t(t,b,m),Qt(t,n,a,i),void t.restore()}
if(2===e){Ht(t,b,m,h,q(u,s,.35)),t.save(),Ot(t,b,m,h),t.clip(),t.fillStyle=G(z(u,.8),1),t.fillRect(b,-6.25,y,h);const e=Math.max(2,Math.round(y/8.6)),o=y/e;for(let n=0;n<e;n++){const e=b+n*o,a=.45*Math.sin(6.5*i+1.2*n+r),l=n%2?u:s,f=n%2?L(u,.42):L(s,.35);t.fillStyle=Jt(t,G(f,1),G(l,1),G(z(l,.76),1)),U(t,e+.55,-6.1+a,o-1.1,12.2,4.5),t.fill(),t.fillStyle=G(L(d,.4),.6),
U(t,e+1.9,-4.75+a,Math.max(.6,o-3.8),1.1,.55),t.fill()}t.fillStyle=G(d,.85);for(let e=0;e<34;e++){const n=b+29.3*e%y,a=.98*(17.1*e%10-5);t.beginPath(),t.arc(n,a,.3,0,l),t.fill()}return $t(t,b,m),Qt(t,n,a,i),void t.restore()}Ht(t,b,m,h,q(u,s,.2)),t.save(),Ot(t,b,m,h),t.clip(),t.fillStyle=Jt(t,G(L(d,.65),1),G(s,1),G(u,1)),t.fillRect(b,-6.25,y,h),t.fillStyle='rgba(255,255,255,0.45)',
t.fillRect(b,-4.7,y,.95),t.fillStyle=G(u,.45),t.fillRect(b,3.95,y,.6);for(let e=0;e<3;e++){Yt(t,b+5+(.35*i+.37*e+.21*r)%1*Math.max(1,y-10),4.5*(e%2?1:-1),2.1*(1.25+.55*Math.sin(7*i+2.1*e)),'rgba(255,255,255,0.85)')}$t(t,b,m),Qt(t,n,a,i),t.restore()}function Xt(t,e,n,a){const i=e+1.8,r=n-1.8;if(r-i<1.2)return;const f=Math.max(1,Math.min(9,Math.round((r-i)/5.4))),s=(r-i)/f;for(let e=0;e<=f;e++){
const n=i+s*e,a=0===e||e===f,r=a?1.15:.95;t.fillStyle=G(o.shade,.2),t.beginPath(),t.arc(n,.22,r+.35,0,l),t.fill(),t.fillStyle=a?'rgba(255,250,240,0.96)':G(L(o.rim[1],.45),.9),t.beginPath(),t.arc(n,0,r,0,l),t.fill()}}function Zt(){return X&&Z===w.kind||(Z=w.kind,X=function(t,e){if('undefined'==typeof document)return null;const n=document.createElement('canvas');n.width=128,n.height=128
;const a=n.getContext('2d');if(!a)return null;a.lineJoin='round',a.lineCap='round';const o=e.m,i=e.l,r=e.d,f=(t,e,n,o)=>{a.fillStyle='rgba(255,255,255,'+o+')',a.beginPath(),a.arc(t,e,n,0,l),a.fill()},s=(t,e,n,o,i)=>{a.save(),a.translate(t,e),i&&a.rotate(i),a.scale(1,o/n),a.beginPath(),a.arc(0,0,n,0,l),a.fill(),a.restore()},c=(t,e,n)=>{const l=a.createRadialGradient(t,e,3,64,68,n)
;return l.addColorStop(0,G(L(i,.8),1)),l.addColorStop(.17,G(i,1)),l.addColorStop(.46,G(o,1)),l.addColorStop(.84,G(z(o,.9),1)),l.addColorStop(1,G(r,1)),l},d=()=>G(q(r,o,.18),.95);if(0===t){const t=()=>{a.beginPath(),a.moveTo(64,13),a.bezierCurveTo(71,27,103,46,103,72),a.arc(64,72,39,0,Math.PI),a.bezierCurveTo(25,46,57,27,64,13),a.closePath()};a.fillStyle=c(46,44,62),t(),a.fill(),a.lineWidth=4.2,
a.strokeStyle=d(),t(),a.stroke(),a.lineWidth=1.9,a.strokeStyle=G(L(i,.55),.62),a.beginPath(),a.arc(64,72,34.5,.3,1.15),a.stroke(),a.fillStyle='rgba(255,255,255,0.92)',s(48,55,17.5,9,-.65),f(76,86,5.6,.6),f(39,78,3.8,.55)}else if(1===t){a.fillStyle=c(50,48,56),a.beginPath(),a.arc(64,64,42,0,l),a.fill(),a.lineWidth=4.2,a.strokeStyle=d(),a.beginPath(),a.arc(64,64,42,0,l),a.stroke(),a.lineWidth=4.6,
a.strokeStyle=G(L(i,.6),1),a.beginPath(),a.arc(64,64,32,0,l),a.stroke(),a.strokeStyle=G(L(o,.15),1),a.lineWidth=3;for(let t=0;t<8;t++){const e=t*Math.PI/4+.2;a.beginPath(),a.moveTo(64+8*Math.cos(e),64+8*Math.sin(e)),a.lineTo(64+28*Math.cos(e),64+28*Math.sin(e)),a.stroke()}a.fillStyle='rgba(255,255,255,0.93)',s(46,38,13.5,6.6,-.6),f(64,64,5.8,.85),f(82,82,3.6,.5)}else if(2===t){const t=t=>{
a.fillStyle=G(L(i,.12),1),a.beginPath(),a.moveTo(64+25*t,64),a.lineTo(64+46*t,44),a.lineTo(64+43*t,64),a.lineTo(64+46*t,84),a.closePath(),a.fill(),a.lineWidth=3.2,a.strokeStyle=d(),a.stroke()};t(-1),t(1);const e=()=>{a.save(),a.translate(64,64),a.scale(1,.84),a.beginPath(),a.arc(0,0,30.5,0,l),a.restore()};a.fillStyle=c(52,48,42),e(),a.fill(),a.lineWidth=4.2,a.strokeStyle=d(),e(),a.stroke(),
a.fillStyle='rgba(255,255,255,0.5)',a.beginPath(),a.moveTo(50,44),a.lineTo(58,40),a.lineTo(75,84),a.lineTo(67,88),a.closePath(),a.fill(),a.beginPath(),a.moveTo(66,40),a.lineTo(72,40),a.lineTo(88,78),a.lineTo(82,82),a.closePath(),a.fill(),a.fillStyle='rgba(255,255,255,0.92)',s(50,50,14.5,7.4,-.6),f(79,79,4.2,.55)}else if(3===t){a.save(),a.translate(64,65),a.rotate(-Math.PI/2),a.beginPath()

















/*F4*/

















/*F5*/

















/*F6*/
