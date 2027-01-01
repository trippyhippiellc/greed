import{getItem}
from"./cosmetics.js";
import{getEquipped,goldRedeem,goldCheckout,goldPacks}
from"./boards.js";
import{el,fmt,showToast,showScreen,screenName}
from"./ui.js";
import{drawPreview}
from"./preview.js";
import{applyEquipped}
from"./run.js";
import{renderShop}
from"./shop.js";
var KEY_GOLD="greed.gold",KEY_GOLD_OWNED="greed.goldOwned",KEY_GOLD_PENDING="greed.goldPending",KEY_EQUIPPED="greed.equipped",GOLD_MAX=9999999,PREMIUM_ITEMS=[{id:"gold-theme-royal",category:"theme",name:"Royal Gold",desc:"Gilded wood and a warm golden lamp. Coin Shop only.",gold:60,shape:null,themeKey:"royal",colors:{main:"#8a5312",light:"#fff0b8",dark:"#2a1606",glow:"#ffd76a"},flavor:"honeyed gold",texture:{finish:"gilded",gloss:0.85,chew:0,grain:0.35}},
{id:"gold-theme-ruby",category:"theme",name:"Ruby Velvet",desc:"Deep ruby wood and rose lantern light. Coin Shop only.",gold:60,shape:null,themeKey:"ruby",colors:{main:"#7a1230",light:"#ffb3c4",dark:"#2a0512",glow:"#ff7f9e"},flavor:"blood orange",texture:{finish:"velvet",gloss:0.6,chew:0,grain:0.25}},
{id:"gold-theme-emerald",category:"theme",name:"Emerald Crown",desc:"Jade wood and mint lantern light. Coin Shop only.",gold:60,shape:null,themeKey:"emerald",colors:{main:"#0f5a44",light:"#b6ffe0",dark:"#04241b",glow:"#7bffc8"},flavor:"apple mint",texture:{finish:"jade",gloss:0.7,chew:0,grain:0.25}},
{id:"gold-dot-molten",category:"dot",name:"Molten Gold",desc:"Liquid gold goo with a mirror shine. Coin Shop only.",gold:30,shape:null,colors:{main:"#ffc233",light:"#fff6c9",dark:"#8a4b05",glow:"#ffe680"},flavor:"caramel gold",texture:{finish:"metallic",gloss:1,chew:0.85,grain:0.12}},
{id:"gold-dot-rainbow-prism",category:"dot",name:"Prism Rainbow",desc:"A rare rainbow goo that shifts through every colour. Coin Shop only.",gold:45,shape:null,colors:{main:"#ff5fa2",light:"#fff27a",dark:"#7b3ff2",glow:"#7ff5ff"},flavor:"rainbow sherbet",texture:{finish:"shimmer",gloss:1,chew:0.9,grain:0.15}},
{id:"gold-dot-ghost-diamond",category:"dot",name:"Diamond Ghost",desc:"A clear, glittering phantom goo. Coin Shop only.",gold:45,shape:null,colors:{main:"#dff4ff",light:"#ffffff",dark:"#6f8fb8",glow:"#bfe9ff"},flavor:"iced white grape",texture:{finish:"translucent",gloss:0.98,chew:0.7,grain:0.05}},
{id:"gold-sweeper-diamond",category:"sweeper",name:"Diamond Rope",desc:"A frozen rope of sugar ice that glints as it sweeps. Coin Shop only.",gold:40,shape:"rope",colors:{main:"#bfe4ff",light:"#ffffff",dark:"#4f78a8",glow:"#e8f8ff"},flavor:"peppermint ice",texture:{finish:"icy",gloss:0.95,chew:0.5,grain:0.2}},
{id:"gold-coin-crown",category:"coin",name:"Jewel Crown",desc:"A gold crown coin set with sugar jewels. Coin Shop only.",gold:35,shape:"sprinkles",colors:{main:"#ffd24a",light:"#fffbe0",dark:"#9a5a00",glow:"#ffe680"},flavor:"salted honey",texture:{finish:"frosted",gloss:0.85,chew:0.35,grain:0.9}},
{id:"gold-coin-ruby",category:"coin",name:"Ruby Heart",desc:"A deep red ruby cherry with a hard glaze. Coin Shop only.",gold:35,shape:"cherry",colors:{main:"#e0143c",light:"#ffd0da",dark:"#6e0620",glow:"#ff5c7a"},flavor:"blood cherry",texture:{finish:"glossy",gloss:1,chew:0.55,grain:0}},
{id:"gold-trail-stardust",category:"trail",name:"Galaxy Stardust",desc:"Violet and cyan stars that trail behind the dot. Coin Shop only.",gold:35,shape:"sparkle",colors:{main:"#b78bff",light:"#ffffff",dark:"#4a1fa8",glow:"#7df9ff"},flavor:"cosmic berry",texture:{finish:"glitter",gloss:1,chew:0,grain:0.92}},
{id:"gold-trail-aurora",category:"trail",name:"Aurora Bubbles",desc:"Green-blue bubbles that float and glow. Coin Shop only.",gold:40,shape:"bubbles",colors:{main:"#6fffd2",light:"#f0fffb",dark:"#0f7a68",glow:"#9dffb0"},flavor:"lime soda",texture:{finish:"soapy",gloss:0.92,chew:0.2,grain:0.1}},
{id:"gold-jar-gilded",category:"jar",name:"Gilded Tray",desc:"A warm gilded coin tray with a gold rim and a gold-lined floor. Coin Shop only.",gold:50,shape:null,jarKey:"gilded",colors:{main:"#ffd76a",light:"#fff6d8",dark:"#8f5a16",glow:"#ffe89e"},flavor:"honey gold",texture:{finish:"gilded",gloss:0.85,chew:0,grain:0.3}},
{id:"gold-jar-obsidian",category:"jar",name:"Obsidian Tray",desc:"A smoked black coin tray with dark bronze trim and a deep black floor. Coin Shop only.",gold:50,shape:null,jarKey:"obsidian",colors:{main:"#2a2430",light:"#8c7a9c",dark:"#0c0812",glow:"#ffe89e"},flavor:"blackcurrant",texture:{finish:"smoked",gloss:0.9,chew:0,grain:0.15}}],GOLD_BY_ID=new Map(PREMIUM_ITEMS.map((item)=>[item.id,item])),TABS=[{cat:"theme",label:"Themes"},{cat:"dot",label:"Dots"},{cat:"coin",label:"Coins"},{cat:"sweeper",label:"Sweepers"},{cat:"trail",label:"Trails"},{cat:"jar",label:"Trays"}],CHIP={theme:"Theme",dot:"Dot",sweeper:"Sweeper",coin:"Coin",trail:"Trail",jar:"Tray"},SLOTS=["dot","sweeper","coin","theme","trail","jar"];
function getGoldItem(id){return typeof id==="string"&&GOLD_BY_ID.has(id)?GOLD_BY_ID.get(id):null}
var GOLD_PACKS=[{id:"gold-pack-100",name:"Pouch",gold:100,bonus:0,bonusText:"",price:"$0.99"},
{id:"gold-pack-300",name:"Bucket",gold:300,bonus:0,bonusText:"",price:"$2.99"},
{id:"gold-pack-800",name:"Chest",gold:800,bonus:0,bonusText:"",price:"$7.99"}],packs=GOLD_PACKS.slice();
function packTotal(pack){if(!pack)return 0;
return Math.max(0,Math.floor(Number(pack.gold)||0))+Math.max(0,Math.floor(Number(pack.bonus)||0))}
function workerUrl(){try{let raw=window.GREED_BOARD_URL;
return typeof raw==="string"?raw.trim().replace(/\/+$/,""):""}catch(err){return""}}
function paymentsReady(){return!!workerUrl()}
function priceText(priceCents,currency){let cents=Math.max(0,Math.floor(Number(priceCents)||0)),cur=String(currency||"USD").toUpperCase();
return(cur==="USD"?"$":cur==="EUR"?"€":cur==="GBP"?"£":cur+" ")+(cents/100).toFixed(2)}async function refreshPacksFromWorker(){if(!paymentsReady())return;
try{let res=await goldPacks();
if(res&&res.ok===!0&&Array.isArray(res.packs)&&res.packs.length)packs=res.packs.map((p)=>({id:p.packId,name:p.label&&!/gold|gumm/i.test(p.label)?p.label:"Gold Pack",gold:Math.max(0,Math.floor(Number(p.gold)||0)),bonus:0,bonusText:"",price:priceText(p.priceCents,p.currency)})),renderPacks()}catch(err){}}
var memory=new Map;
function readRaw(key){if(memory.has(key))return memory.get(key);
try{let value=localStorage.getItem(key);
return value==null?null:String(value)}catch(err){return null}}
function writeRaw(key,value){let text=String(value);
try{if(localStorage.setItem(key,text),localStorage.getItem(key)===text){memory.delete(key);
return}}catch(err){}memory.set(key,text)}
function getGold(){let raw=readRaw(KEY_GOLD);
if(raw==null)return 0;
let s=String(raw).trim();
if(!s)return 0;
let n=Number(s);
if(!Number.isFinite(n))return 0;
return Math.min(GOLD_MAX,Math.max(0,Math.floor(n)))}
function saveGold(value){let clean=Math.min(GOLD_MAX,Math.max(0,Math.floor(Number(value)||0)));
return writeRaw(KEY_GOLD,String(clean)),clean}
function addGold(n){let amount=Math.floor(Number(n));
if(!Number.isFinite(amount)||amount<=0)return getGold();
return saveGold(getGold()+amount)}
function getGoldOwned(){let raw=readRaw(KEY_GOLD_OWNED);
if(!raw)return[];
let data;
try{data=JSON.parse(raw)}catch(err){return[]}
if(!Array.isArray(data))return[];
let out=[],seen=new Set;
for(let value of data){if(typeof value!=="string"||!GOLD_BY_ID.has(value)||seen.has(value))continue;
if(seen.add(value),out.push(value),out.length>=500)break}return out}
function saveGoldOwned(list){writeRaw(KEY_GOLD_OWNED,JSON.stringify(list.slice(0,500)))}
function ownsGold(id){return GOLD_BY_ID.has(id)&&getGoldOwned().includes(id)}
function buyGoldItem(id){let item=getGoldItem(id);
if(!item)return{ok:!1,reason:"unknown"};
if(ownsGold(id))return{ok:!1,reason:"owned"};
let balance=getGold();
if(balance<item.gold)return{ok:!1,reason:"insufficient",need:item.gold-balance};
saveGold(balance-item.gold);
let list=getGoldOwned();
return list.push(id),saveGoldOwned(list),{ok:!0,item,gold:getGold()}}async function redeemGoldPurchase(packId,receipt){let id=String(packId==null?"":packId).trim(),pack=packs.find((p)=>p.id===id)||GOLD_PACKS.find((p)=>p.id===id);
if(!pack)return{ok:!1,reason:"unknown-pack",gold:0};
if(!workerUrl())return{ok:!1,reason:"not_open",gold:0};
let rec=String(receipt==null?"":receipt).trim();
if(!rec)return{ok:!1,reason:"no-receipt",gold:0};
let res=null;
try{res=await goldRedeem(pack.id,rec)}catch(err){res=null}
if(!res||res.offline)return{ok:!1,reason:"offline",gold:0};
if(res.ok!==!0)return{ok:!1,reason:"rejected",gold:0};
if(res.duplicate===!0)return{ok:!1,reason:"used",gold:0};
let paid=Math.max(0,Math.floor(Number(res.gold)||0)),credit=paid>0?paid:packTotal(pack);
return addGold(credit),{ok:!0,gold:credit,balance:getGold()}}
var DEV_GOLD=(()=>{try{return new URLSearchParams(location.search).get("dev")==="gold"}catch(err){return!1}})();
function readEquippedRaw(){let raw=readRaw(KEY_EQUIPPED);
if(!raw)return{};
try{let data=JSON.parse(raw);
return data&&typeof data==="object"&&!Array.isArray(data)?data:{}}catch(err){return{}}}
function writeEquippedRaw(eq){writeRaw(KEY_EQUIPPED,JSON.stringify(eq))}
function goldEquipped(){let eq=readEquippedRaw(),own=new Set(getGoldOwned()),out={};
for(let slot of SLOTS){let id=typeof eq[slot]==="string"?eq[slot]:"",item=getGoldItem(id);
if(item&&item.category===slot&&own.has(id))out[slot]=id}return out}
function equippedLook(){let eq={};
try{Object.assign(eq,getEquipped()||{})}catch(err){}return Object.assign(eq,goldEquipped()),eq}
function equipGoldItem(id){let item=getGoldItem(id);
if(!item)return{ok:!1,reason:"unknown"};
if(!ownsGold(id))return{ok:!1,reason:"not-owned"};
let eq=readEquippedRaw();
return eq[item.category]=id,writeEquippedRaw(eq),applyLook(),syncGoldSnapshot(),{ok:!0,equipped:eq,item}}
var goldSnapshot={};
function syncGoldSnapshot(){goldSnapshot=goldEquipped()}
function applyDomLook(eq){let root=document.documentElement;
if(!root)return;
let theme=getGoldItem(eq.theme);
if(theme&&theme.themeKey)root.setAttribute("data-gold-theme",theme.themeKey);
else root.removeAttribute("data-gold-theme");
let jar=getGoldItem(eq.jar);
if(jar&&jar.jarKey)root.setAttribute("data-gold-jar",jar.jarKey);
else root.removeAttribute("data-gold-jar");
paintMenuJar()}
function applyLook(){let eq=equippedLook();
return applyEquipped(eq),applyDomLook(eq),eq}
var lookupInstalled=!1;
function installGoldLookup(){if(lookupInstalled)return;
lookupInstalled=!0;
try{if(getItem(PREMIUM_ITEMS[0].id))return;
let has=Map.prototype.has,get=Map.prototype.get;
Map.prototype.has=function(key){if(typeof key==="string"&&key.startsWith("gold-")&&has.call(GOLD_BY_ID,key))return!0;
return has.call(this,key)},Map.prototype.get=function(key){if(typeof key==="string"&&key.startsWith("gold-")&&has.call(GOLD_BY_ID,key))return get.call(GOLD_BY_ID,key);
return get.call(this,key)}}catch(err){}}
var TRAY_THEMES={"theme-candy":["#6b3f1d","#55301a","#2f180b","#1f0d05","#b98046","#ffd28a",0.42,"#4e2c15","#28140a","#ffd08c","brass","wood"],"theme-bubblegum":["#66321f","#512619","#2c130c","#1d0a07","#c28070","#ffb3c2",0.36,"#4a2418","#27100c","#ffa6c2","roseBrass","wood"],"theme-mint":["#5c4326","#49341d","#281a0c","#1a1107","#c2a878","#b8f0dc",0.34,"#3d3320","#1f170c","#a8f2d6","gold","wood"],"theme-sunset":["#70401c","#5c2f14","#331608","#200c04","#d99a58","#ffa860",0.44,"#52301a","#2a1408","#ffb26c","copper","wood"],"theme-midnight":["#3a2a2a","#2c1e20","#150e10","#0c0708","#8c7c8c","#a8b2ff",0.34,"#2c2026","#150e13","#b4b8ff","darkBronze","wood"],"gold-theme-royal":["#7d5018","#5c3810","#2a1806","#190c03","#ffd98a","#ffe08a",0.44,"#6e4514","#2c1806","#ffe3a0","royalGold","gilded"],"gold-theme-ruby":["#6e1422","#490c17","#1e0509","#100204","#e0707e","#ff7a86",0.4,"#5c1424","#22060b","#ff8f9c","roseBrass","ruby"],"gold-theme-emerald":["#156048","#0d4233","#051e17","#020f0b","#84e6c0","#92f2c8",0.4,"#13523f","#06201a","#92f6cc","darkBronze","jade"]},TRAY_METALS={brass:["#fff4c4","#f0c862","#bb8434","#6b4316","#382006"],copper:["#ffe0c2","#ee9a5e","#bc6129","#74300f","#371606"],gold:["#fff8cf","#ffdc6a","#e8a622","#8f530b","#4c2a04"],licorice:["#9674aa","#5c3c6c","#33203c","#1b0f22","#0c0611"],royalGold:["#fffbe2","#ffe27a","#eeb32a","#9a5d0a","#4f2c03"],roseBrass:["#ffe6d8","#f2ab90","#c06f58","#74382a","#3a1912"],darkBronze:["#f8d69c","#c08b4c","#7a5128","#3d2610","#1a0e05"]};
function trayRgb(v){if(Array.isArray(v))return v.slice();
let m=/^#([0-9a-f]{6})$/i.exec(String(v||"").trim());
if(!m)return[128,128,128];
let n=parseInt(m[1],16);
return[n>>16&255,n>>8&255,n&255]}
function trayMix(a,b,t){return[0,1,2].map((i)=>Math.round(a[i]+(b[i]-a[i])*t))}
function trayDesat(c,amt,k){let l=0.3*c[0]+0.59*c[1]+0.11*c[2];
return trayMix(c,[l,l,l],amt).map((v)=>Math.min(255,Math.round(v*k)))}
function trayRgba(a,al){return"rgba("+a[0]+","+a[1]+","+a[2]+","+Math.max(0,Math.min(1,al)).toFixed(3)+")"}
function trayPalette(themeKey,finish){let t=TRAY_THEMES[themeKey]||TRAY_THEMES["theme-candy"],p={woodTop:trayRgb(t[0]),woodMid:trayRgb(t[1]),woodBot:trayRgb(t[2]),grainDark:trayRgb(t[3]),grainLight:trayRgb(t[4]),lamp:trayRgb(t[5]),lampA:t[6],innerTop:trayRgb(t[7]),innerBot:trayRgb(t[8]),glow:trayRgb(t[9]),surface:t[11]||"wood",metal:null},metal=t[10]||"brass";
if(finish==="gilded")p.surface="gilded",metal="royalGold",p.innerTop=trayMix(p.innerTop,trayRgb("#6e4514"),0.62),p.innerBot=trayMix(p.innerBot,trayRgb("#2c1806"),0.68),p.lamp=trayMix(p.lamp,trayRgb("#ffe08a"),0.55),p.lampA=Math.max(p.lampA,0.44),p.glow=trayMix(p.glow,trayRgb("#ffe3a0"),0.5);
else if(finish==="obsidian")p.surface="obsidian",metal="licorice",p.innerTop=trayMix(p.innerTop,trayRgb("#241c2e"),0.74),p.innerBot=trayMix(p.innerBot,trayRgb("#0a0710"),0.8),p.woodTop=trayMix(p.woodTop,[0,0,0],0.45),p.woodMid=trayMix(p.woodMid,[0,0,0],0.5),p.woodBot=trayMix(p.woodBot,[0,0,0],0.55),p.grainLight=trayMix(p.grainLight,trayRgb("#9d8bb8"),0.45),p.grainDark=trayMix(p.grainDark,[0,0,0],0.4),p.lamp=trayMix(p.lamp,trayRgb("#b9a6e0"),0.5),p.glow=trayMix(p.glow,trayRgb("#cdb8ff"),0.45);
let m=TRAY_METALS[metal]||TRAY_METALS.brass;
return p.metal={hi:trayRgb(m[0]),l:trayRgb(m[1]),m:trayRgb(m[2]),d:trayRgb(m[3])},p}
function paintTrayLocal(ctx,opt){let o=opt||{},TAU=Math.PI*2,cx=Number(o.cx)||0,cy=Number(o.cy)||0,R=Math.max(8,Number(o.r)||60),sc=R/109.5,p=trayPalette(o.theme||"theme-candy",o.finish||""),ring=(r,w,style,a0,a1)=>{ctx.strokeStyle=style,ctx.lineWidth=w,ctx.beginPath(),ctx.arc(cx,cy,r*sc,a0==null?0:a0,a1==null?TAU:a1),ctx.stroke()};
if(o.shadow!==!1){let sg=ctx.createRadialGradient(cx+R*0.085,cy+R*0.105,R*0.55,cx+R*0.085,cy+R*0.105,R*1.09);
sg.addColorStop(0,"rgba(10,5,2,0.52)"),sg.addColorStop(0.62,"rgba(10,5,2,0.4)"),sg.addColorStop(0.84,"rgba(10,5,2,0.2)"),sg.addColorStop(1,"rgba(10,5,2,0)"),ctx.fillStyle=sg,ctx.beginPath(),ctx.arc(cx+R*0.085,cy+R*0.105,R*1.07,0,TAU),ctx.fill()}ctx.save(),ctx.beginPath(),ctx.arc(cx,cy,100.2*sc,0,TAU),ctx.clip();
let f=trayDesat(p.innerTop,0.56,0.7),s=trayDesat(p.innerBot,0.56,0.62),fl=ctx.createLinearGradient(cx-64*sc,cy-76*sc,cx+60*sc,cy+94*sc);
fl.addColorStop(0,trayRgba(trayMix(f,p.lamp,0.1+0.08*p.lampA/0.42),1)),fl.addColorStop(0.36,trayRgba(f,1)),fl.addColorStop(0.74,trayRgba(s,1)),fl.addColorStop(1,trayRgba(trayMix(s,[0,0,0],0.3),1)),ctx.fillStyle=fl,ctx.fillRect(cx-102*sc,cy-102*sc,204*sc,204*sc);
let vg=ctx.createRadialGradient(cx-10*sc,cy-12*sc,60*sc,cx,cy,100.4*sc);
vg.addColorStop(0,"rgba(6,3,2,0)"),vg.addColorStop(0.64,"rgba(6,3,2,0.10)"),vg.addColorStop(0.84,"rgba(5,3,1,0.26)"),vg.addColorStop(0.95,"rgba(4,2,1,0.44)"),vg.addColorStop(1,"rgba(3,2,1,0.62)"),ctx.fillStyle=vg,ctx.beginPath(),ctx.arc(cx,cy,100.4*sc,0,TAU),ctx.fill(),ctx.restore();
let w1=trayMix(p.woodTop,p.grainLight,0.55),w2=trayMix(p.woodMid,p.woodTop,0.62),w3=trayMix(p.woodMid,p.woodBot,0.16),w4=trayMix(p.woodBot,p.grainDark,0.25),warm=trayMix([255,248,236],p.lamp,0.32),small=!!o.menu,preview=small&&R<75,rimR=small?preview?104.2:104.6:103.8,woodW=(small?preview?15:9.6:5.6)*sc,inlayW=small?preview?Math.max(2.1,4*sc):Math.max(1.5,2.9*sc):Math.max(0.85,1.5*sc),edgeR=small?preview?112:109.35:107.06;
if(ring(99.6,3.2*sc,trayRgba(trayMix(w4,[0,0,0],0.22),1)),ring(rimR,woodW,trayRgba(trayMix(w2,w3,small?0.28:0.5),1)),small)ring(edgeR-0.4,1.2*sc,trayRgba(trayMix(w4,w2,0.3),0.9));
if(small)ring(rimR,inlayW+1.6*sc,"rgba(6,3,2,0.6)");
if(ring(rimR,inlayW,trayRgba(p.metal.m,1)),ring(rimR-inlayW/sc/2-0.12,Math.max(0.4,0.42*sc),"rgba(6,3,2,0.55)"),ring(rimR+inlayW/sc/2+0.12,Math.max(0.4,0.42*sc),"rgba(6,3,2,0.55)"),ring(rimR,small?0.8*sc:0.72*sc,trayRgba(p.metal.hi,small?0.95:0.9),-2.72,-1.38),ring(edgeR-1.05,1.35*sc,trayRgba(warm,small?0.85:0.6),-2.95,-1.25),small)ring(edgeR-2.2,1*sc,"rgba(6,3,2,0.34)",0.35,1.4);
if(ring(edgeR,0.85*sc,trayRgba(trayMix(p.woodBot,p.grainDark,0.35),0.72)),o.coins!==!1){let cr=Math.max(4,12.5*sc)*(small?preview?1.42:1.28:1),coins=small?[[-30,16,0.94],[22,24,1.02],[27,-13,0.9],[-6,-33,0.84],[-42,44,0.8],[44,2,0.74],[-46,-12,0.7]]:[[-30,16,0.94],[22,24,1.02],[27,-13,0.9],[-6,-33,0.84]];
for(let[dx,dy,k]of coins){let x=cx+dx*sc,y=cy+dy*sc,r=cr*k,g=ctx.createRadialGradient(x-r*0.36,y-r*0.4,r*0.12,x,y,r*1.02);
g.addColorStop(0,"#fff8cf"),g.addColorStop(0.42,"#ffd257"),g.addColorStop(0.84,"#e09a1e"),g.addColorStop(1,"#9a6414"),ctx.fillStyle=g,ctx.beginPath(),ctx.arc(x,y,r,0,TAU),ctx.fill(),ctx.strokeStyle="rgba(120,72,10,0.82)",ctx.lineWidth=Math.max(0.8,r*0.1),ctx.beginPath(),ctx.arc(x,y,r*0.94,0,TAU),ctx.stroke()}}
if(o.dot!==!1){let r=Math.max(5,15*sc)*(small?preview?1.38:1.32:1),g=ctx.createRadialGradient(cx-r*0.34,cy-r*0.4,r*0.12,cx,cy,r*1.02);
g.addColorStop(0,"#e8ffc4"),g.addColorStop(0.36,"#a6ff4c"),g.addColorStop(0.78,"#64c822"),g.addColorStop(1,"#2d7a0c"),ctx.fillStyle=g,ctx.beginPath(),ctx.arc(cx,cy,r,0,TAU),ctx.fill(),ctx.fillStyle="rgba(34,16,10,0.96)",ctx.beginPath(),ctx.ellipse(cx-r*0.34,cy-r*0.04,r*0.2,r*0.28,0,0,TAU),ctx.fill(),ctx.beginPath(),ctx.ellipse(cx+r*0.34,cy-r*0.04,r*0.2,r*0.28,0,0,TAU),ctx.fill(),ctx.strokeStyle="rgba(34,16,10,0.9)",ctx.lineWidth=Math.max(0.7,r*0.1),ctx.lineCap="round",ctx.beginPath(),ctx.arc(cx,cy+r*0.14,r*0.28,0.3,Math.PI-0.3),ctx.stroke()}}
function trayEquippedRaw(){let raw=readRaw(KEY_EQUIPPED);
if(!raw)return{};
try{let data=JSON.parse(raw);
return data&&typeof data==="object"&&!Array.isArray(data)?data:{}}catch(err){return{}}}
function menuThemeKey(){let root=document.documentElement,eq=trayEquippedRaw();
if(typeof eq.theme==="string"&&TRAY_THEMES[eq.theme])return eq.theme;
let gold=root&&root.getAttribute("data-gold-theme")||"";
if(gold){let key=gold.indexOf("gold-theme-")===0?gold.slice(10):gold;
if(TRAY_THEMES["gold-theme-"+key])return"gold-theme-"+key}return"theme-candy"}
function menuFinishKey(){let root=document.documentElement,eq=trayEquippedRaw(),raw=root&&root.getAttribute("data-gold-jar")||(typeof eq.jar==="string"?eq.jar:"");
if(raw==="gilded"||raw==="gold-jar-gilded")return"gilded";
if(raw==="obsidian"||raw==="gold-jar-obsidian")return"obsidian";
return""}
function paintMenuJar(){if(window.GREED_MENU_ART==="tray-v1"&&typeof window.GREED_PAINT_MENU_JAR==="function")try{window.GREED_PAINT_MENU_JAR();
return}catch(err){}let canvas=document.getElementById("menu-jar-canvas");
if(!canvas||typeof canvas.getContext!=="function")return;
let ctx=canvas.getContext("2d");
if(!ctx)return;
let W=236,H=210,dpr=Math.max(1,Math.min(3,Math.round((window.devicePixelRatio||1)*2)/2)),cw=Math.round(W*dpr),ch=Math.round(H*dpr);
if(canvas.width!==cw||canvas.height!==ch)canvas.width=cw,canvas.height=ch;
let small=(window.innerHeight||0)<=700;
canvas.style.width=(small?178:236)+"px",canvas.style.height=(small?158:210)+"px",ctx.setTransform(dpr,0,0,dpr,0,0),ctx.clearRect(0,0,W,H),paintTrayLocal(ctx,{cx:118,cy:105,r:104.5,theme:menuThemeKey(),finish:menuFinishKey(),shadow:!1,coins:!0,dot:!0,menu:!0})}
var tab="theme",openedFrom="menu";
function safeGold(){try{return getGold()}catch(err){return 0}}
function setMsg(text,tone){if(!el.coinShopMsg)return;
el.coinShopMsg.textContent=text,el.coinShopMsg.className="shop-msg coin-msg"+(tone?" is-"+tone:"")}
function goldIcon(){let icon=document.createElement("span");
return icon.className="gold-icon",icon.setAttribute("aria-hidden","true"),icon}
function sparkle(ctx,x,y,r,color){ctx.fillStyle=color,ctx.beginPath(),ctx.moveTo(x,y-r),ctx.quadraticCurveTo(x+r*0.24,y-r*0.24,x+r,y),ctx.quadraticCurveTo(x+r*0.24,y+r*0.24,x,y+r),ctx.quadraticCurveTo(x-r*0.24,y+r*0.24,x-r,y),ctx.quadraticCurveTo(x-r*0.24,y-r*0.24,x,y-r),ctx.fill()}
function drawTrayPreview(canvas,item){let ctx=canvas.getContext?canvas.getContext("2d"):null;
if(!ctx)return;
if(canvas.width!==160||canvas.height!==128)canvas.width=160,canvas.height=128;
canvas.classList.add("tray-preview-canvas"),ctx.setTransform(1,0,0,1,0,0),ctx.clearRect(0,0,160,128);
let finish=item.jarKey==="obsidian"?"obsidian":"gilded",look=typeof window.GREED_MENU_LOOK==="function"?window.GREED_MENU_LOOK():null,theme=look&&look.theme||menuThemeKey();
if(window.GREED_MENU_ART==="tray-v1"&&typeof window.GREED_DRAW_TRAY==="function")try{window.GREED_DRAW_TRAY(ctx,{cx:80,cy:64,r:60,theme,finish,shadow:!1,coins:!0,dot:!0,menu:!0});
return}catch(err){}paintTrayLocal(ctx,{cx:80,cy:64,r:60,theme,finish,shadow:!1,coins:!0,dot:!0,menu:!0})}
function paintPreview(canvas,item){if(item.category==="jar")drawTrayPreview(canvas,item);
else drawPreview(canvas,item);
let ctx=canvas.getContext?canvas.getContext("2d"):null;
if(!ctx)return;
ctx.save();
let glow=item.colors&&item.colors.glow||"#ffe680";
sparkle(ctx,128,26,8,glow),sparkle(ctx,145,43,4.5,"#fffbe0"),sparkle(ctx,113,17,4,"#fffbe0"),ctx.restore()}
function buildPack(pack){let total=packTotal(pack),row=document.createElement("div");
row.className="coin-pack"+(pack.bonus>0?" coin-pack--bonus":""),row.setAttribute("data-pack",pack.id);
let info=document.createElement("div");
info.className="coin-pack-info";
let name=document.createElement("span");
name.className="coin-pack-name",name.textContent=pack.name;
let amount=document.createElement("span");
amount.className="coin-pack-amount",amount.append(goldIcon(),document.createTextNode(fmt(total)+" Gold Gummies"));
let bonus=document.createElement("span");
if(bonus.className="coin-pack-bonus"+(pack.bonus>0?" coin-pack-bonus--hot":""),pack.bonus>0)bonus.textContent=fmt(pack.gold)+" + "+fmt(pack.bonus)+" bonus";
else bonus.textContent=pack.bonusText!=null?pack.bonusText:"";
bonus.hidden=bonus.textContent==="",info.append(name,amount,bonus);
let side=document.createElement("div");
side.className="coin-pack-side";
let price=document.createElement("span");
price.className="coin-pack-price",price.textContent=pack.price;
let btn=document.createElement("button");
if(btn.type="button",btn.className="coin-buy-pack",btn.setAttribute("data-pack-buy",pack.id),paymentsReady())btn.textContent="Buy",btn.setAttribute("aria-label","Buy "+pack.name+" for "+pack.price),btn.addEventListener("click",()=>{startPackPurchase(pack)}),btn.disabled=!1;
else btn.disabled=!0,btn.textContent="Payments open soon",btn.setAttribute("aria-label","Payments open soon");
return side.append(price,btn),row.append(info,side),row}async function startPackPurchase(pack){if(!paymentsReady()){setMsg("Payments open soon. No gold can be bought yet.","error");
return}let res=null;
try{res=await goldCheckout(pack.id)}catch(err){res=null}
if(res&&res.ok===!0&&typeof res.url==="string"&&res.url){writeRaw(KEY_GOLD_PENDING,pack.id),setMsg("Opening checkout...","ok");
try{window.location.href=res.url;
return}catch(err){}}setMsg("Payments open soon. No gold was bought yet.","error")}
function receiptFromAddress(){try{let q=new URLSearchParams(location.search),receipt=(q.get("receipt")||q.get("session_id")||q.get("sessionId")||"").trim();
if(!receipt.startsWith("cs_"))return null;
let pack=(q.get("pack")||q.get("packId")||readRaw(KEY_GOLD_PENDING)||"").trim(),keys=["gold","pack","packId","receipt","session_id","sessionId"],url=new URL(location.href);
for(let key of keys)url.searchParams.delete(key);
return history.replaceState(null,"",url.pathname+(url.search||"")+url.hash),{pack,receipt}}catch(err){return null}}async function redeemFromAddress(){let hit=receiptFromAddress();
if(!hit)return;
let tries=[];
for(let id of[hit.pack,...packs.map((p)=>p.id)])if(id&&!tries.includes(id))tries.push(id);
let res=null;
for(let id of tries){if(res=await redeemGoldPurchase(id,hit.receipt),res&&(res.ok||res.reason==="used"))break;
if(res&&(res.reason==="offline"||res.reason==="not_open"))break}
if(res&&res.ok)writeRaw(KEY_GOLD_PENDING,""),setMsg("Added "+fmt(res.gold)+" Gold Gummies.","ok"),showToast("Added "+fmt(res.gold)+" Gold Gummies.",3200);
else showToast(res&&res.reason==="used"?"That payment was already added.":"Could not check that payment. No gold was added.",3200);
renderCoinShop()}
function renderPacks(){let host=el.coinShopPacks;
if(!host)return;
host.textContent="";
for(let pack of packs)host.append(buildPack(pack));
let note=el.coinShopNote;
if(note)note.textContent=paymentsReady()?"Gold is added only after the payment worker checks the receipt.":"Payments are not open yet. You can see the packs, but no gold can be bought right now."}
function renderDev(){let host=el.coinShopDev;
if(!host)return;
if(host.textContent="",host.hidden=!DEV_GOLD,!DEV_GOLD)return;
let label=document.createElement("span");
label.className="coin-dev-label",label.textContent="Dev only (?dev=gold). Not shown in normal play.",host.append(label);
for(let amount of[100,300,800]){let btn=document.createElement("button");
btn.type="button",btn.className="coin-dev-btn",btn.textContent="+"+amount+" gold",btn.addEventListener("click",()=>{addGold(amount),setMsg("Dev gold added: +"+fmt(amount)+".","ok"),renderCoinShop()}),host.append(btn)}}
function renderTabs(){if(!el.coinShopTabs)return;
el.coinShopTabs.textContent="";
for(let t of TABS){let b=document.createElement("button");
b.type="button",b.className="shop-tab coin-tab"+(t.cat===tab?" is-active":""),b.setAttribute("data-cat",t.cat),b.setAttribute("role","tab"),b.setAttribute("aria-selected",t.cat===tab?"true":"false"),b.textContent=t.label,el.coinShopTabs.append(b)}}
function buildItemCard(item,eq,owned){let current=eq[item.category]===item.id,card=document.createElement("article");
card.className="shop-card coin-card"+(current?" is-equipped":owned?" is-owned":" is-sale"),card.setAttribute("data-id",item.id),card.setAttribute("data-category",item.category);
let preview=document.createElement("div");
preview.className="shop-preview";
let canvas=document.createElement("canvas");
canvas.className="preview-canvas",canvas.width=128,canvas.height=128,canvas.setAttribute("aria-hidden","true");
let chip=document.createElement("span");
chip.className="shop-cat",chip.textContent=CHIP[item.category]||item.category,preview.append(canvas,chip);
let info=document.createElement("div");
info.className="shop-item";
let name=document.createElement("h3");
name.className="shop-name",name.textContent=item.name;
let desc=document.createElement("p");
desc.className="shop-desc",desc.textContent=item.desc||"",info.append(name,desc);
let price=document.createElement("p");
price.className="shop-price coin-price"+(owned?" coin-price--owned":""),price.append(goldIcon(),document.createTextNode(fmt(item.gold)+" gold"+(owned?" · Owned":""))),card.append(preview,info,price);
let actions=document.createElement("div");
if(actions.className="shop-actions",current){let badge=document.createElement("span");
badge.className="shop-state shop-equipped-badge",badge.textContent="Equipped",actions.append(badge)}else if(owned){let btn=document.createElement("button");
btn.type="button",btn.className="btn shop-equip coin-equip-btn",btn.setAttribute("data-action","equip"),btn.textContent="Equip",actions.append(btn)}else{let btn=document.createElement("button");
btn.type="button",btn.className="btn shop-buy coin-buy-btn",btn.setAttribute("data-action","buy"),btn.textContent="Buy",btn.setAttribute("aria-label","Buy "+item.name+" for "+fmt(item.gold)+" gold"),actions.append(btn)}return card.append(actions),paintPreview(canvas,item),card}
function renderCoinShop(){if(el.coinShopGold)el.coinShopGold.textContent=fmt(safeGold());
if(renderPacks(),renderDev(),renderTabs(),!el.coinShopGrid)return;
let eq=equippedLook(),own=new Set(getGoldOwned());
el.coinShopGrid.textContent="";
let items=PREMIUM_ITEMS.filter((item)=>item.category===tab);
for(let item of items)el.coinShopGrid.append(buildItemCard(item,eq,own.has(item.id)))}
function openCoinShop(from){let now=screenName();
if(openedFrom=from||(now==="end"?"end":"menu"),!TABS.some((t)=>t.cat===tab))tab=TABS[0].cat;
setMsg("Gold Gummies buy premium looks only. Earned gummies stay separate.",""),renderCoinShop(),showScreen("coinshop")}
function closeCoinShop(){showScreen(openedFrom==="end"?"end":"menu")}
function handleBuy(item){let res=buyGoldItem(item.id);
if(res.ok){setMsg("Bought "+item.name+". Tap Equip to wear it now.","ok"),showToast("Bought "+item.name+"!"),renderCoinShop();
return}
if(res.reason==="insufficient"){setMsg("Not enough Gold Gummies. You need "+fmt(res.need)+" more.","error"),showToast("Not enough Gold Gummies.");
return}
if(res.reason==="owned"){setMsg("You already own "+item.name+".",""),renderCoinShop();
return}setMsg("Could not buy that.","error")}
function handleEquip(item){if(equipGoldItem(item.id).ok){setMsg(item.name+" equipped.","ok"),showToast(item.name+" equipped!"),renderCoinShop();
return}setMsg("Could not equip that.","error")}
if(el.coinShopBtn)el.coinShopBtn.addEventListener("click",()=>openCoinShop("menu"));
if(el.coinShopBack)el.coinShopBack.addEventListener("click",closeCoinShop);
if(el.coinShopTabs)el.coinShopTabs.addEventListener("click",(e)=>{let btn=e.target&&e.target.closest?e.target.closest("[data-cat]"):null;
if(!btn)return;
let cat=btn.getAttribute("data-cat");
if(cat&&cat!==tab)tab=cat,renderCoinShop()});
if(el.coinShopGrid)el.coinShopGrid.addEventListener("click",(e)=>{let btn=e.target&&e.target.closest?e.target.closest("[data-action]"):null;
if(!btn||btn.disabled)return;
let card=btn.closest("[data-id]"),id=card&&card.getAttribute("data-id"),item=getGoldItem(id);
if(!item)return;
if(btn.getAttribute("data-action")==="buy")handleBuy(item);
else if(btn.getAttribute("data-action")==="equip")handleEquip(item)});
if(el.shopGrid)el.shopGrid.addEventListener("click",(e)=>{let btn=e.target&&e.target.closest?e.target.closest('[data-action="equip"]'):null;
if(btn){let card2=btn.closest("[data-category]"),cat2=card2?card2.getAttribute("data-category"):"";
setTimeout(()=>{let eq2=readEquippedRaw(),changed=!1;
for(let slot of SLOTS){if(slot===cat2)continue;
if(goldSnapshot[slot]&&!getGoldItem(eq2[slot]))eq2[slot]=goldSnapshot[slot],changed=!0}
if(changed)writeEquippedRaw(eq2);
if(applyLook(),syncGoldSnapshot(),screenName()==="coinshop")renderCoinShop()},0);
return}let card=e.target&&e.target.closest?e.target.closest("[data-id]"):null;
if(!card)return;
let id=card.getAttribute("data-id"),cat=card.getAttribute("data-category");
if(!id||!cat||!goldEquipped()[cat])return;
if(!/\bis-(owned|equipped)\b/.test(card.className))return;
let eq=readEquippedRaw();
eq[cat]=id,writeEquippedRaw(eq),applyLook(),syncGoldSnapshot();
try{renderShop()}catch(err){}});
try{window.addEventListener("greed-screen",(e)=>{if(e&&e.detail&&e.detail.name==="menu")paintMenuJar()}),window.addEventListener("storage",(e)=>{if(!e||!e.key||e.key===KEY_EQUIPPED||e.key===KEY_GOLD_OWNED)paintMenuJar()})}catch(err){}
installGoldLookup();
syncGoldSnapshot();
applyLook();
refreshPacksFromWorker();
redeemFromAddress();
try{window.GREED_COIN_SHOP={redeemGoldPurchase,getGold,addGold,getGoldOwned,buyGoldItem,equipGoldItem,getGoldItem,PREMIUM_ITEMS,GOLD_PACKS,packTotal}}catch(err){}export{renderCoinShop,redeemGoldPurchase,packTotal,ownsGold,openCoinShop,goldEquipped,getGoldOwned,getGoldItem,getGold,equippedLook,equipGoldItem,closeCoinShop,buyGoldItem,applyLook,addGold,PREMIUM_ITEMS,GOLD_PACKS};
