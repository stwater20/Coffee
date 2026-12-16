// Coordinates follow the actual printed plates. Only the moving parts are SVG.
const count=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('')
const place=(x,y,body,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${body}</g>`
const layer=(id,bounds,body)=>`<svg class="ink-motion" data-art="${id}" viewBox="0 0 ${bounds}" preserveAspectRatio="none" aria-hidden="true" focusable="false">${body.trim().replace(/\s*\n\s*/g,' ')}</svg>`
function steam(x,y,k=1,color='#987048'){
 return place(x,y,`<g stroke="${color}" stroke-width="3" class="aroma"><path d="M-10 0C3-20-27-21-12-45"/><path d="M1-2C18-24-21-31 3-61"/><path d="M13 0C30-19 3-24 20-48"/></g>`,k)
}
const ripple=(x,y,k=1)=>place(x,y,'<ellipse class="eddies" rx="16" ry="3.7"/><ellipse class="eddies" rx="16" ry="3.7" style="animation-delay:-1.1s"/>',k)
const gloss=(x,y,k=1)=>place(x,y,'<path class="glint" d="M0-15Q1-1 11 0Q1 1 0 15Q-1 1-11 0Q-1-1 0-15" fill="#fffade" stroke="#e7b561" stroke-width=".6"/>',k)
const bubbles=(x,y,w,h,n=8)=>count(n,j=>place(x+((j*37)%n)/n*w,y,
 `<circle class="bubble" r="${1.5+j%3*.85}" style="--rise:-${h*(.65+.17*(j%3))}px;animation-delay:-${j*.81}s;animation-duration:${1.6+j%4*.55}s"/>`))
function gauge(x,y,k=1){
 return place(x,y,`<circle r="56" fill="#ffedc4"/><path d="M-39 31L47-40" stroke="#ffedc4" stroke-width="16"/>
 ${count(7,j=>`<circle cy="-49" r="2.1" transform="rotate(${j*40-120})" fill="#503320"/>`)}
 <g class="needle" stroke="#38251a" stroke-width="2"><path d="M-7 20L0-63L7 20Z" fill="#51321c"/><circle r="10" fill="#cda158"/><circle r="5" fill="#543620"/></g>`,k)
}
function stream(x,y,h,w=3){
 return place(x,y,`<path d="M0 0V${h}" stroke="#b25214" stroke-width="${w}"/><path class="running" d="M0 0V${h}" stroke="#ffd170" stroke-width="${w*.64}"/>`)
}
function flame(x,y,k){
 return place(x,y,'<g class="flicker"><ellipse cy="-14" rx="28" ry="26" fill="#ffb122" opacity=".16"/><path d="M-11 0Q-19-10-5-24L-1-39Q15-20 13-6L9 0" fill="#ff9f19"/><path d="M-7 0Q-10-8 1-24Q13-4 5 0" fill="#fff8c4"/></g>',k)
}
function dew(points){
 return points.map(([x,y,k],j)=>place(x,y,`<g class="dew" style="animation-delay:-${j*.79}s"><path d="M0-10Q-10 4 0 6Q9 5 0-10" stroke="#6c260d" stroke-width="1.3" fill="#ffa94769"/><path d="M-2 0L-1-3" stroke="#fff7da" stroke-width="2.2"/></g>`,k)).join('')
}
// Slide the original engraved piston behind a stationary rim.
function press(id,small){
 const french=id==='french-press'
 const [x,w,h,travel]=small?(french?[145,48,44,6]:[101,140,83,52]):
  (french?[278,71,54,12]:[230,177,69,35])
 const [width,height]=small?[352,352]:[627,419]
 const cap=`<svg x="${x}" y="0" width="${w}" height="${h}" overflow="hidden">
  <rect width="100%" height="100%" fill="#fff"/>
  <g class="plunger" style="--travel:${travel}px">
   <image href="/assets/${small?'mini-':''}${id}.webp" x="-${x}" width="${width}" height="${height}"/>
  </g></svg>`
 const [cx,cy,r,distance]=small?(french?[170,195,42,82]:[169,107,39,52]):
  (french?[316,216,54,93]:[318,110,47,42])
 const filter=place(cx,cy,`<g class="mesh" style="--travel:${distance}px">
  ${french?'<path d="M0-99V0" stroke="#ecbd83" stroke-width="2"/>':''}
  <path d="M-${r} -2Q0 8 ${r} -2" stroke="#281913" stroke-width="9"/>
  <path d="M-${r} -4Q0 6 ${r} -4" stroke="#efa75c" stroke-width="3" stroke-dasharray="3 3"/>
  <path d="M-${r} 1Q0 10 ${r} 1" stroke="#ffda9c" stroke-width="1.5"/></g>`)
 if(small)return cap+filter+(french?bubbles(128,241,90,40,5):bubbles(132,205,77,33,5))
 return cap+filter+(french?bubbles(263,293,112,77)+steam(212,124,.85):bubbles(279,212,90,41,6))
}
function pour(){
 return `<g class="pouring">
  <g transform="translate(0 -22) rotate(-64) scale(.4)">
   <image href="/assets/mini-kettle.webp" x="-8" y="-92" width="352" height="352"
    style="clip-path:polygon(0 20%,100% 0,100% 73%,78% 78%,78% 82%,76% 85%,68% 88%,56% 90%,43% 90%,30% 89%,23% 87%,20% 84%,20% 75%,12% 69%,6% 38%,0 30%)"/>
  </g>
  <path d="M-1-22Q-6-18-5 42" stroke="#68877f" stroke-width="4"/>
  <path class="running" d="M-1-22Q-6-18-5 42" stroke="#fffde6" stroke-width="2.6"/>
  ${ripple(-5,42,1.2)}
 </g>`
}

export function brewArt(id){
 let art,bounds='627 419'
 switch(id){
 case 'espresso':
  bounds='1536 1024'
  art=gauge(709,291)+stream(674,578,75,6)+stream(745,578,75,6)+ripple(674,653,1.35)+ripple(745,653,1.35)+
   steam(711,638,1.84,'#fff4cf')+gloss(567,425,2.1)+gloss(1244,236,1.25)
  break
 case 'pour-over':
  bounds='627 414'
  art=place(326,0,pour())+stream(319,248,49,4)+ripple(319,297,1.9)+bubbles(251,355,140,50,6)+steam(287,44,.88)+gloss(410,331,.85)
  break
 case 'moka-pot':
  bounds='627 414'
  art=steam(185,302,1.22,'#a16a32')+steam(198,95,.97)+ripple(189,309,1.4)+gloss(347,266,.97)+
   `<path class="sheen" d="M337 105L333 188M332 247L317 365" stroke="#fff7c2" stroke-width="4"/>`
  break
 case 'french-press':case 'aeropress':
  art=press(id,false)
  break
 case 'siphon':
  bounds='627 421'
  art=flame(308,338,1)+bubbles(262,144,102,34)+bubbles(268,298,98,34,7)+
   `<path class="upflow" d="M310 252V189" stroke="#ffbb56" stroke-width="6"/>`+ripple(310,256,1.65)+gloss(363,233,.85)
  break
 case 'cold-brew':
  bounds='627 421'
  art=dew([[300,160,1],[451,172,.77],[432,236,.9],[315,255,1.17],[149,278,.9],[200,305,.72],[356,194,.69]])+
   '<path class="sheen" d="M323 152L347 179L399 149M333 117L364 97L384 117M200 269L220 250L243 260M150 257L172 242L185 255" stroke="#fff8df" stroke-width="2.8"/>'+
   gloss(363,138,1.1)+gloss(183,244,.95)+gloss(414,208,.73)+ripple(211,259,1.2)
  break
 }
 return layer(id,bounds,art)
}
export function miniature(id){
 const motion={
  espresso:()=>gauge(164,105,.32)+stream(174,206,18,6)+ripple(174,224,1)+steam(168,221,1,'#fff6da'),
  'pour-over':()=>stream(157,177,66,5)+ripple(157,243,2.2)+steam(145,46,.83),
  'moka-pot':()=>steam(63,84,1.5)+gloss(198,241,1.25),
  'french-press':()=>press(id,true),
  aeropress:()=>press(id,true),
  siphon:()=>flame(160,267,.79)+bubbles(126,231,77,31,6)+bubbles(128,110,71,27,5),
  'cold-brew':()=>dew([[99,153,1.5],[198,205,1],[234,166,1.2]])+gloss(164,128,1.55),
  grinder:()=>place(125,211,'<g class="dial"><path d="M0-31V-14" stroke="#45281a" stroke-width="7"/><path d="M0-30V-15" stroke="#ffe592" stroke-width="3"/></g>')+
    count(5,j=>place(127+j*21,55+7*(j%2),`<path class="tumble" style="animation-delay:-${j*.32}s" fill="#874523" stroke="#401f0e" stroke-width="2" d="M-8 0a9 6 0 1 0 18 0a9 6 0 1 0 -18 0M-8 0Q0 -4 9 0"/>`)),
  kettle:()=>steam(19,88,1.45)+gloss(174,63,1.5)
 }
 return `<div class="mini"><img loading="lazy" src="/assets/mini-${id}.webp" width="150" height="150" alt="">${layer(id,'352 352',motion[id]())}</div>`
}

// The four silhouettes in the equipment guide share a brass and enamel palette.
const porcelain=`<path d="M14 3C30-3 28 15 13 15" stroke="#332419" stroke-width="6"/>
 <path d="M14 3C30-3 28 15 13 15" stroke="#fff6d8" stroke-width="3"/>
 <ellipse cy="21" rx="27" ry="4" fill="#ebcb99"/>
 <path d="M-18 0Q-18 23 0 22Q18 23 18 0" fill="#fff8e4"/>
 <path d="M-16 3Q-14 18-6 19L-9 3" fill="#e6bd8a" stroke="none"/>
 <ellipse rx="18" ry="4" fill="#fff9e2"/>
 <ellipse cy="1" rx="15" ry="2.75" fill="#7a3517" stroke="#d88b37"/>
 <path d="M-10 0Q-6-1 3-1" stroke="#ffd884" stroke-width="1"/>`
function tray(x,y,w){
 return place(x,y,`<path d="M0 0L11-11H${w+11}V1L${w} 11H0Z" fill="#244b39"/>
 <path d="M0 0L11-11H${w+11}L${w} 0Z" fill="#f4d498"/>
 <g stroke-width="1">${count(17,j=>`<path d="M${6+j*(w-9)/17} -2l7-7"/>`)}</g>
 <path d="M4 4H${w-4}" stroke="#96ac7e" stroke-width="2"/>
 <path d="M7 12h15M${w-20} 12h15" stroke-width="5"/>`)
}
function lamp(x,y){
 return place(x,y,'<circle r="5" fill="#a9602d"/><circle class="pilot" r="3.3" fill="#ffcf55" stroke="none"/><circle r="1.3" cx="-1" cy="-1" fill="white" stroke="none"/>')
}
const casing=`<path d="M44 40L60 25H167Q177 25 177 38V131L162 143H44Z" fill="#11382e"/>
 <path d="M44 40V141H162V39Z" fill="#214e3b"/>
 <path d="M49 56V133M166 42V118" stroke="#7c986d" stroke-width="2"/>
 <path d="M151 84V125" stroke="#102820" stroke-width="10"/>`
const semi=`${casing}
 <path d="M53 37V18L67 9H162V31M53 18H148L162 9M148 18V38M80 17V35" stroke="#4b3425" stroke-width="3"/>
 <path d="M28 40Q28 27 41 27L54 21H166Q178 21 178 37V60L160 76H38Q28 76 28 65Z" fill="#164434"/>
 <rect x="28" y="27" width="132" height="49" rx="12" fill="#286047"/>
 <rect x="32" y="31" width="124" height="41" rx="9" stroke="#f3ca80" stroke-width="1.5"/>
 <path d="M37 28H151M161 26L169 24" stroke="#fff4c6" stroke-width="2"/>
 <circle cx="94" cy="51" r="19" fill="#d8a251"/><circle cx="94" cy="51" r="16" fill="#fff0be"/>
 ${gauge(94,51,.235)}
 ${[51,137].map(x=>place(x,51,'<circle r="11" fill="#733718"/><circle r="6" fill="#bb7432"/><circle r="3" fill="#efb956" stroke-width="1"/><path d="M-7-4L-4-7" stroke="#ffedb3"/>')).join('')}
 <path d="M52 77V91Q52 96 46 96H37Q32 96 29 110L25 125" stroke-width="6"/>
 <path d="M52 77V91Q52 96 46 96H37Q32 96 29 110L25 125" stroke-width="3" stroke="#eddaae"/>
 ${tray(35,140,126)}
 <path d="M70 76H118V87H112V94H76V87H70Z" fill="#cf9f61"/>
 <path d="M78 78H86V92H78ZM101 78H104V92H101Z" fill="#fff5cd" stroke="none"/>
 <path d="M69 86H119M85 94V100M103 94V100" stroke-width="4"/>
 <path d="M111 91L124 93L169 104" stroke-width="10"/><path d="M117 92L133 96" stroke="#dfae5c" stroke-width="7"/>
 <path d="M130 88L175 97Q189 101 183 113Q181 118 173 116L126 100Z" fill="#8c431e"/>
 <path d="M134 92L176 102" stroke="#ec9855"/>
 ${place(94,115,porcelain)}<g class="shot">${stream(85,101,14,2.3)}${stream(103,101,14,2.3)}</g>
 ${steam(94,112,.5,'#fff5ce')}${gloss(147,32,.6)}`
const beanToCup=`${casing}
 <path d="M65 36L55 9H145L135 36Z" fill="#ebc98d"/>
 ${count(12,j=>place(70+j%6*12,21+Math.floor(j/6)*8,`<ellipse rx="6" ry="3.5" fill="#82421f" transform="rotate(${j%2?31:-25})" stroke-width="1.3"/>`))}
 ${count(4,j=>place(73+j*15,17,`<path class="tumble" style="animation-delay:-${.56*j}s" fill="#a35322" stroke-width="1" d="M-5 0a6 4 0 1 0 12 0a6 4 0 1 0-12 0Q0-3 6 0"/>`))}
 <rect x="52" y="6" width="96" height="7" rx="3" fill="#24392c"/>
 <rect x="35" y="32" width="128" height="111" rx="10" fill="#c58a4d"/>
 <rect x="35" y="32" width="128" height="103" rx="10" fill="#ffe6ac"/>
 <path d="M41 124V48Q41 38 52 38H149" stroke="white" stroke-width="3"/>
 <rect x="55" y="70" width="88" height="65" rx="6" fill="#193b32"/>
 <rect x="50" y="43" width="98" height="21" rx="6" fill="#203629"/>
 <rect x="79" y="47" width="40" height="13" rx="3" fill="#97b39a"/>
 <path d="M84 52H110M84 56H101" stroke-width="1.4"/>
 ${lamp(64,54)}${lamp(133,54)}${tray(35,140,128)}
 <path d="M86 86V97M111 86V97" stroke-width="6"/>
 <rect x="75" y="69" width="47" height="21" rx="4" fill="#a9a893"/>
 <path d="M80 72V86M85 72V86M115 72V86" stroke="#fff9dc" stroke-width="3"/>
 ${place(99,115,porcelain)}${stream(86,98,17,2.5)}${stream(111,98,17,2.5)}
 ${steam(99,110,.56,'#fff5ce')}`
const capsule=`<rect x="140" y="45" width="37" height="95" rx="8" fill="#c5d6c0"/>
 <path d="M157 81H174V129Q174 137 164 137H148" fill="#81b1a1" stroke="none"/>
 <path d="M168 51V120" stroke="white" stroke-width="3"/>
 <path d="M145 45H173" stroke-width="6"/>
 <path d="M63 51Q63 32 91 32H130Q153 32 153 58V138H109V78H63Z" fill="#a83b1e"/>
 <path d="M136 45Q147 54 146 75V124" stroke="#ee8044" stroke-width="3"/>
 <g class="pod"><path d="M82 7L86 22Q96 26 103 22L107 7Z" fill="#cf8027"/><path d="M87 10L90 20" stroke="#ffdda1"/><ellipse cx="95" cy="7" rx="16" ry="3" fill="#f3c06a"/></g>
 <path d="M57 56Q57 29 84 29H102Q127 29 127 56V140H102V83H69Q57 83 57 69Z" fill="#d96131"/>
 <path d="M65 50Q68 35 83 35H99" stroke="#ffcb8e" stroke-width="3"/>
 <path d="M51 54H112V80H55Q48 78 48 70V57Z" fill="#273829"/>
 <path d="M48 58H112" stroke="#dbac6c"/>
 ${lamp(104,46)}${tray(42,140,110)}
 <rect x="66" y="80" width="27" height="9" rx="2" fill="#f0c984"/>
 <path d="M80 90V95" stroke-width="7"/>
 ${place(80,115,porcelain)}<g class="pod-shot">${stream(80,96,19,2.5)}</g>${steam(80,111,.54)}`
const drip=`<path d="M112 38H163V140H124V77H112Z" fill="#294a3b"/>
 <path d="M140 59H158V122H140Z" fill="#adcab9"/><path d="M140 85H158V122H140Z" fill="#84aa9c"/>
 ${count(5,j=>`<path d="M141 ${68+j*10}h7"/>`)}
 ${tray(36,140,121)}
 <path d="M39 40L49 23H162Q174 23 174 34V51L163 60H46Z" fill="#153629"/>
 <rect x="35" y="28" width="129" height="33" rx="8" fill="#33664c"/>
 <path d="M42 34H153" stroke="#cfdeac"/>
 <rect x="46" y="39" width="55" height="14" rx="3" fill="#172f27"/>
 <path d="M55 46H78" stroke="#efce7b" stroke-width="3"/>
 ${lamp(144,46)}
 <path d="M44 61H127L113 84H59Z" fill="#c38a46"/>
 ${count(7,j=>`<path d="M${53+11*j} 65L${63+7.5*j} 79" stroke="#fce5a4"/>`)}
 <path d="M111 97Q150 95 130 126H115" stroke-width="7"/>
 <path d="M59 98L47 92H111Q133 134 111 136H59Q39 134 59 98Z" fill="#fff8dd"/>
 <path class="carafe" d="M55 112H115Q126 132 108 133H61Q47 133 55 112Z" fill="#813416" stroke="#d48831"/>
 <path d="M55 96H111" stroke="#263b30" stroke-width="7"/>
 <path d="M68 103Q57 126 65 128" stroke="#ffebc6" stroke-width="4"/>
 <path class="dripping" d="M85 85V112" stroke="#874119" stroke-width="3.2"/>
 ${steam(45,94,.57)}`
export function machineArt(index){
 return `<svg class="machine-illustration" viewBox="0 0 220 168" aria-hidden="true" focusable="false">
 <ellipse cx="110" cy="151" rx="88" ry="7" fill="#213428" opacity=".12"/>
 <g stroke="#382516" stroke-width="2">${[semi,beanToCup,capsule,drip][index]}</g></svg>`
}
