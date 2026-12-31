R8A3MARK01

R8A3MARK02

R8A3MARK03

R8A3MARK04

R8A3MARK05

R8A3MARK06

R8A3MARK07

R8A3MARK08

R8A3MARK09

R8A3MARK10

R8A3MARK11

R8A3MARK12

R8A3MARK13

;if("playing"!==L.status||!(L.fuse>0))return void(r=0);const e=t.currentTime;(!r||r<e-.25||r>e+1.3)&&(r=e+.05);const o=L.fuseMax>0?L.fuseMax:10,l=V(L.fuse/o,0,1);let d=0;for(;r<e+.17&&d<4;)S(r,l),r+=b(l),d++}catch(t){}}function C(t,e){const o=null==e?1:e;u(t,"sine",2480,2420,.1,.05*o,.003),u(t,"sine",3730,3660,.055,.02*o,.002),p(t,"highpass",5200,4700,.8,.04,.014*o,.003)}if(z={applyMute:f},d&&d.addEventListener){const e=()=>h(),o=["pointerdown","touchstart","mousedown","keydown","click"];for(let l=0;l<o.length;l++)try{d.addEventListener(o[l],e,{passive:!0})}catch(a){try{d.addEventListener(o[l],e)}catch(t){}}}return{unlock:h,play:function(e,o){try{if(!a||B)return;if(!t&&!s())return;if(!t||"closed"===t.state)return;const l=o&&"object"==typeof o?o:{},r=V(Math.floor(Number(l.tier)||0),0,24);if("suspended"===t.state&&t.resume){const e=t.resume();e&&e.catch&&e.catch(()=>{})}L.t+.2<i&&(n=0),i=L.t;const d=t.currentTime+.008;if("coin"===e){n=Math.min(15,n+1);const t=480*Math.pow(2,.135*(n-1));u(d,"sine",.7*t,1.9*t,.085,.16,.004),u(d,"triangle",1.3*t,2.15*t,.055,.055,.003),u(d+.05,"sine",2.05*t,1.55*t,.075,.05,.004),p(d,"bandpass",3.4*t,1.8*t,1.1,.05,.045,.004),C(d+.17,1)}else if("clink"===e)C(d,1);else if("bank"===e){n=0;for(let t=0;t<2;t++){const e=d+.095*t;u(e,"triangle",215-25*t,78,.075,.2,.004),u(e,"sine",132,62,.085,.15,.004),p(e,"bandpass",1500-300*t,420,.9,.055,.09,.004)}const t=784*Math.pow(2,2*Math.min(r,12)/12),e=[1,1.26,1.5,2,2.52];for(let o=0;o<e.length;o++){
const a=d+.16+.055*o,l=t*e[o];u(a,"sine",l,l,.32,.07,.005),u(a,"triangle",2*l,2*l,.13,.016,.003)}p(d+.16,"highpass",4200,7200,.5,.28,.022,.045)}else if("bounce"===e)u(d,"sine",126,60,.11,.14,.003),p(d,"lowpass",420,150,.7,.07,.065,.003);else if("hit"===e){n=0,u(d,"sine",168,42,.3,.34,.003),u(d,"triangle",104,36,.22,.18,.003),p(d,"lowpass",1100,150,.7,.22,.19,.003),p(d,"bandpass",2400,600,.8,.06,.08,.002),p(d+.03,"lowpass",640,110,.8,.5,.24,.015);for(let t=0;t<9;t++){const e=d+.07+.044*t,o=1560-88*t;u(e,"triangle",o,.72*o,.075,Math.max(.02,.055-.003*t),.002),u(e,"sine",1.58*o,1.26*o,.05,.022,.002)}}else"fuseout"===e?(n=0,p(d,"bandpass",950,170,2.4,.85,.13,.03),u(d,"sine",500,130,.52,.11,.012),u(d+.1,"triangle",250,72,.72,.085,.03),u(d+.55,"sine",150,62,.42,.06,.04),p(d+.02,"bandpass",760,230,1.5,.24,.17,.025),p(d+.1,"lowpass",380,130,.7,.28,.09,.03)):"tierup"===e?(u(d,"sine",784,784,.12,.05,.004),u(d+.06,"sine",1175,1175,.18,.045,.004)):"tick"===e&&S(d,Number.isFinite(Number(l.fuse))?V(Number(l.fuse)/10,0,1):V(L.fuse/(L.fuseMax||10),0,1))}catch(t){}},setMuted:function(t){return O(!0===t)},toggleMute:function(){return O()}}}