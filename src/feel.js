R9JS01

R9JS02

R9JS03

R9JS04

R9JS05

R9JS06

R9JS07

continue
}
if(7===o.k){const e=Math.max(.4,o.z*(.5+.85*(1-a)));
t.fillStyle=_(o.rgb,Math.min(.42,.36*a*a)),t.beginPath(),t.arc(o.x,o.y,e,0,r),t.fill(),t.fillStyle='rgba(255,255,255,'+(.1*a).toFixed(3)+')',t.beginPath(),t.arc(o.x-.25*e,o.y-.3*e,.5*e,0,r),t.fill();
continue
}
const l=Math.max(.2,o.z*(.35+.65*a));
if(1===o.k){t.fillStyle=_(o.rgb,a),t.beginPath();
for(let e=0;e<8;e++){const a=e*Math.PI/4,r=e%2?.32*l:l;
e?t.lineTo(o.x+Math.cos(a)*r,o.y+Math.sin(a)*r):t.moveTo(o.x+Math.cos(a)*r,o.y+Math.sin(a)*r)
}
t.closePath(),t.fill()
}else 2===o.k?(t.fillStyle=_(o.rgb,.7*a),t.beginPath(),t.arc(o.x,o.y,l,0,r),t.fill(),t.fillStyle='rgba(255,255,255,'+(.4*a).toFixed(3)+')',t.beginPath(),t.arc(o.x-.28*l,o.y-.32*l,.3*l,0,r),t.fill()):3===o.k?(t.fillStyle=_(o.rgb,.14*a),t.beginPath(),t.arc(o.x,o.y,l,0,r),t.fill(),t.strokeStyle=_(o.rgb,.85*a),t.lineWidth=.32,t.beginPath(),t.arc(o.x,o.y,l,0,r),t.stroke(),t.fillStyle='rgba(255,255,255,'+(.8*a).toFixed(3)+')',t.beginPath(),t.arc(o.x-.32*l,o.y-.34*l,.24*l,0,r),t.fill()):(t.fillStyle=_(o.rgb,a*a),t.beginPath(),t.arc(o.x,o.y,l,0,r),t.fill())
}
}
let De=null;
function ze(t,e,o){const{w:a,ui:l,ss:n}=I,i=function(){if(null===De)try{De=!('undefined'==typeof document||!document.getElementById||!document.getElementById('hud-pot'))
}catch(t){De=!1
}
return De
}(),d=n.left+18*l,c=a-n.right-18*l,s=(d+c)/2,f='rgba(255,236,208,0.95)',h='rgba(255,226,192,0.8)';
t.save(),'over'===e.status&&(t.globalAlpha=.45);
let g=I.hudY;
if(!i){const o=n.top+10*l,a=Math.round(11*l),r=Math.round(26*l),i=Math.round(1.35*r);
t.textBaseline='top',t.font='800 '+a+'px '+p,t.fillStyle=h,t.textAlign='left',t.fillText('SCORE',d,o),t.textAlign='center',t.fillText('POT',s,o),t.textAlign='right',t.fillText('TIER',c,o);
const u=o+a+5*l;
t.save(),t.translate(d,u+r/2),t.scale(1+.14*pt,1+.14*pt),t.textAlign='left',t.textBaseline='middle',t.font='900 '+r+'px '+p,t.fillStyle=f,t.fillText(String(Math.round(mt)),0,0),t.restore(),t.save(),t.translate(s,u+i/2),t.scale(1+.16*ut,1+.16*ut),t.textAlign='center',t.textBaseline='middle',t.font='900 '+i+'px '+p,t.fillStyle=_(Y(E,.35),yt<.5?.6:1),t.fillText(String(Math.round(yt)),0,0),t.restore(),t.textAlign='right',t.textBaseline='middle',t.font='900 '+r+'px '+p,t.fillStyle=_(Y(E,.35),1),t.fillText(String(Math.max(0,Math.floor(Number(e.tier)||0))),c,u+r/2),g=u+i+8*l
}
const u=Math.max(0,Number(e.fuse)||0),b=O(u/Math.max(.001,Number(e.fuseMax)||8),0,1),S=b<=.3,m=S?[234,72,62]:!S&&b<=.55?[255,164,60]:E,y=S?.72+.28*Math.sin(14*o):1,C=Math.min(c-d,430*l),x=s-C/2,M=Math.max(14,Math.round(16*l));
X(t,x,g,C,M,M/2),t.fillStyle='rgba(255,246,230,0.92)',t.fill(),t.lineWidth=1.8,t.strokeStyle=S?_(m,.8):'rgba(48,26,10,0.55)',t.stroke(),t.save(),X(t,x,g,C,M,M/2),t.clip(),t.fillStyle='rgba(80,44,18,0.16)',X(t,x+2,g+1.2,C-4,.34*M,.17*M),t.fill(),t.restore();
const k=C*b;
if(k>.5*M){t.save(),X(t,x,g,C,M,M/2),t.clip();
const e=S?1.2*Math.sin(47*o)*l:0,a=t.createLinearGradient(x,0,x+C,0);
a.addColorStop(O(b-.45,0,1),_(m,.72)),a.addColorStop(b,_(Y(m,.22),1)),t.globalAlpha=y,t.fillStyle=a,X(t,x+e,g,Math.max(M,k),M,M/2),t.fill(),t.globalAlpha=1,t.fillStyle='rgba(255,255,255,0.5)',X(t,x+e+3*l,g+2*l,Math.max(0,k-6*l),.28*M,.14*M),t.fill(),t.restore(),t.fillStyle='rgba(255,255,255,0.92)',t.beginPath(),t.arc(x+k,g+M/2,M*(.42+.16*bt),0,r),t.fill(),t.fillStyle=_(m,.95*y),t.beginPath(),t.arc(x+k,g+M/2,Math.max(2,.27*M),0,r),t.fill()
}
const P=Math.max(11,Math.round(11.5*l)),v=g+M+7*l+P/2;
t.textAlign='left',t.textBaseline='middle',t.font='900 '+P+'px '+p,t.fillStyle=S?_([255,132,110],.78+.22*y):h,t.fillText('FUSE',x,v),t.textAlign='right',t.font='900 '+Math.round(1.1*P)+'px '+p,t.fillStyle=S?_([255,150,124],.88+.12*y):f,t.fillText(u.toFixed(1)+'s',x+C,v),t.restore()
}
function qe(t,e,a,l,i){const{w:c,h:h,dpr:g,cx:u,cy:p,s:S}=I;
o.setTransform(g,0,0,g,0,0),o.globalAlpha=1,o.globalCompositeOperation='source-over',o.shadowBlur=0,o.shadowColor='transparent',L?o.drawImage(L,0,0,c,h):(o.fillStyle='#2f180b',o.fillRect(0,0,c,h));
let m=0,y=0;
if(ht>0){const t=1-ft/ht,e=st*t*t,o=Math.random()*r;
m=Math.cos(o)*e,y=Math.sin(o)*e
}
const C=String(t.status||''),x=Number(t.fuseMax)>0?O((Number(t.fuse)||0)/Number(t.fuseMax),0,1):1;
if(o.save(),o.translate(u+m,p+y),o.scale(S,S),zt&&'over'===C?function(t,e,o){Te(e),Re(t,o),We(t)
}(o,e,a):(ye(o),function(t,e){t.save(),t.beginPath(),t.arc(0,0,98.6,0,r),t.clip();
for(let e=Lt.length-1;e>=0;e--){const o=Lt[e];
if(!o.set)continue;
const a=ke(e),l=b*(.95+7*e%5/4*.1);
Pe(t,a.x,a.y,o.rot,l,1)
}
t.restore();
for(let o=Et.length-1;o>=0;o--){const a=Et[o];
if(a.age+=e,a.age<a.dl)continue;
const l=O((a.age-a.dl)/a.dur,0,1),r=l*l*(3-2*l),n=(a.sx+a.tx)/2,i=Math.min(a.sy,a.ty)-16,d=1-r,c=d*d*a.sx+2*d*r*n+r*r*a.tx,s=d*d*a.sy+2*d*r*i+r*r*a.ty;
l>=1?(Lt[a.slot]&&(Lt[a.slot].set=!0),se(a.tx,a.ty,2,4,16,.12,.24,.8,1.4,[255,236,170],.9,1),ut=Math.max(ut,.8),Et.splice(o,1)):Pe(t,c,s,9*a.age,b*(1+.25*Math.sin(Math.PI*l)),.96)
}
}(o,e),me(o),function(t,e){if(!e||!e.length)return;
const o=s.kind;
for(let a=0;a<e.length;a++){const l=e[a];
if(!l)continue;
let r=O(Number.isFinite(l.gapStart)?l.gapStart:0,0,n),i=O(Number.isFinite(l.gapEnd)?l.gapEnd:n,0,n);
if(i<r){const t=r;
r=i,i=t
}
const c=Number(l.angle)||0,s=r-d,f=i+d;
i-r>.6&&(ee(t,c,s,f),t.save(),t.rotate(c),be(t,o,r,i),t.restore()),t.save(),t.rotate(c),s>7&&Se(t,0,s),f<93&&Se(t,f,n),t.restore()
}
}(o,t.hazards),function(t,e,o,a){const l=e.coins;
if(!l||!l.length)return;
const n=Kt.coin&&Kt.coin.cv?Kt.coin.cv:null,i=R.m;
for(let e=0;e<l.length;e++){const d=l[e];
if(!d||!Number.isFinite(d.x)||!Number.isFinite(d.y))continue;
const c=o-(Number(d.born)||0),s=4-c;
if(c<-.05||s<=-.05)continue;
let h=1,g=1;
if(c<.22){const t=O(c/.22,0,1);
h=.6+.4*$(t),g=Math.min(1,1.8*t)
}
if(s<.9){const t=O(s/.9,0,1);
h*=.55+.45*t,g*=.3+.7*t
}
const u=1+.035*Math.sin(5*a+1.9*e),p=.3*Math.sin(2.5*a+1.7*e),b=f*h*u,S=.66*b,m=d.x,y=d.y+p;
ot&&(t.globalAlpha=.4*g,t.drawImage(ot,m-S,y-S,2*S,2*S)),t.globalAlpha=1,t.fillStyle='rgba(6,3,1,'+(.4*g).toFixed(3)+')',t.save(),t.translate(d.x+.04*f,d.y+.34*f+.25*p),t.scale(1,.34),t.beginPath(),t.arc(0,0,.3*f*h,0,r),t.fill(),t.restore(),t.globalAlpha=g,t.save(),t.translate(m,y),t.rotate(.24*Math.sin(2.2*a+1.7*e)),t.scale(1-.1*Math.abs(Math.sin(3*a+e)),1),n?t.drawImage(n,-b/2,-b/2,b,b):(t.fillStyle=_(i,g),t.beginPath(),t.arc(0,0,.3*f,0,r),t.fill()),t.restore(),t.globalAlpha=1
}
}(o,t,l,a),function(t,e){const o=A.mode;
if(!o||'playing'!==e.status)return;
const a=e.player||{};
if(!Number.isFinite(a.x)||!Number.isFinite(a.y))return;
const l=a.x,n=a.y,i=Ne(a);
if(St+=t,1===o)for(;St>=.05;){St-=.05;
const t=Math.random();
ce({x:l-1.6*i.x+V(-.9,.9),y:n-1.6*i.y+V(-.9,.9),vx:6*-i.x+V(-9,9),vy:6*-i.y+V(-9,9),l:V(.45,.8),z:V(1.6,3.1),rgb:t<.45?A.l:t<.75?A.g:A.m,d:.92,k:1})
}else if(2===o)for(;St>=.085;)St-=.085,ce({x:l-1.4*i.x+V(-.6,.6),y:n-1.4*i.y+V(-.6,.6),vx:V(-4,4),vy:V(-3,3),l:V(.8,1.3),z:V(1.7,2.7),rgb:Math.random()<.3?A.l:A.m,d:.9,k:2});else if(3===o)for(;St>=.075;)St-=.075,ce({x:l+V(-1.2,1.2),y:n+V(-1.2,1.2),vx:V(-5,5),vy:V(-13,-7),l:V(.55,.9),z:V(1.4,2.8),rgb:Math.random()<.5?A.l:A.m,d:.95,k:3});else if(4===o)for(;St>=.028;){St-=.028;
for(let t=0;t<2;t++){const t=Math.random()*r,e=V(18,48);
ce({x:l-1.2*i.x,y:n-1.2*i.y,vx:Math.cos(t)*e-14*i.x,vy:Math.sin(t)*e-14*i.y,l:V(.16,.32),z:V(.7,1.5),rgb:Math.random()<.5?A.l:A.m,d:.86,k:4})
}
}
St>.3&&(St=0)
}(e,t),Le(o,t,a,e),Ee(o),Ce(o),xe(o),Me(o,a,x,Dt>0,Math.max(0,Number(t.fuse)||0))),o.restore(),It>0){const t=It*(.55+.45*Math.sin(9*rt));
if(t>.01){const e=o.createRadialGradient(c/2,h/2,.4*Math.min(c,h),c/2,h/2,.76*Math.max(c,h));
e.addColorStop(0,'rgba(236,76,64,0)'),e.addColorStop(1,'rgba(236,76,64,'+(.14*t).toFixed(3)+')'),o.fillStyle=e,o.fillRect(0,0,c,h)
}
}
gt>.01&&(o.fillStyle='rgba(232,62,60,'+(.24*gt).toFixed(3)+')',o.fillRect(0,0,c,h)),i||ze(o,t,a)
}
return ne(),{resize:le,draw:function(t,e,o){if(!t)return;
if(e=O(Number(e)||0,0,.05),I||le(),L||ae(),!I)return;
rt+=e;
const a=rt,l=Number(t.timeSec)||0;
N.status=String(t.status||''),N.fuse=Math.max(0,Number(t.fuse)||0),N.fuseMax=Math.max(.001,Number(t.fuseMax)||8),N.t=l;
const r=Math.max(0,Math.floor(Number(t.tier)||0));
D=r,r!==z&&(z=r,re());
const n=String(t.status||'');
if((!it||l+.25<nt||'over'!==n&&zt)&&function(t){it=!0,dt.length=0,ct.length=0,gt=ut=pt=bt=0,ht=st=ft=0,St=0,Pt=0,vt=0,Ct=null,kt=!1,Rt.length=0,Wt=0,Gt=0,At=0,Bt=0,mt=Number(t.score)||0,yt=Number(t.pot)||0,'over'!==String(t.status||'')&&(Lt.length=0,Et.length=0,Tt=0,wt=0,Dt=0,zt=null,Fe())
}(t),nt=l,Array.isArray(o))for(let e=0;e<o.length;e++)o[e]&&o[e].type&&ue(o[e],t,a);
ht>0&&(ft+=e,ft>=ht&&(ht=0,st=0)),gt>0&&(gt=Math.max(0,gt-3.5*e)),Bt>0&&(Bt=Math.max(0,Bt-e)),ut>0&&(ut=Math.max(0,ut-4.5*e)),pt>0&&(pt=Math.max(0,pt-3.5*e)),bt>0&&(bt=Math.max(0,bt-5*e)),Wt>0&&(Wt=Math.max(0,Wt-e)),At>0&&(At=Math.max(0,At-3.4*e)),Tt>0&&(Tt=Math.max(0,Tt-3.2*e));
const i=O((Number(t.pot)||0)/150,0,1);
wt+=(i-wt)*Math.min(1,6*e);
const d=Number(t.score)||0,c=Number(t.pot)||0;
mt+=(d-mt)*Math.min(1,12*e),yt+=(c-yt)*Math.min(1,14*e),Math.abs(d-mt)<.4&&(mt=d),Math.abs(c-yt)<.4&&(yt=c);
for(let t=dt.length-1;t>=0;t--){const o=dt[t];
if(5===o.k){if(o.age+=e,o.age<=o.dl){o.x=o.sx,o.y=o.sy,o.l=1;
continue
}
const a=O((o.age-o.dl)/o.dur,0,1),l=a*a*(3-2*a),r=1-l;
o.x=r*r*o.sx+2*r*l*o.bx+l*l*o.tx,o.y=r*r*o.sy+2*r*l*o.by+l*l*o.ty,o.l=1-a,a>=1&&(pt=Math.max(pt,.8),se(o.tx,o.ty,3,6,22,.14,.3,.9,1.6,[255,236,170],.9,1),dt.splice(t,1));
continue
}
if(o.l-=e,o.l<=0){dt.splice(t,1);
continue
}
o.x+=o.vx*e,o.y+=o.vy*e,3===o.k&&(o.vy-=14*e);
const a=Math.pow(o.d,60*e);
if(o.vx*=a,o.vy*=a,7!==o.k){const t=o.x*o.x+o.y*o.y;
if(t>9604){const e=98/Math.sqrt(t);
o.x*=e,o.y*=e,o.vx*=.5,o.vy*=.5
}
}
}
for(let t=ct.length-1;t>=0;t--){const o=ct[t];
o.d>0?o.d-=e:(o.l-=e,o.l<=0&&ct.splice(t,1))
}
const s=Number(t.fuseMax)>0?O((Number(t.fuse)||0)/Number(t.fuseMax),0,1):1;
It='playing'===n&&s<.3?O((.3-s)/.22,.12,1):0,_t=t,qe(t,e,a,l,!1)
},screenToWorld:function(t,e){return I||le(),{x:(t-I.ox-I.cx)/I.s,y:(e-I.oy-I.cy)/I.s}

R9JS09