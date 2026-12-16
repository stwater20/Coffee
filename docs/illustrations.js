// Orthographic drawings. Progress is controlled by the player, including pause and reduced motion.
const pine='#174b39', ink='#213b30', cream='#fff6df', amber='#db712e', gold='#eeba66', water='#96cbd0'
const silver='url(#steel)', enamel='url(#green)', wood='url(#wood)', glass='url(#glass)', roast='url(#roast)'
const clip=x=>Math.min(1,Math.max(0,x))
const smooth=x=>clip(x)**2*(3-2*clip(x))
const repeat=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('')
const group=(x,y,contents,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle})">${contents}</g>`
const path=(d,fill='none',stroke=ink,w=2.7)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`
const rect=(x,y,w,h,fill,r=4,s=ink)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${s}"/>`
const oval=(x,y,w,h,fill,s=ink)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${fill}" stroke="${s}"/>`
const gradient=(id,colors)=>`<linearGradient id="${id}">${colors.map((c,j)=>`<stop offset="${j/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`
const defs=`<defs>
 ${gradient('steel',['#868e84','#d9d4c0','#fffaee','#a8aa9e','#696e68','#f8ecd1'])}
 ${gradient('wood',['#7e371b','#d47a39','#ad5220','#6e2c11'])}
 ${gradient('green',['#163a31','#29624b','#225441','#0d392b'])}
 ${gradient('glass',['#bed3c9','#fffbeb','#fdf9e8','#d4e0d6'])}
 ${gradient('roast',['#562b18','#9b491d','#783411','#381f16'])}
 </defs>`
const bean=(x,y,angle=0,size=1)=>group(x,y,`<g transform="scale(${size})">${oval(0,0,10,7,wood,'#452912')}${path('M-9 0C-1 -6 2 6 9 0','none','#4f2816',1.8)}</g>`,angle)
const gleam=(x,y,h)=>rect(x,y,5,h,'#fff9e496',2,'none')
const display=(x,y,value)=>group(x,y,rect(-49,-16,98,32,ink,6)+`<text x="0" y="7" font-family="monospace" font-size="19" text-anchor="middle" fill="#f4e1a5" stroke="none">${value}</text>`)
const steam=p=>repeat(3,j=>group(j*23,0,`<path d="M0 0q-12-12 0-24t0-24" fill="none" stroke-width="4" stroke="#bd8754" stroke-dasharray="20 40" stroke-dashoffset="${(j*20-p*120)}"/>`))
const drops=(x,y,h,p,fill,n=7)=>repeat(n,j=>{
 const k=(p*4+j/n)%1
 return oval(x+(j%3-1)*1.5,y+h*k,2.3,3.8,fill,'none')
})
const cup=(x,y,p,scale=1)=>group(x,y,`<g transform="scale(${scale})">${path('M38 -13C78 -31 73 15 36 15','none',ink,12)}${path('M38 -13C78 -31 73 15 36 15','none',cream,6)}
 ${oval(0,33,72,9,'#efe4c8')}${oval(0,31,52,4,'#ccbda0','none')}
 ${path('M-47 -18Q-45 22-21 30Q0 36 21 30Q45 22 47-18Z',cream)}
 ${path('M-39-9Q-35 15-18 24','none','#d5b989',4)}
 ${oval(0,-18,47,9,'#fffdf1')}${oval(0,-17,40,6,'#e7d8b5','none')}
 ${oval(0,-16,40*p,6*p,'#b25a1d','none')}${oval(-2,-16,35*p,4*p,'#e39a39','none')}</g>`)
