/*R8F1*/

;let Wt=0,At=0,Nt=0,Ft=0,Bt=0,Gt=0,It=0;const Et=[],Lt=[];let zt=0,qt=null,Dt=0,Vt=0,jt=0,Ot=0,Jt=null,Ut=!1,Yt=null,Ht=null,Qt=!1;function $t(){if(E=null,"undefined"==typeof document||!B)return;const{w:t,h:e,dpr:a,cx:r,cy:i,R:s,ui:c}=B,d=document.createElement("canvas")

;d.width=Math.max(1,Math.round(t*a)),d.height=Math.max(1,Math.round(e*a));const f=d.getContext("2d");if(!f)return;f.setTransform(a,0,0,a,0,0);const h=l;let u=f.createLinearGradient(0,0,0,e);u.addColorStop(0,J(h.woodTop,1)),u.addColorStop(.46,J(h.woodMid,1)),u.addColorStop(1,J(h.woodBot,1)),
f.fillStyle=u,f.fillRect(0,0,t,e);const g=Math.max(4,Math.round(e/(150*c))),b=e/g;for(let e=0;e<g;e++){const a=e*b;e%2?(f.fillStyle="rgba(0,0,0,0.06)",f.fillRect(0,a,t,b)):(f.fillStyle="rgba(255,214,160,0.035)",f.fillRect(0,a,t,b)),f.fillStyle="rgba(12,6,2,0.55)",f.fillRect(0,a,t,Math.max(1.2,2*c)),
f.fillStyle="rgba(255,206,150,0.10)",f.fillRect(0,a+Math.max(1.2,2*c),t,1)}const y=tt(31+17*o.theme.length),p=Math.round(54+30*c);for(let a=0;a<p;a++){const a=y()*e,o=y()*t*.8-.1*t,l=t*(.14+.5*y()),n=(3+9*y())*c,r=y()<.32;f.strokeStyle=r?J(h.grainLight,.05+.07*y()):J(h.grainDark,.1+.18*y()),
f.lineWidth=.7+1.9*y(),f.beginPath(),f.moveTo(o,a),f.bezierCurveTo(o+.3*l,a-n,o+.62*l,a+n,o+l,a-.3*n),f.stroke()}for(let a=0;a<4;a++){const a=t*(.08+.84*y()),o=e*(.08+.84*y()),l=(7+11*y())*c;f.strokeStyle=J(h.grainDark,.22),f.lineWidth=1.3;for(let t=0;t<3;t++)f.beginPath(),f.save(),f.translate(a,o),
f.scale(1,.52),f.arc(0,0,l*(.5+.55*t),0,n),f.restore(),f.stroke()}u=f.createRadialGradient(.16*t,.05*e,0,.18*t,.08*e,.98*Math.max(t,e)),u.addColorStop(0,J(h.lamp,h.lampA)),u.addColorStop(.34,J(h.lamp,.52*h.lampA)),u.addColorStop(.68,J(h.lamp,.16*h.lampA)),u.addColorStop(1,J(h.lamp,0)),f.fillStyle=u,
f.fillRect(0,0,t,e),u=f.createRadialGradient(.5*t,.46*e,.34*Math.min(t,e),.5*t,.5*e,.78*Math.max(t,e)),u.addColorStop(0,"rgba(6,3,1,0)"),u.addColorStop(.72,"rgba(6,3,1,0.16)"),u.addColorStop(1,"rgba(6,3,1,0.6)"),f.fillStyle=u,f.fillRect(0,0,t,e),f.save(),f.translate(r+.12*s,i+.86*s),f.scale(1,.3),
u=f.createRadialGradient(0,0,.3*s,0,0,1.24*s),u.addColorStop(0,"rgba(6,3,1,0.56)"),u.addColorStop(.62,"rgba(6,3,1,0.34)"),u.addColorStop(1,"rgba(6,3,1,0)"),f.fillStyle=u,f.beginPath(),f.arc(0,0,1.24*s,0,n),f.fill(),f.restore(),f.save(),f.translate(r,i+.995*s),f.scale(1,.2),
u=f.createRadialGradient(0,0,.1*s,0,0,.86*s),u.addColorStop(0,"rgba(5,2,1,0.62)"),u.addColorStop(.7,"rgba(5,2,1,0.3)"),u.addColorStop(1,"rgba(5,2,1,0)"),f.fillStyle=u,f.beginPath(),f.arc(0,0,.86*s,0,n),f.fill(),f.restore(),f.save(),f.translate(r-.92*s,i-.72*s),f.scale(1,.42),
u=f.createRadialGradient(0,0,0,0,0,.5*s),u.addColorStop(0,J(h.lamp,h.lampA/.42*.18)),u.addColorStop(1,J(h.lamp,0)),f.fillStyle=u,f.beginPath(),f.arc(0,0,.5*s,0,n),f.fill(),f.restore(),E=d}function Kt(){
let t="undefined"!=typeof window&&window.innerWidth||360,a="undefined"!=typeof window&&window.innerHeight||640,o=0,l=0;try{const n=e.getBoundingClientRect();n&&n.width>0&&n.height>0&&(t=n.width,a=n.height,o=n.left||0,l=n.top||0)}catch(t){}t=Math.max(200,Math.round(t)),a=Math.max(200,Math.round(a))
;const n=Math.min(2,Math.max(1,"undefined"!=typeof window&&window.devicePixelRatio||1)),i=Math.round(t*n),s=Math.round(a*n);e.width!==i&&(e.width=i),e.height!==s&&(e.height=s);const c=function(){const t={top:0,right:0,bottom:0,left:0};if("undefined"==typeof document||!document.body)return t;try{
const t=document.createElement("div");t.style.cssText="position:fixed;top:0;left:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);",document.body.appendChild(t)
;const e=getComputedStyle(t),a={top:parseFloat(e.paddingTop)||0,right:parseFloat(e.paddingRight)||0,bottom:parseFloat(e.paddingBottom)||0,left:parseFloat(e.paddingLeft)||0};return t.parentNode.removeChild(t),a}catch(e){return t}
}(),d=j(Math.min(t,a)/390,.8,1.3),f=a>=.95*t,h=Math.max(12,16*d),u=function(){try{if("undefined"==typeof document)return 0;const t=document.querySelector&&document.querySelector(".hud-top")||document.getElementById&&document.getElementById("hud-pot");if(t&&t.getBoundingClientRect){
const e=t.getBoundingClientRect();if(e&&e.height>4)return e.bottom}}catch(t){}return 0
}(),g=u>0?u-l+112*d:c.top+138*d,b=u>0?u-l+9*d:c.top+12*d+11+3+j(.076*t,27,38)+10,y=f?c.bottom+136*d+24:Math.max(c.bottom,12)+18,p=Math.max(80,t-c.left-c.right-2*h),m=Math.max(80,a-g-y),S=Math.max(40,Math.min(p,m)/2);B={w:t,h:a,dpr:n,ox:o,oy:l,cx:c.left+h+p/2,cy:g+m/2,R:S,s:S/r,ui:d,ss:c,hudY:b},$t()
}function Xt(){L=function(t){if(!t)return l.accent;const e=$(l.accent);return K(e[0]+.072*t,j(e[1]+.03*t,0,1),j(e[2]+.02*t,0,.72))}(z),D=et(L);try{const e=document.documentElement.style;e.setProperty("--accent",Q(L)),e.setProperty("--accent-rgb",(t=L)[0]+","+t[1]+","+t[2]),
e.setProperty("--accent-strong",Q(function(t){const e=$(t);return K(e[0],j(e[1]+.08,.55,1),.34)}(L)))}catch(t){}var t}function Zt(){let e=t(o.dot),a=e&&e.colors||{},n=e&&e.texture||{};const r=/rainbow/.test(o.dot)?1:/ghost/.test(o.dot)?2:0;i={m:X(a.main)||k.m,l:X(a.light)||k.l,d:X(a.dark)||k.d,
g:X(a.glow)||k.g,chew:null==n.chew?k.chew:n.chew,gloss:null==n.gloss?k.gloss:n.gloss,grain:null==n.grain?k.grain:n.grain,flag:r},e=t(o.sweeper),a=e&&e.colors||{},n=e&&e.texture||{};const s=e&&null!=v[e.shape]?v[e.shape]:0;d={kind:s,mat:s,m:X(a.main)||X(T[s][0]),l:X(a.light)||X(T[s][1]),
d:X(a.dark)||X(T[s][2]),gloss:null==n.gloss?.8:n.gloss},e=t(o.coin),a=e&&e.colors||{};let c=e&&null!=C[e.shape]?C[e.shape]:0;W={kind:c,m:X(a.main)||X(w[c][0]),l:X(a.light)||X(w[c][1]),d:X(a.dark)||X(w[c][2]),glow:X(a.glow)||X(w[c][1])},l=G(o.theme),e=t(o.trail),a=e&&e.colors||{},n=e&&e.texture||{}
;const f=e&&null!=P[e.shape]?P[e.shape]:0;F={mode:f,m:X(a.main)||R.m,l:X(a.light)||R.l,g:X(a.glow)||R.g},V=et(i.g),at=et(W.glow),ot=null,lt=-1,B&&$t(),Xt()}let _t=!1;function te(){if(_t)return;_t=!0;const t=()=>{_t=!1;try{Kt()}catch(t){}}
;"function"==typeof requestAnimationFrame?requestAnimationFrame(t):setTimeout(t,50)}if("undefined"!=typeof window&&window.addEventListener)try{window.addEventListener("resize",te,{passive:!0}),window.addEventListener("orientationchange",te,{passive:!0})}catch(t){}function ee(t){
st.length>=150&&st.shift(),t.m=t.l,st.push(t)}function ae(t,e,a,o,l,r,i,s,c,d,f,h){for(let u=0;u<a;u++){const a=Math.random()*n,u=O(o,l);ee({x:t,y:e,vx:Math.cos(a)*u,vy:Math.sin(a)*u,l:O(r,i),z:O(s,c),rgb:d,d:f,k:h||0})}}function oe(t,e,a,o,l,n,r,i){ct.push({x:t,y:e,r0:a,r1:o,l:l,m:l,rgb:n,w:r,
d:i||0})}function le(t,e){t>=(ht>0?dt*Math.pow(Math.max(0,1-ft/ht),2):0)&&(dt=t,ft=0,ht=e)}function ne(t){return 1===i.flag?K(.14*t%1,.95,.62):i.m}function re(t,e,a){const o=e.player||{},l=Number.isFinite(t.x)?t.x:Number(o.x)||0,n=Number.isFinite(t.y)?t.y:Number(o.y)||0,r=t.type;ne(a)

/*R8F3*/

/*R8F4*/

/*R8F5*/

/*R8F6*/

/*R8F7*/

/*R8F8*/

/*R8F9*/