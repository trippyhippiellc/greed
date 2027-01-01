R9JS01

R9JS02

R9JS03

R9JS04

R9JS05

if(t&&t.getBoundingClientRect){const e=t.getBoundingClientRect();
if(e&&e.height>4)return e.bottom
}
}catch(t){}
return 0
}(),u=g>0?g-l+112*s:c.top+138*s,p=g>0?g-l+9*s:c.top+12*s+11+3+O(.076*t,27,38)+10,b=f?c.bottom+136*s+24:Math.max(c.bottom,12)+18,S=Math.max(80,t-c.left-c.right-2*h),m=Math.max(80,o-u-b),y=Math.max(40,Math.min(S,m)/2);
I={w:t,h:o,dpr:r,ox:a,oy:l,cx:c.left+h+S/2,cy:u+m/2,R:y,s:y/n,ui:s,ss:c,hudY:p},ae()
}
function re(){E=function(t){if(!t)return l.accent;
const e=K(l.accent);
return Q(e[0]+.072*t,O(e[1]+.03*t,0,1),O(e[2]+.02*t,0,.72))
}(D),q=et(E);
try{const e=document.documentElement.style;
e.setProperty('--accent',J(E)),e.setProperty('--accent-rgb',(t=E)[0]+','+t[1]+','+t[2]),e.setProperty('--accent-strong',J(function(t){const e=K(t);
return Q(e[0],O(e[1]+.08,.55,1),.34)
}(E)))
}catch(t){}
var t
}
function ne(){let e=t(a.dot),o=e&&e.colors||{},r=e&&e.texture||{};
const n=/rainbow/.test(a.dot)?1:/ghost/.test(a.dot)?2:0;
i={m:Z(o.main)||P.m,l:Z(o.light)||P.l,d:Z(o.dark)||P.d,g:Z(o.glow)||P.g,chew:null==r.chew?P.chew:r.chew,gloss:null==r.gloss?P.gloss:r.gloss,grain:null==r.grain?P.grain:r.grain,flag:n},e=t(a.sweeper),o=e&&e.colors||{},r=e&&e.texture||{};
const d=e&&null!=x[e.shape]?x[e.shape]:0;
s={kind:d,mat:d,m:Z(o.main)||Z(v[d][0]),l:Z(o.light)||Z(v[d][1]),d:Z(o.dark)||Z(v[d][2]),gloss:null==r.gloss?.8:r.gloss},e=t(a.coin),o=e&&e.colors||{};
let c=e&&null!=M[e.shape]?M[e.shape]:0;
R={kind:c,m:Z(o.main)||Z(w[c][0]),l:Z(o.light)||Z(w[c][1]),d:Z(o.dark)||Z(w[c][2]),glow:Z(o.glow)||Z(w[c][1])},l=B(a.theme),e=t(a.trail),o=e&&e.colors||{},r=e&&e.texture||{};
const f=e&&null!=k[e.shape]?k[e.shape]:0;
A={mode:f,m:Z(o.main)||T.m,l:Z(o.light)||T.l,g:Z(o.glow)||T.g},j=et(i.g),ot=et(R.glow),at=null,lt=-1,I&&ae(),re()
}
let ie=!1;
function de(){if(ie)return;
ie=!0;
const t=()=>{ie=!1;
try{le()
}catch(t){}
};
'function'==typeof requestAnimationFrame?requestAnimationFrame(t):setTimeout(t,50)
}
if('undefined'!=typeof window&&window.addEventListener)try{window.addEventListener('resize',de,{passive:!0}),window.addEventListener('orientationchange',de,{passive:!0})
}catch(t){}
function ce(t){dt.length>=150&&dt.shift(),t.m=t.l,dt.push(t)
}
function se(t,e,o,a,l,n,i,d,c,s,f,h){for(let g=0;g<o;g++){const o=Math.random()*r,g=V(a,l);
ce({x:t,y:e,vx:Math.cos(o)*g,vy:Math.sin(o)*g,l:V(n,i),z:V(d,c),rgb:s,d:f,k:h||0})
}
}
function fe(t,e,o,a,l,r,n,i){ct.push({x:t,y:e,r0:o,r1:a,l:l,m:l,rgb:r,w:n,d:i||0})
}
function he(t,e){t>=(ht>0?st*Math.pow(Math.max(0,1-ft/ht),2):0)&&(st=t,ft=0,ht=e)
}
function ge(t){return 1===i.flag?Q(.14*t%1,.95,.62):i.m
}
function ue(t,e,o){const a=e.player||{},l=Number.isFinite(t.x)?t.x:Number(a.x)||0,r=Number.isFinite(t.y)?t.y:Number(a.y)||0,n=t.type;
if(ge(o),'coin'===n){fe(l,r,2.4,16,.38,R.glow,1.9),fe(l,r,1.4,9,.26,u,1.1,.03),se(l,r,10,16,62,.24,.5,1.1,2.4,Y(R.m,.1),.9,1),se(l,r,5,10,36,.26,.5,1,2,u,.9,1);
const t=Math.max(Number(e.pot)||0,0),o=t>0?Math.min(64,Math.ceil(64*Math.pow(Math.min(1,t/200),.9))):Math.min(64,Lt.length+1),a=Math.max(0,o-Lt.length);
for(let t=0;t<a;t++){const e=Lt.length,o=ke(e);
Lt.push({set:!1,rot:.5*V(-1,1)}),Et.push({sx:l,sy:r,tx:o.x,ty:o.y,age:0,dl:.03+.05*Math.min(t,6),dur:V(.26,.36),slot:e})
}
ut=1,bt=1,Tt=1
}else if('bank'===n){he(8,.32),se(l,r,16,20,78,.32,.7,1.2,2.6,E,.9,1),se(l,r,8,12,46,.3,.6,1,2.2,Y(E,.5),.9,1),fe(l,r,4,26,.36,E,1.2);
const t=function(){if(I&&'undefined'!=typeof document)try{const t=document.getElementById&&document.getElementById('hud-score')||document.querySelector&&document.querySelector('.hud-cell--left');
if(t&&t.getBoundingClientRect){const e=t.getBoundingClientRect();
if(e&&e.width>0&&e.height>4)return{x:(e.left+.5*e.width-I.ox-I.cx)/I.s,y:(e.top+.5*e.height-I.oy-I.cy)/I.s}
}
}catch(t){}
return I?{x:.7*-I.R/I.s,y:-(I.R+26*I.ui)/I.s}:{x:-60,y:-110}
}(),e=Lt.length,o=Math.min(e,10);
for(let a=0;a<o;a++){const l=ke(Math.floor(a*(e-1)/Math.max(1,o-1))),r=t.x+V(-3,3),n=t.y+V(-2.6,2.6),i=r-l.x,d=n-l.y,c=Math.hypot(i,d)||1;
let s=-d/c,f=i/c;
f>0&&(s=-s,f=-f);
const h=.16*c;
ce({x:l.x,y:l.y,vx:0,vy:0,l:1,m:1,z:V(1.7,2.2),rgb:[255,214,94],d:.95,k:5,sx:l.x,sy:l.y,tx:r,ty:n,bx:(l.x+r)/2+s*h,by:(l.y+n)/2+f*h,dl:.03*a,dur:V(.42,.58),age:0})
}
Lt.length=0,Et.length=0,pt=1,ut=0
}else if('tierup'===n)At=1,fe(0,0,8,98,.62,E,1.8),fe(0,0,4,68,.5,Y(E,.4),1,.08),se(0,-100,10,14,46,.3,.6,1,2.2,E,.9,1),pt=1;else if('bounce'===n){vt=1;
let t=l,e=r;
const o=Math.hypot(l,r);
o>1&&(t=98*l/o,e=98*r/o);
for(let o=0;o<6;o++){const a=Math.atan2(e,t)+Math.PI+V(-.7,.7),l=V(6,22);
ce({x:t,y:e,vx:Math.cos(a)*l,vy:Math.sin(a)*l-6,l:V(.4,.68),z:V(2.2,3.6),rgb:o%2?[214,202,190]:[176,162,150],d:.9,k:7})
}
fe(t,e,3,14,.24,[236,226,210],1.1),bt=1
}else if('grace'===n){let e=Number(t.ms);
(!Number.isFinite(e)||e<=0)&&(e=1400),Gt=O(e>25?e/1e3:e,.2,12),Wt=Gt,Bt=Math.min(.24,.45*Gt),Ft=l,Nt=r
}else if('hit'===n)he(15,.25),Wt=0,Bt=0,vt=0,se(l,r,24,18,92,.12,.25,1.2,3,g,.9,1),se(l,r,9,10,56,.1,.24,1,2.2,u,.9,1),fe(l,r,5,42,.25,g,1.8),gt=.8,ve(!1);else if('fuseout'===n){he(8,.22),gt=Math.max(gt,.55),Dt=1;
for(let t=0;t<10;t++)ce({x:34.3+V(-1,1),y:-131.5+V(-1.5,1.5),vx:V(-5,9),vy:V(-20,-8),l:V(.7,1.3),z:V(3,5.2),rgb:t%2?[232,222,210]:[186,174,162],d:.96,k:7});
ve(!0)
}
}
function pe(t,e,o,a){const l=Math.max(.2,o-e),r=Math.min(a/2,l/2),n=-a/2;
t.moveTo(e+r,n),t.lineTo(e+l-r,n),t.arcTo(e+l,n,e+l,n+r,r),t.lineTo(e+l,n+a-r),t.arcTo(e+l,n+a,e+l-r,n+a,r),t.lineTo(e+r,n+a),t.arcTo(e,n+a,e,n+a-r,r),t.lineTo(e,n+r),t.arcTo(e,n,e+r,n,r),t.closePath()
}
function be(t,e,o,a,l,r,n){const i=o-d,c=a+d;
if(c-i>.6){if(Kt.rod)!function(t,e,o){const a=Kt.rod;
if(!a)return;
const l=o-e;
if(!(l>.2))return;
const r=a.cv.width,n=a.cv.height,i=a.h,d=a.ppu||Kt.ppu;
if(l<=32.5)return void t.drawImage(a.cv,0,0,r,n,e,-i/2,l,i);
const c=Math.max(1,Math.round(16*d)),s=l-32;
t.drawImage(a.cv,0,0,c,n,e,-i/2,16,i),t.drawImage(a.cv,c,0,Math.max(1,r-2*c),n,e+16,-i/2,s,i),t.drawImage(a.cv,r-c,0,c,n,o-16,-i/2,16,i)
}(t,i,c);else{const o=W[G[e]||'brass'],a=t.createLinearGradient(0,-h/2,0,h/2);
a.addColorStop(0,_(o.d,1)),a.addColorStop(.12,_(o.l,1)),a.addColorStop(.3,_(Y(o.l,.42),1)),a.addColorStop(.46,_(o.m,1)),a.addColorStop(.8,_(o.d,1)),a.addColorStop(1,_(o.e,1)),t.fillStyle=a,function(t,e,o){t.beginPath(),pe(t,e,o,12.5)
}(t,i,c),t.fill()
}
if(4===e&&Kt.disc){const e=c-10.85,o=11.85;
t.drawImage(Kt.disc.cv,e-o,-o,2*o,2*o)
}
}
}
function Se(t,e,o){const a=e+1.8,n=o-1.8;
if(n-a<1.2)return;
const i=Math.max(1,Math.min(9,Math.round((n-a)/5.4))),d=(n-a)/i,c=Kt.stud;
for(let e=0;e<=i;e++){const o=a+d*e,n=0===e||e===i,s=n?1.3:1.08;
if(t.fillStyle='rgba(8,4,2,0.45)',t.beginPath(),t.arc(o+.22,.34,s+.32,0,r),t.fill(),c){const e=s*(32/22);
t.drawImage(c.cv,o-e,-e,2*e,2*e)
}else t.fillStyle=n?'rgba(255,244,214,0.96)':_(Y(l.lamp,.35),.78),t.beginPath(),t.arc(o,0,.82*s,0,r),t.fill()
}
}
function me(t){for(let e=0;e<ct.length;e++){const o=ct[e];
if(o.d>0)continue;
const a=1-o.l/o.m,l=1-Math.pow(1-a,3);
t.strokeStyle=_(o.rgb,.8*(1-a)),t.lineWidth=o.w*(1-.55*a),t.beginPath(),t.arc(o.x,o.y,o.r0+(o.r1-o.r0)*l,0,r),t.stroke()
}
}
function ye(t){if(Kt.floor?t.drawImage(Kt.floor.cv,-100,-100,200,200):(t.fillStyle=_(l.innerTop,1),t.beginPath(),t.arc(0,0,99.3,0,r),t.fill()),It>0){t.save(),t.beginPath(),t.arc(0,0,99.3,0,r),t.clip();
const e=t.createRadialGradient(34,-66,4,34,-56,150);
e.addColorStop(0,_(g,.17*It)),e.addColorStop(1,_(g,0)),t.fillStyle=e,t.fillRect(-100,-100,200,200),t.restore()
}
}
function Ce(t){if(Kt.glass&&t.drawImage(Kt.glass.cv,-108.5,-108.5,217,217),At>0){const e=At*At;
t.save(),t.strokeStyle=_(E,.6*e),t.lineWidth=6,t.beginPath(),t.arc(0,0,101.8,0,r),t.stroke(),t.strokeStyle=_(Y(E,.5),.7*e),t.lineWidth=1.8,t.beginPath(),t.arc(0,0,101.8,0,r),t.stroke(),t.restore()
}
}
function xe(t){Kt.rim&&t.drawImage(Kt.rim.cv,-68,-143,136,59)
}
function Me(t,e,o,a,l){if(a){t.save();
const o=t.createLinearGradient(0,-131.8,0,-159);
o.addColorStop(0,'rgba(232,224,214,0.75)'),o.addColorStop(.55,'rgba(214,206,196,0.4)'),o.addColorStop(1,'rgba(210,202,192,0)'),t.strokeStyle=o,t.lineWidth=1.15,t.lineCap='round',t.beginPath();
for(let o=0;o<=16;o++){const a=o/16,l=-131.8-27*a,r=34.3+Math.sin(1.6*e+5*a-.4)*(.35+2.9*a)+.7*a*Math.sin(2.7*e-2.2*a);
o?t.lineTo(r,l):t.moveTo(r,l)
}
return t.stroke(),t.fillStyle='rgba(255,120,36,'+(.34+.2*Math.sin(5*e)).toFixed(3)+')',t.beginPath(),t.arc(34.3,-131.4,.85,0,r),t.fill(),t.fillStyle='rgba(120,104,92,0.5)',t.beginPath(),t.arc(34.3,-131.8,.55,0,r),t.fill(),void t.restore()
}
const n=R.flame||{top:[255,182,69],topD:[224,96,26],mid:[255,138,42],midD:[204,72,20],deep:[244,89,28],deepD:[172,42,18],inn:[255,232,140],innD:[255,170,74]},i=R.flame?U(R.glow,[255,255,255],.25):[255,176,86],d=R.flame?R.glow:[255,150,60],c=34.3,s=-131.8,f=O(o,0,1),h=O(1-f,0,1),g=O(l>0?1-l/2:(.25-f)/.25,0,1),u=(.3+.7*Math.pow(f,.8))*(1-.16*g),p=.42+.58*f,b=O((.34-f)/.34,0,1),S=.5+.5*Math.sin(12.7*e+1.4*Math.sin(5.3*e)),m=.5+.5*Math.sin(29*e+2.4*Math.sin(7.1*e)),y=11.2*u*(.86+.14*S)*(1-.38*g*m*m),C=(.14*Math.sin(6.4*e)+.36*b*Math.sin(14.7*e)+g*(.6*Math.sin(22.3*e)+.4*Math.sin(33.1*e+1.3)))*u,x=3.3*u*(.92+.08*S)*(1-.22*g*m);
if(Kt.halo){const e=15*u+7;
t.save(),t.globalAlpha=O(.26+.42*f+.06*S,0,.9),t.drawImage(Kt.halo,c-e,s-.42*y-e,2*e,2*e),t.restore()
}
const M=t.createRadialGradient(c,s-.42*y,0,c,s-.42*y,19*u+4);
M.addColorStop(0,_(i,.08+.18*f+.05*S*f)),M.addColorStop(.5,_(d,.04+.08*f)),M.addColorStop(1,_(d,0)),t.fillStyle=M,t.beginPath(),t.arc(c,s-.42*y,19*u+4,0,r),t.fill(),t.save(),t.translate(c,s),t.fillStyle='rgba(130,180,255,'+(.2+.35*p).toFixed(3)+')',t.save(),t.scale(1,.6),t.beginPath(),t.arc(0,-.9,.52*x,0,r),t.fill(),t.restore();
const k=5.2*C,P=-y;
t.beginPath(),t.moveTo(k,P),t.bezierCurveTo(.95*x+2.2*C,.6*-y,1.12*x,.26*-y,.52*x,.07*-y),t.quadraticCurveTo(0,1.6,.52*-x,.07*-y),t.bezierCurveTo(1.12*-x,.26*-y,.95*-x+2.2*C,.6*-y,k,P),t.closePath();
const v=t.createLinearGradient(0,0,0,P);
if(v.addColorStop(0,_(U(n.top,n.topD,h),p)),v.addColorStop(.55,_(U(n.mid,n.midD,h),p)),v.addColorStop(1,_(U(n.deep,n.deepD,h),p)),t.fillStyle=v,t.fill(),t.beginPath(),t.moveTo(.5*k,.56*P),t.bezierCurveTo(.55*x,.34*-y,.62*x,.16*-y,.3*x,.05*-y),t.quadraticCurveTo(0,1,.3*-x,.05*-y),t.bezierCurveTo(.62*-x,.16*-y,.55*-x,.34*-y,.5*k,.56*P),t.closePath(),t.fillStyle=_(U(n.inn,n.innD,h),.96*(.5+.5*f)),t.fill(),t.fillStyle=_(R.flame?U([255,252,236],n.top,.35):[255,250,220],.32+.58*f),t.save(),t.scale(1,.8),t.beginPath(),t.arc(0,.16*-y,.28*x,0,r),t.fill(),t.restore(),t.fillStyle='rgba(255,255,246,'+(.3+.5*f).toFixed(3)+')',t.save(),t.scale(1,.9),t.beginPath(),t.arc(-.06*x,.28*-y,.13*x,0,r),t.fill(),t.restore(),g>.01){const o=-y-2;

R9JS07

R9JS08

R9JS09