/*R8F1*/

/*R8F2*/

/*R8F3*/

/*R8F4*/

/*R8F5*/

/*R8F6*/

/*R8F7*/

;function qe(t,e,a){const{w:o,ui:l,ss:r}=B,i=function(){if(null===ze)try{ze=!("undefined"==typeof document||!document.getElementById||!document.getElementById("hud-pot"))}catch(t){ze=!1}return ze}(),s=r.left+18*l,c=o-r.right-18*l,d=(s+c)/2,f="rgba(255,236,208,0.95)",h="rgba(255,226,192,0.8)"
;t.save(),"over"===e.status&&(t.globalAlpha=.45);let u=B.hudY;if(!i){const a=r.top+10*l,o=Math.round(11*l),n=Math.round(26*l),i=Math.round(1.35*n);t.textBaseline="top",t.font="800 "+o+"px "+b,t.fillStyle=h,t.textAlign="left",t.fillText("SCORE",s,a),t.textAlign="center",t.fillText("POT",d,a),
t.textAlign="right",t.fillText("TIER",c,a);const g=a+o+5*l;t.save(),t.translate(s,g+n/2),t.scale(1+.14*bt,1+.14*bt),t.textAlign="left",t.textBaseline="middle",t.font="900 "+n+"px "+b,t.fillStyle=f,t.fillText(String(Math.round(mt)),0,0),t.restore(),t.save(),t.translate(d,g+i/2),
t.scale(1+.16*gt,1+.16*gt),t.textAlign="center",t.textBaseline="middle",t.font="900 "+i+"px "+b,t.fillStyle=J(H(L,.35),St<.5?.6:1),t.fillText(String(Math.round(St)),0,0),t.restore(),t.textAlign="right",t.textBaseline="middle",t.font="900 "+n+"px "+b,t.fillStyle=J(H(L,.35),1),
t.fillText(String(Math.max(0,Math.floor(Number(e.tier)||0))),c,g+n/2),u=g+i+8*l}
const g=Math.max(0,Number(e.fuse)||0),y=j(g/Math.max(.001,Number(e.fuseMax)||8),0,1),p=y<=.3,m=p?[234,72,62]:!p&&y<=.55?[255,164,60]:L,S=p?.72+.28*Math.sin(14*a):1,x=Math.min(c-s,430*l),M=d-x/2,v=Math.max(14,Math.round(16*l));_(t,M,u,x,v,v/2),t.fillStyle="rgba(255,246,230,0.92)",t.fill(),
t.lineWidth=1.8,t.strokeStyle=p?J(m,.8):"rgba(48,26,10,0.55)",t.stroke(),t.save(),_(t,M,u,x,v,v/2),t.clip(),t.fillStyle="rgba(80,44,18,0.16)",_(t,M+2,u+1.2,x-4,.34*v,.17*v),t.fill(),t.restore();const C=x*y;if(C>.5*v){t.save(),_(t,M,u,x,v,v/2),t.clip()
;const e=p?1.2*Math.sin(47*a)*l:0,o=t.createLinearGradient(M,0,M+x,0);o.addColorStop(j(y-.45,0,1),J(m,.72)),o.addColorStop(y,J(H(m,.22),1)),t.globalAlpha=S,t.fillStyle=o,_(t,M+e,u,Math.max(v,C),v,v/2),t.fill(),t.globalAlpha=1,t.fillStyle="rgba(255,255,255,0.5)",
_(t,M+e+3*l,u+2*l,Math.max(0,C-6*l),.28*v,.14*v),t.fill(),t.restore(),t.fillStyle="rgba(255,255,255,0.92)",t.beginPath(),t.arc(M+C,u+v/2,v*(.42+.16*yt),0,n),t.fill(),t.fillStyle=J(m,.95*S),t.beginPath(),t.arc(M+C,u+v/2,Math.max(2,.27*v),0,n),t.fill()}
const P=Math.max(11,Math.round(11.5*l)),k=u+v+7*l+P/2;t.textAlign="left",t.textBaseline="middle",t.font="900 "+P+"px "+b,t.fillStyle=p?J([255,132,110],.78+.22*S):h,t.fillText("FUSE",M,k),t.textAlign="right",t.font="900 "+Math.round(1.1*P)+"px "+b,t.fillStyle=p?J([255,150,124],.88+.12*S):f,
t.fillText(g.toFixed(1)+"s",M+x,k),t.restore()}function De(t,e,o,l,i){const{w:c,h:h,dpr:u,cx:g,cy:b,s:p}=B;a.setTransform(u,0,0,u,0,0),a.globalAlpha=1,a.globalCompositeOperation="source-over",a.shadowBlur=0,a.shadowColor="transparent",E?a.drawImage(E,0,0,c,h):(a.fillStyle="#2f180b",
a.fillRect(0,0,c,h));let m=0,S=0;if(ht>0){const t=1-ft/ht,e=dt*t*t,a=Math.random()*n;m=Math.cos(a)*e,S=Math.sin(a)*e}const x=String(t.status||""),M=Number(t.fuseMax)>0?j((Number(t.fuse)||0)/Number(t.fuseMax),0,1):1;if(a.save(),a.translate(g+m,b+S),a.scale(p,p),qt&&"over"===x?function(t,e,a){ke(e),
Te(t,a),we(t)}(a,e,o):(pe(a),function(t,e){t.save(),t.beginPath(),t.arc(0,0,98.6,0,n),t.clip();for(let e=0;e<Et.length;e++){const a=Et[e];if(!a.set)continue;const o=Me(e);ve(t,o.x,o.y,a.rot,y,1)}t.restore();for(let a=Lt.length-1;a>=0;a--){const o=Lt[a];if(o.age+=e,o.age<o.dl)continue
;const l=j((o.age-o.dl)/o.dur,0,1),n=l*l*(3-2*l),r=(o.sx+o.tx)/2,i=Math.min(o.sy,o.ty)-16,s=1-n,c=s*s*o.sx+2*s*n*r+n*n*o.tx,d=s*s*o.sy+2*s*n*i+n*n*o.ty;l>=1?(Et[o.slot]&&(Et[o.slot].set=!0),ae(o.tx,o.ty,2,4,16,.12,.24,.8,1.4,[255,236,170],.9,1),gt=Math.max(gt,.8),
Lt.splice(a,1)):ve(t,c,d,9*o.age,y*(1+.25*Math.sin(Math.PI*l)),.96)}}(a,e),ye(a),function(t,e,a){if(!e||!e.length)return;const o=d.kind;for(let l=0;l<e.length;l++){const n=e[l];if(!n)continue;let i=j(Number.isFinite(n.gapStart)?n.gapStart:0,0,r),c=j(Number.isFinite(n.gapEnd)?n.gapEnd:r,0,r);if(c<i){
const t=i;i=c,c=t}const d=Number(n.angle)||0;t.save(),t.rotate(d),c-i>.6&&ge(t,o,i,c,a,l,d);const f=i-s,h=c+s;f>7&&be(t,0,f),h<93&&be(t,h,r),t.restore()}}(a,t.hazards,o),function(t,e,a,o){const l=e.coins;if(!l||!l.length)return;const r=Ge(),i=W.m;for(let e=0;e<l.length;e++){const s=l[e]
;if(!s||!Number.isFinite(s.x)||!Number.isFinite(s.y))continue;const c=a-(Number(s.born)||0),d=4-c;if(c<-.05||d<=-.05)continue;let h=1,u=1;if(c<.22){const t=j(c/.22,0,1);h=.6+.4*Z(t),u=Math.min(1,1.8*t)}if(d<.9){const t=j(d/.9,0,1);h*=.55+.45*t,u*=.3+.7*t}

const g=1+.035*Math.sin(5*o+1.9*e),b=.3*Math.sin(2.5*o+1.7*e),y=f*h*g,p=.66*y,m=s.x,S=s.y+b;at&&(t.globalAlpha=.4*u,t.drawImage(at,m-p,S-p,2*p,2*p)),t.globalAlpha=1,t.fillStyle="rgba(6,3,1,"+(.4*u).toFixed(3)+")",t.save(),t.translate(s.x+.04*f,s.y+.34*f+.25*b),t.scale(1,.34),t.beginPath(),
t.arc(0,0,.3*f*h,0,n),t.fill(),t.restore(),t.globalAlpha=u,t.save(),t.translate(m,S),t.rotate(.24*Math.sin(2.2*o+1.7*e)),t.scale(1-.1*Math.abs(Math.sin(3*o+e)),1),r?t.drawImage(r,-y/2,-y/2,y,y):(t.fillStyle=J(i,u),t.beginPath(),t.arc(0,0,.3*f,0,n),t.fill()),t.restore(),t.globalAlpha=1}}(a,t,l,o),
function(t,e){const a=F.mode;if(!a||"playing"!==e.status)return;const o=e.player||{};if(!Number.isFinite(o.x)||!Number.isFinite(o.y))return;const l=o.x,r=o.y,i=Ie(o);if(pt+=t,1===a)for(;pt>=.05;){pt-=.05;const t=Math.random();ee({x:l-1.6*i.x+O(-.9,.9),y:r-1.6*i.y+O(-.9,.9),vx:6*-i.x+O(-9,9),
vy:6*-i.y+O(-9,9),l:O(.45,.8),z:O(1.6,3.1),rgb:t<.45?F.l:t<.75?F.g:F.m,d:.92,k:1})}else if(2===a)for(;pt>=.085;)pt-=.085,ee({x:l-1.4*i.x+O(-.6,.6),y:r-1.4*i.y+O(-.6,.6),vx:O(-4,4),vy:O(-3,3),l:O(.8,1.3),z:O(1.7,2.7),rgb:Math.random()<.3?F.l:F.m,d:.9,k:2});else if(3===a)for(;pt>=.075;)pt-=.075,ee({
x:l+O(-1.2,1.2),y:r+O(-1.2,1.2),vx:O(-5,5),vy:O(-13,-7),l:O(.55,.9),z:O(1.4,2.8),rgb:Math.random()<.5?F.l:F.m,d:.95,k:3});else if(4===a)for(;pt>=.028;){pt-=.028;for(let t=0;t<2;t++){const t=Math.random()*n,e=O(18,48);ee({x:l-1.2*i.x,y:r-1.2*i.y,vx:Math.cos(t)*e-14*i.x,vy:Math.sin(t)*e-14*i.y,
l:O(.16,.32),z:O(.7,1.5),rgb:Math.random()<.5?F.l:F.m,d:.86,k:4})}}pt>.3&&(pt=0)}(e,t),Ee(a,t,o,e),Le(a),me(a),Se(a),xe(a,o,M,zt>0,Math.max(0,Number(t.fuse)||0))),a.restore(),Ft>0){const t=Ft*(.55+.45*Math.sin(9*nt));if(t>.01){const e=a.createRadialGradient(c/2,h/2,.4*Math.min(c,h),c/2,h/2,.76*Math.max(c,h))
;e.addColorStop(0,"rgba(236,76,64,0)"),e.addColorStop(1,"rgba(236,76,64,"+(.14*t).toFixed(3)+")"),a.fillStyle=e,a.fillRect(0,0,c,h)}}ut>.01&&(a.fillStyle="rgba(232,62,60,"+(.24*ut).toFixed(3)+")",a.fillRect(0,0,c,h)),i||qe(a,t,o)}return Zt(),{resize:Kt,draw:function(t,e,a){if(!t)return
;if(e=j(Number(e)||0,0,.05),B||Kt(),E||$t(),!B)return;nt+=e;const o=nt,l=Number(t.timeSec)||0;I.status=String(t.status||""),I.fuse=Math.max(0,Number(t.fuse)||0),I.fuseMax=Math.max(.001,Number(t.fuseMax)||8),I.t=l;const n=Math.max(0,Math.floor(Number(t.tier)||0));z=n,n!==q&&(q=n,Xt())
;const r=String(t.status||"");if((!it||l+.25<rt||"over"!==r&&qt)&&function(t){it=!0,st.length=0,ct.length=0,ut=gt=bt=yt=0,ht=dt=ft=0,pt=0,Pt=0,kt=0,xt=null,Ct=!1,Rt.length=0,Wt=0,At=0,Nt=0,Bt=0,mt=Number(t.score)||0,St=Number(t.pot)||0,"over"!==String(t.status||"")&&(Et.length=0,Lt.length=0,wt=0,

/*R8F9*/