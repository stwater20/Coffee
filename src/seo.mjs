import { recipes } from './recipes.mjs'
import { accessories, regions } from './features.mjs'

export const host='https://coffee.sectools.tw'
export const path=(id,en)=>(en?'/en/':'/')+(id==='espresso'?'':id+'/')
export function alternates(id){
 const zh=host+path(id,0)
 return {'zh-Hant-TW':zh,'zh-Hant':zh,'en':host+path(id,1),'x-default':zh}
}
export function sitemap(ids){
 const entries=ids.flatMap(id=>[0,1].map(en=>{
  const links=Object.entries(alternates(id)).map(([lang,href])=>
   `    <xhtml:link rel="alternate" hreflang="${lang}" href="${href}"/>`)
  return ['  <url>',`    <loc>${host+path(id,en)}</loc>`,...links,'  </url>'].join('\n')
 }))
 return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`
}

// Derive search snippets, visible step anchors, tools and ingredient amounts from
// the same recipe. The timer measures just one stage for espresso and siphon.
export function metadata({id,en,r,lang,label,l,t}){
 const home=id==='espresso',tw=id==='taiwan',moka=id==='moka-pot'
 const url=host+path(id,en)
 const cover=tw?'taiwan':r?id:'espresso'
 const alt=tw?t('阿里山的咖啡莊園與登山鐵路','A coffee farm beside the Alishan mountain railway'):
  r?l(r.gear)+' · '+label:t('義式咖啡機與沖煮把手','Espresso machine and portafilter')
 const coffeeName=({'pour-over':'Pour-Over Coffee','moka-pot':'Moka Pot Coffee','french-press':'French Press Coffee',siphon:'Siphon Coffee',aeropress:'AeroPress Coffee'})[id]||label
 const title=(home?t('咖啡沖煮模擬器｜義式濃縮、手沖等 7 種咖啡教學','Espresso Simulator & 7 Coffee Brewing Guides'):
  r?t((id==='french-press'?'法式濾壓壺':label)+'教學｜研磨度、沖煮步驟與計時器','How to Make '+coffeeName+' | Recipe & Timer'):
  tw?t('台灣咖啡產區旅行｜阿里山、古坑與東山','Taiwan Coffee Guide | Alishan, Gukeng & Dongshan'):
  t('咖啡器具圖鑑｜咖啡機種類、磨豆機與沖煮器材','Coffee Equipment Guide | Machines, Grinders & Brewers'))+' | Brew Island'
 const description=snippet(id,r,t)
 const image=host+'/assets/social-'+cover+'.jpg'
 const site={'@type':'WebSite','@id':host+'/#website',name:'Brew Island',url:host+'/',inLanguage:['zh-Hant-TW','en']}
 const page={'@type':r?'WebPage':'CollectionPage','@id':url+'#page',url,name:title,description,inLanguage:lang,
  isPartOf:{'@id':site['@id']},primaryImageOfPage:{'@type':'ImageObject',url:image,width:1200,height:630,caption:alt}}
 const schema=[site,page]
 if(r){
  const water=home?t('93°C 熱水','Hot water at 93°C'):moka?t('常溫水至安全閥下緣','Room-temperature water to just below the valve'):l(r.water)
  const recipe={'@type':'Recipe','@id':url+'#recipe',name:t(label+'沖煮配方',coffeeName+' Recipe'),url:url+'#guide',
   inLanguage:lang,description:l(r.desc).replace('\n',en?' ':''),image:[host+'/assets/'+id+'.webp',image],
   author:{'@type':'Organization',name:'Brew Island',url:host+'/'},
   keywords:[label,l(r.gear),l(r.grind)].join(', '),
   recipeCategory:t('咖啡飲品','Drink'),
   recipeIngredient:[r.dose+t(' g 咖啡豆',' g coffee beans'),water],
   tool:[{'@type':'HowToTool',name:l(r.gear)}],
   recipeInstructions:r.steps.map((s,j)=>({'@type':'HowToStep',name:s[1+en],text:s[3+en],url:url+'#step-'+(j+1),position:j+1}))}
  // Keep preparation separate from the displayed brew timer. Siphon times only steeping.
  if(id!=='siphon'){
   recipe.prepTime='PT'+r.prepMinutes+'M'
   recipe.cookTime='PT'+r.timer+'S'
  }
  if(home)recipe.recipeCuisine=t('義式','Italian')
  if(home)recipe.recipeYield=t('36 g 義式濃縮','36 g espresso')
  if(id==='cold-brew')recipe.recipeIngredient.push(t('冰塊','Ice'))
  schema.push(recipe)
 }else{
  const names=tw?regions.map(l):[...recipes,...accessories].map(x=>l(x.gear))
  schema.push({'@type':'ItemList','@id':url+'#list',name:label,numberOfItems:names.length,
   itemListElement:names.map((name,j)=>({'@type':'ListItem',position:j+1,name}))})
 }
 page.mainEntity={'@id':schema[2]['@id']}
 if(!home){
  const crumbs={'@type':'BreadcrumbList','@id':url+'#breadcrumbs',itemListElement:[
   {'@type':'ListItem',position:1,name:'Brew Island',item:host+path('espresso',en)},
   {'@type':'ListItem',position:2,name:label,item:url}]}
  page.breadcrumb={'@id':crumbs['@id']}
  schema.push(crumbs)
 }
 return {title,description,schema,image,alt}
}

// Each method answers a different question in the search result.
function snippet(id,r,t){
 const grams=r?.dose,water=r?.water[0].split(' ')[0]
 switch(id){
 case 'espresso':
  return t('從義式濃縮、手沖到冷萃，跟著插畫動手泡咖啡，或播放自動示範。學會研磨、填壓與萃取，搭配七種沖煮配方、計時器、咖啡機圖鑑與台灣產區指南。','Brew espresso step by step, watch animated demonstrations and explore seven coffee recipes with built-in timers, equipment guides and coffee farms in Taiwan.')
 case 'pour-over':
  return t(`手沖咖啡的粉水比怎麼抓？用 ${grams} g 咖啡粉配 ${water} g 水，從 1 比 16 開始。看插畫練習悶蒸 30 秒、分段繞圈注水，再用 3 分鐘計時器試沖。`,`Try a 1 to 16 pour-over ratio with ${grams} g of coffee and ${water} g of water. Watch the 30-second bloom, practice pouring in stages and time your brew.`)
 case 'moka-pot':
  return t(`摩卡壺的水要加到哪裡？咖啡粉需要填壓嗎？以三人份摩卡壺和 ${grams} g 中細粉為例，跟著動畫學會看水位、填滿粉槽、調整火力與判斷離火時機。`,`Brew with a three-cup moka pot and ${grams} g of medium-fine coffee. See where to fill the base, how to level the grounds and when to take the pot off the heat.`)
 case 'french-press':
  return t(`法式濾壓壺怎麼用？將 ${grams} g 粗磨咖啡粉和 ${water} g 熱水浸泡 4 分鐘。跟著動畫緩慢壓下濾網，學會倒出咖啡時把沉澱留在壺底。`,`Steep ${grams} g of coarse coffee in ${water} g of water with the four-minute French press timer. Watch how to press gently and pour without disturbing the sediment.`)
 case 'aeropress':
  return t(`用愛樂壓在 2 分鐘內泡一杯咖啡。準備 ${grams} g 中細粉與 ${water} g、${r.temp} 的熱水，跟著動畫裝濾紙、浸泡，最後用 30 秒輕壓活塞。`,`Make AeroPress coffee in two minutes with ${grams} g of coffee and ${water} g of water at ${r.temp}. Learn to fit the filter, time the steep and press for 30 seconds.`)
 case 'siphon':
  return t(`虹吸壺的水怎麼上升，又如何回流？用 ${grams} g 咖啡粉與 ${water} g 水，跟著插畫了解上下壺的變化。加粉時啟動 1 分鐘浸泡計時器。`,`Watch water rise and coffee flow back down in a siphon brewer. Use ${grams} g of coffee and ${water} g of water, then time the one-minute steep in the upper chamber.`)
 case 'cold-brew':
  return t(`冷萃咖啡要泡多久？把 ${grams} g 粗磨咖啡粉和 ${water} g 冷水放進冰箱，冷藏 8 小時。跟著插畫練習過濾和加冰，隔天用同一瀏覽器查看計時進度。`,`Make cold brew overnight with ${grams} g of coarsely ground coffee and ${water} g of cold water. Set the eight-hour fridge timer and learn to strain and serve over ice.`)
 case 'taiwan':
  return t('沿著台灣西部山線，走訪雲林古坑、嘉義阿里山與台南東山，跟著地圖認識台灣咖啡與在地莊園。','Explore three Taiwanese coffee regions with maps and tasting ideas, from Gukeng and Alishan to Coffee Road 175 in Dongshan.')
 case 'gear':
  return t('比較半自動、全自動、膠囊與滴濾咖啡機的操作差異。點選義式機插畫認識沖煮頭和蒸氣棒，再從九種咖啡器具圖解找到適合你的沖煮方式。','Compare semi-automatic, bean-to-cup, capsule and drip machines. Explore the interactive espresso machine diagram and nine illustrated brewing tools.')
 }
}
