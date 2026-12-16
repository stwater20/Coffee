export const regions=[
 ['雲林・古坑','Gukeng, Yunlin','雲林古坑華山咖啡','https://information.yunlin.gov.tw/News_Content.aspx?n=478&s=597221',
 '古坑有超過百年的咖啡種植歷史。到華山一帶，找一間使用在地豆的咖啡館，問問這一季的果實在哪個山坡採收。試著比較同莊園的水洗與日曬豆，聞聞兩杯放涼後的香氣。',
 'Coffee has grown in Gukeng for over a century. Around Huashan, ask a café serving local beans which hillside grew this harvest. Compare a washed and a natural lot from the same farm and smell each cup again as it cools.'],
 ['嘉義・阿里山','Alishan, Chiayi','嘉義阿里山咖啡莊園','https://srb.afa.gov.tw/cht/index.php?act=article&article_id=29279&code=print&flag=detail&ids=186',
 '阿里山的高海拔山區散布著咖啡莊園。行前先預約一場莊園導覽，看看果實怎麼去皮、乾燥。帶一包豆子回家，用 15 g 粉、240 g 水手沖，記下熱飲與溫飲時甜感的變化。',
 'Coffee farms dot the high slopes of Alishan. Book a visit to see how cherries are pulped and dried. Bring a bag home and try a pour over with 15 g of coffee and 240 g of water. Notice how sweetness changes as the cup cools.'],
 ['台南・東山','Dongshan, Tainan','台南東山175咖啡公路','https://htp.tainan.gov.tw/zh-tw/event/news/6150',
 '沿著 175 咖啡公路走進東山的丘陵。選一家能看見咖啡樹的店，請店主介紹自家烘焙的深淺。把同一支豆子分成手沖與冷萃兩杯，試試口感和餘韻有什麼不同。',
 'Follow Coffee Road 175 through the hills of Dongshan. Find a café overlooking the trees and ask how the grower chose the roast level. Try the same beans as a pour over and a cold brew to compare body and finish.']
]
export const machines=[
 ['半自動','Semi-automatic','自己磨豆、布粉、填壓與扣把手，幫浦負責加壓。適合喜歡調整配方與奶泡的人。','You grind, distribute, tamp and lock in the basket. The pump provides pressure. Choose this to control the recipe and texture milk.'],
 ['全自動','Bean-to-cup','內建磨豆與沖煮系統，按鍵就能出杯。挑選前先確認沖煮器與奶管怎麼清洗。','A built-in grinder and brew unit prepare the shot at a touch. Check how to clean the brew unit and milk circuit before choosing.'],
 ['膠囊式','Capsule','每顆膠囊已分裝好咖啡粉，操作簡單。留意相容規格、每杯成本和回收方式。','Ground coffee comes portioned in capsules. Check compatibility, cost per cup and local recycling options.'],
 ['美式滴濾','Drip machine','機器加熱後從上方灑水，讓咖啡靠重力流進壺裡。適合一次煮多杯黑咖啡。','A showerhead wets the grounds and gravity draws coffee into a carafe. A convenient way to make a batch of black coffee.']
]
export const accessories=[
 {id:'grinder',gear:['磨豆機','Burr grinder'],why:['刀盤間距決定研磨粗細。義式需要能微調的細刻度，手沖則重視中研磨的均勻度。換豆時先少量試磨。','Burr spacing controls grind size. Look for tiny adjustments for espresso and a consistent medium grind for filter coffee. Test a small dose when changing beans.']},
 {id:'kettle',gear:['細口手沖壺','Gooseneck kettle'],why:['細長壺嘴讓水柱更容易落在指定位置。練習用同樣的時間倒出固定水量，再開始練習繞圈。','A narrow spout helps you aim. Practice pouring the same amount in the same time before working on spirals.']}
]
export const sources = [
 ['Clive Coffee','https://clivecoffee.com/blogs/learn/espresso-extraction-time-ratio-a-complete-guide-clive-coffee'],
 ['Blue Bottle Coffee','https://blog.bluebottlecoffee.com/posts/how-to-choose-a-brew-method'],
 ['Bialetti','https://www.bialetti.co.nz/products/bialetti-coffee-beans-classico-500gm'],
 ['Blue Bottle Coffee','https://blog.bluebottlecoffee.com/posts/how-to-choose-a-brew-method'],
 ['AeroPress','https://aeropress.com/pages/welcome'],
 ['HARIO','https://global.hario.com/pdf2021/2021catalog.pdf#page=28'],
 ['HARIO','https://www.hario-usa.com/products/ka-ku-coffee-bottle']
]

// Positions are percentages of the 3:2 machine plate.
export const parts=[
 [46,29,'壓力錶','Pressure gauge','指針顯示系統壓力。這份配方以萃取時約 9 bar 為起點，實際讀值也會受到壓力錶安裝位置影響。','The needle shows system pressure. Start around 9 bar during extraction for this recipe. Readings depend on where the gauge is installed.'],
 [40,42,'沖煮頭','Group head','熱水經過分水網，流過粉餅。沖煮前先預熱，沖煮後依原廠指示清掉附著的咖啡粉。','The shower screen spreads hot water across the puck. Preheat the group and clean away grounds after brewing as directed by the manufacturer.'],
 [61,55,'沖煮把手','Portafilter','把手裡的金屬粉碗裝著咖啡粉。填壓後清潔邊緣再扣入沖煮頭。等萃取停止並卸壓後再取下。','A metal basket inside holds the puck. Wipe the rim after tamping and lock the handle into the group. Wait for pressure to release before removing it.'],
 [24,58,'蒸氣棒','Steam wand','把蒸氣導入牛奶，讓牛奶升溫並融入細小氣泡。打完奶泡後，依說明書清潔蒸氣棒。','Steam heats milk and introduces tiny bubbles for a latte or cappuccino. Follow the machine instructions to clean the wand after use.'],
 [34,76,'滴水盤','Drip tray','接住滴落的咖啡與沖洗水。想放一台電子秤量測萃取量時，先確認托盤與出水口之間的高度。','The tray catches drips and rinse water. Check clearance between the tray and spout if you want to fit a scale under your cup.']
]