function weighing(p,mist){
 const fill=mist?1:p
 let a=rect(99,221,242,47,enamel,12)+rect(112,211,216,15,silver,6)+display(220,245,Math.round(fill*18)+' g')+oval(311,245,7,7,gold)
 a+=path('M143 151L155 207Q220 219 285 207L297 151Z',silver)+oval(220,151,77,14,'#523321')
 a+=repeat(18,j=>{
  const k=clip(fill*2.3-j*.083)
  const offset=((j*43)%105)-52
  return k?bean(220+offset*(k+.05),39+(107-Math.floor(j/6)*9)*(k**2),j*63+k*90,.98):''
 })
 a+=path('M144 151Q220 176 296 151L285 207Q220 222 155 207Z',silver)
 if(!mist)return a
 const pump=Math.sin(p*Math.PI)
 a+=group(342,45,rect(-24,39,48,86,glass,12)+rect(-15,26,30,20,pine)+rect(-5,11,10,15,silver)+rect(-20,71,40,44,water,7,'none')+gleam(-15,51,55)+group(0,pump*8,rect(-48,-1,58,14,cream)+rect(-50,0,9,12,gold)))
 return a+repeat(24,j=>{
  const k=clip((p-j*.012)*1.6)
  return k>0&&k<1?oval(292-(44+(j*7)%76)*k,56+(57+j%6*3)*k*k,2,3,'#418f9d','none'):''
 })
}
function grinding(p){
 let a=rect(137,106,165,159,enamel,19)+rect(155,161,129,85,'#102c23',8)+rect(198,148,43,30,silver)+rect(121,252,197,19,silver,7)
 a+=path('M148 38H292L266 109H174Z',glass)
 a+=repeat(22,j=>{
  let x=(j*47)%111-55,y=49+Math.floor(j/6)*15+70*p
  return y<103?bean(220+x*(1-(y-49)/145),y,j*50+p*270,.93):''
 })
 a+=rect(142,29,156,16,wood,7)+rect(162,96,116,16,silver)+rect(124,109,192,53,enamel,11)+oval(277,135,9,9,p>0?gold:cream)
 a+=group(192,135,oval(0,0,31,31,silver)+oval(0,0,23,23,cream)+path('M0-22V-11'),p*360)
 if(p>0&&p<.97)a+=repeat(30,j=>oval(220+Math.sin(j*35+p*54)*12,179+((j/30+5*p)%1)*52,1.7,2,'#703714','none'))
 a+=rect(175,230,90,21,silver)+oval(220,229,45,6,'#442817')
 return a+oval(220,229-6*p,42,3+9*p,wood,'#572813')
}
function handle(x,y,amount=1,angle=0){
 return group(x,y,rect(-51,7,102,43,silver,11)+rect(-61,0,122,18,silver,6)+rect(48,13,46,20,silver)+rect(82,7,123*amount,32,wood,16)+rect(78,6,20,34,gold)+path(`M105 14h${Math.max(0,123*amount-37)}`,'none','#ffbf75',2)+path('M-22 50V63H-11L0 56L11 63H22V50Z',silver),angle)
}
function tamping(p){
 const k=smooth(p*1.55)-smooth((p-.76)*4.15), flat=smooth((p-.46)*4)
 return rect(60,250,319,21,pine,6)+rect(122,234,124,17,silver)+handle(181,177)+oval(181,177,59,9,cream)+oval(181,177-6*(1-flat),53,6+10*(1-flat),'#693217')+
 group(181,97+73*k,path('M-25 0Q-12-29-32-43C-65-93 66-93 32-43Q12-26 25 0Z',wood)+path('M-26-58Q-20-69-5-69','none','#ffbf81',4)+rect(-28,-11,56,15,gold)+rect(-52,1,104,16,silver,6)+oval(0,17,51,5,'#71756f'))
}
function machine(p,locking){
 const k=locking?0:smooth((p-.15)*1.2)
 let a=rect(65,31,310,228,enamel,30)+rect(96,77,247,163,'#102c23',18)+rect(57,239,326,33,enamel,10)+rect(66,231,308,16,silver)+repeat(14,j=>rect(83+20*j,235,9,6,ink,2,'none'))
 a+=rect(157,88,126,34,silver,8)+rect(143,86,154,18,silver,7)
 if(locking) return a+handle(220,115+45*(1-smooth(p*2)),.55+.38*smooth((p-.45)*2),15*(1-smooth((p-.45)*2)))+face(0)
 a+=handle(220,115,.93)+face(p)+cup(220,208,k,.69)
 if(k>0&&k<1)a+= [-14,14].map(d=>rect(218+d,177,4,20,'#dd7622',2,'none')+drops(220+d,177,19,p,'#ffb740',3)).join('')
 return a+display(220,258,Math.round(36*k)+' g')
}
function face(p){
 return rect(44,21,352,75,enamel,20)+rect(53,29,334,58,'none',14,gold)+oval(220,58,43,43,gold)+oval(220,58,36,36,cream)+
 repeat(11,j=>group(220,58,path('M0-31V-26'),j*23-115))+group(220,58,path('M0 6V-25','none','#9c421b',4),-95+155*smooth(p*3))+oval(220,58,5,5,ink)+
 [100,340].map(x=>oval(x,58,23,23,gold)+oval(x,58,19,19,wood)+rect(x-4,42,8,10,'#ffdf94')).join('')+oval(150,58,9,9,p>0?amber:cream)+oval(290,58,9,9,p>0?gold:cream)
}

