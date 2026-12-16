const notes={
 weigh:['我先把秤歸零，這樣就只會秤到豆子的重量。','I’ll tare the scale so we only weigh the beans.'],
 spray:['一點點霧氣就夠囉。也可以直接跳過這步！','A tiny mist is plenty. We can skip this step too!'],
 grind:['聞聞看，剛磨好的豆子最適合記住乾香。','Take a moment to smell the dry grounds before adding water.'],
 tamp:['跟我一起把手腕擺直，平平地往下壓。','Keep your wrist straight and press evenly with me.'],
 lock:['我先對準卡榫，再把手柄轉到鎖定位置。','I’ll line up the tabs before turning the handle to lock it.'],
 extract:['看杯子下面的秤，流到 36 g 就停。','Watch the scale under the cup. We’ll stop at 36 g.'],
 filter:['先看一眼，濾紙邊緣有沒有翹起來？','Check the paper. Are all the edges sitting flat?'],
 bloom:['看，粉層冒出小氣泡了！先讓它排氣。','See those tiny bubbles? Let the coffee release gas.'],
 pour:['我慢慢繞圈，讓每一處咖啡粉都碰到水。','I’ll pour in circles to reach every bit of coffee.'],
 drip:['等最後的水流變成小水滴，就可以移開濾器。','Once the stream becomes a few drips, I’ll lift the filter.'],
 water:['先看水位，再開始加熱。','Let’s check the water level before heating.'],
 dose:['摩卡壺只要輕輕刮平，不用壓粉。','Just level the moka basket. Leave the tamper aside.'],
 heat:['火力小一點，咖啡才會穩穩地流出來。','A low flame gives us a gentler flow.'],
 serve:['我來倒咖啡，你先聞聞熱騰騰的香氣。','I’ll pour. Take in the aroma while it’s hot.'],
 steep:['示範會快轉，實際沖煮時記得用下方計時器。','I’ll speed this part up. Use the guide timer when brewing for real.'],
 press:['慢慢來，遇到阻力時先停一下。','Go slowly. If you feel resistance, pause.'],
 rise:['看玻璃管，水正從下壺往上走。','Look at the tube. Water is rising from the globe.'],
 drain:['移開熱源後，咖啡就流回下壺囉！','As the globe cools, the coffee flows back down!'],
 chill:['這杯交給冰箱，明早一起喝吧！','Let the fridge do the work. We’ll have it in the morning!'],
 ice:['先嚐一口，再決定要加多少水。','Let’s taste it over ice before adding water.'],
 done:['你的咖啡好了，請慢用！','Your coffee is ready. Enjoy!']
}
export function guideNote(key,id,en){
 if(key==='water'&&id==='moka-pot')return en?'I’ll keep the water below the valve.':'我會留意水位，讓安全閥露在水面上。'
 if(key==='grind'&&id==='espresso')return en?'I’ll use a fine grind to slow the shot down.':'我用細研磨，讓熱水慢一點穿過粉餅。'
 return notes[key][Number(en)]
}
