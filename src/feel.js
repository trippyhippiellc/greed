/*R8F1*/

/*R8F2*/

;if("coin"===r){oe(l,n,2.4,16,.38,W.glow,1.9),oe(l,n,1.4,9,.26,g,1.1,.03),ae(l,n,10,16,62,.24,.5,1.1,2.4,H(W.m,.1),.9,1),ae(l,n,5,10,36,.26,.5,1,2,g,.9,1);const t=Math.max(Number(e.pot)||0,0),n2=t>0?Math.min(64,Math.ceil(64*Math.pow(Math.min(1,t/200),.9))):Math.min(64,Et.length+1),d2=Math.max(0,n2-Et.length);for(let f2=0;f2<d2;f2++){const s2=Et.length,a2=Me(s2);Et.push({set:!1,rot:.5*O(-1,1)});Lt.push({sx:l,sy:n,tx:a2.x,ty:a2.y,age:0,dl:.03+.05*Math.min(f2,6),dur:O(.26,.36),slot:s2})}
gt=1,yt=1,wt=1}else if("bank"===r){le(8,.32),ae(l,n,16,20,78,.32,.7,1.2,2.6,L,.9,1),ae(l,n,8,12,46,.3,.6,1,2.2,H(L,.5),.9,1),oe(l,n,4,26,.36,L,1.2);const t=function(){if(B&&"undefined"!=typeof document)try{
const t=document.getElementById&&document.getElementById("hud-score")||document.querySelector&&document.querySelector(".hud-cell--left");if(t&&t.getBoundingClientRect){const e=t.getBoundingClientRect();if(e&&e.width>0&&e.height>4)return{x:(e.left+.5*e.width-B.ox-B.cx)/B.s,
y:(e.top+.5*e.height-B.oy-B.cy)/B.s}}}catch(t){}return B?{x:.7*-B.R/B.s,y:-(B.R+26*B.ui)/B.s}:{x:-60,y:-110}}(),e=Et.length,a=Math.min(e,10);for(let o=0;o<a;o++){const l=Me(Math.floor(o*(e-1)/Math.max(1,a-1))),n=t.x+O(-3,3),r=t.y+O(-2.6,2.6),i=n-l.x,s=r-l.y,c=Math.hypot(i,s)||1;let d=-s/c,f=i/c

;f>0&&(d=-d,f=-f);const h=.16*c;ee({x:l.x,y:l.y,vx:0,vy:0,l:1,m:1,z:O(1.7,2.2),rgb:[255,214,94],d:.95,k:5,sx:l.x,sy:l.y,tx:n,ty:r,bx:(l.x+n)/2+d*h,by:(l.y+r)/2+f*h,dl:.03*o,dur:O(.42,.58),age:0})}Et.length=0,Lt.length=0,bt=1,gt=0}else if("tierup"===r)Nt=1,oe(0,0,8,98,.62,L,1.8),
oe(0,0,4,68,.5,H(L,.4),1,.08),ae(0,-100,10,14,46,.3,.6,1,2.2,L,.9,1),bt=1;else if("bounce"===r){kt=1;let t=l,e=n;const a=Math.hypot(l,n);a>1&&(t=98*l/a,e=98*n/a);for(let a=0;a<6;a++){const o=Math.atan2(e,t)+Math.PI+O(-.7,.7),l=O(6,22);ee({x:t,y:e,vx:Math.cos(o)*l,vy:Math.sin(o)*l-6,l:O(.4,.68),
z:O(2.2,3.6),rgb:a%2?[214,202,190]:[176,162,150],d:.9,k:7})}oe(t,e,3,14,.24,[236,226,210],1.1),yt=1}else if("grace"===r){let e=Number(t.ms);(!Number.isFinite(e)||e<=0)&&(e=1400),At=j(e>25?e/1e3:e,.2,12),Wt=At,Bt=Math.min(.24,.45*At),Gt=l,It=n}else if("hit"===r)le(15,.25),Wt=0,Bt=0,kt=0,
ae(l,n,24,18,92,.12,.25,1.2,3,u,.9,1),ae(l,n,9,10,56,.1,.24,1,2.2,g,.9,1),oe(l,n,5,42,.25,u,1.8),ut=.8,Ce(!1,a);else if("fuseout"===r){le(8,.22),ut=Math.max(ut,.55),zt=1;for(let t=0;t<10;t++)ee({x:34.3+O(-1,1),y:-131.5+O(-1.5,1.5),vx:O(-5,9),vy:O(-20,-8),l:O(.7,1.3),z:O(3,5.2),
rgb:t%2?[232,222,210]:[186,174,162],d:.96,k:7});Ce(!0,a)}}const ie=6.25;function se(t,e,a){t.beginPath(),t.moveTo(e,0),t.lineTo(a,0),t.stroke()}function ce(t,e,a,o){const l=Math.max(.2,a-e),n=Math.min(o/2,l/2),r=-o/2;t.moveTo(e+n,r),t.lineTo(e+l-n,r),t.arcTo(e+l,r,e+l,r+n,n),t.lineTo(e+l,r+o-n),
t.arcTo(e+l,r+o,e+l-n,r+o,n),t.lineTo(e+n,r+o),t.arcTo(e,r+o,e,r+o-n,n),t.lineTo(e,r+n),t.arcTo(e,r,e+n,r,n),t.closePath()}function de(t,e,a,o){t.beginPath(),ce(t,e,a,o)}function fe(t,e,a,o){const l=t.createLinearGradient(0,null==a?-6.25:a,0,null==o?ie:o)
;for(let t=0;t<e.length;t++)l.addColorStop(e[t][0],e[t][1]);return l}function he(t,e,a,o){const l=s,r=.72*l;t.lineCap="round",t.setLineDash([]);const i=.5+.5*Math.sin(6*o+e);t.strokeStyle=J(u,.14+.06*i),t.lineWidth=2*l+1.8,se(t,e,a);const c=t.createLinearGradient(0,-r,0,r)
;c.addColorStop(0,"rgba(255,204,128,0.97)"),c.addColorStop(.28,"rgba(255,132,62,0.98)"),c.addColorStop(.7,"rgba(232,74,40,0.98)"),c.addColorStop(1,"rgba(168,34,30,0.97)"),t.strokeStyle=c,t.lineWidth=2*r,se(t,e,a),t.strokeStyle="rgba(255,244,214,0.82)",t.lineWidth=.85,se(t,e+.4,Math.max(e+.5,a-.4))
;const d=1.05+.35*i;for(let o=0;o<2;o++){const l=o?a:e;t.fillStyle="rgba(255,236,196,0.95)",t.beginPath(),t.arc(l,0,d+.65,0,n),t.fill(),t.fillStyle=J(u,.98),t.beginPath(),t.arc(l,0,d,0,n),t.fill(),t.fillStyle="rgba(255,250,224,0.9)",t.beginPath(),t.arc(l-.35,-.4,.34*d,0,n),t.fill()}}
function ue(t,e,a,o){const l=t.createRadialGradient(e-.34*o,.42*-o,.08*o,e,0,1.08*o);l.addColorStop(0,J(H(a.hi,.35),1)),l.addColorStop(.45,J(a.l,1)),l.addColorStop(.84,J(a.m,1)),l.addColorStop(1,J(a.d,1)),t.fillStyle=l,t.beginPath(),t.arc(e,0,o,0,n),t.fill(),t.lineWidth=.85,t.lineCap="round",
t.strokeStyle=J(a.e,.85),t.beginPath(),t.arc(e,0,o,0,n),t.stroke(),t.strokeStyle="rgba(255,255,255,0.78)",t.lineWidth=.75,t.beginPath(),t.arc(e,0,.62*o,-2.55,-1.65),t.stroke(),t.fillStyle="rgba(255,255,255,0.92)",t.beginPath(),t.arc(e-.3*o,.36*-o,.15*o,0,n),t.fill()}function ge(t,e,a,o,l,r,i){
const c=a-s,f=o+s,u=Math.max(.2,f-c);t.lineCap="round",t.lineJoin="round",t.setLineDash([]);const g=A[N[e]||"brass"],b=-(i||0),y=1.5*Math.cos(b)-2.7*Math.sin(b),p=1.5*Math.sin(b)+2.7*Math.cos(b);if(t.save(),t.translate(y,p),t.fillStyle="rgba(6,3,1,0.42)",de(t,c-.5,f+.5,14.1),t.fill(),t.restore(),
4===e){const e=A.brass,r=A.gold,i=10.85,s=f-i,d=5.55;t.fillStyle=J(g.e,.95),de(t,c-1.1,s+2,2*d+2.4),t.fill(),t.save(),de(t,c,s+2,2*d),t.clip(),t.fillStyle=fe(t,[[0,J(e.d,1)],[.14,J(e.l,1)],[.32,J(H(e.l,.4),1)],[.5,J(e.m,1)],[.84,J(e.d,1)],[1,J(e.e,1)]],-d,d),t.fillRect(c,-d,s-c+4,2*d),
t.fillStyle="rgba(255,255,255,0.42)",t.fillRect(c+2,1.2-d,Math.max(1,s-c-2),1.05),t.restore(),s>c+9&&ue(t,c+d,e,d-.55),t.save(),t.translate(s,0),t.fillStyle="rgba(6,3,1,0.42)",t.beginPath(),t.arc(1.2,2.2,i+.8,0,n),t.fill(),t.fillStyle=J(r.e,.95),t.beginPath(),t.arc(0,0,i+1,0,n),t.fill()
;const h=t.createLinearGradient(-i,-i,i,i);h.addColorStop(0,"#fff2bc"),h.addColorStop(.4,"#f0b53c"),h.addColorStop(.72,"#c07c1e"),h.addColorStop(1,"#7c4a12"),t.fillStyle=h,t.beginPath(),t.arc(0,0,i,0,n),t.fill(),t.lineWidth=.55,t.strokeStyle="rgba(92,52,10,0.6)";for(let e=0;e<28;e++){const a=e*n/28
;t.beginPath(),t.moveTo(Math.cos(a)*(i-1.6),Math.sin(a)*(i-1.6)),t.lineTo(Math.cos(a)*(i-.2),Math.sin(a)*(i-.2)),t.stroke()}const u=t.createRadialGradient(.34*-i,.38*-i,.08*i,0,0,.86*i);u.addColorStop(0,"#fff6c8"),u.addColorStop(.36,"#ffd85e"),u.addColorStop(.86,"#e09a26"),
u.addColorStop(1,"#b4761c"),t.fillStyle=u,t.beginPath(),t.arc(0,0,.8*i,0,n),t.fill(),t.lineWidth=.7,t.strokeStyle="rgba(150,92,20,0.8)",t.beginPath(),t.arc(0,0,.8*i,0,n),t.stroke();const b=(e,a,o,l)=>{t.fillStyle=l,t.beginPath();for(let l=0;l<10;l++){
const n=-Math.PI/2+l*Math.PI/5,r=l%2?.44*o:o,i=e+Math.cos(n)*r,s=a+Math.sin(n)*r;l?t.lineTo(i,s):t.moveTo(i,s)}t.closePath(),t.fill()};return b(.55,.75,.5*i,"rgba(120,72,12,0.9)"),b(0,0,.48*i,"rgba(255,246,200,0.95)"),t.lineCap="round",t.strokeStyle="rgba(255,255,255,0.7)",t.lineWidth=1.2,
t.beginPath(),t.arc(0,0,.68*i,-2.55,-1.6),t.stroke(),t.fillStyle="rgba(255,255,255,0.9)",t.beginPath(),t.arc(.4*-i,.44*-i,.12*i,0,n),t.fill(),t.restore(),t.save(),t.beginPath(),s>c+9&&ce(t,c,s+2,2*d),t.moveTo(s+i,0),t.arc(s,0,i,0,n),t.closePath(),t.clip(),he(t,a,o,l),void t.restore()}
t.fillStyle=J(g.e,.95),de(t,c-1.05,f+1.05,14.6),t.fill();const m=5===e;if(t.save(),de(t,c,f,h),t.clip(),m){t.fillStyle=fe(t,[[0,J(U(g.m,.8),1)],[.2,J(g.l,1)],[.5,J(g.m,1)],[.84,J(g.d,1)],[1,J(g.e,1)]]),t.fillRect(c,-6.25,u,h);for(let e=c-8;e<f+8;e+=5.4)t.strokeStyle=J(g.e,.6),t.lineWidth=1.6,

/*R8F4*/

/*R8F5*/

/*R8F6*/

/*R8F7*/

/*R8F8*/

/*R8F9*/