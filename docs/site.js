import { draw } from './illustrations.js'
import { guideNote } from './aoi.js'
const $=selector=>document.querySelector(selector)
const $$=selector=>[...document.querySelectorAll(selector)]
const en=document.documentElement.lang==='en'
const t=(zh,eng)=>en?eng:zh
const id=document.body.dataset.method
const pad=n=>String(n).padStart(2,'0')
const disabledMotion=matchMedia('(prefers-reduced-motion: reduce)')
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries)entry.target.classList.toggle('out-of-view',!entry.isIntersecting)
 })
 $$('.ink-motion,.machine-illustration').forEach(art=>observer.observe(art))
}
const store={
 get(key){try{return localStorage.getItem('island-'+key)}catch{return null}},
 set(key,value){try{localStorage.setItem('island-'+key,value)}catch{ /* Private browsing */ }}
}
const menu=$('.hamburger')
function toggleMenu(open){
 $('#nav').classList.toggle('open',open)
 menu.setAttribute('aria-expanded',String(open))
}
menu.onclick=()=>toggleMenu(!$('#nav').classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)})
$('.mast .lang').addEventListener('click',e=>{
 const fragment=location.hash
 if(/^#([a-z0-9-]+)$/.test(fragment) && document.getElementById(fragment.slice(1)))e.currentTarget.hash=fragment
})

let enabled=store.get('sound')==='on',audio
function unlock(){
 if(!enabled||!window.AudioContext)return
 audio??=new AudioContext()
 if(audio.state==='suspended')audio.resume().catch(()=>{})
}
function chime(frequency=620,delay=0,duration=.24){
 if(!enabled||!audio)return
 const osc=audio.createOscillator(),gain=audio.createGain(),start=audio.currentTime+delay
 osc.type='sine'
 osc.frequency.value=frequency
 gain.gain.setValueAtTime(.0001,start)
 gain.gain.exponentialRampToValueAtTime(.09,start+.018)
 gain.gain.exponentialRampToValueAtTime(.0001,start+duration)
 osc.connect(gain).connect(audio.destination)
 osc.start(start)
 osc.stop(start+duration)
}
function soundState(){
 $$('.sound').forEach(b=>b.setAttribute('aria-pressed',String(enabled)))
}
soundState()
$$('.sound').forEach(btn=>btn.onclick=()=>{
 enabled=!enabled
 store.set('sound',enabled?'on':'off')
 soundState()
 unlock()
 chime()
})
function timer(){
 const box=$('.timer'),output=$('output'),button=$('.run')
 const key='timer-'+id,seconds=Number(box.dataset.duration),defaultText=$('.timer small').textContent
 let remaining=seconds*1000,until=0,interval
 function save(){store.set(key,JSON.stringify({remaining,until}))}
 function update(){
  if(until)remaining=Math.max(0,until-Date.now())
  if(!remaining&&until){
   until=0
   clearInterval(interval)
   save()
   chime(520);chime(780,.2);chime(1040,.4,.46)
  }
  const n=Math.ceil(remaining/1000)
  output.textContent=(seconds>=3600?pad(Math.floor(n/3600))+':':'')+pad(Math.floor(n/60)%60)+':'+pad(n%60)
  box.classList.toggle('running',!!until)
  box.classList.toggle('finished',!remaining)
  $('.timer small').textContent=remaining?defaultText:t('時間到！','Time’s up!')
 }
 function restore(){
  clearInterval(interval)
  const data=JSON.parse(store.get(key)||'null')
  if(data&&Number.isFinite(data.remaining)&&Number.isFinite(data.until)){
   remaining=data.remaining;until=data.until
  }
  update()
  if(until)interval=setInterval(update,250)
 }
 button.onclick=()=>{
  unlock()
  if(until){remaining=Math.max(0,until-Date.now());until=0;clearInterval(interval)}
  else{
   remaining||=seconds*1000
   until=Date.now()+remaining
   interval=setInterval(update,250)
  }
  save();update()
 }
 $('.reset').onclick=()=>{remaining=seconds*1000;until=0;clearInterval(interval);save();update()}
 window.addEventListener('pageshow',restore)
 window.addEventListener('storage',e=>{if(e.key==='island-'+key)restore()})
 restore()
}
function guide(){
 const methods=$('.methods'),current=$('.method[aria-current]')
 methods.scrollLeft=current.offsetLeft-methods.offsetLeft-(methods.clientWidth-current.clientWidth)/2
 const share=$('.share'),message=$('.share span'),original=message.textContent
 let resetLabel
 share.onclick=async()=>{
  const url=$('link[rel=canonical]').href+'#guide'
  try{
   await navigator.clipboard.writeText(url)
   message.textContent=t('已複製','Copied')
   clearTimeout(resetLabel)
   resetLabel=setTimeout(()=>message.textContent=original,2200)
  }catch{window.prompt(t('複製這個網址','Copy this URL'),url)}
 }
 const track=()=>$$('nav a').slice(0,2).forEach((a,j)=>{
  const active=$('#guide').getBoundingClientRect().top<innerHeight*.5?1:0
  if(active===j)a.setAttribute('aria-current','location')
  else a.removeAttribute('aria-current')
 })
 addEventListener('scroll',track,{passive:true})
 track()
}
const verbs={
 weigh:['秤豆','Weigh'],spray:['噴水','Mist'],grind:['磨豆','Grind'],tamp:['填壓','Tamp'],lock:['旋轉把手','Lock in'],extract:['開始萃取','Extract'],
 pour:['注水','Pour'],filter:['裝濾紙','Fit filter'],bloom:['悶蒸','Bloom'],drip:['過濾','Filter'],water:['加水','Add water'],dose:['填粉','Fill basket'],heat:['加熱','Heat'],serve:['倒杯','Pour'],
 steep:['浸泡','Steep'],press:['下壓','Press'],rise:['加熱','Heat'],drain:['移開熱源','Remove heat'],ice:['加冰','Add ice'],chill:['冷藏','Chill']
}
function simulator(){
 const dialog=$('dialog'),art=$('.art'),action=$('.act'),skip=$('.skip'),change=$('.switch'),back=$('.prev'),switchLang=$('dialog .lang')
 const steps=$$('li[data-step]').map(el=>({key:el.dataset.step,title:el.querySelector('h3').firstChild.textContent,copy:el.querySelector('p').textContent}))
 const name=$('h1').textContent
 const replay=t('再沖一杯','Brew again')
 let index=0,auto=false,paused=false,running=false,elapsed=0,frame=0,last=0,painted=-1
 const done=()=>index===steps.length
 const key=()=>steps[index]?.key||'done'
 let assisted=store.get('aoi')!=='off'
 function showGuide(){
  document.body.classList.toggle('assisted',assisted)
  $$('.helper').forEach(btn=>btn.setAttribute('aria-pressed',String(assisted)))
  $('.actions [data-open="auto"] span').textContent=assisted?t('請小葵示範','Let Aoi brew'):t('自動示範','Watch demo')
  if(!assisted||!dialog.open)return
  $('.advice span').textContent=guideNote(key(),id,en)
  const pose=done()?'serve':index===0?'hello':'tips'
  $('.advice img').src='/assets/aoi-'+pose+'.webp'
 }
 $$('.helper').forEach(btn=>btn.onclick=()=>{
  assisted=!assisted
  store.set('aoi',assisted?'on':'off')
  showGuide()
 })
 showGuide()
 const drawAt=q=>art.innerHTML=draw(id,key(),q)
 function controls(){
  action.textContent=done()?replay:auto?(paused?t('繼續播放','Resume'):t('暫停示範','Pause')):running?t('進行中…','Brewing…'):t(...verbs[key()])
  action.setAttribute('aria-disabled',String(!auto&&running))
  art.setAttribute('aria-label',t('點選插畫 · ','Tap illustration · ')+action.textContent)
  art.setAttribute('aria-disabled',String(!auto&&running))
  back.disabled=!index
  skip.hidden=key()!=='spray'||(!auto&&running)
  change.textContent=done()?t('查看沖煮指南','Read brew guide'):auto?t('換我操作','Try it myself'):t('自動示範','Watch demo')
  switchLang.hash=`demo-${index+1}-${auto?paused?'paused':'auto':'manual'}`
 }
 function render(){
  cancelAnimationFrame(frame)
  elapsed=0;painted=-1;running=false
  $('.dialog-bar span').textContent=name+'  /  '+t('沖煮體驗','Brew Lab')
  $('.progress').innerHTML=steps.map((_,j)=>`<span class="${j<index?'done':j===index?'current':''}"></span>`).join('')
  $('#counter').textContent=done()?'BREW COMPLETE':`STEP ${pad(index+1)} / ${pad(steps.length)}`
  $('#step-name').textContent=done()?t('咖啡完成了！','Coffee is ready!'):steps[index].title
  $('.instructions p').textContent=done()?$('aside p').textContent:steps[index].copy
  drawAt(done()?1:0)
  showGuide()
  controls()
  if(done()){chime(523);chime(659,.13);chime(784,.26,.5)}
  else if(auto&&!paused)start()
 }
 function move(n){
  index=Math.max(0,Math.min(steps.length,n))
  render()
 }
 function tick(now){
  elapsed+=Math.min(now-last,200)
  last=now
  const delay=auto?550:0, duration=auto?3000:disabledMotion.matches?100:1360
  const hold=auto?1900:disabledMotion.matches?100:320
  const progress=Math.min(1,Math.max(0,(elapsed-delay)/duration))
  const position=disabledMotion.matches?(progress<.35?0:1):Math.floor(progress*65)/65
  if(position!==painted){drawAt(position);painted=position}
  if(elapsed>=delay+duration+hold){move(index+1);return}
  frame=requestAnimationFrame(tick)
 }
 function start(){
  if(running||done())return
  running=true
  last=performance.now()
  controls()
  if(!elapsed)chime(310+index*45,0,.16)
  frame=requestAnimationFrame(tick)
 }
 function play(){
  unlock()
  if(done()){paused=false;move(0);return}
  if(auto&&running){
   cancelAnimationFrame(frame);paused=true;running=false;controls()
  }else if(!running){paused=false;start()}
 }
 function open(mode,step=0){
  auto=mode!=='manual';paused=mode==='paused';index=step
  dialog.showModal();render()
  action.focus({preventScroll:true})
 }
 $$('[data-open]').forEach(b=>b.onclick=()=>{unlock();open(b.dataset.open)})
 action.onclick=art.onclick=play
 back.onclick=()=>move(index-1)
 skip.onclick=()=>move(index+1)
 change.onclick=()=>{
  if(done()){dialog.close();location.hash='guide';$('#guide').scrollIntoView();return}
  unlock();auto=!auto;paused=false;render()
 }
 $('.close').onclick=()=>dialog.close()
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()})
 dialog.addEventListener('close',()=>{cancelAnimationFrame(frame);running=false})
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&auto&&running){cancelAnimationFrame(frame);paused=true;running=false;controls()}})
 const resume=location.hash.match(/^#demo-(\d+)-(manual|auto|paused)$/)
 if(resume && +resume[1]>=1 && +resume[1]<=steps.length+1){
  history.replaceState(null,'',location.pathname+location.search)
  open(resume[2],+resume[1]-1)
 }
}
if($('dialog')){timer();guide();simulator()}


if($('.parts')){
 const details=$$('.parts details'),pins=$$('.plate button')
 function selectPart(j){
  details.forEach((panel,index)=>{
   panel.open=j===index
   pins[index].setAttribute('aria-pressed',String(index===j))
  })
 }
 pins.forEach((b,j)=>{
  b.onclick=()=>selectPart(j)
  details[j].querySelector('summary').onclick=e=>{
   e.preventDefault()
   selectPart(details[j].open?-1:j)
  }
 })
}
