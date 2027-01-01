R10JS01

R10JS02

R10JS03

const y=n+F*s,x=i+-128*s;p=h.createRadialGradient(y,x,0,y,x,Math.max(70,.64*d)),p.addColorStop(0,H(g.glow,.3*(.6+g.lampA))),p.addColorStop(.36,H(g.glow,.12*(.6+g.lampA))),p.addColorStop(1,H(g.glow,0)),h.fillStyle=p,h.fillRect(0,0,t,e),p=h.createRadialGradient(.5*t,.44*e,.28*Math.min(t,e),.5*t,.5*e,.82*Math.max(t,e)),p.addColorStop(0,'rgba(6,3,1,0)'),p.addColorStop(.62,'rgba(6,3,1,0.12)'),p.addColorStop(.86,'rgba(6,3,1,0.4)'),p.addColorStop(1,'rgba(4,2,1,0.72)'),h.fillStyle=p,h.fillRect(0,0,t,e),p=h.createLinearGradient(0,.72*e,0,e),p.addColorStop(0,'rgba(6,3,1,0)'),p.addColorStop(1,'rgba(4,2,1,0.42)'),h.fillStyle=p,h.fillRect(0,.72*e,t,.28*e),p=h.createLinearGradient(0,0,.12*t,0),p.addColorStop(0,'rgba(6,3,1,0.3)'),p.addColorStop(1,'rgba(6,3,1,0)'),h.fillStyle=p,h.fillRect(0,0,.12*t,e),p=h.createLinearGradient(t,0,.88*t,0),p.addColorStop(0,'rgba(6,3,1,0.3)'),p.addColorStop(1,'rgba(6,3,1,0)'),h.fillStyle=p,h.fillRect(.88*t,0,.12*t,e),h.save(),h.translate(n+.1*d,i+.12*d),h.scale(1,.3),p=h.createRadialGradient(0,0,.6*d,0,0,1.36*d),p.addColorStop(0,'rgba(6,3,1,0.62)'),p.addColorStop(.55,'rgba(6,3,1,0.42)'),p.addColorStop(.82,'rgba(6,3,1,0.16)'),p.addColorStop(1,'rgba(6,3,1,0)'),h.fillStyle=p,h.beginPath(),h.arc(0,0,1.36*d,0,r),h.fill(),h.restore(),h.save(),h.translate(n+.02*d,i+.03*d),h.scale(1,.28),p=h.createRadialGradient(0,0,.78*d,0,0,1.1*d),p.addColorStop(0,'rgba(6,3,1,0)'),p.addColorStop(.66,'rgba(6,3,1,0)'),p.addColorStop(.82,'rgba(6,3,1,0.34)'),p.addColorStop(.93,'rgba(6,3,1,0.55)'),p.addColorStop(1,'rgba(6,3,1,0)'),h.fillStyle=p,h.beginPath(),h.arc(0,0,1.1*d,0,r),h.fill(),h.restore(),E=f,ae()
}
function re(){let t='undefined'!=typeof window&&window.innerWidth||360,o='undefined'!=typeof window&&window.innerHeight||640,a=0,l=0;try{const r=e.getBoundingClientRect();r&&r.width>0&&r.height>0&&(t=r.width,o=r.height,a=r.left||0,l=r.top||0)
}
catch(t){}
t=Math.max(200,Math.round(t)),o=Math.max(200,Math.round(o));
const r=Math.min(2,Math.max(1,'undefined'!=typeof window&&window.devicePixelRatio||1)),i=Math.round(t*r),d=Math.round(o*r);e.width!==i&&(e.width=i),e.height!==d&&(e.height=d);
const c=function(){const t={top:0,right:0,bottom:0,left:0};if('undefined'==typeof document||!document.body)return t;
try{const t=document.createElement('div');t.style.cssText='position:fixed;top:0;left:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);',document.body.appendChild(t);
const e=getComputedStyle(t),o={top:parseFloat(e.paddingTop)||0,right:parseFloat(e.paddingRight)||0,bottom:parseFloat(e.paddingBottom)||0,left:parseFloat(e.paddingLeft)||0};return t.parentNode.removeChild(t),o
}
catch(e){return t
}
}
(),s=V(Math.min(t,o)/390,.8,1.3),f=o>=.95*t,h=Math.max(12,16*s),g=function(){try{if('undefined'==typeof document)return 0;
const t=document.querySelector&&document.querySelector('.hud-top')||document.getElementById&&document.getElementById('hud-pot');if(t&&t.getBoundingClientRect){const e=t.getBoundingClientRect();if(e&&e.height>4)return e.bottom
}
}
catch(t){}
return 0
}
(),u=g>0?g-l+112*s:c.top+138*s,p=g>0?g-l+9*s:c.top+12*s+11+3+V(.076*t,27,38)+10,b=f?c.bottom+136*s+24:Math.max(c.bottom,12)+18,m=Math.max(80,t-c.left-c.right-2*h),S=Math.max(80,o-u-b),y=Math.max(40,Math.min(m,S)/2);B={w:t,h:o,dpr:r,ox:a,oy:l,cx:c.left+h+m/2,cy:u+S/2,R:y,s:y/n,ui:s,ss:c,hudY:p},le()
}
function ne(){D=function(t){if(!t)return l.accent;
const e=Q(l.accent);return Z(e[0]+.072*t,V(e[1]+.03*t,0,1),V(e[2]+.02*t,0,.72))
}
(z),j=ot(D);
try{const e=document.documentElement.style;e.setProperty('--accent',K(D)),e.setProperty('--accent-rgb',(t=D)[0]+','+t[1]+','+t[2]),e.setProperty('--accent-strong',K(function(t){const e=Q(t);return Z(e[0],V(e[1]+.08,.55,1),.34)
}
(D)))
}
catch(t){}
var t}
function ie(){let e=t(a.dot),o=e&&e.colors||{},r=e&&e.texture||{};const n=/rainbow/.test(a.dot)?1:/ghost/.test(a.dot)?2:0;i={m:$(o.main)||v.m,l:$(o.light)||v.l,d:$(o.dark)||v.d,g:$(o.glow)||v.g,chew:null==r.chew?v.chew:r.chew,gloss:null==r.gloss?v.gloss:r.gloss,grain:null==r.grain?v.grain:r.grain,flag:n},e=t(a.sweeper),o=e&&e.colors||{},r=e&&e.texture||{};
const d=e&&null!=C[e.shape]?C[e.shape]:0;s={kind:d,mat:d,m:$(o.main)||$(P[d][0]),l:$(o.light)||$(P[d][1]),d:$(o.dark)||$(P[d][2]),gloss:null==r.gloss?.8:r.gloss},e=t(a.coin),o=e&&e.colors||{};
let c=e&&null!=M[e.shape]?M[e.shape]:0;R={kind:c,m:$(o.main)||$(w[c][0]),l:$(o.light)||$(w[c][1]),d:$(o.dark)||$(w[c][2]),glow:$(o.glow)||$(w[c][1])},l=N(a.theme),e=t(a.trail),o=e&&e.colors||{},r=e&&e.texture||{};
const f=e&&null!=k[e.shape]?k[e.shape]:0;G={mode:f,m:$(o.main)||T.m,l:$(o.light)||T.l,g:$(o.glow)||T.g},O=ot(i.g),at=ot(R.glow),lt=null,rt=-1,B&&le(),ne()
}
let de=!1;function ce(){if(de)return;
de=!0;
const t=()=>{de=!1;
try{re()
}
catch(t){}
}
;'function'==typeof requestAnimationFrame?requestAnimationFrame(t):setTimeout(t,50)
}
if('undefined'!=typeof window&&window.addEventListener)try{window.addEventListener('resize',ce,{passive:!0}),window.addEventListener('orientationchange',ce,{passive:!0})
}
catch(t){}
function se(t){ct.length>=150&&ct.shift(),t.m=t.l,ct.push(t)
}
function fe(t,e,o,a,l,n,i,d,c,s,f,h){for(let g=0;g<o;g++){const o=Math.random()*r,g=_(a,l);se({x:t,y:e,vx:Math.cos(o)*g,vy:Math.sin(o)*g,l:_(n,i),z:_(d,c),rgb:s,d:f,k:h||0})
}
}
function he(t,e,o,a,l,r,n,i){st.push({x:t,y:e,r0:o,r1:a,l:l,m:l,rgb:r,w:n,d:i||0})
}
function ge(t,e){t>=(gt>0?ft*Math.pow(Math.max(0,1-ht/gt),2):0)&&(ft=t,ht=0,gt=e)
}
function ue(t){return 1===i.flag?Z(.14*t%1,.95,.62):i.m
}
function pe(t,e,o){const a=e.player||{},l=Number.isFinite(t.x)?t.x:Number(a.x)||0,r=Number.isFinite(t.y)?t.y:Number(a.y)||0,n=t.type;if(ue(o),'coin'===n){he(l,r,2.4,16,.38,R.glow,1.9),he(l,r,1.4,9,.26,u,1.1,.03),fe(l,r,10,16,62,.24,.5,1.1,2.4,J(R.m,.1),.9,1),fe(l,r,5,10,36,.26,.5,1,2,u,.9,1);
const t=Math.max(Number(e.pot)||0,0),o=t>0?Math.min(64,Math.ceil(64*Math.pow(Math.min(1,t/200),.9))):Math.min(64,Et.length+1),a=Math.max(0,o-Et.length);for(let t=0;t<a;t++){const e=Et.length,o=Me(e);Et.push({set:!1,rot:.5*_(-1,1)}),Dt.push({sx:l,sy:r,tx:o.x,ty:o.y,age:0,dl:.03+.05*Math.min(t,6),dur:_(.26,.36),slot:e})
}
pt=1,mt=1,Rt=1
}
else if('bank'===n){ge(8,.32),fe(l,r,16,20,78,.32,.7,1.2,2.6,D,.9,1),fe(l,r,8,12,46,.3,.6,1,2.2,J(D,.5),.9,1),he(l,r,4,26,.36,D,1.2);
const t=function(){if(B&&'undefined'!=typeof document)try{const t=document.getElementById&&document.getElementById('hud-score')||document.querySelector&&document.querySelector('.hud-cell--left');if(t&&t.getBoundingClientRect){const e=t.getBoundingClientRect();if(e&&e.width>0&&e.height>4)return{x:(e.left+.5*e.width-B.ox-B.cx)/B.s,y:(e.top+.5*e.height-B.oy-B.cy)/B.s}
}
}
catch(t){}
return B?{x:.7*-B.R/B.s,y:-(B.R+26*B.ui)/B.s}:{x:-60,y:-110}
}
(),e=Et.length,o=Math.min(e,10);for(let a=0;a<o;a++){const l=Me(Math.floor(a*(e-1)/Math.max(1,o-1))),r=t.x+_(-3,3),n=t.y+_(-2.6,2.6),i=r-l.x,d=n-l.y,c=Math.hypot(i,d)||1;let s=-d/c,f=i/c;f>0&&(s=-s,f=-f);
const h=.16*c;se({x:l.x,y:l.y,vx:0,vy:0,l:1,m:1,z:_(1.7,2.2),rgb:[255,214,94],d:.95,k:5,sx:l.x,sy:l.y,tx:r,ty:n,bx:(l.x+r)/2+s*h,by:(l.y+n)/2+f*h,dl:.03*a,dur:_(.42,.58),age:0})
}
Et.length=0,Dt.length=0,bt=1,pt=0
}
else if('tierup'===n)Bt=1,he(0,0,8,98,.62,D,1.8),he(0,0,4,68,.5,J(D,.4),1,.08),fe(0,-100,10,14,46,.3,.6,1,2.2,D,.9,1),bt=1;
else if('bounce'===n){wt=1;
let t=l,e=r;const o=Math.hypot(l,r);o>1&&(t=98*l/o,e=98*r/o);
for(let o=0;o<6;o++){const a=Math.atan2(e,t)+Math.PI+_(-.7,.7),l=_(6,22);se({x:t,y:e,vx:Math.cos(a)*l,vy:Math.sin(a)*l-6,l:_(.4,.68),z:_(2.2,3.6),rgb:o%2?[214,202,190]:[176,162,150],d:.9,k:7})
}
he(t,e,3,14,.24,[236,226,210],1.1),mt=1
}
else if('grace'===n){let e=Number(t.ms);(!Number.isFinite(e)||e<=0)&&(e=1400),Gt=V(e>25?e/1e3:e,.2,12),At=Gt,Nt=Math.min(.24,.45*Gt),Lt=l,It=r
}
else if('hit'===n)ge(15,.25),At=0,Nt=0,wt=0,fe(l,r,24,18,92,.12,.25,1.2,3,g,.9,1),fe(l,r,9,10,56,.1,.24,1,2.2,u,.9,1),he(l,r,5,42,.25,g,1.8),ut=.8,ve(!1);
else if('fuseout'===n){ge(8,.22),ut=Math.max(ut,.55),zt=1;
for(let t=0;t<10;t++)se({x:62.3+_(-1,1),y:-138.6+_(-1.5,1.5),vx:_(-5,9),vy:_(-20,-8),l:_(.7,1.3),z:_(3,5.2),rgb:t%2?[232,222,210]:[186,174,162],d:.96,k:7});
ve(!0)
}
}
function be(t,e,o,a,l,r,n){const i=o-d,c=a+d;if(c-i>.6)if(Qt.rod)!function(t,e,o){const a=Qt.rod;if(!a)return;
const l=o-e;if(!(l>.2))return;
const r=a.cv.width,n=a.cv.height,i=a.h,d=a.ppu||Qt.ppu,c=Math.min(l/2,.62*h);if(l<=2*c+.2)return void t.drawImage(a.cv,0,0,r,n,e,-i/2,l,i);
const s=Math.max(1,Math.round(c*d)),f=l-2*c;t.drawImage(a.cv,0,0,s,n,e,-i/2,c,i),t.drawImage(a.cv,s,0,Math.max(1,r-2*s),n,e+c,-i/2,f,i),t.drawImage(a.cv,r-s,0,s,n,o-c,-i/2,c,i)
}
(t,i,c);
else{const o=W[A[e]||'brass'],a=t.createLinearGradient(0,-h/2,0,h/2);a.addColorStop(0,H(o.d,1)),a.addColorStop(.12,H(o.l,1)),a.addColorStop(.3,H(J(o.l,.42),1)),a.addColorStop(.46,H(o.m,1)),a.addColorStop(.8,H(o.d,1)),a.addColorStop(1,H(o.e,1)),t.fillStyle=a,function(t,e,o,a){t.beginPath(),function(t,e,o,a){const l=Math.max(.2,o-e),r=Math.min(a/2,l/2),n=-a/2;t.moveTo(e+r,n),t.lineTo(e+l-r,n),t.arcTo(e+l,n,e+l,n+r,r),t.lineTo(e+l,n+a-r),t.arcTo(e+l,n+a,e+l-r,n+a,r),t.lineTo(e+r,n+a),t.arcTo(e,n+a,e,n+a-r,r),t.lineTo(e,n+r),t.arcTo(e,n,e+r,n,r),t.closePath()
}
(t,e,o,a)
}
(t,i,c,h),t.fill()
}
}
function me(t){for(let e=0;e<st.length;e++){const o=st[e];if(o.d>0)continue;
const a=1-o.l/o.m,l=1-Math.pow(1-a,3);t.strokeStyle=H(o.rgb,.8*(1-a)),t.lineWidth=o.w*(1-.55*a),t.beginPath(),t.arc(o.x,o.y,o.r0+(o.r1-o.r0)*l,0,r),t.stroke()
}
}
function Se(t){if(Qt.floor?t.drawImage(Qt.floor.cv,-100,-100,200,200):(t.fillStyle=H(l.innerTop,1),t.beginPath(),t.arc(0,0,99.3,0,r),t.fill()),Ft>0){t.save(),t.beginPath(),t.arc(0,0,99.3,0,r),t.clip();
const e=t.createRadialGradient(34,-66,4,34,-56,150);e.addColorStop(0,H(g,.17*Ft)),e.addColorStop(1,H(g,0)),t.fillStyle=e,t.fillRect(-100,-100,200,200),t.restore()
}
}
function ye(t){if(Qt.glass&&t.drawImage(Qt.glass.cv,-110.5,-110.5,221,221),Bt>0){const e=Bt*Bt;t.save(),t.strokeStyle=H(D,.6*e),t.lineWidth=6,t.beginPath(),t.arc(0,0,101.8,0,r),t.stroke(),t.strokeStyle=H(J(D,.5),.7*e),t.lineWidth=1.8,t.beginPath(),t.arc(0,0,101.8,0,r),t.stroke(),t.restore()
}
}
function xe(t){Qt.rim&&t.drawImage(Qt.rim.cv,46,-141,32,33)
}
function Ce(t,e,o,a,l){if(a){t.save();
const o=t.createLinearGradient(0,-138.6,0,-165.8);o.addColorStop(0,'rgba(232,224,214,0.75)'),o.addColorStop(.55,'rgba(214,206,196,0.4)'),o.addColorStop(1,'rgba(210,202,192,0)'),t.strokeStyle=o,t.lineWidth=1.15,t.lineCap='round',t.beginPath();
for(let o=0;o<=16;o++){const a=o/16,l=-138.6-27*a,r=62.3+Math.sin(1.6*e+5*a-.4)*(.35+2.9*a)+.7*a*Math.sin(2.7*e-2.2*a);o?t.lineTo(r,l):t.moveTo(r,l)
}
return t.stroke(),t.fillStyle='rgba(255,120,36,'+(.34+.2*Math.sin(5*e)).toFixed(3)+')',t.beginPath(),t.arc(62.3,-138.2,.85,0,r),t.fill(),t.fillStyle='rgba(120,104,92,0.5)',t.beginPath(),t.arc(62.3,-138.6,.55,0,r),t.fill(),void t.restore()
}
const n=R.flame||{top:[255,182,69],topD:[224,96,26],mid:[255,138,42],midD:[204,72,20],deep:[244,89,28],deepD:[172,42,18],inn:[255,232,140],innD:[255,170,74]},i=R.flame?Y(R.glow,[255,255,255],.25):[255,176,86],d=R.flame?R.glow:[255,150,60],c=62.3,s=-138.6,f=V(o,0,1),h=V(1-f,0,1),g=V(l>0?1-l/2:(.25-f)/.25,0,1),u=(.3+.7*Math.pow(f,.8))*(1-.16*g),p=.42+.58*f,b=V((.34-f)/.34,0,1),m=.5+.5*Math.sin(12.7*e+1.4*Math.sin(5.3*e)),S=.5+.5*Math.sin(29*e+2.4*Math.sin(7.1*e)),y=11.2*u*(.86+.14*m)*(1-.38*g*S*S),x=(.14*Math.sin(6.4*e)+.36*b*Math.sin(14.7*e)+g*(.6*Math.sin(22.3*e)+.4*Math.sin(33.1*e+1.3)))*u,C=3.3*u*(.92+.08*m)*(1-.22*g*S);if(Qt.halo){const e=15*u+7;t.save(),t.globalAlpha=V(.26+.42*f+.06*m,0,.9),t.drawImage(Qt.halo,c-e,s-.42*y-e,2*e,2*e),t.restore()
}
const M=t.createRadialGradient(c,s-.42*y,0,c,s-.42*y,19*u+4);M.addColorStop(0,H(i,.08+.18*f+.05*m*f)),M.addColorStop(.5,H(d,.04+.08*f)),M.addColorStop(1,H(d,0)),t.fillStyle=M,t.beginPath(),t.arc(c,s-.42*y,19*u+4,0,r),t.fill(),t.save(),t.translate(c,s),t.fillStyle='rgba(130,180,255,'+(.2+.35*p).toFixed(3)+')',t.save(),t.scale(1,.6),t.beginPath(),t.arc(0,-.9,.52*C,0,r),t.fill(),t.restore();
const k=5.2*x,v=-y;t.beginPath(),t.moveTo(k,v),t.bezierCurveTo(.95*C+2.2*x,.6*-y,1.12*C,.26*-y,.52*C,.07*-y),t.quadraticCurveTo(0,1.6,.52*-C,.07*-y),t.bezierCurveTo(1.12*-C,.26*-y,.95*-C+2.2*x,.6*-y,k,v),t.closePath();
const P=t.createLinearGradient(0,0,0,v);if(P.addColorStop(0,H(Y(n.top,n.topD,h),p)),P.addColorStop(.55,H(Y(n.mid,n.midD,h),p)),P.addColorStop(1,H(Y(n.deep,n.deepD,h),p)),t.fillStyle=P,t.fill(),t.beginPath(),t.moveTo(.5*k,.56*v),t.bezierCurveTo(.55*C,.34*-y,.62*C,.16*-y,.3*C,.05*-y),t.quadraticCurveTo(0,1,.3*-C,.05*-y),t.bezierCurveTo(.62*-C,.16*-y,.55*-C,.34*-y,.5*k,.56*v),t.closePath(),t.fillStyle=H(Y(n.inn,n.innD,h),.96*(.5+.5*f)),t.fill(),t.fillStyle=H(R.flame?Y([255,252,236],n.top,.35):[255,250,220],.32+.58*f),t.save(),t.scale(1,.8),t.beginPath(),t.arc(0,.16*-y,.28*C,0,r),t.fill(),t.restore(),t.fillStyle='rgba(255,255,246,'+(.3+.5*f).toFixed(3)+')',t.save(),t.scale(1,.9),t.beginPath(),t.arc(-.06*C,.28*-y,.13*C,0,r),t.fill(),t.restore(),g>.01){const o=-y-2;for(let a=0;a<3;a++){const l=(e*(.62+.14*a)+.37*a)%1,n=1.4*x+2.6*Math.sin(5*e+2.1*a)*l+l*l*2.6,i=o-l*(12+4*a),d=1+2.5*l,c=Math.min(.4,g*l*(1-l)*1.9);c<=.008||(t.fillStyle='rgba(216,206,194,'+c.toFixed(3)+')',t.beginPath(),t.arc(n,i,d,0,r),t.fill())
}
}
t.restore()
}
function Me(t){t=Math.max(0,Math.min(63,Math.floor(t)));
let e=0;for(;e<m.length-1&&t>=S[e+1];)e++;
const o=t-S[e],a=m[e],l=et(7919*t+101),r=86-6.35*e;let n=0;return n=a%2==0?9.8*(o%2?-(.5+Math.floor(o/2)):.5+Math.floor(o/2)):0===o?0:9.8*(o%2?-1:1)*Math.ceil(o/2),{x:n+1*(l()-.5),y:r+.8*(l()-.5)}
}
function ke(t,e,o,a,l,n){if(!(l>.2))return;
const i=Qt.gold;if(t.save(),t.globalAlpha=n,t.fillStyle='rgba(8,4,2,0.42)',t.save(),t.translate(e+.16*l,o+.32*l),t.scale(1,.5),t.beginPath(),t.arc(0,0,1.02*l,0,r),t.fill(),t.restore(),t.translate(e,o),t.rotate(a),i){const e=1.1905;t.drawImage(i.cv,-l*e,-l*e,l*e*2,l*e*2)
}
else t.fillStyle='#e0a232',t.beginPath(),t.arc(0,0,l,0,r),t.fill(),t.lineWidth=Math.max(.5,.16*l),t.strokeStyle='rgba(74,40,8,0.9)',t.beginPath(),t.arc(0,0,l-.06*l,0,r),t.stroke(),t.fillStyle='rgba(255,255,255,0.4)',t.beginPath(),t.arc(-.3*l,-.34*l,.22*l,0,r),t.fill();
t.restore()
}
function ve(t,e){if(qt)return;
const o=[];for(let t=0;t<Et.length;t++){const e=Me(t);o.push({x:e.x,y:e.y,vx:0,vy:0,rot:_(-1,1),vr:0,rel:.1+_(0,.42),on:!1,rest:!1,z:_(.88,1.06)})
}

R10JS05

R10JS06

