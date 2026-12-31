/*R7F1*/

/*R7F2*/

/*R7F3*/

/*R7F4*/

/*R7F5*/

/*R7F6*/

/*R7F7*/

/*R7F8*/

;g(s,"sine",.7*t,1.9*t,.085,.16,.004),g(s,"triangle",1.3*t,2.15*t,.055,.055,.003),g(s+.05,"sine",2.05*t,1.55*t,.075,.05,.004),b(s,"bandpass",3.4*t,1.8*t,1.1,.05,.045,.004),x(s+.17,1)}else if("clink"===e)x(s,1);else if("bank"===e){r=0;for(let t=0;t<2;t++){const e=s+.095*t
;g(e,"triangle",215-25*t,78,.075,.2,.004),g(e,"sine",132,62,.085,.15,.004),b(e,"bandpass",1500-300*t,420,.9,.055,.09,.004)}const t=784*Math.pow(2,2*Math.min(n,12)/12),e=[1,1.26,1.5,2,2.52];for(let a=0;a<e.length;a++){const o=s+.16+.055*a,l=t*e[a];g(o,"sine",l,l,.32,.07,.005),
g(o,"triangle",2*l,2*l,.13,.016,.003)}b(s+.16,"highpass",4200,7200,.5,.28,.022,.045)}else if("bounce"===e)g(s,"sine",126,60,.11,.14,.003),b(s,"lowpass",420,150,.7,.07,.065,.003);else if("hit"===e){r=0,g(s,"sine",168,42,.3,.34,.003),g(s,"triangle",104,36,.22,.18,.003),
b(s,"lowpass",1100,150,.7,.22,.19,.003),b(s,"bandpass",2400,600,.8,.06,.08,.002),b(s+.03,"lowpass",640,110,.8,.5,.24,.015);for(let t=0;t<9;t++){const e=s+.07+.044*t,a=1560-88*t;g(e,"triangle",a,.72*a,.075,Math.max(.02,.055-.003*t),.002),g(e,"sine",1.58*a,1.26*a,.05,.022,.002)}
}else if("fuseout"===e)r=0,b(s,"bandpass",950,170,2.4,.85,.13,.03),g(s,"sine",500,130,.52,.11,.012),g(s+.1,"triangle",250,72,.72,.085,.03),g(s+.55,"sine",150,62,.42,.06,.04),b(s+.02,"bandpass",760,230,1.5,.24,.17,.025),
b(s+.1,"lowpass",380,130,.7,.28,.09,.03);else if("tierup"===e)g(s,"sine",784,784,.12,.05,.004),g(s+.06,"sine",1175,1175,.18,.045,.004);else if("tick"===e){p(s,Number.isFinite(Number(l.fuse))?j(Number(l.fuse)/10,0,1):j(I.fuse/(I.fuseMax||10),0,1))}}catch(t){}},setMuted:function(t){return V(!0===t)},
toggleMute:function(){return V()}}}