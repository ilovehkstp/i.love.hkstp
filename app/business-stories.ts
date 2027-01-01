type FeatureCopy = {
  title: string;
  summary: string;
  alt: string;
  sections: readonly (readonly [heading: string, paragraph: string])[];
};

type BusinessStory = {
  slug: string;
  image: string;
  zh: FeatureCopy;
  en: FeatureCopy;
  sources: readonly (readonly [zh: string, en: string, url: string, englishUrl?: string])[];
};

export const businessStories = [
  {
    slug: "science-park-borrow-a-cup",
    image: "cup-return",
    zh: {
      title: "科學園借杯唔使按金，點解要畀信用卡？",
      summary: "在科學園一期買咖啡，借杯時不用付錢，過了 30 天未還卻要付 20 元。跟着一隻杯走一轉，就知道誰要替它記帳。",
      alt: "兩隻手交收外賣咖啡杯的拼貼插畫",
      sections: [
        ["杯蓋也要帶走", "在科學園一期 S001 舖的星巴克借了杯，飲完咖啡，順手把杯蓋扔進垃圾桶？且慢。按星巴克香港的借杯安排，還杯要先倒清飲品，連蓋放進收集箱。好消息是，放工已經出了園，也不用特地折返。"],
        ["一隻杯，兩間公司", "落單時跟店員說想借杯，掃描杯上的二維碼，電話開啟的是 Muuse 的登記網頁。咖啡由星巴克沖，哪個人借了哪隻杯，則由另一家公司幫忙記住。首次登記要填信用卡資料，毋須先扣按金。"],
        ["二十蚊幾時扣？", "借出後 30 天內，可以到任何一間參與計劃的分店歸還。逾期未還，Muuse 才會從登記的信用卡收取 20 港元。還杯時毋須再掃碼，星巴克提醒，應用程式的紀錄可能要等上 48 小時才更新。"],
        ["收集箱另一邊", "一個人早上在白石角借，傍晚在市區還，省了一程車。對店方來說，杯卻去了另一間舖。星巴克說，每日至少收一次杯，清洗、消毒後再借出。若一間舖借得多、另一間收得多，還得有人把乾淨的杯送回去。"],
        ["下次到你借，仲有冇杯？", "要看園區適不適合再多幾間店借杯，不妨在午飯最忙的一小時數兩樣東西。櫃枱有多少隻乾淨杯可借？收集箱裏又有多少隻等人來收？同一批杯，放在哪一邊，足以決定下一杯咖啡要用甚麼裝。"],
      ],
    },
    en: {
      title: "No deposit at Science Park. Why does a coffee cup need my card?",
      summary: "You can borrow a cup in Phase 1 for free. Keep it past 30 days and it costs HK$20. Follow the cup to see who keeps track.",
      alt: "A takeaway coffee cup changing hands",
      sections: [
        ["Keep the lid", "Finished your coffee from Starbucks at Shop S001 in Phase 1? Hold on to the lid. The Hong Kong borrowing scheme asks you to empty the cup and return both pieces together. If you have already left the park, you can do that on your way home."],
        ["Two companies at the counter", "Ask the barista for a reusable cup and scan its QR code. The registration page belongs to Muuse. Starbucks makes the coffee and Muuse keeps a record of which cup went home with whom. First-time borrowers register a credit card without paying a deposit."],
        ["When the HK$20 kicks in", "Drop the cup at any participating branch within 30 days. Muuse charges the card HK$20 if the cup is overdue. There is no second scan at the return bin. Starbucks says it can take up to 48 hours for the return to show in the app."],
        ["The trip you saved", "Pick up a cup in Pak Shek Kok and return it downtown. That saves you a trip but leaves the cup in a different shop. Starbucks says it collects used cups at least daily for washing and sanitising. If one branch lends more than it gets back, somebody still has to bring clean cups there."],
        ["Try counting at lunchtime", "Before extending the scheme to another café, take two counts at the busiest hour. How many clean cups are waiting behind the counter? How many are waiting in the collection bin? Where those cups sit will decide what the next customer drinks from."],
      ],
    },
    sources: [
      ["星巴克香港・借杯條款及分店名單", "Starbucks Hong Kong on borrowing and participating stores", "https://www.starbucks.com.hk/zh_HK/borrowacup", "https://www.starbucks.com.hk/en/borrowacup"],
      ["香港科技大學・星巴克借杯和歸還步驟", "HKUST on borrowing and returning Starbucks cups", "https://sust.hkust.edu.hk/Get_Involved/Choose_Reusables"],
      ["Muuse・與星巴克合作的借還系統", "Muuse on its partnership with Starbucks", "https://www.muuse.io/post/brewing-change-how-starbucks-hong-kong-muuse-are-tackling-single-use-waste"],
    ],
  },
  {
    slug: "hktvmall-delivery",
    image: "warehouse",
    zh: {
      title: "差幾十蚊先免運費，HKTVmall 送一單要幾錢？",
      summary: "湊夠數，運費一欄變成零。由將軍澳創新園的自動化倉庫到你家門口，貨物要走多遠，條數又點計？",
      alt: "日用品和紙箱在倉庫輸送帶上的拼貼插畫",
      sections: [
        ["不如加多條廁紙？", "網購結帳，差幾十元才免運費。再買一條廁紙，還是乾脆付運費？你按下加號，購物車多了一行字。到了倉庫，卻要替一件又輕又佔位的貨品，在車上找個位置。"],
        ["十億放在哪裏？", "王維基接受科技園公司網站刊載的訪問時說，HKTVmall 投放了逾十億港元在自動化配送中心的技術上。訪問提到，當時五個自動化物流中心，其中一個就在將軍澳創新園。買家最常見到的手機畫面，只佔這盤生意一小角。"],
        ["每一百元，花了十二個三", "香港科技探索公布，2024 年香港電商業務的訂單履行成本，相當於已完成訂單總商品交易額的 12.3%，上一年是 11.4%。換成每 100 元成交額，便是由 11.4 元升至 12.3 元。"],
        ["自取也有成本", "這筆數包括倉務、物流、第三方物流服務和分攤到自取店的開支。公司解釋，會員送貨門檻降低，加上八小時快送的需求，令外判人手和租車費用增加。第三方物流業務全年運作，亦推高成本。"],
        ["同一條廁紙，兩個地址", "所以，不能把你的單據乘以 12.3%，當作司機送這一轉的價錢。假如同一座大廈已有十戶等收貨，多送一件上樓，跟專程開車去另一條村，成本會一樣嗎？下次平台說免運費，值得看看它讓你揀哪一個送貨時段。"],
      ],
    },
    en: {
      title: "A few dollars short of free delivery. What does HKTVmall pay?",
      summary: "The delivery line on your receipt drops to zero. The cost of moving your order through a warehouse in Tseung Kwan O and on to your door is harder to see.",
      alt: "Groceries and cartons moving along a warehouse conveyor",
      sections: [
        ["One more pack of toilet rolls?", "You are just short of free delivery. Pay the fee or add a pack of toilet rolls? One tap adds a line to your basket. Down at the warehouse, somebody has to find space in a van for a very light, very bulky parcel."],
        ["Where a billion dollars went", "In an interview published by HKSTP, Ricky Wong put investment in technology at HKTVmall’s automated distribution centre at over HK$1 billion. One of the five automated fulfilment centres described in the interview was in Tseung Kwan O InnoPark. The app is a small part of what you use when you shop."],
        ["HK$12.30 in every hundred", "Hong Kong Technology Venture reported that fulfilment costs for its Hong Kong ecommerce business rose from 11.4% of the gross merchandise value of completed orders in 2023 to 12.3% in 2024. That works out to HK$12.30 for every HK$100 of goods sold."],
        ["Even pickup has a cost", "That figure covers warehousing, logistics, third-party fulfilment and a share of pickup shop expenses. The company linked higher spending on contractors and van rentals to lower delivery thresholds for members and demand for eight-hour delivery. A full year of third-party logistics operations also added to the bill."],
        ["Same parcel, different address", "Multiplying your receipt by 12.3% will never tell you the cost of your particular delivery. Is an extra stop in a tower with ten other orders anything like a special trip to another village? Next time delivery is free, look at which time slots the platform offers you."],
      ],
    },
    sources: [
      ["香港科技園公司・王維基談自動化物流", "HKSTP interviews Ricky Wong about warehouse automation", "https://www.hkstp.org/insights/innovative-stories/innopark-made-in-hk/innopark-made-in-hong-kong/tatler/HKTVmall-Ricky-Wong/HKTVmall"],
      ["香港科技探索・2024 年度業績，頁 22", "Hong Kong Technology Venture 2024 results, page 22", "https://www1.hkexnews.hk/listedco/listconews/sehk/2025/0327/2025032700469.pdf#page=22"],
    ],
  },
  {
    slug: "rice-robotics-lift",
    image: "office-parcel",
    zh: {
      title: "樓下就有 7 仔，點解仲要叫機械人送上樓？",
      summary: "香港初創 Rice Robotics 的機械人在東京送零食，頭三個月只在同一層樓走。到它學識搭𨋢，便利店才看到訂單有變。",
      alt: "送貨機械人載着包裹駛出升降機的拼貼插畫",
      sections: [
        ["同層送貨，慳到幾多步？", "2021 年 1 月，東京竹芝的 SoftBank 總部試用香港研發的 RICE。員工用手機向大樓內的 7-Eleven 落單，由機械人送飲品和零食。起初，要用這項服務，辦公室得跟便利店在同一層。換句話說，能叫外賣的人，恰巧也是最近間舖的一班。"],
        ["四月，第一次跨樓層", "到 4 月，RICE 可以跟大廈的升降機通訊。店員把貨物放進機身，設定目的地。機械人去指定的𨋢口等，入𨋢後轉身，面向門口。到站出𨋢，客人的手機才收到通知，輸入號碼便能開蓋取貨。"],
        ["訂單多了，誰說的？", "負責日本業務的 Asratec 在 SoftBank 的試驗紀錄中說，跨層送貨後，訂單增加了。他們提出兩個解釋。可以落單的同事多了，原本要搭𨋢下樓的人，也更有理由叫外賣。報道沒有列出增加了多少單。"],
        ["香港廠房多造幾部", "2023 年 7 月，Rice Robotics 公布取得 700 萬美元融資，又指香港新廠在該年首季投產，年產能增至原來四倍。廠房可以多造幾部機械人，每幢大廈卻有自己的一套升降機。"],
        ["搬到下一座，誰來開門？", "假如科學園一間便利店也想照辦，試車的第一條路線，最好由店門口一直走到另一層的辦公室。中間哪道門需要拍卡，哪部𨋢只到指定樓層？這幾步能否自己走完，決定了店員放好貨之後，還要不要跟着走一趟。"],
      ],
    },
    en: {
      title: "With a 7-Eleven downstairs, who needs a delivery robot?",
      summary: "For three months a Hong Kong robot delivered snacks on a single floor in Tokyo. Orders picked up once it learned to take the lift.",
      alt: "A small delivery robot emerging from an office lift with a parcel",
      sections: [
        ["The shortest walk", "In January 2021, staff at SoftBank’s Takeshiba headquarters in Tokyo could order snacks and drinks by phone from the 7-Eleven inside the building. RICE, developed by Hong Kong startup Rice Robotics, brought them over. The catch was that only people on the shop’s floor could order. They already had the shortest walk."],
        ["Upstairs in April", "In April the robot started talking to the building’s lifts. A shop assistant loaded the compartment and set the destination. RICE waited at its assigned lift, rolled inside and turned to face the doors. Once it rolled out on the right floor, the customer received a number on their phone to unlock the lid."],
        ["Who counted the orders?", "Asratec, which handled the Japanese operation, reported an increase in orders in SoftBank’s account of the trial. More people could order, and anyone who had previously needed a lift to go shopping now had a good reason to try delivery. The account gave no order totals."],
        ["More robots from Hong Kong", "In July 2023 Rice Robotics announced US$7 million in funding. It said a new Hong Kong plant had started up that first quarter, quadrupling annual production capacity. A factory can turn out identical robots. Lifts vary from building to building."],
        ["The next front door", "Imagine trying this at a Science Park convenience store. Walk the route to an office upstairs. Which door needs a staff pass? Which lift serves only certain floors? Those few metres decide whether the shop assistant can get straight back to the till after loading the order."],
      ],
    },
    sources: [
      ["SoftBank・竹芝總部送貨試驗紀錄", "SoftBank’s account of the Takeshiba trial", "https://www.softbank.jp/en/sbnews/entry/20210729_01"],
      ["Rice Robotics・2023 年融資及香港廠房公告", "Rice Robotics on its 2023 funding and Hong Kong factory", "https://www.prnewswire.com/apac/news-releases/rice-robotics-raises-us7m-pre-a-funding-to-establish-production-plant-in-hong-kong-and-expand-footprint-in-japan-301877460.html"],
    ],
  },
  {
    slug: "breer-surplus-bread",
    image: "bread-brew",
    zh: {
      title: "賣剩的方包，點樣變成廿蚊一支啤酒？",
      summary: "麵包舖肯送，酒吧肯買，中間還差一班人。科大學生創辦的 Breer，第一批 500 公升啤酒，要由收舖時間講起。",
      alt: "幾片方包飛向一杯滿瀉啤酒的拼貼插畫",
      sections: [
        ["今晚仲剩幾多？", "麵包舖到收舖才知道，今日有多少麵包賣不去。釀酒廠卻要預早安排，哪一天開缸，一次釀多少。把這兩份時間表放在一起，就是香港科技大學幾名學生創辦 Breer 時，要解的一道難題。"],
        ["有人肯送，也要有人肯收", "共同創辦人 Anushka Purohit 向科大憶述，最初逐間麵包舖游說店主把剩下的麵包送給他們，連語言也成了障礙。後來團隊招募義工，到餐飲店收集未吃過、賣不完的麵包，再跟本地酒廠合作釀酒。"],
        ["第一批五百公升", "2020 年 10 月，第一批拉格和淡色艾爾啤酒可以出貨了，合共 500 公升。據科大報道，這批酒以每瓶 20 港元賣給本地酒吧和零售店，很快便售罄。這是當年首批貨的成交價，今天去酒吧叫一支，價錢自然另計。"],
        ["由一間舖到二十一間", "科大校友專訪其後提到，Breer 已跟 21 間麵包店和餐廳合作，包括美心和必勝客。對一個要四出收包的團隊來說，多一間合作店，可以多一批原料，也可以多一個晚上要趕到的地址。"],
        ["如果明天剛好賣晒", "站在麵包師傅那邊，收舖時貨架清空，是最好的一日。站在釀酒師那邊，明天開缸的材料卻少了一份。要讓兩邊都做得好，下一個值得追問的數字，或許是每收一公斤麵包，義工要走多遠。"],
      ],
    },
    en: {
      title: "How did surplus bread become a HK$20 beer?",
      summary: "A bakery willing to donate and a bar willing to buy still need someone in between. The story of Breer’s first 500 litres starts at closing time.",
      alt: "Slices of bread flying into a foaming glass of beer",
      sections: [
        ["How much is left tonight?", "A baker only knows at closing time how many loaves went unsold. A brewer needs to book a tank and plan a batch in advance. Lining up those two timetables was one of the problems facing the Hong Kong University of Science and Technology students behind Breer."],
        ["A lift for the loaves", "Co-founder Anushka Purohit told HKUST that even language got in the way when the team first approached local bakeries about donating bread. They recruited volunteers to collect unsold, untouched loaves from food outlets and worked with local breweries on the beer."],
        ["The first 500 litres", "In October 2020 the first lager and pale ale were ready, 500 litres between them. According to HKUST, local bars and retailers snapped up the lot at HK$20 a bottle. That was what the first buyers paid back then. The price on a bar menu today is another matter."],
        ["Twenty-one stops?", "A later HKUST alumni profile counted 21 bakery and restaurant partners, including Maxim’s and Pizza Hut. Each new partner is a potential source of ingredients. It can also mean one more address to reach before the shutters come down."],
        ["What if everything sells tomorrow?", "An empty shelf at closing time is a fine day for the baker. For the brewer it could mean fewer ingredients for the next batch. To see whether this arrangement works for both, ask how far a volunteer has to travel to collect a kilo of bread."],
      ],
    },
    sources: [
      ["香港科技大學・首批啤酒的產量與售價", "HKUST on the first batch and its price", "https://hkust.edu.hk/news/fancy-pint-waste-bread"],
      ["科大校友專訪・Anushka Purohit 談合作伙伴", "HKUST alumni profile of Anushka Purohit", "https://alum.hkust.edu.hk/featured-alumni/alumni-profiles/Anushka%20Purohit"],
    ],
  },
  {
    slug: "i2cool-langham-place",
    image: "roof-paint",
    zh: {
      title: "朗豪坊天台涼了 18 度，樓下冷氣慳幾多？",
      summary: "旺角朗豪坊試髹香港初創 i2Cool 的塗料。天台、室內和電錶，各有一個數字。要決定下一幢樓髹不髹，該看哪個？",
      alt: "油漆轆在烈日下髹過旺角天台的拼貼插畫",
      sections: [
        ["十八度，在哪裏量？", "2023 年，鷹君集團在旺角朗豪坊商場天台試用一款製冷塗料。翻開集團的 2025 年可持續發展報告，先導計劃有兩個數字相隔很遠。屋頂溫度下降攝氏 18.1 度，室內降溫幅度是 4.5 度。行入商場，可別預期要多穿一件羽絨。"],
        ["由實驗室到油漆桶", "香港初創 i2Cool 的團隊研究如何把陽光反射出去，同時讓物料向外散熱。據投資推廣署的創業專訪，早期試過的物料用上銀等昂貴成分。要把一小片實驗樣本鋪滿整個天台，價錢先過不了關。團隊後來把技術做成可以髹上去的水性塗料。"],
        ["另一幢樓會跟嗎？", "一幢樓肯借出天台試驗，其他物業會不會跟？鷹君在報告中說，2025 年開始把塗料用在屋頂和戶外設備室等地方，列出的地點有朗豪坊、花園道三號和香港逸東酒店。"],
        ["三萬八千度電，三個地方", "報告把三處放在同一欄，列出室內降溫攝氏 3 至 4 度，估計每年節省約 38,000 度電。把這筆數全算在朗豪坊頭上，或者直接除以三，兩種算法都欠了一樣資料。每處究竟髹了多大面積？"],
        ["輪到自己幢樓格價", "假如下一個考慮髹天台的是園區的業主，報價單旁邊最好放兩張電費單，找兩段天氣相近、冷氣開動時間相若的日子比較。每年少付多少電費，對照搭棚、人工和材料費，才計得到第幾個夏天回本。"],
      ],
    },
    en: {
      title: "Langham Place cooled its roof by 18°C. What did that save downstairs?",
      summary: "A Mong Kok rooftop put Hong Kong startup i2Cool’s paint to the test. The roof, the room and the electricity meter each tell a different part of the story.",
      alt: "A paint roller crossing a sunlit rooftop above Mong Kok",
      sections: [
        ["Where was the thermometer?", "In 2023 Great Eagle tested a cooling paint on the roof of Langham Place Mall in Mong Kok. Its 2025 sustainability report gives two strikingly different readings from the pilot. Roof temperature fell by 18.1°C. The indoor figure was 4.5°C. You can leave the down jacket at home."],
        ["From a sample to a bucket", "The team behind i2Cool wanted a surface that could reflect sunlight and radiate heat away. An InvestHK profile describes the cost of early materials that used silver and other expensive ingredients. Covering a roof with a laboratory sample would have been a formidable expense. The team went on to develop a water-based paint."],
        ["Beyond the first roof", "A property owner had offered a rooftop for a trial. Would other sites follow? Great Eagle reported using the paint on roofs and outdoor equipment rooms in 2025. It listed Langham Place, Three Garden Road and Eaton HK."],
        ["Three sites share one number", "The report groups those properties together, giving an indoor temperature drop of 3°C to 4°C and estimated annual savings of around 38,000 kWh. Before crediting all of that to Langham Place, or dividing it by three, ask how much surface each property painted."],
        ["The next summer", "A Science Park landlord considering a quote could start with two electricity bills. Compare periods with similar weather and air-conditioning hours. Set the annual savings against scaffolding, labour and materials. How many summers before the roof pays for itself?"],
      ],
    },
    sources: [
      ["鷹君集團・2025 年可持續發展報告，頁 58 至 59", "Great Eagle sustainability report 2025, pp. 58–59", "https://www.greateagle.com.hk/files/sustainability-reports/2025/Great%20Eagle_SR25_TC.pdf#page=31", "https://www.hkexnews.hk/listedco/listconews/sehk/2026/0331/2026033102769.pdf#page=31"],
      ["投資推廣署 StartmeupHK・i2Cool 創業專訪", "InvestHK’s StartmeupHK profile of i2Cool (Chinese)", "https://www.startmeup.hk/zh-hans/case-studies/i2cool/"],
    ],
  },
  {
    slug: "archireef-coral-tiles",
    image: "reef-tile",
    zh: {
      title: "海底鋪好一塊磚，點解仲要年年畀錢？",
      summary: "香港初創 Archireef 把陶泥印成珊瑚礁盤，放落海後還要向客戶交報告。西貢海底一隻常來的墨魚，正好說明為何要再下水。",
      alt: "兩條小魚游過六角形陶泥礁盤和珊瑚的拼貼插畫",
      sections: [
        ["一隻返轉頭的墨魚", "Archireef 共同創辦人 Vriko Yu 接受《Eco-Business》訪問時，提起團隊在西貢一個復修點多次見到的墨魚。牠躲在礁盤底下等獵物，有一次，研究人員更看到牠在礁盤上產卵。若只在鋪好礁盤當日拍張相，這一幕就錯過了。"],
        ["為何這塊磚凹凹凸凸？", "團隊用陶泥做原料，以 3D 打印造出六角形礁盤。盤面留有讓珊瑚附着的位置，底下又有空隙讓海洋生物躲藏。把一塊礁盤拿上岸來看，很容易數清楚有多少個孔。要知道誰搬了進去，得回到海底。"],
        ["誰參與復修？", "香港大學在 2022 年介紹了兩個復修項目。海下灣海岸公園的合約來自漁護署，深水灣的項目則由信和集團資助。據香港科技園公司的企業名錄，Archireef 向企業和政府機構提供復修服務，先收設置費，之後按年收費。"],
        ["一份報告要等多久", "Vriko Yu 在訪問中解釋，團隊跟客戶先劃定復修範圍，放好礁盤，再定期監察，持續向客戶匯報至少三年。客戶簽約時能點算的，是今次放了多少塊。明年這個時候還有多少珊瑚活着，交貨那天誰也答不了。"],
        ["第三年，再影同一個位", "下次見到企業公布復修了多少平方米海床，不妨找一找有沒有同一地點、相隔幾年的照片。除了那隻剛巧游過鏡頭的墨魚，第一年種下的珊瑚，第三年還有多少在原處生長？這才是續約前值得翻出來的一頁。"],
      ],
    },
    en: {
      title: "The reef tiles are in the water. Why is there an annual bill?",
      summary: "Hong Kong’s Archireef prints reef tiles from clay and keeps reporting back after installation. A regular visitor in Sai Kung helps explain the return trips.",
      alt: "Two fish swimming beside coral growing on a hexagonal clay reef tile",
      sections: [
        ["A familiar cuttlefish", "In an interview with Eco-Business, Archireef co-founder Vriko Yu recalled a cuttlefish the team kept seeing at a restoration site in Sai Kung. It hid beneath the tiles to ambush prey. Once they saw it laying eggs on a tile. A photographer visiting only on installation day would have missed that."],
        ["All those hollows", "The team uses clay to 3D-print hexagonal tiles. The top has places for coral to attach. Gaps underneath offer shelter. On dry land you can count every opening in a tile. To find out who moved in you have to go back underwater."],
        ["Who signs up?", "In 2022 the University of Hong Kong described two projects. The Agriculture, Fisheries and Conservation Department had commissioned work at Hoi Ha Wan Marine Park. Sino Group was funding a project in Deep Water Bay. According to its HKSTP directory entry, Archireef works with businesses and public bodies, charging a setup fee followed by an annual subscription."],
        ["At least three years", "Yu described agreeing on a site and scope with clients, installing the tiles and then monitoring and reporting regularly for at least three years. A client can count the tiles on delivery day. How much coral will still be alive this time next year is an open question."],
        ["The same spot in year three", "When a company announces how many square metres of seabed it has restored, look for pictures of the same spot taken years apart. Beyond the occasional cuttlefish in the frame, how much of the coral planted in year one is still growing there in year three? That is the page to pull out when the contract comes up for renewal."],
      ],
    },
    sources: [
      ["香港科技園公司・Archireef 企業名錄", "HKSTP’s Archireef directory entry", "https://www.hkstp.org/en/directory/material-and-precision-engineering/archireef-limited"],
      ["Eco-Business・Vriko Yu 談西貢觀察及監測年期", "Eco-Business interviews Vriko Yu on monitoring in Sai Kung", "https://www.eco-business.com/news/finding-life-in-places-once-lifeless-how-these-3d-printed-terracotta-tiles-are-restoring-coral-reef-ecosystems/"],
      ["香港大學・海洋復修合作項目", "HKU Bulletin on the Hoi Ha Wan and Deep Water Bay projects", "https://www4.hku.hk/pubunit/Bulletin/ebook_2022Nov%2824.1%29/18-19/"],
      ["Archireef・珊瑚礁盤設計", "Archireef on tile design", "https://www.archireef.co/en-gb/reef-tiles"],
    ],
  },
] as const satisfies readonly BusinessStory[];
