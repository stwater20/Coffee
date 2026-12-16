import {existsSync,readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {recipes} from './recipes.mjs'
import {parts,regions,machines,accessories} from './features.mjs'
import {draw} from '../docs/illustrations.js'
import {guideNote} from '../docs/aoi.js'

const read=file=>readFileSync('docs/'+file,'utf8')
const host='https://coffee.sectools.tw'
assert.equal(read('CNAME').trim(),new URL(host).hostname)
assert.ok(read('robots.txt').includes(host+'/sitemap.xml'))
const urls=Array.from(read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g),m=>m[1])
assert.equal(new Set(urls).size,(recipes.length+2)*2)
const titles=new Set()
const descriptions=new Set()
const css=read('motion.css')
assert.match(css,/prefers-reduced-motion:reduce/)
for(const [,key] of css.matchAll(/animation:([\w-]+)/g)){
 assert.ok(css.includes('@keyframes '+key+'{'),'Missing keyframes '+key)
}
assert.match(read('site.js'),/get\('aoi'\)!=='off'/)
let frames=0
for(const url of urls){
 const {pathname}=new URL(url)
 const html=read(pathname+'index.html')
 const zh=pathname.replace(/^\/en\//,'/')
 const lang=zh===pathname?'zh-Hant-TW':'en'
 assert.ok(html.includes(`lang="${lang}"`))
 assert.ok(html.includes(`rel="canonical" href="${url}"`))
 assert.ok(html.includes(`hreflang="zh-Hant-TW" href="${host+zh}"`))
 assert.ok(html.includes(`hreflang="en" href="${host}/en${zh}"`))
 const links=Array.from(html.matchAll(/rel="alternate" hreflang="(.*?)" href="(.*?)"/g))
 const sitemapEntry=read('sitemap.xml').split('<loc>'+url+'</loc>')[1].split('</url>')[0]
 assert.equal(links.length,4)
 for(const [,hreflang,href] of links){
  assert.ok(urls.includes(href))
  assert.ok(sitemapEntry.includes(`hreflang="${hreflang}" href="${href}"`))
 }
 assert.doesNotMatch(html,/i-external|\u2197|&#(?:x2197|8599);|&nearr;/i)
 assert.doesNotMatch(html,/<image\b[^>]*"[a-z-]+="/i)
 assert.match(html,/rel="icon" href="\/assets\/icon.png"/)
 assert.match(html,/href="\/motion.css\?v=[\da-f]+"/)
 const description=html.match(/<meta name="description" content="(.+?)">/)[1]
 assert.ok(!descriptions.has(description))
 descriptions.add(description)
 const credit=html.match(/<a class="sec" href="https:\/\/sectools.tw\/">(.*?)<\/a>/)?.[1]
 assert.equal(credit,lang==='en'?'Designed and maintained by <b>SecTools.tw</b>':'由 <b>SecTools.tw</b> 設計與維護')
 assert.ok(!html.includes('undefined'))
 assert.equal((html.match(/<h1>/g)||[]).length,1)
 const title=html.match(/<title>(.+?)<\/title>/)[1]
 assert.ok(!titles.has(title))
 titles.add(title)
 const ids=Array.from(html.matchAll(/\sid="([^"]+)"/g),m=>m[1])
 assert.equal(ids.length,new Set(ids).size)
 for(const [,link] of html.matchAll(/(?:href|src|property="og:image" content)="([^"]+)"/g)){
  if(!link.startsWith('/')&&!link.startsWith('#')&&!link.startsWith(host))continue
  const target=new URL(link,url)
  const file=target.pathname+(target.pathname.endsWith('/')?'index.html':'')
  assert.ok(existsSync('docs'+file),url+' missing '+link)
  if(target.hash)assert.ok(read(file).includes(`id="${target.hash.slice(1)}"`),url+' missing '+link)
 }
 const schema=JSON.parse(html.match(/ld\+json">(.+?)<\/script>/)[1])['@graph']
 assert.equal(schema[1].url,url)
 assert.equal(schema[1].inLanguage,lang)
 assert.equal(schema[1].mainEntity['@id'],schema[2]['@id'])
 if(zh!=='/')assert.equal(schema[3].itemListElement.at(-1).item,url)
 const art=Array.from(html.matchAll(/class="ink-motion" data-art="([\w-]+)"/g),m=>m[1])
 if(zh==='/gear/'){
  assert.equal(html.match(/<details /g).length,parts.length)
  assert.deepEqual(art,['espresso',...[...recipes,...accessories].map(x=>x.id)])
  assert.equal(html.match(/class="machine-illustration"/g).length,machines.length)
  assert.equal(schema[2].numberOfItems,recipes.length+accessories.length)
  continue
 }
 if(zh==='/taiwan/'){
  assert.equal(html.match(/maps\/search/g).length,regions.length)
  assert.equal(schema[2].numberOfItems,regions.length)
  continue
 }
 const rec=recipes.find(r=>r.id===(zh.split('/')[1]||'espresso'))
 assert.ok(html.includes(`data-duration="${rec.timer}"`))
 assert.deepEqual(art,[rec.id,...recipes.map(x=>x.id)])
 assert.equal(schema[2]['@type'],'Recipe')
 assert.ok(schema[2].recipeIngredient.length>=2)
 assert.equal(schema[2].recipeInstructions.length,rec.steps.length)
 for(const [j,step] of schema[2].recipeInstructions.entries()){
  assert.equal(step.url,url+'#step-'+(j+1))
  assert.ok(html.includes('id="step-'+(j+1)+'"'))
  assert.equal(step.text,rec.steps[j][lang==='en'?4:3])
 }
 assert.equal(html.match(/data-step=/g).length,rec.steps.length)
 for(const [key] of [...rec.steps,['done']]){
  assert.ok(guideNote(key,rec.id,lang==='en'))
  if(lang!=='en')continue
  for(let tick=0;tick<=65;tick++){
   const frame=draw(rec.id,key,tick/65)
   assert.ok(frame.endsWith('</svg>')&&frame.length>1500)
   assert.doesNotMatch(frame,/undefined|NaN|Infinity|(?:height|width|rx|ry)="-\d/)
   frames++
  }
 }
}
console.log(`Verified ${titles.size} pages, ${recipes.length} recipes and ${frames} SVG frames.`)
