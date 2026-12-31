/*F1*/

















/*F2*/

















/*F3*/

















/*F4*/

















t.scale(1+.16*ft,1+.16*ft),t.textAlign='center',t.textBaseline='middle',t.font='900 '+f+'px '+m,t.fillStyle=G(o.accentStrong,ut<.5?.55:1),t.fillText(String(Math.round(ut)),0,0),t.restore(),t.textAlign='right',t.textBaseline='middle',t.font='900 '+l+'px '+m,t.fillStyle=G(o.accentStrong,1),t.fillText(String(Math.max(0,Math.floor(Number(e.tier)||0))),c,h+l/2),g=h+f+8*i}
const y=Math.max(0,Number(e.fuse)||0),p=E(y/Math.max(.001,Number(e.fuseMax)||10),0,1),x=p<=.3,M=x?[224,54,74]:!x&&p<=.55?[255,164,60]:W,S=x?.72+.28*Math.sin(14*n):1,P=Math.min(c-s,430*i),k=d-P/2,v=Math.max(14,Math.round(16*i));U(t,k,g,P,v,v/2),t.fillStyle='rgba(255,250,242,0.82)',t.fill(),t.lineWidth=2,t.strokeStyle=x?G(M,.55):'rgba(122,66,42,0.18)',t.stroke(),t.save(),U(t,k,g,P,v,v/2),t.clip(),
t.fillStyle='rgba(122,66,42,0.1)',U(t,k+2,g+1.2,P-4,.34*v,.17*v),t.fill(),t.restore();const w=P*p;if(w>.5*v){t.save(),U(t,k,g,P,v,v/2),t.clip();const e=x?1.2*Math.sin(47*n)*i:0,a=t.createLinearGradient(k,0,k+P,0);a.addColorStop(E(p-.45,0,1),G(M,.72)),a.addColorStop(p,G(L(M,.22),1)),t.globalAlpha=S,t.fillStyle=a,U(t,k+e,g,Math.max(v,w),v,v/2),t.fill(),t.globalAlpha=1,
t.fillStyle='rgba(255,255,255,0.5)',U(t,k+e+3*i,g+2*i,Math.max(0,w-6*i),.28*v,.14*v),t.fill(),t.restore(),t.fillStyle='rgba(255,255,255,0.92)',t.beginPath(),t.arc(k+w,g+v/2,v*(.42+.16*ct),0,l),t.fill(),t.fillStyle=G(M,.95*S),t.beginPath(),t.arc(k+w,g+v/2,Math.max(2,.27*v),0,l),t.fill()}const T=Math.max(11,Math.round(11.5*i)),C=g+v+7*i+T/2;t.textAlign='left',t.textBaseline='middle',
t.font='900 '+T+'px '+m,t.fillStyle=x?G([190,40,58],.72+.28*S):u,t.fillText('FUSE',k,C),t.textAlign='right',t.font='900 '+Math.round(1.1*T)+'px '+m,t.fillStyle=x?G([190,40,58],.82+.18*S):h,t.fillText(y.toFixed(1)+'s',k+P,C),t.restore()}return Wt(),{resize:Nt,draw:function(t,e,a){if(!t)return;if(e=E(Number(e)||0,0,.05),N||Nt(),F||Rt(),!N)return;_+=e;const r=_,s=Number(t.timeSec)||0
;C.status=String(t.status||''),C.fuse=Math.max(0,Number(t.fuse)||0),C.fuseMax=Math.max(.001,Number(t.fuseMax)||10),C.t=s;const h=Math.max(0,Math.floor(Number(t.tier)||0));if(A=h,h!==B&&(B=h,Ft()),(!et||s+.25<tt)&&(et=!0,nt.length=0,at.length=0,rt=ft=st=ct=0,it=ot=lt=0,dt=0,pt=0,xt=0,gt=null,yt=!1,Mt.length=0,St=0,Pt=0,kt=0,wt=0,ht=Number(t.score)||0,ut=Number(t.pot)||0),tt=s,
Array.isArray(a))for(let e=0;e<a.length;e++)a[e]&&a[e].type&&Lt(a[e],t,r);it>0&&(lt+=e,lt>=it&&(it=0,ot=0)),rt>0&&(rt=Math.max(0,rt-3.5*e)),wt>0&&(wt=Math.max(0,wt-e)),ft>0&&(ft=Math.max(0,ft-4.5*e)),st>0&&(st=Math.max(0,st-3.5*e)),ct>0&&(ct=Math.max(0,ct-5*e)),St>0&&(St=Math.max(0,St-e)),kt>0&&(kt=Math.max(0,kt-3.4*e));const g=Number(t.score)||0,b=Number(t.pot)||0;ht+=(g-ht)*Math.min(1,12*e),
ut+=(b-ut)*Math.min(1,14*e),Math.abs(g-ht)<.4&&(ht=g),Math.abs(b-ut)<.4&&(ut=b);for(let t=nt.length-1;t>=0;t--){const n=nt[t];if(5===n.k){if(n.age+=e,n.age<=n.dl){n.x=n.sx,n.y=n.sy,n.l=1;continue}const a=E((n.age-n.dl)/n.dur,0,1),o=a*a*(3-2*a),l=1-o;n.x=l*l*n.sx+2*l*o*n.bx+o*o*n.tx,n.y=l*l*n.sy+2*l*o*n.by+o*o*n.ty,n.l=1-a,a>=1&&(st=Math.max(st,.8),It(n.tx,n.ty,3,6,22,.14,.3,.9,1.6,L(W,.4),.9,1),
nt.splice(t,1));continue}if(n.l-=e,n.l<=0){nt.splice(t,1);continue}n.x+=n.vx*e,n.y+=n.vy*e,3===n.k&&(n.vy-=14*e);const a=Math.pow(n.d,60*e);n.vx*=a,n.vy*=a;const o=n.x*n.x+n.y*n.y;if(o>9604){const t=98/Math.sqrt(o);n.x*=t,n.y*=t,n.vx*=.5,n.vy*=.5}}for(let t=at.length-1;t>=0;t--){const n=at[t];n.d>0?n.d-=e:(n.l-=e,n.l<=0&&at.splice(t,1))}const{w:m,h:y,dpr:p,cx:x,cy:M,s:S}=N
;n.setTransform(p,0,0,p,0,0),n.globalAlpha=1,n.globalCompositeOperation='source-over',n.shadowBlur=0,n.shadowColor='transparent',F?n.drawImage(F,0,0,m,y):(n.fillStyle=G(o.bgBot,1),n.fillRect(0,0,m,y));let P=0,k=0;if(it>0){const t=1-lt/it,e=ot*t*t,n=Math.random()*l;P=Math.cos(n)*e,k=Math.sin(n)*e}const v=Number(t.fuseMax)>0?E((Number(t.fuse)||0)/Number(t.fuseMax),0,1):1
;if(vt='playing'===t.status&&v<.3?E((.3-v)/.22,.12,1):0,n.save(),n.translate(x+P,M+k),n.scale(S,S),function(t,e){const n=o.rim,a=o.shade,i=.55+.45*Math.sin(11*e),r=vt>0?q(n[0],u,vt*(.5+.35*i)):n[0],f=vt>0?q(n[1],[255,190,170],.5*vt):n[1],s=vt>0?q(n[2],[150,26,40],.5*vt):n[2];t.lineCap='butt',t.strokeStyle=G(a,.24),t.lineWidth=8.2,t.beginPath(),t.arc(0,.9,100.2,0,l),t.stroke(),
t.strokeStyle=G(s,.9),t.lineWidth=7,t.beginPath(),t.arc(0,0,100.2,0,l),t.stroke();const c=t.createLinearGradient(-72,-72,72,72);if(c.addColorStop(0,G(L(f,.35),1)),c.addColorStop(.42,G(r,1)),c.addColorStop(1,G(s,1)),t.strokeStyle=c,t.lineWidth=5.6,t.beginPath(),t.arc(0,0,100.2,0,l),t.stroke(),t.lineCap='round',t.strokeStyle='rgba(255,255,255,0.82)',t.lineWidth=1.7,t.beginPath(),
t.arc(0,0,100.6,-2.5,-1.35),t.stroke(),t.beginPath(),t.arc(0,0,100.6,-1.15,-.9),t.stroke(),t.strokeStyle=G(L(f,.55),.5),t.lineWidth=1.2,t.beginPath(),t.arc(0,0,101.2,.45,1),t.stroke(),t.strokeStyle=G(s,.35),t.lineWidth=.8,t.beginPath(),t.arc(0,0,97.5,0,l),t.stroke(),kt>0){const e=kt*kt;t.strokeStyle=G(L(n[1],.4),.6*e),t.lineWidth=9,t.beginPath(),t.arc(0,0,100.2,0,l),t.stroke(),
t.strokeStyle=G(o.accent,.9*e),t.lineWidth=3.2,t.beginPath(),t.arc(0,0,100.2,0,l),t.stroke()}vt>0&&(t.strokeStyle=G(u,(.16+.16*i)*vt),t.lineWidth=11,t.beginPath(),t.arc(0,0,99.6,0,l),t.stroke(),t.strokeStyle='rgba(255,240,224,'+((.2+.35*i)*vt).toFixed(3)+')',t.lineWidth=1.4,t.beginPath(),t.arc(0,0,100.6,-2.5,-1.35),t.stroke()),t.lineCap='butt'}(n,r),function(t){for(let e=0;e<at.length;e++){
const n=at[e];if(n.d>0)continue;const a=1-n.l/n.m,o=1-Math.pow(1-a,3);t.strokeStyle=G(n.rgb,.8*(1-a)),t.lineWidth=n.w*(1-.55*a),t.beginPath(),t.arc(n.x,n.y,n.r0+(n.r1-n.r0)*o,0,l),t.stroke()}}(n),function(t,e,n){if(!e||!e.length)return;const a=c.kind;for(let o=0;o<e.length;o++){const l=e[o];if(!l)continue
;let r=E(Number.isFinite(l.gapStart)?l.gapStart:0,0,i),s=E(Number.isFinite(l.gapEnd)?l.gapEnd:i,0,i);if(s<r){const t=r;r=s,s=t}t.save(),t.rotate(Number(l.angle)||0),s-r>.6&&Kt(t,a,r,s,n,o);const c=r-f,d=s+f;c>7&&Xt(t,0,c),d<93&&Xt(t,d,i),t.restore()}}(n,t.hazards,r),function(t,e,n,a){const i=e.coins;if(!i||!i.length)return;const r=Zt(),f=w.m,s=o.shade;for(let e=0;e<i.length;e++){const o=i[e]
;if(!o||!Number.isFinite(o.x)||!Number.isFinite(o.y))continue;const c=n-(Number(o.born)||0),h=4-c;if(c<-.05||h<=-.05)continue;let u=1,g=1;if(c<.22){const t=E(c/.22,0,1);u=.6+.4*J(t),g=Math.min(1,1.8*t)}if(h<.9){const t=E(h/.9,0,1);u*=.55+.45*t,g*=.3+.7*t}const b=1+.035*Math.sin(5*a+1.9*e),m=.3*Math.sin(2.5*a+1.7*e),y=d*u*b,p=.68*y,x=o.x,M=o.y+m;K&&(t.globalAlpha=.5*g,
t.drawImage(K,x-p,M-p,2*p,2*p)),t.globalAlpha=1,t.fillStyle=G(s,(.26*g).toFixed(3)),t.save(),t.translate(o.x+.03*d,o.y+.37*d+.25*m),t.scale(1,.34),t.beginPath(),t.arc(0,0,.3*d*u,0,l),t.fill(),t.restore(),t.globalAlpha=g,t.save(),t.translate(x,M),t.rotate(.3*Math.sin(2.2*a+1.7*e)),t.scale(1-.12*Math.abs(Math.sin(3*a+e)),1),r?t.drawImage(r,-y/2,-y/2,y,y):(t.fillStyle=G(f,g),t.beginPath(),
t.arc(0,0,.3*d,0,l),t.fill()),t.restore(),t.globalAlpha=1}}(n,t,s,r),function(t,e){const n=R.mode;if(!n||'playing'!==e.status)return;const a=e.player||{};if(!Number.isFinite(a.x)||!Number.isFinite(a.y))return;const o=a.x,i=a.y,r=_t(a);if(dt+=t,1===n)for(;dt>=.05;){dt-=.05;const t=Math.random();Et({x:o-1.6*r.x+I(-.9,.9),y:i-1.6*r.y+I(-.9,.9),vx:6*-r.x+I(-9,9),vy:6*-r.y+I(-9,9),l:I(.45,.8),
z:I(1.6,3.1),rgb:t<.45?R.l:t<.75?R.g:R.m,d:.92,k:1})}else if(2===n)for(;dt>=.085;)dt-=.085,Et({x:o-1.4*r.x+I(-.6,.6),y:i-1.4*r.y+I(-.6,.6),vx:I(-4,4),vy:I(-3,3),l:I(.8,1.3),z:I(1.7,2.7),rgb:Math.random()<.3?R.l:R.m,d:.9,k:2});else if(3===n)for(;dt>=.075;)dt-=.075,Et({x:o+I(-1.2,1.2),y:i+I(-1.2,1.2),vx:I(-5,5),vy:I(-13,-7),l:I(.55,.9),z:I(1.4,2.8),rgb:Math.random()<.5?R.l:R.m,d:.95,k:3
});else if(4===n)for(;dt>=.028;){dt-=.028;for(let t=0;t<2;t++){const t=Math.random()*l,e=I(18,48);Et({x:o-1.2*r.x,y:i-1.2*r.y,vx:Math.cos(t)*e-14*r.x,vy:Math.sin(t)*e-14*r.y,l:I(.16,.32),z:I(.7,1.5),rgb:Math.random()<.5?R.l:R.m,d:.86,k:4})}}dt>.3&&(dt=0)}(e,t),te(n,t,r,e),function(t){for(let e=0;e<nt.length;e++){const n=nt[e],a=E(n.l/n.m,0,1);if(5===n.k){

















/*F6*/
