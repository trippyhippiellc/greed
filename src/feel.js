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

function fe(t,e,o,a,l,n,i,d,c,f,s,h){for(let g=0;g<o;g++){const o=Math.random()*r,g=V(a,l);ce({x:t,y:e,vx:Math.cos(o)*g,vy:Math.sin(o)*g,l:V(n,i),z:V(d,c),rgb:f,d:s,k:h||0})
}
}
function se(t,e,o,a,l,r,n,i){ct.push({x:t,y:e,r0:o,r1:a,l:l,m:l,rgb:r,w:n,d:i||0})
}
function he(t,e){t>=(ht>0?ft*Math.pow(Math.max(0,1-st/ht),2):0)&&(ft=t,st=0,ht=e)
}
function ge(t){return 1===i.flag?Q(.14*t%1,.95,.62):i.m
}
function ue(t,e,o){const a=e.player||{},l=Number.isFinite(t.x)?t.x:Number(a.x)||0,r=Number.isFinite(t.y)?t.y:Number(a.y)||0,n=t.type;if(ge(o),'coin'===n){se(l,r,2.4,16,.38,R.glow,1.9),se(l,r,1.4,9,.26,u,1.1,.03),fe(l,r,10,16,62,.24,.5,1.1,2.4,Y(R.m,.1),.9,1),fe(l,r,5,10,36,.26,.5,1,2,u,.9,1);
const t=Math.max(Number(e.pot)||0,0),o=t>0?Math.min(64,Math.ceil(64*Math.pow(Math.min(1,t/200),.9))):Math.min(64,It.length+1),a=Math.max(0,o-It.length);for(let t=0;t<a;t++){const e=It.length,o=Me(e);It.push({set:!1,rot:.5*V(-1,1)}),Et.push({sx:l,sy:r,tx:o.x,ty:o.y,age:0,dl:.03+.05*Math.min(t,6),dur:V(.26,.36),slot:e})
}
ut=1,bt=1,Tt=1
}
else if('bank'===n){he(8,.32),fe(l,r,16,20,78,.32,.7,1.2,2.6,E,.9,1),fe(l,r,8,12,46,.3,.6,1,2.2,Y(E,.5),.9,1),se(l,r,4,26,.36,E,1.2);
const t=function(){if(A&&'undefined'!=typeof document)try{const t=document.getElementById&&document.getElementById('hud-score')||document.querySelector&&document.querySelector('.hud-cell--left');if(t&&t.getBoundingClientRect){const e=t.getBoundingClientRect();if(e&&e.width>0&&e.height>4)return{x:(e.left+.5*e.width-A.ox-A.cx)/A.s,y:(e.top+.5*e.height-A.oy-A.cy)/A.s}
}
}
catch(t){}
return A?{x:.7*-A.R/A.s,y:-(A.R+26*A.ui)/A.s}:{x:-60,y:-110}
}
(),e=It.length,o=Math.min(e,10);for(let a=0;a<o;a++){const l=Me(Math.floor(a*(e-1)/Math.max(1,o-1))),r=t.x+V(-3,3),n=t.y+V(-2.6,2.6),i=r-l.x,d=n-l.y,c=Math.hypot(i,d)||1;let f=-d/c,s=i/c;s>0&&(f=-f,s=-s);
const h=.16*c;ce({x:l.x,y:l.y,vx:0,vy:0,l:1,m:1,z:V(1.7,2.2),rgb:[255,214,94],d:.95,k:5,sx:l.x,sy:l.y,tx:r,ty:n,bx:(l.x+r)/2+f*h,by:(l.y+n)/2+s*h,dl:.03*a,dur:V(.42,.58),age:0})
}
It.length=0,Et.length=0,pt=1,ut=0
}
else if('tierup'===n)At=1,se(0,0,8,98,.62,E,1.8),se(0,0,4,68,.5,Y(E,.4),1,.08),fe(0,-100,10,14,46,.3,.6,1,2.2,E,.9,1),pt=1;
else if('bounce'===n){Pt=1;
let t=l,e=r;const o=Math.hypot(l,r);o>1&&(t=98*l/o,e=98*r/o);
for(let o=0;o<6;o++){const a=Math.atan2(e,t)+Math.PI+V(-.7,.7),l=V(6,22);ce({x:t,y:e,vx:Math.cos(a)*l,vy:Math.sin(a)*l-6,l:V(.4,.68),z:V(2.2,3.6),rgb:o%2?[214,202,190]:[176,162,150],d:.9,k:7})
}
se(t,e,3,14,.24,[236,226,210],1.1),bt=1
}
else if('grace'===n){let e=Number(t.ms);(!Number.isFinite(e)||e<=0)&&(e=1400),Gt=O(e>25?e/1e3:e,.2,12),Wt=Gt,Bt=Math.min(.24,.45*Gt),Ft=l,Nt=r
}
else if('hit'===n)he(15,.25),Wt=0,Bt=0,Pt=0,fe(l,r,24,18,92,.12,.25,1.2,3,g,.9,1),fe(l,r,9,10,56,.1,.24,1,2.2,u,.9,1),se(l,r,5,42,.25,g,1.8),gt=.8,ve(!1);
else if('fuseout'===n){he(8,.22),gt=Math.max(gt,.55),Dt=1;
for(let t=0;t<10;t++)ce({x:66.3+V(-1,1),y:-132.6+V(-1.5,1.5),vx:V(-5,9),vy:V(-20,-8),l:V(.7,1.3),z:V(3,5.2),rgb:t%2?[232,222,210]:[186,174,162],d:.96,k:7});
ve(!0)
}
}
function pe(t,e,o,a){t.beginPath(),function(t,e,o,a){const l=Math.max(.2,o-e),r=Math.min(a/2,l/2),n=-a/2;t.moveTo(e+r,n),t.lineTo(e+l-r,n),t.arcTo(e+l,n,e+l,n+r,r),t.lineTo(e+l,n+a-r),t.arcTo(e+l,n+a,e+l-r,n+a,r),t.lineTo(e+r,n+a),t.arcTo(e,n+a,e,n+a-r,r),t.lineTo(e,n+r),t.arcTo(e,n,e+r,n,r),t.closePath()
}
(t,e,o,a)
}
function be(t,e,o,a,l,r,n){const i=o-d,c=a+d;if(c-i>.6)if(Kt.rod)!function(t,e,o){const a=Kt.rod;if(!a)return;
const l=o-e;if(!(l>.2))return;
const r=a.cv.width,n=a.cv.height,i=a.h,d=a.ppu||Kt.ppu,c=Math.min(l/2,.62*h);if(l<=2*c+.2)return void t.drawImage(a.cv,0,0,r,n,e,-i/2,l,i);
const f=Math.max(1,Math.round(c*d)),s=l-2*c;t.drawImage(a.cv,0,0,f,n,e,-i/2,c,i),t.drawImage(a.cv,f,0,Math.max(1,r-2*f),n,e+c,-i/2,s,i),t.drawImage(a.cv,r-f,0,f,n,o-c,-i/2,c,i)
}
(t,i,c);
else{const e=t.createLinearGradient(0,-h/2,0,h/2);e.addColorStop(0,'#14161a'),e.addColorStop(.12,'#f4e6d2'),e.addColorStop(.32,'#7a756f'),e.addColorStop(.5,'#3f4144'),e.addColorStop(.78,'#45484d'),e.addColorStop(1,'#0c0d0f'),t.fillStyle=e,pe(t,i,c,h),t.fill(),t.strokeStyle='rgba(4,5,7,0.92)',t.lineWidth=Math.max(.34,.08*h),pe(t,i,c,h),t.stroke()
}
}
function Se(t){for(let e=0;e<ct.length;e++){const o=ct[e];if(o.d>0)continue;
const a=1-o.l/o.m,l=1-Math.pow(1-a,3);t.strokeStyle=_(o.rgb,.8*(1-a)),t.lineWidth=o.w*(1-.55*a),t.beginPath(),t.arc(o.x,o.y,o.r0+(o.r1-o.r0)*l,0,r),t.stroke()
}
}
function me(t){if(Kt.floor?t.drawImage(Kt.floor.cv,-100,-100,200,200):(t.fillStyle=_(l.innerTop,1),t.beginPath(),t.arc(0,0,99.3,0,r),t.fill()),Lt>0){t.save(),t.beginPath(),t.arc(0,0,99.3,0,r),t.clip();
const e=t.createRadialGradient(34,-66,4,34,-56,150);e.addColorStop(0,_(g,.17*Lt)),e.addColorStop(1,_(g,0)),t.fillStyle=e,t.fillRect(-100,-100,200,200),t.restore()
}
}
function ye(t){Kt.tray&&t.drawImage(Kt.tray.cv,-109.5,-109.5,219,219)
}

R13E13

R13E14

R13E15

R13E16

R13E17

R13E18
