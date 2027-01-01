R13E01

R13E02

function H(t,e){return[Math.min(255,Math.round(t[0]*e)),Math.min(255,Math.round(t[1]*e)),Math.min(255,Math.round(t[2]*e))]
}
function U(t,e,o){return[Math.round(t[0]+(e[0]-t[0])*o),Math.round(t[1]+(e[1]-t[1])*o),Math.round(t[2]+(e[2]-t[2])*o)]
}
function Y(t,e){return U(t,u,e)
}
function J(t){let e='#';for(let o=0;o<3;o++)e+=O(Math.round(t[o]),0,255).toString(16).padStart(2,'0');
return e
}
function K(t){const e=t[0]/255,o=t[1]/255,a=t[2]/255,l=Math.max(e,o,a),r=Math.min(e,o,a),n=(l+r)/2,i=l-r;let d=0,c=0;return i&&(c=n>.5?i/(2-l-r):i/(l+r),d=l===e?(o-a)/i+(o<a?6:0):l===o?(a-e)/i+2:(e-o)/i+4,d/=6),[d,c,n]
}
function Q(t,e,o){t=(t%1+1)%1;
const a=o<.5?o*(1+e):o+e-o*e,l=2*o-a,r=t=>(t=(t%1+1)%1)<1/6?l+6*(a-l)*t:t<.5?a:t<2/3?l+(a-l)*(2/3-t)*6:l;return[Math.round(255*r(t+1/3)),Math.round(255*r(t)),Math.round(255*r(t-1/3))]
}
function Z(t){if('string'!=typeof t)return null;
const e=/^#([0-9a-f]{6})$/i.exec(t.trim());if(!e)return null;
const o=parseInt(e[1],16);return[o>>16&255,o>>8&255,255&o]
}
function $(t){const e=1.70158;return 1+(e+1)*Math.pow(t-1,3)+e*Math.pow(t-1,2)
}
function X(t,e,o,a,l,r){const n=Math.min(r,a/2,l/2);t.beginPath(),t.moveTo(e+n,o),t.lineTo(e+a-n,o),t.arcTo(e+a,o,e+a,o+n,n),t.lineTo(e+a,o+l-n),t.arcTo(e+a,o+l,e+a-n,o+l,n),t.lineTo(e+n,o+l),t.arcTo(e,o+l,e,o+l-n,n),t.lineTo(e,o+n),t.arcTo(e,o,e+n,o,n),t.closePath()
}
function tt(t){let e=Math.abs(Math.floor(t))%2147483646+1;return function(){return e=16807*e%2147483647,(e-1)/2147483646
}
}
function et(t){if('undefined'==typeof document)return null;
const e=document.createElement('canvas');e.width=128,e.height=128;
const o=e.getContext('2d');if(!o)return null;
const a=o.createRadialGradient(64,64,0,64,64,64);return a.addColorStop(0,_(t,.95)),a.addColorStop(.25,_(t,.5)),a.addColorStop(.55,_(t,.16)),a.addColorStop(1,_(t,0)),o.fillStyle=a,o.fillRect(0,0,128,128),e
}
export function createRenderer(e){if(!e||'function'!=typeof e.getContext)throw new Error('createRenderer(canvas): canvas required');
const o=e.getContext('2d',{alpha:!1});if(!o)throw new Error('createRenderer(canvas): no 2d context');
try{e.style.cssText='position:fixed;inset:0;width:100%;height:100%;display:block;touch-action:none'
}
catch(t){}
const a={dot:C.dot,sweeper:C.sweeper,coin:C.coin,theme:C.theme,trail:C.trail};let l=B(a.theme),i=v,f={kind:0,mat:0,m:Z(P[0][0]),l:Z(P[0][1]),d:Z(P[0][2]),gloss:.8},R={kind:0,m:Z(w[0][0]),l:Z(w[0][1]),d:Z(w[0][2]),glow:Z(w[0][1])},G={mode:0,m:T.m,l:T.l,g:T.g},A=null,I=null,E=l.accent,D=0,z=-1,q=null,j=null,ot=null,at=null,lt=-1,rt=0,nt=0,it=!1;const dt=[],ct=[];let ft=0,st=0,ht=0,gt=0,ut=0,pt=0,bt=0,St=0,mt=0,yt=0,Ct=null,xt=0,Mt=0,kt=!1,vt=0,Pt=0,wt=0,Tt=0;const Rt=[];let Wt=0,Gt=0,At=0,Lt=0,Bt=0,Ft=0,Nt=0;const It=[],Et=[];let Dt=0,zt=null,qt=0,jt=0,Ot=0,Vt=0,_t=null,Ht=!1,Ut=null,Yt=null,Jt=!1;const Kt={floor:null,tray:null,rim:null,rod:null,gold:null,coin:null,gummy:null,rainbows:null,stud:null,halo:null,disc:null,ppu:1};function Qt(t){let e=2166136261;for(let o=0;o<t.length;o++)e^=t.charCodeAt(o),e=Math.imul(e,16777619);
return(e>>>0)%2147483646+1
}
function Zt(){const t=Math.max(.5,(A&&A.s?A.s:1)*Math.max(1,A&&A.dpr?A.dpr:1));return Math.min(8.5,Math.max(2,2*t))
}
function $t(t,e){if('undefined'==typeof document||!document.createElement)return null;
const o=document.createElement('canvas');o.width=Math.max(1,Math.round(t)),o.height=Math.max(1,Math.round(e));
const a=o.getContext('2d');return a?(a.lineJoin='round',a.lineCap='butt',{cv:o,cx:a}):null
}
function Xt(t,e,o,a,l){let r=Zt(),n=Math.max(1,Math.round((o-t)*r)),i=Math.max(1,Math.round((a-e)*r));const d=Math.max(n,i);if(d>1600){const t=1600/d;n=Math.max(1,Math.round(n*t)),i=Math.max(1,Math.round(i*t)),r*=t
}
const c=$t(n,i);if(!c)return null;
const f=n/(o-t),s=i/(a-e);return c.cx.setTransform(f,0,0,s,-t*f,-e*s),l(c.cx,r),c.x=t,c.y=e,c.w=o-t,c.h=a-e,c.ppu=r,c
}
function te(t,e,o,a){const l=$t(256,256);if(!l)return null;
const n=l.cx,i=256/19.2;n.translate(128,128),n.scale(i,i);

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

R13E17

R13E18
