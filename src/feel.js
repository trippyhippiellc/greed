/*R7F1*/

/*R7F2*/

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
t.beginPath(),t.moveTo(e,-6.25),t.lineTo(e+5.4,ie),t.stroke(),t.strokeStyle=J(g.hi,.24),t.lineWidth=.8,t.beginPath(),t.moveTo(e+1.5,-6.25),t.lineTo(e+6.9,ie),t.stroke();t.fillStyle="rgba(255,255,255,0.22)",_(t,c+2.4,-4.95,Math.max(1,u-5),1.1,.55),t.fill()}else{const a=2===e?.85:1
;if(t.fillStyle=fe(t,[[0,J(g.d,1)],[.12,J(g.l,1)],[.3,J(H(g.l,.42*a),1)],[.46,J(g.m,1)],[.8,J(g.d,1)],[1,J(g.e,1)]]),t.fillRect(c,-6.25,u,h),2===e||3===e)for(let e=0;e<5;e++){const a=2.35*e-5.05+.4*Math.sin(r+e);t.strokeStyle=e%2?"rgba(255,255,255,0.10)":"rgba(0,0,0,0.14)",t.lineWidth=.5,
t.beginPath(),t.moveTo(c+2,a),t.lineTo(f-2,a+.3*Math.sin(2*r+e)),t.stroke()}if(2===e)for(let e=0;e<2;e++){const a=e?f-ie-1.6:c+ie+1.6;for(let o=0;o<2;o++){const l=a+(o?1.8:-1.8)*(e?-1:1),r=o?1.9:-1.9;t.fillStyle=J(g.e,.6),t.beginPath(),t.arc(l+.45,r+.5,1.1,0,n),t.fill(),t.fillStyle=J(g.l,.9),
t.beginPath(),t.arc(l,r,.9,0,n),t.fill(),t.fillStyle=J(g.hi,.7),t.beginPath(),t.arc(l-.25,r-.3,.38,0,n),t.fill()}}const o=j(null==d.gloss?.8:d.gloss,0,1);t.fillStyle="rgba(255,255,255,"+j(.4+.3*o-(2===e?.24:0),.08,.86).toFixed(3)+")",_(t,c+2.2,-4.8,Math.max(1,u-4.6),1.35,.67),t.fill(),
t.fillStyle="rgba(255,255,255,0.16)",_(t,c+5,-5.65,Math.max(1,u-10),.5,.25),t.fill(),t.fillStyle=J(g.l,.28),_(t,c+3.2,4.05,Math.max(1,u-6.6),.85,.42),t.fill()}if(t.restore(),m)t.lineCap="round",t.strokeStyle=J(g.hi,.5),t.lineWidth=1.1,t.beginPath(),t.arc(c+ie,0,4.75,-2.4,-1.3),t.stroke(),
t.beginPath(),t.arc(f-ie,0,4.75,-2.4,-1.3),t.stroke();else{const e=5.7;f-ie-(c+ie)>1.2?(ue(t,c+ie,g,e),ue(t,f-ie,g,e)):ue(t,(c+f)/2,g,e)}t.save(),de(t,c,f,h),t.clip(),he(t,a,o,l),t.restore()}function be(t,e,a,o){const r=e+1.8,i=a-1.8;if(i-r<1.2)return
;const s=Math.max(1,Math.min(9,Math.round((i-r)/5.4))),c=(i-r)/s;for(let e=0;e<=s;e++){const a=r+c*e,o=0===e||e===s,i=o?1.1:.9;t.fillStyle="rgba(8,4,2,0.45)",t.beginPath(),t.arc(a+.25,.35,i+.35,0,n),t.fill(),t.fillStyle=o?"rgba(255,244,214,0.96)":J(H(l.lamp,.35),.78),t.beginPath(),t.arc(a,0,i,0,n),

/*R7F4*/

/*R7F5*/

/*R7F6*/

/*R7F7*/

/*R7F8*/

/*R7F9*/