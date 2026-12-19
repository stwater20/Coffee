import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { recipes } from './recipes.mjs'
import { regions, machines, accessories, sources, parts } from './features.mjs'
import { brewArt, miniature, machineArt } from './motion.mjs'
import { icon as i } from './icons.mjs'

import {host,path,alternates,metadata,sitemap} from './seo.mjs'
const version=file=>createHash('sha256').update(readFileSync('docs/'+file)).digest('hex').slice(0,10)
const routes=[...recipes.map(r=>r.id),'gear','taiwan']
const pad=n=>String(n).padStart(2,'0')
const text=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;')
const render=(id,en)=>{
 const t=(zh,english)=>en?english:zh
 const l=a=>Array.isArray(a)?a[en]:a
 const href=key=>path(key,en)
 const lang=t('zh-Hant-TW','en')
 const root=href('espresso'), url=host+href(id)
 const index=routes.indexOf(id), r=recipes[index]
 const main=id==='espresso', tw=id==='taiwan'
 const label=r?l(r.name):tw?t('台灣咖啡','Taiwanese coffee'):t('器具圖鑑','Equipment')
 const {title,description,schema,image,alt}=metadata({id,en,r,lang,label,l,t})
 const logo=`<a class="wordmark" href="${root}"><img src="/assets/mark.svg" alt="" width="48" height="48">Brew Island</a>`
 const langLink=`<a href="${path(id,1-en)}" class="lang" hreflang="${t('en','zh-Hant-TW')}" aria-label="${t('Switch to English','切換成繁體中文')}">${i('globe')}${t('EN','繁中')}</a>`
 const sound=`<button class="sound round" aria-pressed="false" aria-label="${t('沖煮音效','Brewing sounds')}" title="${t('沖煮音效','Brewing sounds')}">${i('mute')}${i('sound')}</button>`
 const helper=`<button class="helper" aria-pressed="false" aria-label="${t('女僕助手小葵','Maid barista Aoi')}" title="${t('女僕助手小葵','Maid barista Aoi')}"><img width="32" height="32" src="/assets/aoi-icon.webp" alt=""><span>${t('女僕助手','Maid guide')}</span>${i('check')}</button>`
 const nav=[[t('沖煮體驗','Brew Lab'),r?'#brew':root],[t('沖煮指南','Brew Guide'),(r?'':root)+'#guide'],[t('器具圖鑑','Equipment'),href('gear')],[t('台灣咖啡','Taiwan Coffee'),href('taiwan')]]
 const header=`<header><div class="wrap mast">${logo}
 <nav id="nav">${nav.map(([name,link],j)=>`<a href="${link}" ${j===(r?0:tw?3:2)?'aria-current="page"':''}>${name}</a>`).join('')}</nav>
 <div class="controls">${r?helper+sound:''}${langLink}<button class="hamburger round" aria-expanded="false" aria-controls="nav" aria-label="${t('選單','Menu')}">${i('menu')}${i('close')}</button></div></div></header>`
 const credit=t('由 <b>SecTools.tw</b> 設計與維護','Designed and maintained by <b>SecTools.tw</b>')
 const support=main?`<div class="st-support"><a class="st-coffee" href="${t('https://sectools.tw/support','https://sectools.tw/en/support')}" target="_blank" rel="noopener noreferrer"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h14v6a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6ZM17 10h2a3 3 0 0 1 0 6h-2M6 5V3m4 2V2m4 3V3"/></svg><span>${t('小額贊助','Donate')}</span></a></div>`:''
 const footer=`<footer><div class="wrap">${logo}<span>© 2026 Brew Island</span><a class="sec" href="https://sectools.tw/">${credit}</a>${support}<a class="round" href="#top" aria-label="${t('回到頂部','Back to top')}">${i('up')}</a></div></footer>`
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
 ${brewArt(id)}</button></section>
 <section class="chooser" aria-label="${t('選擇沖煮方式','Choose your method')}">${titleRow(t('選擇沖煮方式','Choose your brew'),'BREW METHODS',controls)}
 <div class="methods">${recipes.map((x,j)=>`<a href="${href(x.id)}" class="method" ${j===index?'aria-current="page"':''}>${j===index?i('check'):''}${miniature(x.id)}<strong>${l(x.name)}</strong><span>${en?l(x.time):x.name[1]}</span></a>`).join('')}</div></section>
 <section id="guide">${titleRow(t(label+'沖煮指南',label+' brew guide'),'BREW GUIDE',`<button class="inline share">${i('link')}<span>${t('複製連結','Copy link')}</span></button>`)}
 <div class="guide-grid"><div class="info"><div class="recipe"><a class="inline" href="${href('gear')}#${id}">${l(r.gear)} ${i('right')}</a>
 <dl>${params.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
 <div class="timer" data-duration="${r.timer}"><div>${i('clock')}${t('實際沖煮計時','Brew timer')}</div><div><output role="timer" aria-live="off"></output><button class="round run" aria-label="${t('開始或暫停計時','Start or pause timer')}">${i('play')}${i('pause')}</button><button class="round reset" aria-label="${t('重設計時','Reset timer')}">${i('reset')}</button></div><small>${l(r.start)}${r.prepMinutes?t(' 另預留約 '+r.prepMinutes+' 分鐘秤豆、研磨，不含預熱。',' Allow about '+r.prepMinutes+' extra minutes to weigh and grind, excluding preheating.'):''}</small></div></div></div>
 <div><ol>${r.steps.map(([key,zh,eng,body,copy],j)=>`<li id="step-${j+1}" data-step="${key}"><span>${pad(j+1)}</span><div><h3>${t(zh,eng)}${key==='spray'?`<small>${t('選用','Optional')}</small>`:''}</h3><p>${t(body,copy)}</p></div></li>`).join('')}</ol>
 <aside><h3>${i('cup')}${t('調整下一杯','Dial in your next cup')}</h3><p>${l(r.tip)}</p></aside>
 <p class="source">Brew Island · ${t('延伸閱讀','Further reading')} · <a href="${sources[index][1]}">${sources[index][0]}</a></p></div></div></section>
 ${travel}
 <dialog aria-labelledby="step-name"><div class="dialog-bar"><span class="caps"></span>${helper}${sound}${langLink}<button class="round close" aria-label="${t('關閉','Close')}">${i('close')}</button></div>
 <div class="progress"></div>
 <div class="demo"><div class="worktop"><button class="art"></button><div class="advice" aria-live="polite"><div><b>${t('小葵','Aoi')}</b><span></span></div><img alt="" width="150" height="219"></div></div><div class="instructions"><div aria-live="polite"><div class="caps" id="counter"></div><h2 id="step-name"></h2><p></p></div>
 <div class="demo-controls"><button class="round prev" aria-label="${t('上一步','Back one step')}">${i('left')}</button><button class="pill primary act"></button></div>
 <div class="options"><button class="inline skip">${t('略過噴水','Skip misting')}</button><button class="inline switch"></button></div></div></div></dialog>`
 }

 function partsGuide(){
  return titleRow(t('認識義式咖啡機','Inside the espresso machine'),'ESPRESSO MACHINE')+
   `<section class="parts"><div class="plate"><div class="press-plate"><img src="/assets/espresso.webp" width="1536" height="1024" alt="${t('義式咖啡機構造','Espresso machine parts')}">${brewArt('espresso')}</div>
   ${parts.map(([x,y,zh,eng],j)=>`<button style="left:${x}%;top:${y}%" aria-label="${j+1} · ${t(zh,eng)}" aria-pressed="${j===0}">${j+1}</button>`).join('')}</div>
   <div class="parts-list">${parts.map((a,j)=>`<details name="parts" ${j?'':'open'}><summary><span>${j+1}</span>${a[2+en]}${i('down')}</summary><p>${a[4+en]}</p></details>`).join('')}</div>
   </section>`
 }
 function articles(){
 const places=regions.map((a,j)=>`<article><div class="caps">0${j+1} / ${a[1].split(',')[0]}</div><h2>${l(a)}</h2><p>${a[4+en]}</p><div><a class="inline" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(a[2])}">${i('pin')} ${t('地圖','Map')}</a><a class="inline" href="${text(a[3])}">${t('官方介紹','Local guide')}</a></div></article>`).join('')
 const gear=[...recipes,...accessories].map((x,j)=>`<article id="${x.id}">${miniature(x.id)}<div><h3>${l(x.gear)}</h3><p>${l(x.why)}</p>${j<7?`<a class="inline" href="${href(x.id)}">${t('體驗沖煮','Try brewing')} ${i('right')}</a>`:''}</div></article>`).join('')
 return tw?`<div class="feature banner"><img src="/assets/taiwan.webp" width="768" height="512" alt="${t('阿里山的咖啡果實與登山鐵路插畫','Coffee cherries and a mountain railway in Alishan')}"><div>${eyebrow('TAIWAN COFFEE')}<h1>${t('台灣咖啡之旅','Coffee in Taiwan')}</h1><p>${description}</p></div></div><section class="places">${places}</section>
 <aside><h2>${t('怎麼挑一包台灣豆？','Choosing a bag to take home')}</h2><p>${t('看看包裝上的生產地、莊園、品種、處理法和烘焙日期，確認咖啡豆是在台灣種植。第一次比較產地時，挑兩款烘焙度相近、處理法相同的豆子，用同一個手沖配方各泡一杯。','Check the growing region, farm, variety, processing method and roast date. Look for beans grown in Taiwan. To compare regions, choose two lots with similar roasts and the same process. Brew each with the same pour-over recipe.')}</p><a class="inline" href="${href('pour-over')}">${t('試試手沖咖啡','Try a pour over')} ${i('right')}</a></aside>`:
 `<div class="heading">${eyebrow('COFFEE EQUIPMENT')}<h1>${t('咖啡器具圖鑑','Coffee equipment')}</h1><p>${description}</p></div>${partsGuide()}${titleRow(t('怎麼選咖啡機？','Which machine suits you?'),'MACHINES')}<section class="machines">${machines.map((x,j)=>`<article>${machineArt(j)}<h3>${l(x)}</h3><p>${x[2+en]}</p></article>`).join('')}</section>${titleRow(t('沖煮器具','Brewing tools'),'BREWING TOOLS')}<section class="gear">${gear}</section>${travel}`
 }
 const content=r?methodPage():articles()
 return `<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${text(title)}</title>
<meta name="robots" content="max-image-preview:large">
<meta name="description" content="${text(description)}">
<meta name="theme-color" content="#fcf8ee">
<link rel="canonical" href="${url}">
${Object.entries(alternates(id)).map(([lang,url])=>`<link rel="alternate" hreflang="${lang}" href="${url}">`).join('\n')}
<meta property="og:title" content="${text(title)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Brew Island">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="${t('zh_TW','en_US')}">
<meta property="og:description" content="${text(description)}">
<meta property="og:locale:alternate" content="${t('en_US','zh_TW')}">
<meta property="og:image" content="${image}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${text(alt)}">
<meta name="twitter:title" content="${text(title)}">
<meta name="twitter:description" content="${text(description)}">
<meta name="twitter:image" content="${image}">
<meta name="twitter:image:alt" content="${text(alt)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/icon.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="/assets/icon.png">
<link rel="preload" as="font" type="font/woff2" href="/fonts/fraunces.woff2" crossorigin>
${!en?'<link rel="preload" as="font" type="font/woff2" href="/fonts/serif-tc.woff2" crossorigin>':''}
<link rel="stylesheet" href="/style.css?v=${version('style.css')}">
<link rel="stylesheet" href="/motion.css?v=${version('motion.css')}">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':schema})}</script>
<script type="module" src="/site.js?v=${version('site.js')}"></script>
${main?`<style>
@media (max-width: 360px) { .methods { margin-inline: -4%; } }
/* SecTools.tw support */
.st-support { display: flex; justify-content: center; align-items: center; box-sizing: border-box; width: auto; padding: 0; }
footer .wrap { flex-wrap: wrap; }
@media (max-width: 720px) { footer .st-support { grid-column: 1 / -1; justify-content: flex-start; } }
.st-support a.st-coffee {
  display: inline-flex; align-items: center; justify-content: center;
  box-sizing: border-box; max-width: 100%; width: fit-content; min-height: 44px;
  padding: 8px; gap: 6px; border: 0; border-radius: 4px;
  background: transparent; color: inherit; text-decoration: none; text-transform: none;
  font: 500 14px/1.4 system-ui, sans-serif; letter-spacing: normal; white-space: nowrap;
}
.st-support a.st-coffee svg { flex: none; width: 16px; height: 16px; fill: none; stroke: currentColor; }
.st-support a.st-coffee span { font: inherit; color: inherit; letter-spacing: inherit; }
.st-support a.st-coffee:hover { background: transparent; color: inherit; text-decoration: underline; text-underline-offset: 3px; }
.st-support a.st-coffee:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }
@media print { .st-support, a.st-coffee { display: none; } }
</style>`:''}</head>
<body data-method="${id}" id="top">${header}<main class="wrap">${content}</main>${footer}</body></html>`
}
for(const id of routes) for(const en of [0,1]){
 const dir='docs'+path(id,en)
 mkdirSync(dir,{recursive:true})
 writeFileSync(dir+'index.html',render(id,en))
}
writeFileSync('docs/sitemap.xml',sitemap(routes))
writeFileSync('docs/robots.txt',`User-agent: *
Allow: /
Sitemap: ${host}/sitemap.xml
`)
writeFileSync('docs/404.html',`<!doctype html><html lang="zh-Hant-TW"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>404 | Brew Island</title><link rel="stylesheet" href="/style.css"><main class="wrap heading"><img width="160" src="/assets/mini-pour-over.webp" alt=""><h1>404</h1><p>找不到這個頁面。 Page not found.</p><a class="pill primary" href="/">回到沖煮體驗</a> <a class="pill" href="/en/">Brew in English</a></main></html>`)
