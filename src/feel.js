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

const y=n+L*s,C=i+-111.5*s,x=Math.max(52,.4*d);u=h.createRadialGradient(y,C,0,y,C,x),u.addColorStop(0,_(U(g.glow,[255,226,170],.35),.6*(.55+g.lampA))),u.addColorStop(.3,_(g.glow,.36*(.55+g.lampA))),u.addColorStop(.62,_(g.glow,.14*(.55+g.lampA))),u.addColorStop(1,_(g.glow,0)),h.fillStyle=u,h.beginPath(),h.arc(y,C,x,0,r),h.fill(),u=h.createRadialGradient(y,C-6*s,0,y,C-6*s,.46*x),u.addColorStop(0,_(U(g.glow,[255,240,200],.5),.48*(.55+g.lampA))),u.addColorStop(1,_(g.glow,0)),h.fillStyle=u,h.beginPath(),h.arc(y,C-6*s,.46*x,0,r),h.fill(),h.save(),h.translate(n+.1*d,i+.12*d),h.scale(1,.3),u=h.createRadialGradient(0,0,.6*d,0,0,1.36*d),u.addColorStop(0,'rgba(6,3,1,0.62)'),u.addColorStop(.55,'rgba(6,3,1,0.42)'),u.addColorStop(.82,'rgba(6,3,1,0.16)'),u.addColorStop(1,'rgba(6,3,1,0)'),h.fillStyle=u,h.beginPath(),h.arc(0,0,1.36*d,0,r),h.fill(),h.restore(),h.save(),h.translate(n+.02*d,i+.03*d),h.scale(1,.28),u=h.createRadialGradient(0,0,.78*d,0,0,1.1*d),u.addColorStop(0,'rgba(6,3,1,0)'),u.addColorStop(.66,'rgba(6,3,1,0)'),u.addColorStop(.82,'rgba(6,3,1,0.34)'),u.addColorStop(.93,'rgba(6,3,1,0.55)'),u.addColorStop(1,'rgba(6,3,1,0)'),h.fillStyle=u,h.beginPath(),h.arc(0,0,1.1*d,0,r),h.fill(),h.restore(),I=f,oe()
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
(),s=O(Math.min(t,o)/390,.8,1.3),f=o>=.95*t,h=Math.max(12,16*s),g=function(){try{if('undefined'==typeof document)return 0;
const t=document.querySelector&&document.querySelector('.hud-top')||document.getElementById&&document.getElementById('hud-pot');if(t&&t.getBoundingClientRect){const e=t.getBoundingClientRect();if(e&&e.height>4)return e.bottom
}
}
catch(t){}
return 0
}
(),p=g>0?g-l+112*s:c.top+138*s,u=g>0?g-l+9*s:c.top+12*s+11+3+O(.076*t,27,38)+10,b=f?c.bottom+136*s+24:Math.max(c.bottom,12)+18,S=Math.max(80,t-c.left-c.right-2*h),m=Math.max(80,o-p-b),y=Math.max(40,Math.min(S,m)/2);A={w:t,h:o,dpr:r,ox:a,oy:l,cx:c.left+h+S/2,cy:p+m/2,R:y,s:y/n,ui:s,ss:c,hudY:u},ae()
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
function ne(){let e=t(a.dot),o=e&&e.colors||{},r=e&&e.texture||{};const n=/rainbow/.test(a.dot)?1:/ghost/.test(a.dot)?2:0;i={m:Z(o.main)||P.m,l:Z(o.light)||P.l,d:Z(o.dark)||P.d,g:Z(o.glow)||P.g,chew:null==r.chew?P.chew:r.chew,gloss:null==r.gloss?P.gloss:r.gloss,grain:null==r.grain?P.grain:r.grain,flag:n},e=t(a.sweeper),o=e&&e.colors||{},r=e&&e.texture||{};
const d=e&&null!=x[e.shape]?x[e.shape]:0;s={kind:d,mat:d,m:Z(o.main)||Z(v[d][0]),l:Z(o.light)||Z(v[d][1]),d:Z(o.dark)||Z(v[d][2]),gloss:null==r.gloss?.8:r.gloss},e=t(a.coin),o=e&&e.colors||{};
let c=e&&null!=M[e.shape]?M[e.shape]:0;R={kind:c,m:Z(o.main)||Z(w[c][0]),l:Z(o.light)||Z(w[c][1]),d:Z(o.dark)||Z(w[c][2]),glow:Z(o.glow)||Z(w[c][1])},l=F(a.theme),e=t(a.trail),o=e&&e.colors||{},r=e&&e.texture||{};
const f=e&&null!=k[e.shape]?k[e.shape]:0;G={mode:f,m:Z(o.main)||T.m,l:Z(o.light)||T.l,g:Z(o.glow)||T.g},j=et(i.g),ot=et(R.glow),at=null,lt=-1,A&&ae(),re()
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

R11E14

R11E15

R11E16

R11E17

R11E18

R11E19

R11E20
