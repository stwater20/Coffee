import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { recipes } from './recipes.mjs'
import { regions, machines, accessories, sources, parts } from './features.mjs'
import { icon as i } from './icons.mjs'

const host='https://coffee.sectools.tw'
const version=file=>createHash('sha256').update(readFileSync('docs/'+file)).digest('hex').slice(0,10)
const routes=[...recipes.map(r=>r.id),'gear','taiwan']
const path=(id,en)=>(en?'/en/':'/')+(id==='espresso'?'':id+'/')
const pad=n=>String(n).padStart(2,'0')
const text=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;')
const urls=[]
const render=(id,en)=>{
 const t=(zh,english)=>en?english:zh
 const l=a=>Array.isArray(a)?a[en]:a
 const href=key=>path(key,en)
 const lang=t('zh-Hant-TW','en')
 const root=href('espresso'), url=host+href(id)
 const index=routes.indexOf(id), r=recipes[index]
 const main=id==='espresso', tw=id==='taiwan'
 const label=r?l(r.name):tw?t('台灣咖啡','Taiwanese coffee'):t('器具圖鑑','Equipment')
 const title=(main?t('咖啡沖煮模擬器｜義式濃縮與 7 種互動咖啡教學','Interactive Coffee Simulator & 7 Brewing Guides'):r?t(label+'教學｜沖煮步驟、比例與計時器','How to Brew '+label+' | Recipe & Timer'):tw?t('台灣咖啡產區旅行｜阿里山、古坑與東山','Taiwan Coffee Guide | Alishan, Gukeng & Dongshan'):t('咖啡器具圖鑑｜咖啡機種類、磨豆機與沖煮器材','Coffee Equipment Guide | Machines, Grinders & Brewers'))+' | Brew Island'
 const description=main?t('從義式濃縮、手沖到冷萃，跟著插畫動手泡咖啡，或播放自動示範。學會研磨、填壓與萃取，搭配七種沖煮配方、計時器、咖啡機圖鑑與台灣產區指南。','Brew espresso step by step, watch animated demonstrations and explore seven coffee recipes with built-in timers, equipment guides and coffee farms in Taiwan.'):r?l(r.desc).replace('\n','')+t('用互動插畫練習沖煮，查看研磨度、用量和時間。',' Learn the technique with an interactive recipe and timer.'):tw?t('沿著台灣西部山線，走訪雲林古坑、嘉義阿里山與台南東山，跟著地圖認識台灣咖啡與在地莊園。','Explore three Taiwanese coffee regions with maps and tasting ideas, from Gukeng and Alishan to Coffee Road 175 in Dongshan.'):t('比較半自動、全自動、膠囊與滴濾咖啡機，從九種咖啡器具圖解找到適合你的沖煮方式。','Compare four coffee machine types and discover nine brewers and tools in an illustrated equipment guide.')
 const schema=[{'@type':'WebSite','@id':host+'/#website',name:'Brew Island',url:host+'/',inLanguage:['zh-Hant-TW','en']},
 { '@type':'WebPage',url,name:title,description,inLanguage:lang,isPartOf:{'@id':host+'/#website'}}]
 if(r) schema.push({'@type':'HowTo',name:t(label+'沖煮教學','How to brew '+label),inLanguage:lang,image:host+'/assets/'+id+'.webp',url:url+'#guide',supply:[{'@type':'HowToSupply',name:r.dose+t(' g 咖啡豆',' g coffee beans')}],tool:[{'@type':'HowToTool',name:l(r.gear)}],step:r.steps.map((s,j)=>({'@type':'HowToStep',name:s[1+en],text:s[3+en],url:url+'#step-'+(j+1),position:j+1}))})
 const logo=`<a class="wordmark" href="${root}"><img src="/assets/mark.svg" alt="" width="48" height="48">Brew Island</a>`
 const langLink=`<a href="${path(id,1-en)}" class="lang" hreflang="${t('en','zh-Hant-TW')}" aria-label="${t('Switch to English','切換成繁體中文')}">${i('globe')}${t('EN','繁中')}</a>`
 const sound=`<button class="sound round" aria-pressed="false" aria-label="${t('沖煮音效','Brewing sounds')}" title="${t('沖煮音效','Brewing sounds')}">${i('mute')}${i('sound')}</button>`
 const helper=`<button class="helper" aria-pressed="false" aria-label="${t('女僕助手小葵','Maid barista Aoi')}" title="${t('女僕助手小葵','Maid barista Aoi')}"><img width="32" height="32" src="/assets/aoi-icon.webp" alt=""><span>${t('女僕助手','Maid guide')}</span>${i('check')}</button>`
 const nav=[[t('沖煮體驗','Brew Lab'),r?'#brew':root],[t('沖煮指南','Brew Guide'),(r?'':root)+'#guide'],[t('器具圖鑑','Equipment'),href('gear')],[t('台灣咖啡','Taiwan Coffee'),href('taiwan')]]
 const header=`<header><div class="wrap mast">${logo}
 <nav id="nav">${nav.map(([name,link],j)=>`<a href="${link}" ${j===(r?0:tw?3:2)?'aria-current="page"':''}>${name}</a>`).join('')}</nav>
 <div class="controls">${r?helper+sound:''}${langLink}<button class="hamburger round" aria-expanded="false" aria-controls="nav" aria-label="${t('選單','Menu')}">${i('menu')}${i('close')}</button></div></div></header>`
 const credit=t('由 <b>SecTools.tw</b> 設計與維護','Designed and maintained by <b>SecTools.tw</b>')
 const footer=`<footer><div class="wrap">${logo}<span>© 2026 Brew Island</span><a class="sec" href="https://sectools.tw/">${credit}</a><a class="round" href="#top" aria-label="${t('回到頂部','Back to top')}">${i('up')}</a></div></footer>`
 const titleRow=(a,b,extra='')=>`<div class="section-heading"><h2>${a}</h2>${!en?`<span class="caps">${b}</span>`:''}<span class="rule"></span>${extra}</div>`
 const eyebrow=(value)=>`<div class="eyebrow caps">${i('beans')}<span></span>${value}</div>`
 const travel=`<article class="feature"><img src="/assets/taiwan.webp" width="768" height="512" loading="lazy" alt="${t('阿里山小火車與山坡上的咖啡園插畫','Illustration of a train passing a hillside coffee farm in Alishan')}"><div>${eyebrow('TAIWAN COFFEE')}<h2>${t('從產地喝懂台灣咖啡','A taste of Taiwan')}</h2><p>${t('從古坑的山坡、阿里山的雲霧，到東山的咖啡公路，跟著一顆咖啡果實去旅行。','Follow the coffee harvest from Gukeng through misty Alishan to the winding roads of Dongshan.')}</p><a class="inline" href="${href('taiwan')}">${t('探索台灣產區','Visit the growing regions')} ${i('right')}</a></div></article>`

 function methodPage(){
 const controls=`<div class="arrows">${[-1,1].map(d=>`<a class="round" href="${href(routes[(index+d+recipes.length)%recipes.length])}" aria-label="${d<0?t('上一種沖煮方式','Previous method'):t('下一種沖煮方式','Next method')}">${i(d<0?'left':'right')}</a>`).join('')}</div>`
 const stats=[[i('beans'),r.dose+' g'],[i('clock'),l(r.time)],main?[i('gauge'),'9 bar']:[i('thermometer'),l(r.temp)]]
 const params=[[t('咖啡豆','Coffee'),r.dose+' g'],[t('研磨度','Grind'),l(r.grind)],[main?t('萃取量','Yield'):t('用水量','Water'),l(r.water)],[t('水溫','Temperature'),l(r.temp)]]
 return `<section id="brew" class="hero">
 <div class="intro">${eyebrow('BREW METHOD <b>'+pad(index+1)+' <em>/</em> 07</b>')}
 <h1>${label}</h1>
 <div class="script" lang="${t('en','zh-Hant-TW')}">${r.name[1-en]}<svg viewBox="0 0 48 38" aria-hidden="true"><path d="M2 24Q8 8 11 6M14 29Q23 16 32 13M20 36Q32 33 39 34" stroke="currentColor" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg></div>
 <p class="lede">${l(r.desc).replace('\n','<br>')}</p>
 <div class="welcome"><img alt="" width="100" height="146" loading="lazy" src="/assets/aoi-hello.webp"><p><b>${t('歡迎光臨，我是小葵！','Welcome! I’m Aoi.')}</b>${t('今天來杯'+label+'吧。你想動手試試，還是先讓我泡給你看？','Let’s brew '+label+'. Take the lead or let me make a cup for you.')}</p></div>
 <ul class="stats">${stats.map(([ic,x])=>`<li>${ic} ${x}</li>`).join('')}</ul>
 <div class="actions"><button class="pill primary" data-open="manual">${i('hand')}${t('動手沖煮','Start brewing')}</button><button class="pill" data-open="auto">${i('play')}<span>${t('自動示範','Watch demo')}</span></button></div></div>
 <button class="scene ${id}" data-open="manual" aria-label="${t('動手沖煮','Start brewing')} · ${label}">
 <img src="/assets/${id}.webp" width="1536" height="1024" fetchpriority="high" alt="${l(r.gear)}">
 ${main?`<svg class="flow" viewBox="0 0 1536 1024" aria-hidden="true"><path d="M673 578L674 653M745 578L744 653"/><ellipse cx="674" cy="653" rx="13" ry="3"/><ellipse cx="744" cy="653" rx="13" ry="3"/></svg>`:''}
 ${id!=='cold-brew'?`<svg class="steam" viewBox="0 0 100 100" aria-hidden="true"><path d="M30 93C56 62 3 52 35 23"/><path d="M52 90C87 48 22 38 61 5"/><path d="M78 87C100 63 60 50 81 28"/></svg>`:''}</button></section>
 <section class="chooser" aria-label="${t('選擇沖煮方式','Choose your method')}">${titleRow(t('選擇沖煮方式','Choose your brew'),'BREW METHODS',controls)}
 <div class="methods">${recipes.map((x,j)=>`<a href="${href(x.id)}" class="method" ${j===index?'aria-current="page"':''}>${j===index?i('check'):''}<img src="/assets/mini-${x.id}.webp" width="100" height="100" alt=""><strong>${l(x.name)}</strong><span>${en?l(x.time):x.name[1]}</span></a>`).join('')}</div></section>
 <section id="guide">${titleRow(t(label+'沖煮指南',label+' brew guide'),'BREW GUIDE',`<button class="inline share">${i('link')}<span>${t('複製連結','Copy link')}</span></button>`)}
 <div class="guide-grid"><div class="info"><div class="recipe"><a class="inline" href="${href('gear')}#${id}">${l(r.gear)} ${i('right')}</a>
 <dl>${params.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
 <div class="timer" data-duration="${r.timer}"><div>${i('clock')}${t('實際沖煮計時','Brew timer')}</div><div><output role="timer" aria-live="off"></output><button class="round run" aria-label="${t('開始或暫停計時','Start or pause timer')}">${i('play')}${i('pause')}</button><button class="round reset" aria-label="${t('重設計時','Reset timer')}">${i('reset')}</button></div><small>${l(r.start)}</small></div></div></div>
 <div><ol>${r.steps.map(([key,zh,eng,body,copy],j)=>`<li id="step-${j+1}" data-step="${key}"><span>${pad(j+1)}</span><div><h3>${t(zh,eng)}${key==='spray'?`<small>${t('選用','Optional')}</small>`:''}</h3><p>${t(body,copy)}</p></div></li>`).join('')}</ol>
 <aside><h3>${i('cup')}${t('調整下一杯','Dial in your next cup')}</h3><p>${l(r.tip)}</p></aside>
 <p class="source">${t('延伸閱讀','Further reading')} · <a href="${sources[index][1]}">${sources[index][0]} ${i('external')}</a></p></div></div></section>
 ${travel}
 <dialog aria-labelledby="step-name"><div class="dialog-bar"><span class="caps"></span>${helper}${sound}${langLink}<button class="round close" aria-label="${t('關閉','Close')}">${i('close')}</button></div>
 <div class="progress"></div>
 <div class="demo"><div class="worktop"><button class="art"></button><div class="advice" aria-live="polite"><div><b>${t('小葵','Aoi')}</b><span></span></div><img alt="" width="150" height="219"></div></div><div class="instructions"><div aria-live="polite"><div class="caps" id="counter"></div><h2 id="step-name"></h2><p></p></div>
 <div class="demo-controls"><button class="round prev" aria-label="${t('上一步','Back one step')}">${i('left')}</button><button class="pill primary act"></button></div>
 <div class="options"><button class="inline skip">${t('略過噴水','Skip misting')}</button><button class="inline switch"></button></div></div></div></dialog>`
 }

 function partsGuide(){
  return titleRow(t('認識義式咖啡機','Inside the espresso machine'),'ESPRESSO MACHINE')+
   `<section class="parts"><div class="plate"><img src="/assets/espresso.webp" width="1536" height="1024" alt="${t('義式咖啡機構造','Espresso machine parts')}">
   ${parts.map(([x,y,zh,eng],j)=>`<button style="left:${x}%;top:${y}%" aria-label="${j+1} · ${t(zh,eng)}" aria-pressed="${j===0}">${j+1}</button>`).join('')}</div>
   <div class="parts-list">${parts.map((a,j)=>`<details name="parts" ${j?'':'open'}><summary><span>${j+1}</span>${a[2+en]}${i('down')}</summary><p>${a[4+en]}</p></details>`).join('')}</div>
   </section>`
 }
 function articles(){
 const places=regions.map((a,j)=>`<article><div class="caps">0${j+1} / ${a[1].split(',')[0]}</div><h2>${l(a)}</h2><p>${a[4+en]}</p><div><a class="inline" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(a[2])}">${i('pin')} ${t('地圖','Map')}</a><a class="inline" href="${text(a[3])}">${t('官方介紹','Local guide')} ${i('external')}</a></div></article>`).join('')
 const gear=[...recipes,...accessories].map((x,j)=>`<article id="${x.id}"><img loading="lazy" src="/assets/mini-${x.id}.webp" width="150" height="150" alt=""><div><h3>${l(x.gear)}</h3><p>${l(x.why)}</p>${j<7?`<a class="inline" href="${href(x.id)}">${t('體驗沖煮','Try brewing')} ${i('right')}</a>`:''}</div></article>`).join('')
 return tw?`<div class="feature banner"><img src="/assets/taiwan.webp" width="768" height="512" alt="${t('阿里山的咖啡果實與登山鐵路插畫','Coffee cherries and a mountain railway in Alishan')}"><div>${eyebrow('TAIWAN COFFEE')}<h1>${t('台灣咖啡之旅','Coffee in Taiwan')}</h1><p>${description}</p></div></div><section class="places">${places}</section>
 <aside><h2>${t('怎麼挑一包台灣豆？','Choosing a bag to take home')}</h2><p>${t('看看包裝上的生產地、莊園、品種、處理法和烘焙日期，確認咖啡豆是在台灣種植。第一次比較產地時，挑兩款烘焙度相近、處理法相同的豆子，用同一個手沖配方各泡一杯。','Check the growing region, farm, variety, processing method and roast date. Look for beans grown in Taiwan. To compare regions, choose two lots with similar roasts and the same process. Brew each with the same pour-over recipe.')}</p><a class="inline" href="${href('pour-over')}">${t('試試手沖咖啡','Try a pour over')} ${i('right')}</a></aside>`:
 `<div class="heading">${eyebrow('COFFEE EQUIPMENT')}<h1>${t('咖啡器具圖鑑','Coffee equipment')}</h1><p>${description}</p></div>${partsGuide()}${titleRow(t('怎麼選咖啡機？','Which machine suits you?'),'MACHINES')}<section class="machines">${machines.map(x=>`<article><h3>${l(x)}</h3><p>${x[2+en]}</p></article>`).join('')}</section>${titleRow(t('沖煮器具','Brewing tools'),'BREWING TOOLS')}<section class="gear">${gear}</section>${travel}`
 }
 const content=r?methodPage():articles()
 const cover=tw?'taiwan':r?id:'espresso'
 return `<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${text(description)}">
<meta name="theme-color" content="#fcf8ee">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="zh-Hant-TW" href="${host+path(id,0)}">
<link rel="alternate" hreflang="en" href="${host+path(id,1)}">
<link rel="alternate" hreflang="x-default" href="${host+path(id,0)}">
<meta property="og:title" content="${text(title)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Brew Island">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="${t('zh_TW','en_US')}">
<meta property="og:description" content="${text(description)}">
<meta property="og:image" content="${host}/assets/social-${cover}.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/mark.svg" type="image/svg+xml">
<link rel="preload" as="font" type="font/woff2" href="/fonts/fraunces.woff2" crossorigin>
${!en?'<link rel="preload" as="font" type="font/woff2" href="/fonts/serif-tc.woff2" crossorigin>':''}
<link rel="stylesheet" href="/style.css?v=${version('style.css')}">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':schema})}</script>
<script type="module" src="/site.js?v=${version('site.js')}"></script>
</head>
<body data-method="${id}" id="top">${header}<main class="wrap">${content}</main>${footer}</body></html>`
}
for(const id of routes) for(const en of [0,1]){
 const dir='docs'+path(id,en)
 mkdirSync(dir,{recursive:true})
 writeFileSync(dir+'index.html',render(id,en))
 urls.push(host+path(id,en))
}
writeFileSync('docs/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(url=>`  <url><loc>${url}</loc></url>`).join('\n')+'\n</urlset>\n')
writeFileSync('docs/robots.txt',`User-agent: *
Allow: /
Sitemap: ${host}/sitemap.xml
`)
writeFileSync('docs/404.html',`<!doctype html><html lang="zh-Hant-TW"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>404 | Brew Island</title><link rel="stylesheet" href="/style.css"><main class="wrap heading"><img width="160" src="/assets/mini-pour-over.webp" alt=""><h1>404</h1><p>找不到這個頁面。 Page not found.</p><a class="pill primary" href="/">回到沖煮體驗</a> <a class="pill" href="/en/">Brew in English</a></main></html>`)
