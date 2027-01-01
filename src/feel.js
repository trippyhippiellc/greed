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

const y=n+L*f,C=i+-111.5*f,x=Math.max(52,.4*d);p=h.createRadialGradient(y,C,0,y,C,x),p.addColorStop(0,_(U(g.glow,[255,226,170],.35),.6*(.55+g.lampA))),p.addColorStop(.3,_(g.glow,.36*(.55+g.lampA))),p.addColorStop(.62,_(g.glow,.14*(.55+g.lampA))),p.addColorStop(1,_(g.glow,0)),h.fillStyle=p,h.beginPath(),h.arc(y,C,x,0,r),h.fill(),p=h.createRadialGradient(y,C-6*f,0,y,C-6*f,.46*x),p.addColorStop(0,_(U(g.glow,[255,240,200],.5),.48*(.55+g.lampA))),p.addColorStop(1,_(g.glow,0)),h.fillStyle=p,h.beginPath(),h.arc(y,C-6*f,.46*x,0,r),h.fill();
const M=106.6*f;h.save(),h.translate(n+8.5*f,i+11*f),p=h.createRadialGradient(0,0,M-2*f,0,0,M+6.5*f),p.addColorStop(0,'rgba(5,3,1,0.66)'),p.addColorStop(.5,'rgba(5,3,1,0.6)'),p.addColorStop(.74,'rgba(5,3,1,0.42)'),p.addColorStop(.9,'rgba(5,3,1,0.16)'),p.addColorStop(1,'rgba(5,3,1,0)'),h.fillStyle=p,h.beginPath(),h.arc(0,0,M+6.5*f,0,r),h.fill(),h.restore(),h.save(),h.translate(n+.7*f,i+1*f),p=h.createRadialGradient(0,0,M-.8*f,0,0,M+3.2*f),p.addColorStop(0,'rgba(5,3,1,0.66)'),p.addColorStop(.5,'rgba(5,3,1,0.52)'),p.addColorStop(.82,'rgba(5,3,1,0.2)'),p.addColorStop(1,'rgba(5,3,1,0)'),h.fillStyle=p,h.beginPath(),h.arc(0,0,M+3.2*f,0,r),h.fill(),h.restore(),I=s,oe()
}
function le(){let t='undefined'!=typeof window&&window.innerWidth||360,o='undefined'!=typeof window&&window.innerHeight||640,a=0,l=0;try{const r=e.getBoundingClientRect();r&&r.width>0&&r.height>0&&(t=r.width,o=r.height,a=r.left||0,l=r.top||0)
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
(),f=O(Math.min(t,o)/390,.8,1.3),s=o>=.95*t,h=Math.max(12,16*f),g=function(){try{if('undefined'==typeof document)return 0;
const t=document.querySelector&&document.querySelector('.hud-top')||document.getElementById&&document.getElementById('hud-pot');if(t&&t.getBoundingClientRect){const e=t.getBoundingClientRect();if(e&&e.height>4)return e.bottom
}
}
catch(t){}
return 0
}
(),u=g>0?g-l+112*f:c.top+138*f,p=g>0?g-l+9*f:c.top+12*f+11+3+O(.076*t,27,38)+10,b=s?c.bottom+136*f+24:Math.max(c.bottom,12)+18,S=Math.max(80,t-c.left-c.right-2*h),m=Math.max(80,o-u-b),y=Math.max(40,Math.min(S,m)/2);A={w:t,h:o,dpr:r,ox:a,oy:l,cx:c.left+h+S/2,cy:u+m/2,R:y,s:y/n,ui:f,ss:c,hudY:p},ae()
}
function re(){E=function(t){if(!t)return l.accent;
const e=K(l.accent);return Q(e[0]+.072*t,O(e[1]+.03*t,0,1),O(e[2]+.02*t,0,.72))
}
(D),q=et(E);
try{const e=document.documentElement.style;e.setProperty('--accent',J(E)),e.setProperty('--accent-rgb',(t=E)[0]+','+t[1]+','+t[2]),e.setProperty('--accent-strong',J(function(t){const e=K(t);return Q(e[0],O(e[1]+.08,.55,1),.34)
}
(E)))
}
catch(t){}
var t}
function ne(){let e=t(a.dot),o=e&&e.colors||{},r=e&&e.texture||{};const n=/rainbow/.test(a.dot)?1:/ghost/.test(a.dot)?2:0;i={m:Z(o.main)||v.m,l:Z(o.light)||v.l,d:Z(o.dark)||v.d,g:Z(o.glow)||v.g,chew:null==r.chew?v.chew:r.chew,gloss:null==r.gloss?v.gloss:r.gloss,grain:null==r.grain?v.grain:r.grain,flag:n},e=t(a.sweeper),o=e&&e.colors||{},r=e&&e.texture||{};
const d=e&&null!=x[e.shape]?x[e.shape]:0;f={kind:d,mat:d,m:Z(o.main)||Z(P[d][0]),l:Z(o.light)||Z(P[d][1]),d:Z(o.dark)||Z(P[d][2]),gloss:null==r.gloss?.8:r.gloss},e=t(a.coin),o=e&&e.colors||{};
let c=e&&null!=M[e.shape]?M[e.shape]:0;R={kind:c,m:Z(o.main)||Z(w[c][0]),l:Z(o.light)||Z(w[c][1]),d:Z(o.dark)||Z(w[c][2]),glow:Z(o.glow)||Z(w[c][1])},l=B(a.theme),e=t(a.trail),o=e&&e.colors||{},r=e&&e.texture||{};
const s=e&&null!=k[e.shape]?k[e.shape]:0;G={mode:s,m:Z(o.main)||T.m,l:Z(o.light)||T.l,g:Z(o.glow)||T.g},j=et(i.g),ot=et(R.glow),at=null,lt=-1,A&&ae(),re()
}
let ie=!1;function de(){if(ie)return;
ie=!0;
const t=()=>{ie=!1;
try{le()
}
catch(t){}
}
;'function'==typeof requestAnimationFrame?requestAnimationFrame(t):setTimeout(t,50)
}
if('undefined'!=typeof window&&window.addEventListener)try{window.addEventListener('resize',de,{passive:!0}),window.addEventListener('orientationchange',de,{passive:!0})
}
catch(t){}
function ce(t){dt.length>=150&&dt.shift(),t.m=t.l,dt.push(t)
}

R13E12

R13E13

R13E14

R13E15

R13E16

R13E17

R13E18
