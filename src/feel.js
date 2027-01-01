R13E01

const G={'theme-candy':{woodTop:'#6b3f1d',woodMid:'#55301a',woodBot:'#2f180b',grainDark:'#1f0d05',grainLight:'#b98046',lamp:'#ffd28a',lampA:.42,innerTop:'#4e2c15',innerBot:'#28140a',accent:'#ffd166',accentStrong:'#a86200',glow:'#ffd08c',rim:'brass',wax:['#fff0e2','#f0b8b4','#a85e6a'],flame:['#ffe2a6','#d97c2e','#ffb660','#c45c1e','#f08a3a','#a84014','#fff5d2','#ffc274']},'theme-bubblegum':{woodTop:'#66321f',woodMid:'#512619',woodBot:'#2c130c',grainDark:'#1d0a07',grainLight:'#c28070',lamp:'#ffb3c2',lampA:.36,innerTop:'#4a2418',innerBot:'#27100c',accent:'#ff8fbf',accentStrong:'#b51f68',glow:'#ffa6c2',rim:'roseBrass',wax:['#ffe6f2','#ee9cc8','#a04078'],flame:['#ffd6e2','#d8607e','#ffa2be','#c44668','#f07c9e','#a62e52','#fff0f6','#ffb8cc']},'theme-mint':{woodTop:'#5c4326',woodMid:'#49341d',woodBot:'#281a0c',grainDark:'#1a1107',grainLight:'#c2a878',lamp:'#b8f0dc',lampA:.34,innerTop:'#3d3320',innerBot:'#1f170c',accent:'#52d6b4',accentStrong:'#0b7a63',glow:'#a8f2d6',rim:'gold',wax:['#e6fff4','#98dcc4','#3f8672'],flame:['#dcfff2','#4fcaa8','#a8f2d8','#2fa888','#6ee0be','#187a62','#f2fff8','#c2ffe8']},'theme-sunset':{woodTop:'#70401c',woodMid:'#5c2f14',woodBot:'#331608',grainDark:'#200c04',grainLight:'#d99a58',lamp:'#ffa860',lampA:.44,innerTop:'#52301a',innerBot:'#2a1408',accent:'#ff9d5c',accentStrong:'#b8430c',glow:'#ffb26c',rim:'copper',wax:['#fff0d6','#f2b47e','#a85e30'],flame:['#ffd896','#d97a30','#ffac64','#c45a20','#f48c42','#a84416','#fff4d4','#ffc27c']},'theme-midnight':{woodTop:'#3a2a2a',woodMid:'#2c1e20',woodBot:'#150e10',grainDark:'#0c0708',grainLight:'#8c7c8c',lamp:'#a8b2ff',lampA:.34,innerTop:'#2c2026',innerBot:'#150e13',accent:'#a58bff',accentStrong:'#5536c9',glow:'#b4b8ff',rim:'darkBronze',wax:['#eae8ff','#a29adc','#514c8c'],flame:['#dde2ff','#7076da','#aeb6ff','#545abf','#868eee','#3c4094','#f1f3ff','#c4caff']},'gold-theme-royal':{woodTop:'#7d5018',woodMid:'#5c3810',woodBot:'#2a1806',grainDark:'#190c03',grainLight:'#ffd98a',lamp:'#ffe08a',lampA:.44,innerTop:'#6e4514',innerBot:'#2c1806',accent:'#ffd45c',accentStrong:'#a86a00',glow:'#ffe3a0',surface:'gilded',rim:'royalGold',wax:['#ffeeb0','#e7b64a','#9a6516'],flame:['#ffd066','#d6802a','#ffaa3c','#c45a1c','#f67a22','#a63a12','#fff4b6','#ffba5a']},'gold-theme-ruby':{woodTop:'#6e1422',woodMid:'#490c17',woodBot:'#1e0509',grainDark:'#100204',grainLight:'#e0707e',lamp:'#ff7a86',lampA:.4,innerTop:'#5c1424',innerBot:'#22060b',accent:'#ff4d6a',accentStrong:'#a31030',glow:'#ff8f9c',surface:'ruby',rim:'roseBrass',wax:['#ffdde4','#e87a8c','#972a3e'],flame:['#ff9a92','#d23a48','#ff6676','#b62438','#e83c58','#96102a','#ffe6de','#ff9a9a']},'gold-theme-emerald':{woodTop:'#156048',woodMid:'#0d4233',woodBot:'#051e17',grainDark:'#020f0b',grainLight:'#84e6c0',lamp:'#92f2c8',lampA:.4,innerTop:'#13523f',innerBot:'#06201a',accent:'#52e0aa',accentStrong:'#0b7a55',glow:'#92f6cc',surface:'jade',rim:'darkBronze',wax:['#e2ffec','#8ee2b4','#2f7d5c'],flame:['#a8ffd0','#26b882','#66f0b4','#149468','#3cd69a','#0a7052','#e6fff0','#9cffc4']}},A=[24,12,7],L=66;function B(t){const e=G[t]||G['theme-candy'],o=(t,e)=>Z(t)||e,a=o(e.accent,[255,209,102]),l=e.flame?e.flame.map(t=>Z(t)||[255,255,255]):null,r=e.wax?e.wax.map(t=>Z(t)||[255,255,255]):null;return{woodTop:o(e.woodTop,[107,63,29]),woodMid:o(e.woodMid,[85,48,26]),woodBot:o(e.woodBot,[47,24,11]),grainDark:o(e.grainDark,[31,13,5]),grainLight:o(e.grainLight,[185,128,70]),lamp:o(e.lamp,[255,210,138]),lampA:Number(e.lampA)||.4,innerTop:o(e.innerTop,[78,44,21]),innerBot:o(e.innerBot,[40,20,10]),accent:a,accentStrong:o(e.accentStrong,[168,98,0]),shade:A,surface:e.surface||'wood',premium:!!e.surface,metal:W[e.rim]||W.brass,glow:o(e.glow,[255,190,112]),wax:r,flame:l&&8===l.length?{top:l[0],topD:l[1],mid:l[2],midD:l[3],deep:l[4],deepD:l[5],inn:l[6],innD:l[7]}:null}
}
function F(t){return'string'==typeof t&&!!G[t]
}
const N={status:'',fuse:8,fuseMax:8,t:0};let I=!1,E=!1,D=null;function z(){if(!E){E=!0;
try{'undefined'!=typeof localStorage&&(I='1'===localStorage.getItem('greed.muted'))
}
catch(t){}
}
}
function q(){try{'undefined'!=typeof document&&document.documentElement&&document.documentElement.classList&&document.documentElement.classList.toggle('is-muted',!!I)
}
catch(t){}
}
function j(t){z(),I='boolean'==typeof t?t:!I;
try{'undefined'!=typeof localStorage&&localStorage.setItem('greed.muted',I?'1':'0')
}
catch(t){}
if(q(),D&&D.applyMute)try{D.applyMute()
}
catch(t){}
try{'undefined'!=typeof window&&window.dispatchEvent&&'function'==typeof CustomEvent&&window.dispatchEvent(new CustomEvent('greed-mute',{detail:{muted:I}}))
}
catch(t){}
return I
}
try{z(),q(),'undefined'!=typeof window&&(window.greedSetMuted=j)
}
catch(ot){}
function O(t,e,o){return t<e?e:t>o?o:t
}
function V(t,e){return t+Math.random()*(e-t)
}
function _(t,e){return'rgba('+t[0]+','+t[1]+','+t[2]+','+e+')'
}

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

R13E17

R13E18
