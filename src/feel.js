/*R7F1*/

/*R7F2*/

/*R7F3*/

/*R7F4*/

/*R7F5*/

/*R7F6*/

function(t,e,a){const o=H(L,.55),r=H(L,.82);if(Bt>0){const e=j(Bt/.24,0,1),a=e*e,o=c+2.5+15*(1-e);t.save();const l=t.createRadialGradient(Gt,It,0,Gt,It,o);l.addColorStop(0,"rgba(255,252,244,"+(.8*a).toFixed(3)+")"),l.addColorStop(.55,J(r,(.45*a).toFixed(3))),l.addColorStop(1,J(r,0)),t.fillStyle=l,
t.beginPath(),t.arc(Gt,It,o,0,n),t.fill(),t.strokeStyle="rgba(255,252,244,"+(.9*e).toFixed(3)+")",t.lineWidth=1.2+1.4*e,t.beginPath(),t.arc(Gt,It,c+1.6+8*(1-e),0,n),t.stroke(),t.restore()}if(Wt<=0)return;const i=j(Wt/At,0,1),s=j((1-i)/.06,0,1)*j((i-.03)/.24,0,1);if(s<=.01)return
;const d=c,f=d+4.4+.35*Math.sin(7*a);t.save(),t.translate(e.x,e.y);const h=t.createRadialGradient(0,0,.55*d,0,0,1.06*f);h.addColorStop(0,J(r,(.08*s).toFixed(3))),h.addColorStop(.78,J(r,(.28*s).toFixed(3))),h.addColorStop(.94,J(H(L,.75),(.55*s).toFixed(3))),h.addColorStop(1,J(r,0)),t.fillStyle=h,
t.beginPath(),t.arc(0,0,1.06*f,0,n),t.fill(),t.strokeStyle=J(l.shade,(.2*s).toFixed(3)),t.lineWidth=6.4,t.beginPath(),t.arc(0,0,f,0,n),t.stroke(),t.strokeStyle=J(o,.92*s+.04),t.lineWidth=2.6,t.beginPath(),t.arc(0,0,f,0,n),t.stroke(),t.strokeStyle="rgba(255,252,244,"+(.95*s+.03).toFixed(3)+")",
t.lineWidth=1,t.beginPath(),t.arc(0,0,f,0,n),t.stroke(),t.strokeStyle="rgba(255,255,255,"+(.9*s).toFixed(3)+")",t.lineWidth=.9,t.lineCap="round",t.beginPath(),t.arc(0,0,.74*f,-2.55,-1.65),t.stroke(),t.beginPath(),t.arc(0,0,.74*f,-1.42,-1.22),t.stroke(),
t.fillStyle="rgba(255,255,255,"+(.7*s).toFixed(3)+")",t.beginPath(),t.arc(.48*-f,.56*-f,.8,0,n),t.fill(),t.restore()}(t,r,a)}function Le(t){for(let e=0;e<st.length;e++){const a=st[e],o=j(a.l/a.m,0,1);if(5===a.k){const e=a.z*(.72+.28*Math.min(1,8*a.age)),o=a.age<.05?a.age/.05:1;t.globalAlpha=o,
t.fillStyle="rgba(8,4,2,0.35)",t.beginPath(),t.arc(a.x+.14*e,a.y+.3*e,e+.4,0,n),t.fill(),t.fillStyle="#b4761c",t.beginPath(),t.arc(a.x,a.y,e,0,n),t.fill(),t.fillStyle=J(a.rgb,1),t.beginPath(),t.arc(a.x,a.y,.8*e,0,n),t.fill(),t.fillStyle="rgba(255,255,255,0.85)",t.beginPath(),
t.arc(a.x-.3*e,a.y-.34*e,.28*e,0,n),t.fill(),t.globalAlpha=1;continue}if(7===a.k){const e=Math.max(.4,a.z*(.5+.85*(1-o)));t.fillStyle=J(a.rgb,Math.min(.42,.36*o*o)),t.beginPath(),t.arc(a.x,a.y,e,0,n),t.fill(),t.fillStyle="rgba(255,255,255,"+(.1*o).toFixed(3)+")",t.beginPath(),
t.arc(a.x-.25*e,a.y-.3*e,.5*e,0,n),t.fill();continue}const l=Math.max(.2,a.z*(.35+.65*o));if(1===a.k){t.fillStyle=J(a.rgb,o),t.beginPath();for(let e=0;e<8;e++){const o=e*Math.PI/4,n=e%2?.32*l:l;e?t.lineTo(a.x+Math.cos(o)*n,a.y+Math.sin(o)*n):t.moveTo(a.x+Math.cos(o)*n,a.y+Math.sin(o)*n)}
t.closePath(),t.fill()}else 2===a.k?(t.fillStyle=J(a.rgb,.7*o),t.beginPath(),t.arc(a.x,a.y,l,0,n),t.fill(),t.fillStyle="rgba(255,255,255,"+(.4*o).toFixed(3)+")",t.beginPath(),t.arc(a.x-.28*l,a.y-.32*l,.3*l,0,n),t.fill()):3===a.k?(t.fillStyle=J(a.rgb,.14*o),t.beginPath(),t.arc(a.x,a.y,l,0,n),
t.fill(),t.strokeStyle=J(a.rgb,.85*o),t.lineWidth=.32,t.beginPath(),t.arc(a.x,a.y,l,0,n),t.stroke(),t.fillStyle="rgba(255,255,255,"+(.8*o).toFixed(3)+")",t.beginPath(),t.arc(a.x-.32*l,a.y-.34*l,.24*l,0,n),t.fill()):(t.fillStyle=J(a.rgb,o*o),t.beginPath(),t.arc(a.x,a.y,l,0,n),t.fill())}}let ze=null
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

/*R7F8*/

/*R7F9*/