// Each pair has a Traditional Chinese and an English edition. Times are for real brewing.
export const recipes = [
{
 id:'espresso', prepMinutes:2, name:['義式濃縮','Espresso'], dose:18, time:['25–30 秒','25–30 sec'], timer:28,
 grind:['細研磨','Fine'], water:['36 g 咖啡液','36 g espresso'], temp:'93°C',
 desc:['用高壓熱水穿過細緻的咖啡粉，萃取出一小杯\n帶有金色油脂、口感濃厚的義式濃縮。','Hot water meets finely ground coffee under pressure. A short, rich shot emerges beneath a layer of golden crema.'],
 gear:['半自動義式咖啡機','Espresso machine'],
 why:['幫浦推動熱水穿過粉餅。想練習研磨、填壓，也想打奶泡做拿鐵，可以從半自動機開始。挑選時先看粉碗容量、溫控和蒸氣棒。','A pump forces water through a compact puck. Choose a semi-automatic if you want to dial in shots and steam milk. Compare basket capacity, temperature control and steam wands.'],
 tip:['如果 18 g 粉不到 20 秒就流出 36 g，喝起來又薄又酸，下次只把研磨調細一格。若滴得慢又苦澀，則調粗一格。','If 18 g yields 36 g in under 20 seconds and tastes thin and sour, grind one step finer. If it drips slowly and tastes harsh, go coarser. Keep the dose fixed.'],
 start:['從按下萃取鍵起算，粉液比 1:2。','Start with the pump. Aim for twice the dose in the cup.'],
 steps:[
 ['weigh','秤咖啡豆','Weigh the beans','預熱咖啡機與把手。將空杯放上電子秤歸零，秤出 18 g 咖啡豆，搭配 18 g 雙份粉碗。','Preheat the machine and portafilter. Tare an empty dosing cup and weigh 18 g of beans for an 18 g double basket.'],
 ['spray','噴一點水','Mist the beans','若磨豆機原廠允許，研磨前朝杯中的豆子輕噴一次細霧，搖勻減少靜電。別直接噴進磨豆機。','If your grinder allows it, mist the beans once in the dosing cup and shake to reduce static before grinding. Keep the spray away from the grinder itself.'],
 ['grind','研磨咖啡豆','Grind the beans','選用義式細研磨，把豆子倒入磨豆機。將咖啡粉全部接到乾燥的粉碗裡。','Choose a fine espresso setting. Feed the beans into the grinder and collect all the grounds in a dry basket.'],
 ['tamp','布粉與填壓','Distribute and tamp','將結塊撥散，把粉鋪平。讓填壓器與粉碗邊緣平行，垂直下壓到底，保持粉餅水平。','Break up clumps and spread the grounds evenly. Keep the tamper parallel to the rim and press straight down until the bed is firm.'],
 ['lock','扣上把手','Lock the portafilter','掃掉粉碗邊緣的殘粉。將把手的卡榫對準沖煮頭，向上推，再依機身標示旋轉鎖緊。','Brush the rim clean. Align the lugs with the group head, lift the portafilter into place and turn to lock as marked on your machine.'],
 ['extract','按下萃取鍵','Pull the shot','把杯子放上秤並歸零，按鍵同時開始計時。以約 9 bar 萃取，目標在 25–30 秒內取得 36 g 咖啡液後停止。','Tare the cup on a scale. Start the pump and timer together. At about 9 bar, aim to stop when the cup holds 36 g of espresso in 25–30 seconds.']
 ]
},
{
 id:'pour-over', prepMinutes:2,name:['手沖咖啡','Pour Over'],dose:15,time:['約 3 分鐘','3 min'],timer:180,grind:['中研磨','Medium'],water:['240 g 水','240 g water'],temp:'92°C',
 desc:['讓熱水緩緩繞圈，穿過濾紙和新鮮咖啡粉。\n用注水的節奏，帶出乾淨細緻的花果香。','Guide a thin stream of water in gentle spirals. A paper filter lets delicate fruit and floral notes shine in a clean cup.'],
 gear:['手沖濾杯與分享壺','Dripper and server'],
 why:['錐形濾杯引導水流穿過咖啡粉，濾紙截住細粉和部分油脂。喜歡清爽口感、想比較不同產地時很適合。','A cone directs water through the bed while paper catches fines and some oils. Good for bright cups and comparing origins.'],
 tip:['如果水很快流完、味道淡薄，試著磨細一點。若尾段塞住，下次減少攪動，讓細粉不容易堵住濾紙。','For a thin, fast brew, try a finer grind. If drawdown stalls, agitate less so fewer fines clog the paper.'],
 start:['從第一滴水接觸咖啡粉起算，包含悶蒸。','Start at first contact with water, including the bloom.'],
 steps:[
 ['grind','研磨咖啡豆','Grind the beans','秤出 15 g 豆子，磨到接近砂糖的粗細。準備 240 g、約 92°C 的水，另外留一些水潤濕濾紙。','Grind 15 g to the texture of granulated sugar. Prepare 240 g of water at 92°C plus a little extra for rinsing.'],
 ['filter','放入濾紙','Fit the filter','沿著接縫摺起濾紙，放進濾杯後用熱水潤濕。倒掉分享壺裡的水，加入咖啡粉，輕拍鋪平。','Fold the seam, fit the paper and rinse it with hot water. Empty the server, add the coffee and level the bed.'],
 ['bloom','注水悶蒸','Bloom','從中心往外繞圈，注入 45 g 水，讓所有粉都濕潤。等到計時器走到 30 秒，觀察氣泡消退。','Spiral out from the middle with 45 g of water. Wet every patch of coffee and let bubbles settle until 0:30.'],
 ['pour','分段注水','Pour in stages','以穩定細水柱繞小圈，先注到總重 150 g。水位略降時再注到 240 g，避開濾紙邊緣。','Pour in small circles to 150 g total. Let the water drop a little, then pour to 240 g. Keep the stream inside the bed.'],
 ['drip','等咖啡滴完','Let it drain','約 3 分鐘時水流轉為零星滴落，移開濾杯。輕晃分享壺，混合前後段的咖啡液。','At around 3 minutes the stream should slow to drips. Remove the dripper and swirl the server to blend the brew.']]
},
{
 id:'moka-pot', prepMinutes:2,name:['摩卡壺','Moka Pot'],dose:16,time:['約 5 分鐘','5 min'],timer:300,grind:['中細研磨','Medium-fine'],water:['水至安全閥下緣','Below the valve'],temp:['常溫水','Room temp.'],
 desc:['用爐火加熱下壺，讓蒸氣壓力推動熱水上升。\n聽見咕嚕聲，一壺濃郁的咖啡就好了。','Steam pressure pushes hot water up through the grounds. Listen for the first gurgle to catch a bold, concentrated cup.'],
 gear:['爐煮摩卡壺','Stovetop moka pot'],
 why:['由下壺、漏斗粉槽和上壺組成。適合喜歡濃厚咖啡又想節省空間的人。依每次飲用量選尺寸，先確認爐具相容。','A boiler, funnel and collector make strong coffee in little space. Size the brewer for your usual batch and check stove compatibility.'],
 tip:['想減少焦苦味，試著調小火力，讓咖啡穩定流出。不同壺型容量不一，依原廠水位線與粉槽為準。','For less bitterness, lower the heat for a gentler flow. Follow the fill line and basket capacity of your own model.'],
 start:['從加熱起算，聽到咕嚕聲就離火。','Time from heating. Remove at the first gurgle.'],
 steps:[
 ['grind','研磨咖啡豆','Grind the beans','以三人份壺為例，先準備約 16 g 的中細粉，比義式濃縮稍粗。實際粉量以粉槽容量為準。','For a three-cup pot, start with about 16 g ground a little coarser than espresso. Adjust to fill your basket.'],
 ['water','下壺加水','Fill the base','把常溫水加到下壺的安全閥下緣，確認閥口暢通，水面不要蓋過安全閥。','Fill the base with room-temperature water to just below the safety valve. Make sure the valve stays clear and uncovered.'],
 ['dose','填滿粉槽','Fill the funnel','將漏斗放進下壺，鬆鬆填滿咖啡粉，刮平即可，別填壓。清乾淨壺口再旋緊上下壺。','Seat the funnel and fill loosely. Level the coffee without tamping. Wipe the rim and screw the two chambers together securely.'],
 ['heat','小火加熱','Heat gently','蓋好壺蓋，用小火加熱，火焰不要超過壺底。等熱水穿過粉槽，咖啡流向上壺。','Close the lid. Keep the heat low and any flame inside the footprint of the pot. Water rises through the coffee into the collector.'],
 ['serve','離火倒杯','Take off the heat','一聽到咕嚕聲就關火，握住隔熱手柄移開壺身。待咖啡停止湧出再倒杯，等壺完全冷卻後才拆洗。','At the first gurgle turn off the heat and lift by the insulated handle. Pour once the flow stops. Cool completely before opening.']]
},
{
 id:'french-press', prepMinutes:2,name:['法式濾壓','French Press'],dose:20,time:['4 分鐘','4 min'],timer:240,grind:['粗研磨','Coarse'],water:['300 g 水','300 g water'],temp:'94°C',
 desc:['讓粗磨咖啡粉在熱水裡舒展，再緩緩壓下濾網。\n保留更多咖啡油脂，喝起來圓潤厚實。','Coarse grounds steep freely in hot water. A metal mesh lets more oils through for a full, rounded cup.'],
 gear:['法式濾壓壺','French press'],
 why:['玻璃或金屬壺配上網狀活塞，方便一次沖出多杯。金屬網會留下少許細粉，倒到最後時放慢速度。','A mesh plunger in a glass or metal jug makes several cups at once. Expect some sediment and pour slowly near the end.'],
 tip:['若杯底粉末太多，先試粗一格的研磨。按壓時若阻力突然增加，停下來，別強壓。','Grind coarser if the cup is silty. Stop if the plunger puts up resistance. Never force it.'],
 start:['從注入熱水開始計算浸泡時間。','Start steeping as you add the water.'],
 steps:[
 ['grind','粗磨咖啡豆','Grind coarsely','取 20 g 咖啡豆，磨成粗海鹽大小。將空壺放在穩固平面上，加入咖啡粉。','Grind 20 g to the size of coarse sea salt. Set the carafe on a stable surface and add the coffee.'],
 ['pour','注入熱水','Add hot water','注入 300 g、約 94°C 的水，慢慢繞圈，讓表層的乾粉都沾到水。','Add 300 g of water at 94°C. Pour slowly in circles to wet the surface evenly.'],
 ['steep','浸泡四分鐘','Steep for four minutes','用木匙輕攪一下。蓋上壺蓋，讓濾網停在液面上方，從注水開始共浸泡 4 分鐘。','Stir gently with a wooden spoon. Put the lid on with the mesh above the liquid. Steep for 4 minutes from the first pour.'],
 ['press','緩慢下壓','Press slowly','扶穩壺身，讓活塞直直地慢慢下降，到粉層上方就停。不要擠壓底部的咖啡渣。','Steady the carafe and lower the plunger slowly and evenly. Stop just above the grounds without squeezing them.'],
 ['serve','倒入杯中','Decant','將咖啡緩緩倒入杯子或分享壺，讓沉澱留在壺底，避免咖啡繼續浸泡。','Decant slowly into cups or a server, leaving any sediment behind so the coffee stops steeping.']]
},
{
 id:'aeropress', prepMinutes:2,name:['愛樂壓','AeroPress'],dose:15,time:['約 2 分鐘','2 min'],timer:120,grind:['中細研磨','Medium-fine'],water:['200 g 水','200 g water'],temp:'88°C',
 desc:['先浸泡，再用手掌輕輕加壓。\n一支輕巧的壓筒，就能沖出滑順飽滿的咖啡。','Steep first, then press gently with your palm. This small, portable brewer makes a smooth, satisfying cup.'],
 gear:['愛樂壓','AeroPress brewer'],
 why:['壓筒結合浸泡與紙濾，體積小，適合旅行。搭配能穩穩承重的杯子，採用正放法操作。','This travel-friendly cylinder combines immersion with paper filtration. Brew upright on a sturdy cup that can take the pressure.'],
 tip:['若下壓很吃力，先停止施力。下一杯試試稍粗的研磨和更輕的攪拌。','If pressing feels difficult, stop pushing. Try a coarser grind and gentler stirring next time.'],
 start:['注水開始計時，最後 30 秒緩緩下壓。','Start as you pour. Use the last 30 seconds to press.'],
 steps:[
 ['filter','裝入濾紙','Fit the filter','將圓形濾紙放入濾蓋，旋緊於壓筒底部。正放在穩固、耐熱且能承重的杯子上。','Place a paper disc in the cap and twist it securely onto the chamber. Stand it upright on a sturdy heatproof mug.'],
 ['grind','研磨咖啡豆','Grind the beans','將 15 g 咖啡豆磨成中細粉，倒入壓筒，輕輕搖平。','Grind 15 g medium-fine, tip it into the chamber and shake gently to level.'],
 ['pour','注水輕攪','Pour and stir','注入 200 g、約 88°C 的水。用攪拌棒前後輕撥約 10 秒，讓乾粉充分接觸水。','Pour 200 g of water at 88°C. Stir gently back and forth for about 10 seconds to wet all the grounds.'],
 ['steep','浸泡等待','Let it steep','稍微插入活塞，減緩滴漏。等到注水後 1 分 30 秒，準備下壓。','Insert the plunger just enough to slow dripping. Wait until 1 minute 30 seconds after the first pour.'],
 ['press','按下活塞','Press gently','扶穩壓筒，手掌輕放在活塞上。花約 30 秒平穩下壓，聽到嘶聲就停。','Steady the brewer. Rest your palm on the plunger and press gently for about 30 seconds. Stop at the hiss.']]
},
{
 id:'siphon',name:['虹吸壺','Siphon'],dose:18,time:['浸泡 1 分鐘','1 min steep'],timer:60,grind:['中研磨','Medium'],water:['270 g 水','270 g water'],temp:['近沸騰','Near boil'],
 desc:['看熱水沿著玻璃管上升，再看咖啡流回下壺。\n溫度與壓力的變化，沖出香氣飽滿的一杯。','Water rises through a glass tube and brewed coffee flows back down. Heat and pressure bring out an aromatic cup.'],
 gear:['虹吸式咖啡壺','Siphon brewer'],
 why:['上下壺與濾器利用壓力差分離咖啡渣。適合喜歡觀察萃取的人，需要穩定熱源和仔細清潔的濾器。','Two chambers and a filter use pressure differences to separate the grounds. Choose this for a visible brew if you can manage the heat source and filter care.'],
 tip:['若回流很慢，待冷卻後查看濾器是否堵塞，下一壺稍微磨粗，並減少攪拌。','If drawdown is slow, check the filter for clogs once cool. Grind slightly coarser and stir less next time.'],
 start:['從上壺加粉起算，另留時間加熱及回流。','Start when adding grounds upstairs. Allow extra time for heating and drawdown.'],
 steps:[
 ['grind','研磨咖啡豆','Grind the beans','先磨好 18 g 中研磨咖啡粉。檢查玻璃無裂痕，依照器具說明在上壺裝妥濾器。','Grind 18 g medium. Check the glass for cracks and secure the filter in the upper chamber according to your brewer manual.'],
 ['water','下壺加水','Fill the globe','在下壺加入 270 g 溫熱水，不超過刻度上限。擦乾壺身外側，放穩支架。','Add 270 g of warm water to the lower globe, staying within the fill line. Dry the outside and steady the stand.'],
 ['rise','加熱讓水上升','Heat the water','依原廠說明組合上下壺並加熱。水沿玻璃管升到上壺後，調低熱源，保持水位穩定。','Assemble and heat per the manufacturer’s directions. As water rises through the tube, reduce heat to hold it in the upper chamber.'],
 ['steep','加粉浸泡','Add coffee and steep','把咖啡粉加入上壺，輕攪讓粉都浸濕。保持小火，浸泡約 1 分鐘。','Add the grounds to the top chamber and stir gently to wet them. Keep the heat low and steep for about 1 minute.'],
 ['drain','移開熱源','Let it draw down','關掉並移開熱源。待咖啡完全流回下壺，依器具說明小心取下上壺，握住把手倒出咖啡。','Turn off and remove the heat source. Once all the coffee has drawn down, carefully remove the top as directed and pour using the handle.']]
},
{
 id:'cold-brew', prepMinutes:2,name:['冷萃咖啡','Cold Brew'],dose:40,time:['8 小時','8 hours'],timer:28800,grind:['粗研磨','Coarse'],water:['480 g 水','480 g water'],temp:['冷藏','Chilled'],
 desc:['讓冷水在冰箱裡慢慢帶出咖啡的甜感。\n睡前準備，隔天早晨就有清涼柔和的一杯。','Let cold water coax out sweetness overnight in the fridge. Wake up to a cool, mellow cup ready for ice.'],
 gear:['冷萃壺','Cold brew pitcher'],
 why:['可拆式細網方便過濾，也可以用潔淨有蓋的玻璃罐和濾紙。適合晚上準備、隔天享用。','A removable mesh simplifies straining. A clean jar with a lid and a paper filter also works well for an overnight batch.'],
 tip:['覺得太濃，先加少量冷水試喝。下次可以固定粉水比，單獨縮短浸泡時間，看看甜感如何改變。','If it tastes too intense, try a splash of cold water. On the next batch, hold the ratio steady and shorten the steep to compare sweetness.'],
 start:['從放進冰箱起算。用同一瀏覽器回來即可查看。','Start when refrigerated. Reopen this page in the same browser to check the time.'],
 steps:[
 ['grind','粗磨咖啡豆','Grind coarsely','準備乾淨有蓋的冷萃壺，將 40 g 咖啡豆粗磨後裝入濾網。','Prepare a clean lidded pitcher. Coarsely grind 40 g of beans and transfer to the filter basket.'],
 ['pour','注入冷水','Pour cold water','緩慢加入 480 g 冷飲用水，邊注水邊輕攪，確認粉層中央沒有乾粉。','Slowly add 480 g of cold drinking water. Stir gently and check for dry spots in the center.'],
 ['chill','冷藏浸泡','Refrigerate','蓋好壺蓋，放進冰箱冷藏約 8 小時。想要更厚實的口感，下次可以再延長一些時間。','Cover and steep in the refrigerator for about 8 hours. Try a little longer next time for a fuller cup.'],
 ['drip','濾出咖啡','Strain the coffee','取出濾網讓咖啡自然滴完，不要擠壓。若用玻璃罐浸泡，改用濾紙濾掉咖啡渣。','Lift the basket and let it drain without squeezing. If brewing in a jar, strain through a paper filter.'],
 ['ice','加冰享用','Serve over ice','將咖啡倒進裝有冰塊的杯子，試喝後再決定是否加水。剩下的咖啡加蓋冷藏。','Pour over ice and taste before diluting. Keep the remaining coffee covered in the refrigerator.']]
}
]
