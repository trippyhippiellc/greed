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

R13E16

const a=e.player||{};if(!Number.isFinite(a.x)||!Number.isFinite(a.y))return;
const l=a.x,n=a.y,i=Fe(a);if(St+=t,1===o)for(;St>=.05;){St-=.05;
const t=Math.random();ce({x:l-1.6*i.x+V(-.9,.9),y:n-1.6*i.y+V(-.9,.9),vx:6*-i.x+V(-9,9),vy:6*-i.y+V(-9,9),l:V(.45,.8),z:V(1.6,3.1),rgb:t<.45?G.l:t<.75?G.g:G.m,d:.92,k:1})
}
else if(2===o)for(;St>=.085;)St-=.085,ce({x:l-1.4*i.x+V(-.6,.6),y:n-1.4*i.y+V(-.6,.6),vx:V(-4,4),vy:V(-3,3),l:V(.8,1.3),z:V(1.7,2.7),rgb:Math.random()<.3?G.l:G.m,d:.9,k:2});
else if(3===o)for(;St>=.075;)St-=.075,ce({x:l+V(-1.2,1.2),y:n+V(-1.2,1.2),vx:V(-5,5),vy:V(-13,-7),l:V(.55,.9),z:V(1.4,2.8),rgb:Math.random()<.5?G.l:G.m,d:.95,k:3});
else if(4===o)for(;St>=.028;){St-=.028;
for(let t=0;t<2;t++){const t=Math.random()*r,e=V(18,48);ce({x:l-1.2*i.x,y:n-1.2*i.y,vx:Math.cos(t)*e-14*i.x,vy:Math.sin(t)*e-14*i.y,l:V(.16,.32),z:V(.7,1.5),rgb:Math.random()<.5?G.l:G.m,d:.86,k:4})
}
}
St>.3&&(St=0)
}
(e,t),Ne(o,t,a,e),Ie(o),function(t){if(At>0){const e=At*At;t.save(),t.strokeStyle=_(E,.6*e),t.lineWidth=6,t.beginPath(),t.arc(0,0,101.8,0,r),t.stroke(),t.strokeStyle=_(Y(E,.5),.7*e),t.lineWidth=1.8,t.beginPath(),t.arc(0,0,101.8,0,r),t.stroke(),t.restore()
}
}
(o),Ce(o),xe(o,a,x,Dt>0,Math.max(0,Number(t.fuse)||0))),o.restore(),Lt>0){const t=Lt*(.55+.45*Math.sin(9*rt));if(t>.01){const e=o.createRadialGradient(c/2,h/2,.4*Math.min(c,h),c/2,h/2,.76*Math.max(c,h));e.addColorStop(0,'rgba(236,76,64,0)'),e.addColorStop(1,'rgba(236,76,64,'+(.14*t).toFixed(3)+')'),o.fillStyle=e,o.fillRect(0,0,c,h)
}
}
gt>.01&&(o.fillStyle='rgba(232,62,60,'+(.24*gt).toFixed(3)+')',o.fillRect(0,0,c,h)),i||De(o,t,a)
}
return ne(),{resize:le,draw:function(t,e,o){if(!t)return;
if(e=O(Number(e)||0,0,.05),A||le(),I||ae(),!A)return;
rt+=e;
const a=rt,l=Number(t.timeSec)||0;N.status=String(t.status||''),N.fuse=Math.max(0,Number(t.fuse)||0),N.fuseMax=Math.max(.001,Number(t.fuseMax)||8),N.t=l;
const r=Math.max(0,Math.floor(Number(t.tier)||0));D=r,r!==z&&(z=r,re());
const n=String(t.status||'');if((!it||l+.25<nt||'over'!==n&&zt)&&function(t){it=!0,dt.length=0,ct.length=0,gt=ut=pt=bt=0,ht=ft=st=0,St=0,vt=0,Pt=0,Ct=null,kt=!1,Rt.length=0,Wt=0,Gt=0,At=0,Bt=0,mt=Number(t.score)||0,yt=Number(t.pot)||0,'over'!==String(t.status||'')&&(It.length=0,Et.length=0,Tt=0,wt=0,Dt=0,zt=null,Be())
}
(t),nt=l,Array.isArray(o))for(let e=0;e<o.length;e++)o[e]&&o[e].type&&ue(o[e],t,a);
ht>0&&(st+=e,st>=ht&&(ht=0,ft=0)),gt>0&&(gt=Math.max(0,gt-3.5*e)),Bt>0&&(Bt=Math.max(0,Bt-e)),ut>0&&(ut=Math.max(0,ut-4.5*e)),pt>0&&(pt=Math.max(0,pt-3.5*e)),bt>0&&(bt=Math.max(0,bt-5*e)),Wt>0&&(Wt=Math.max(0,Wt-e)),At>0&&(At=Math.max(0,At-3.4*e)),Tt>0&&(Tt=Math.max(0,Tt-3.2*e));
const i=O((Number(t.pot)||0)/150,0,1);wt+=(i-wt)*Math.min(1,6*e);
const d=Number(t.score)||0,c=Number(t.pot)||0;mt+=(d-mt)*Math.min(1,12*e),yt+=(c-yt)*Math.min(1,14*e),Math.abs(d-mt)<.4&&(mt=d),Math.abs(c-yt)<.4&&(yt=c);
for(let t=dt.length-1;t>=0;t--){const o=dt[t];if(5===o.k){if(o.age+=e,o.age<=o.dl){o.x=o.sx,o.y=o.sy,o.l=1;
continue
}
const a=O((o.age-o.dl)/o.dur,0,1),l=a*a*(3-2*a),r=1-l;o.x=r*r*o.sx+2*r*l*o.bx+l*l*o.tx,o.y=r*r*o.sy+2*r*l*o.by+l*l*o.ty,o.l=1-a,a>=1&&(pt=Math.max(pt,.8),fe(o.tx,o.ty,3,6,22,.14,.3,.9,1.6,[255,236,170],.9,1),dt.splice(t,1));
continue
}
if(o.l-=e,o.l<=0){dt.splice(t,1);
continue
}
o.x+=o.vx*e,o.y+=o.vy*e,3===o.k&&(o.vy-=14*e);
const a=Math.pow(o.d,60*e);if(o.vx*=a,o.vy*=a,7!==o.k){const t=o.x*o.x+o.y*o.y;if(t>9604){const e=98/Math.sqrt(t);o.x*=e,o.y*=e,o.vx*=.5,o.vy*=.5
}
}
}
for(let t=ct.length-1;t>=0;t--){const o=ct[t];o.d>0?o.d-=e:(o.l-=e,o.l<=0&&ct.splice(t,1))
}
const f=Number(t.fuseMax)>0?O((Number(t.fuse)||0)/Number(t.fuseMax),0,1):1;Lt='playing'===n&&f<.3?O((.3-f)/.22,.12,1):0,_t=t,ze(t,e,a,l,!1)
}
,screenToWorld:function(t,e){return A||le(),{x:(t-A.ox-A.cx)/A.s,y:(e-A.oy-A.cy)/A.s}
}
,setCosmetics:function(e){const o=e&&'object'==typeof e?e:{};for(const e in C){const l=o[e],r='string'==typeof l?l:l&&'string'==typeof l.id?l.id:null,n=r?t(r):null;a[e]=n&&n.category===e?n.id:'theme'===e&&F(r)?r:C[e]
}
ne()
}
}
}
export function createAudio(){let t=null,e=null,o=null,a=!1,l=0,r=0,n=0,i=0;const d='undefined'!=typeof window?window:null,c=d&&(d.AudioContext||d.webkitAudioContext);function f(){if(t||!c)return t;
try{if(t=new c,e=t.createGain(),e.gain.value=I?1e-4:.62,t.createDynamicsCompressor){const o=t.createDynamicsCompressor();try{o.threshold.value=-16,o.knee.value=20,o.ratio.value=8,o.attack.value=.003,o.release.value=.15
}
catch(t){}
e.connect(o),o.connect(t.destination)
}
else e.connect(t.destination)
}
catch(o){t=null,e=null
}
return t
}
function s(){try{t&&e&&(e.gain.value=I?1e-4:.62),I?function(){if(l){try{'function'==typeof clearInterval&&clearInterval(l)
}
catch(t){}
l=0
}
r=0
}
():a&&t&&m()
}
catch(t){}
}
function h(){z();
const t=f();if(t){a=!0;
try{if('suspended'===t.state&&t.resume){const e=t.resume();e&&e.catch&&e.catch(()=>{}
)
}

R13E18
