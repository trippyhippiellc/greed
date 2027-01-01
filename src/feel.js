R11E01

R11E02

R11E03

R11E04

R11E05

R11E06

R11E07

R11E08

R11E09

R11E10

R11E11

R11E12

R11E13

R11E14

R11E15

R11E16

R11E17

let Ee=null;function De(t,e,o){const{w:a,ui:l,ss:n}=A,i=function(){if(null===Ee)try{Ee=!('undefined'==typeof document||!document.getElementById||!document.getElementById('hud-pot'))
}
catch(t){Ee=!1
}
return Ee
}
(),d=n.left+18*l,c=a-n.right-18*l,s=(d+c)/2,f='rgba(255,236,208,0.95)',h='rgba(255,226,192,0.8)';t.save(),'over'===e.status&&(t.globalAlpha=.45);
let g=A.hudY;if(!i){const o=n.top+10*l,a=Math.round(11*l),r=Math.round(26*l),i=Math.round(1.35*r);t.textBaseline='top',t.font='800 '+a+'px '+u,t.fillStyle=h,t.textAlign='left',t.fillText('SCORE',d,o),t.textAlign='center',t.fillText('POT',s,o),t.textAlign='right',t.fillText('TIER',c,o);
const p=o+a+5*l;t.save(),t.translate(d,p+r/2),t.scale(1+.14*ut,1+.14*ut),t.textAlign='left',t.textBaseline='middle',t.font='900 '+r+'px '+u,t.fillStyle=f,t.fillText(String(Math.round(mt)),0,0),t.restore(),t.save(),t.translate(s,p+i/2),t.scale(1+.16*pt,1+.16*pt),t.textAlign='center',t.textBaseline='middle',t.font='900 '+i+'px '+u,t.fillStyle=_(Y(E,.35),yt<.5?.6:1),t.fillText(String(Math.round(yt)),0,0),t.restore(),t.textAlign='right',t.textBaseline='middle',t.font='900 '+r+'px '+u,t.fillStyle=_(Y(E,.35),1),t.fillText(String(Math.max(0,Math.floor(Number(e.tier)||0))),c,p+r/2),g=p+i+8*l
}
const p=Math.max(0,Number(e.fuse)||0),b=O(p/Math.max(.001,Number(e.fuseMax)||8),0,1),S=b<=.3,m=S?[234,72,62]:!S&&b<=.55?[255,164,60]:E,y=S?.72+.28*Math.sin(14*o):1,C=Math.min(c-d,430*l),x=s-C/2,M=Math.max(14,Math.round(16*l));X(t,x,g,C,M,M/2),t.fillStyle='rgba(255,246,230,0.92)',t.fill(),t.lineWidth=1.8,t.strokeStyle=S?_(m,.8):'rgba(48,26,10,0.55)',t.stroke(),t.save(),X(t,x,g,C,M,M/2),t.clip(),t.fillStyle='rgba(80,44,18,0.16)',X(t,x+2,g+1.2,C-4,.34*M,.17*M),t.fill(),t.restore();
const k=C*b;if(k>.5*M){t.save(),X(t,x,g,C,M,M/2),t.clip();
const e=S?1.2*Math.sin(47*o)*l:0,a=t.createLinearGradient(x,0,x+C,0);a.addColorStop(O(b-.45,0,1),_(m,.72)),a.addColorStop(b,_(Y(m,.22),1)),t.globalAlpha=y,t.fillStyle=a,X(t,x+e,g,Math.max(M,k),M,M/2),t.fill(),t.globalAlpha=1,t.fillStyle='rgba(255,255,255,0.5)',X(t,x+e+3*l,g+2*l,Math.max(0,k-6*l),.28*M,.14*M),t.fill(),t.restore(),t.fillStyle='rgba(255,255,255,0.92)',t.beginPath(),t.arc(x+k,g+M/2,M*(.42+.16*bt),0,r),t.fill(),t.fillStyle=_(m,.95*y),t.beginPath(),t.arc(x+k,g+M/2,Math.max(2,.27*M),0,r),t.fill()
}
const P=Math.max(11,Math.round(11.5*l)),v=g+M+7*l+P/2;t.textAlign='left',t.textBaseline='middle',t.font='900 '+P+'px '+u,t.fillStyle=S?_([255,132,110],.78+.22*y):h,t.fillText('FUSE',x,v),t.textAlign='right',t.font='900 '+Math.round(1.1*P)+'px '+u,t.fillStyle=S?_([255,150,124],.88+.12*y):f,t.fillText(p.toFixed(1)+'s',x+C,v),t.restore()
}
function ze(t,e,a,l,i){const{w:c,h:h,dpr:g,cx:p,cy:u,s:S}=A;o.setTransform(g,0,0,g,0,0),o.globalAlpha=1,o.globalCompositeOperation='source-over',o.shadowBlur=0,o.shadowColor='transparent',I?o.drawImage(I,0,0,c,h):(o.fillStyle='#2f180b',o.fillRect(0,0,c,h));
let m=0,y=0;if(ht>0){const t=1-ft/ht,e=st*t*t,o=Math.random()*r;m=Math.cos(o)*e,y=Math.sin(o)*e
}
const C=String(t.status||''),x=Number(t.fuseMax)>0?O((Number(t.fuse)||0)/Number(t.fuseMax),0,1):1;if(o.save(),o.translate(p+m,u+y),o.scale(S,S),zt&&'over'===C?function(t,e,o){we(e),Te(t,o),Re(t)
}
(o,e,a):(me(o),function(t,e){t.save(),t.beginPath(),t.arc(0,0,98.6,0,r),t.clip();
for(let e=It.length-1;e>=0;e--){const o=It[e];if(!o.set)continue;
const a=Me(e),l=b*(.95+7*e%5/4*.1);ke(t,a.x,a.y,o.rot,l,1)
}
t.restore();
for(let o=Et.length-1;o>=0;o--){const a=Et[o];if(a.age+=e,a.age<a.dl)continue;
const l=O((a.age-a.dl)/a.dur,0,1),r=l*l*(3-2*l),n=(a.sx+a.tx)/2,i=Math.min(a.sy,a.ty)-16,d=1-r,c=d*d*a.sx+2*d*r*n+r*r*a.tx,s=d*d*a.sy+2*d*r*i+r*r*a.ty;l>=1?(It[a.slot]&&(It[a.slot].set=!0),se(a.tx,a.ty,2,4,16,.12,.24,.8,1.4,[255,236,170],.9,1),pt=Math.max(pt,.8),Et.splice(o,1)):ke(t,c,s,9*a.age,b*(1+.25*Math.sin(Math.PI*l)),.96)
}
}
(o,e),Se(o),function(t,e){if(e&&e.length){s.kind;
for(let o=0;o<e.length;o++){const a=e[o];if(!a)continue;
let l=O(Number.isFinite(a.gapStart)?a.gapStart:0,0,n),r=O(Number.isFinite(a.gapEnd)?a.gapEnd:n,0,n);if(r<l){const t=l;l=r,r=t
}
const i=Number(a.angle)||0;r-l>.6&&(ee(t,i,l-d,r+d),t.save(),t.rotate(i),be(t,0,l,r),t.restore())
}
}
}
(o,t.hazards),function(t,e,o,a){const l=e.coins;if(!l||!l.length)return;
const n=Kt.coin&&Kt.coin.cv?Kt.coin.cv:null,i=R.m;for(let e=0;e<l.length;e++){const d=l[e];if(!d||!Number.isFinite(d.x)||!Number.isFinite(d.y))continue;
const c=o-(Number(d.born)||0),s=4-c;if(c<-.05||s<=-.05)continue;
let h=1,g=1;if(c<.22){const t=O(c/.22,0,1);h=.6+.4*$(t),g=Math.min(1,1.8*t)
}
if(s<.9){const t=O(s/.9,0,1);h*=.55+.45*t,g*=.3+.7*t
}

R11E19

R11E20
