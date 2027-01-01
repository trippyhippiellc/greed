R13E01

R13E02

R13E03

R13E04

R13E05

R13E06

R13E07

R13E08

R13E09

R13E10

R13E11

R13E12

R13E13

R13E14

R13E15

let g=A.hudY;if(!i){const o=n.top+10*l,a=Math.round(11*l),r=Math.round(26*l),i=Math.round(1.35*r);t.textBaseline='top',t.font='800 '+a+'px '+p,t.fillStyle=h,t.textAlign='left',t.fillText('SCORE',d,o),t.textAlign='center',t.fillText('POT',f,o),t.textAlign='right',t.fillText('TIER',c,o);
const u=o+a+5*l;t.save(),t.translate(d,u+r/2),t.scale(1+.14*pt,1+.14*pt),t.textAlign='left',t.textBaseline='middle',t.font='900 '+r+'px '+p,t.fillStyle=s,t.fillText(String(Math.round(mt)),0,0),t.restore(),t.save(),t.translate(f,u+i/2),t.scale(1+.16*ut,1+.16*ut),t.textAlign='center',t.textBaseline='middle',t.font='900 '+i+'px '+p,t.fillStyle=_(Y(E,.35),yt<.5?.6:1),t.fillText(String(Math.round(yt)),0,0),t.restore(),t.textAlign='right',t.textBaseline='middle',t.font='900 '+r+'px '+p,t.fillStyle=_(Y(E,.35),1),t.fillText(String(Math.max(0,Math.floor(Number(e.tier)||0))),c,u+r/2),g=u+i+8*l
}
const u=Math.max(0,Number(e.fuse)||0),b=O(u/Math.max(.001,Number(e.fuseMax)||8),0,1),S=b<=.3,m=S?[234,72,62]:!S&&b<=.55?[255,164,60]:E,y=S?.72+.28*Math.sin(14*o):1,C=Math.min(c-d,430*l),x=f-C/2,M=Math.max(14,Math.round(16*l));X(t,x,g,C,M,M/2),t.fillStyle='rgba(255,246,230,0.92)',t.fill(),t.lineWidth=1.8,t.strokeStyle=S?_(m,.8):'rgba(48,26,10,0.55)',t.stroke(),t.save(),X(t,x,g,C,M,M/2),t.clip(),t.fillStyle='rgba(80,44,18,0.16)',X(t,x+2,g+1.2,C-4,.34*M,.17*M),t.fill(),t.restore();
const k=C*b;if(k>.5*M){t.save(),X(t,x,g,C,M,M/2),t.clip();
const e=S?1.2*Math.sin(47*o)*l:0,a=t.createLinearGradient(x,0,x+C,0);a.addColorStop(O(b-.45,0,1),_(m,.72)),a.addColorStop(b,_(Y(m,.22),1)),t.globalAlpha=y,t.fillStyle=a,X(t,x+e,g,Math.max(M,k),M,M/2),t.fill(),t.globalAlpha=1,t.fillStyle='rgba(255,255,255,0.5)',X(t,x+e+3*l,g+2*l,Math.max(0,k-6*l),.28*M,.14*M),t.fill(),t.restore(),t.fillStyle='rgba(255,255,255,0.92)',t.beginPath(),t.arc(x+k,g+M/2,M*(.42+.16*bt),0,r),t.fill(),t.fillStyle=_(m,.95*y),t.beginPath(),t.arc(x+k,g+M/2,Math.max(2,.27*M),0,r),t.fill()
}
const v=Math.max(11,Math.round(11.5*l)),P=g+M+7*l+v/2;t.textAlign='left',t.textBaseline='middle',t.font='900 '+v+'px '+p,t.fillStyle=S?_([255,132,110],.78+.22*y):h,t.fillText('FUSE',x,P),t.textAlign='right',t.font='900 '+Math.round(1.1*v)+'px '+p,t.fillStyle=S?_([255,150,124],.88+.12*y):s,t.fillText(u.toFixed(1)+'s',x+C,P),t.restore()
}
function ze(t,e,a,l,i){const{w:c,h:h,dpr:g,cx:u,cy:p,s:S}=A;o.setTransform(g,0,0,g,0,0),o.globalAlpha=1,o.globalCompositeOperation='source-over',o.shadowBlur=0,o.shadowColor='transparent',I?o.drawImage(I,0,0,c,h):(o.fillStyle='#2f180b',o.fillRect(0,0,c,h));
let m=0,y=0;if(ht>0){const t=1-st/ht,e=ft*t*t,o=Math.random()*r;m=Math.cos(o)*e,y=Math.sin(o)*e
}
const C=String(t.status||''),x=Number(t.fuseMax)>0?O((Number(t.fuse)||0)/Number(t.fuseMax),0,1):1;if(o.save(),o.translate(u+m,p+y),o.scale(S,S),zt&&'over'===C?function(t,e,o){we(e),Te(t,o),Re(t)
}
(o,e,a):(me(o),ye(o),function(t,e){t.save(),t.beginPath(),t.arc(0,0,98.6,0,r),t.clip();
for(let e=It.length-1;e>=0;e--){const o=It[e];if(!o.set)continue;
const a=Me(e),l=b*(.95+7*e%5/4*.1);ke(t,a.x,a.y,o.rot,l,1)
}
t.restore();
for(let o=Et.length-1;o>=0;o--){const a=Et[o];if(a.age+=e,a.age<a.dl)continue;
const l=O((a.age-a.dl)/a.dur,0,1),r=l*l*(3-2*l),n=(a.sx+a.tx)/2,i=Math.min(a.sy,a.ty)-16,d=1-r,c=d*d*a.sx+2*d*r*n+r*r*a.tx,f=d*d*a.sy+2*d*r*i+r*r*a.ty;l>=1?(It[a.slot]&&(It[a.slot].set=!0),fe(a.tx,a.ty,2,4,16,.12,.24,.8,1.4,[255,236,170],.9,1),ut=Math.max(ut,.8),Et.splice(o,1)):ke(t,c,f,9*a.age,b*(1+.25*Math.sin(Math.PI*l)),.96)
}
}
(o,e),Se(o),function(t,e){if(e&&e.length){f.kind;
for(let o=0;o<e.length;o++){const a=e[o];if(!a)continue;
let l=O(Number.isFinite(a.gapStart)?a.gapStart:0,0,n),r=O(Number.isFinite(a.gapEnd)?a.gapEnd:n,0,n);if(r<l){const t=l;l=r,r=t
}
const i=Number(a.angle)||0;r-l>.6&&(ee(t,i,l-d,r+d),t.save(),t.rotate(i),be(t,0,l,r),t.restore())
}
}
}
(o,t.hazards),function(t,e,o,a){const l=e.coins;if(!l||!l.length)return;
const n=Kt.coin&&Kt.coin.cv?Kt.coin.cv:null,i=R.m;for(let e=0;e<l.length;e++){const d=l[e];if(!d||!Number.isFinite(d.x)||!Number.isFinite(d.y))continue;
const c=o-(Number(d.born)||0),f=4-c;if(c<-.05||f<=-.05)continue;
let h=1,g=1;if(c<.22){const t=O(c/.22,0,1);h=.6+.4*$(t),g=Math.min(1,1.8*t)
}
if(f<.9){const t=O(f/.9,0,1);h*=.55+.45*t,g*=.3+.7*t
}
const u=1+.035*Math.sin(5*a+1.9*e),p=.3*Math.sin(2.5*a+1.7*e),b=s*h*u,S=.66*b,m=d.x,y=d.y+p;ot&&(t.globalAlpha=.4*g,t.drawImage(ot,m-S,y-S,2*S,2*S)),t.globalAlpha=1,t.fillStyle='rgba(6,3,1,'+(.4*g).toFixed(3)+')',t.save(),t.translate(d.x+.04*s,d.y+.34*s+.25*p),t.scale(1,.34),t.beginPath(),t.arc(0,0,.3*s*h,0,r),t.fill(),t.restore(),t.globalAlpha=g,t.save(),t.translate(m,y),t.rotate(.24*Math.sin(2.2*a+1.7*e)),t.scale(1-.1*Math.abs(Math.sin(3*a+e)),1),n?t.drawImage(n,-b/2,-b/2,b,b):(t.fillStyle=_(i,g),t.beginPath(),t.arc(0,0,.3*s,0,r),t.fill()),t.restore(),t.globalAlpha=1
}
}
(o,t,l,a),function(t,e){const o=G.mode;if(!o||'playing'!==e.status)return;

R13E17

R13E18