function waterPot(p,stream=true,x=245,y=75,end=154,coffee=false){
 const k=smooth(p*4)-smooth((p-.8)*5)
 const flow=coffee?roast:water
 const dx=x-22*k
 const source=coffee?path('M0 0H104L128 61Q133 80 113 82H21Q4 80 12 55L26 17Z',glass)+rect(22,32,91,40,roast,10,'none')+path('M103 8q76 3 22 55','none',ink,10):
 path('M0 0Q20 52 53 38L61 8H125L143 70Q144 82 130 82H59Q44 80 46 62Q6 46 0 0Z',enamel)+rect(53,3,78,12,wood)+rect(83,-10,22,14,gold)+path('M133 14Q187 16 146 65','none',ink,10)+gleam(63,23,43)
 const streamPath=path(`M${dx} ${y} Q${dx-7} ${y+14} ${dx-7} ${y+20}V${end}`,'none',flow,5*k)
 return (stream&&p>0&&p<.98?streamPath:'')+group(dx,y,coffee?source:'<g transform="scale(.76)">'+source+'</g>',(coffee?-24:-17)*k)
}
function pourOver(p,key){
 const k=key==='drip'?.58+.42*p:key==='pour'?.08+.5*p:key==='bloom'?.08*p:0
 let a=path('M174 158L142 231Q125 273 220 273T298 231L266 158Z',glass)+path('M291 189Q366 162 298 243','none',ink,11)
 if(k>0)a+=oval(220,256-21*k,73,6+20*k,roast,'none')+(k<1?drops(220,164,87-40*k,p,amber):'')
 a+=rect(153,153,134,18,wood)+path('M130 74H310L257 152H183Z',enamel)+rect(136,143,168,14,pine)+repeat(7,j=>path(`M${146+j*24} 82L${190+j*10} 140`,'none','#799c7a',2))
 const f=key==='filter'?smooth(p):1
 a+=path(`M140 ${20+43*f}H300L${285+10*f} 75H${155-10*f}Z`,cream)
 if(key!=='filter')a+=oval(220,63,81,10,'#613724')+oval(220,62,75,6,roast)
 if(key==='bloom'||key==='pour'){
  const x=246+(key==='bloom'?24:48)*Math.sin(12*p)
  a+=repeat(12,j=>oval(166+j*10,62+Math.sin(j)*4,2+Math.sin(j+p*10),1.4,gold,'none'))+waterPot(p,true,x,-7,62)
 }
 return a
}
function siphon(p,key){
 const level=key==='rise'?p:key==='drain'?1-p:key==='steep'?1:0, fill=key==='water'?p:1
 let a=rect(98,266,244,14,pine)+rect(302,71,17,196,wood)+rect(255,121,79,14,gold)+oval(220,195,57,53,glass)
 a+=oval(220,211-8*fill,47*fill,31*(1-level)*fill,key==='drain'?roast:water,'none')
 if(key==='water')return a+rect(194,128,52,24,glass)+rect(187,123,66,12,silver)+waterPot(p,true,247,54,207-34*p)
 a+=rect(210,91,20,117,glass)+rect(192,130,56,23,pine)+rect(154,42,132,84,glass,15)+rect(147,34,146,15,silver)
 if(level>0)a+=rect(160,120-59*level,120,59*level,key==='rise'?water:roast,10,'none')+drops(220,120,78,key==='rise'?1-p:p,key==='rise'?water:amber)
 if(key==='rise'||key==='steep')a+=group(220,265,path('M-17 0Q-20-16 2-26Q-2-16 9-17Q22-13 14 0Z',amber),Math.sin(35*p)*8)
 if(key==='steep')a+=group(220,86,rect(-4,-81,8,92,wood),24*Math.sin(14*p))
 return a+gleam(173,57,55)
}
function immersion(p,key,id){
 const french=id==='french-press', aero=id==='aeropress', pressing=key==='press', pour=key==='pour'
 const top=aero?96:french?141:120,bottom=aero?211:262
 const height=(bottom-top-26)*(pour?p:pressing&&aero?1-smooth(p):1)
 let a=aero?cup(220,239,pressing?p:0,.88):path(`M285 ${top+21}Q381 ${top+1} 286 224`,'none',ink,14)
 if(aero&&key==='filter')return a+rect(141,154,158,35,wood,9)+oval(220,154,79,12,'#351f15')+oval(220,42+109*smooth(p),73,10,cream)
 a+=rect(150,top,140,bottom-top,glass,14)+rect(156,bottom-height-6,128,height,roast,7,'none')+gleam(166,top+17,bottom-top-38)+rect(143,bottom-12,154,19,aero?wood:pine)
 if(aero&&pressing)a+=drops(220,198,22,p,amber)
 if(pour)a+=waterPot(p,true,244,43,bottom-height-5)
 else if(french||aero){
  const h=top+(bottom-top-36)*(pressing?smooth(p):0)
  const rod=aero?89:112
  a+=rect(aero?171:214,h-rod,aero?98:12,rod+6,aero?enamel:silver)+rect(156,h+5,128,16,silver)+
  (aero?rect(152,h-rod,136,16,pine):rect(142,top-7,156,19,silver)+oval(220,h-rod,22,12,wood))
  if(!pressing)a+=group(107,78,oval(0,0,36,36,gold)+oval(0,0,30,30,cream)+path('M0 0L13-8')+group(0,0,path('M0 4V-23','none',pine,3.4),360*p)+oval(0,0,3,3,ink))
 }else a+=rect(139,top-8,162,26,silver,7)+repeat(5,j=>group(111+j*57,52+Math.sin(j+p*7)*15,repeat(3,n=>group(0,0,path('M0 -13V13M-4-10L0-5L4-10M-4 10L0 5L4 10','none','#6198a8',2),n*60)),p*90))
 return a
}
function moka(p,key){
 const fill=key==='water'?p:1
 let a=path('M160 159H280L302 248H138Z',silver)+rect(160,144,120,21,ink)
 if(key==='heat'){
  a+=path('M159 145L128 66L109 54H296L276 145Z',silver)+path('M178 58L196 144M213 58L218 144M252 58L243 144')+path('M296 65L337 65L326 131','none',ink,16)+path('M124 54L212 27L296 54Z',silver)+rect(195,12,33,24,ink)
  a+=repeat(7,j=>group(158+j*21,272,path(`M0 0Q-13 -4 0 ${-13-7*Math.sin(p*28+j)}Q14 -2 0 0Z`,amber,'none'),Math.sin(p*12)*8))
 }else{
  a+=rect(171,237-48*fill,98,48*fill,water,4,'none')
  if(key==='water')a+=waterPot(p,true,234,48,237-48*p)
  else a+=rect(151,116,138,43,silver,7)+oval(220,117,68,10,ink)+oval(220,116-8*p,64,9*p,roast)+repeat(15,j=>oval(175+j*6,12+((p*3+j/15)%1)*100,3,3,'#673415','none'))
 }
 return a+oval(196,179,7,7,gold)
}
export function draw(id,key,p){
 let art
 switch(key){
 case 'weigh': case 'spray':art=weighing(p,key==='spray');break
 case 'grind':art=grinding(p);break
 case 'tamp':art=tamping(p);break
 case 'lock': case 'extract':art=machine(p,key==='lock');break
 case 'serve':case 'ice':art=cup(204,196,smooth(p),1.55)+waterPot(p,true,215,70,168,true)
 if(key==='ice')art+=repeat(3,j=>group(177+j*23,152+Math.sin(j)*7,rect(-10,-10,22,22,glass,6),20*j))
 break
 case 'done':art=cup(218,181,1,1.9)+(id==='cold-brew'?repeat(3,j=>group(182+j*31,143,rect(-13,-13,26,26,glass,7),20*j)):group(201,127,steam(p)))+bean(125,253,18,1.4)+bean(288,251,-30,1.25)+bean(95,242,-22,1.16);break
 default:
 if(id==='moka-pot')art=moka(p,key)
 else if(id==='siphon')art=siphon(p,key)
 else if(id==='pour-over'||key==='drip')art=pourOver(p,key)
 else art=immersion(p,key,id)
 }
 const bounds=id==='pour-over'&&key!=='grind'&&key!=='done'?'0 -55 440 365':'0 0 440 310'
 return `<svg aria-hidden="true" viewBox="${bounds}" fill="none" stroke="${ink}" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round">${defs}
 ${oval(220,272,175,14,'#ded8bb','none')}${art}</svg>`
}
