import type { Language } from "./locale";
import { businessStories } from "./business-stories";

const chinese = [
  {
    slug: "mil-mill-lease",
    category: "社區故事",
    image: "mill-move",
    alt: "紙包飲品盒、廠房鎖匙與元朗工廈的拼貼插畫",
    title: "喵坊被科技園「趕走」？元朗回收廠的最後一把鎖匙",
    summary: "科技園公司不再長期續租，喵坊要搬走。從三年短租到交還廠房，雙方爭議的，是一家回收廠需要多少時間才能站穩腳。",
    sections: [
      ["交匙之前，先要拆廠", "2023 年 11 月 22 日，喵坊公布，最後一車拆下來的機件已經當廢鐵運走，鎖匙也交還了。街坊把飲品盒洗淨、剪開、壓平，幾分鐘就做得到。要把收下這些紙盒的整條生產線搬走，卻連機器也未必保得住。"],
      ["誰決定這塊地的用途？", "這宗爭議發生在元朗創新園，即以前的元朗工業邨。業主是香港科技園公司，租戶是營運喵坊的資訊機密處理有限公司（SSID）。科技園公司表示，2018 年招標時已交代長遠規劃，三年短租原定在 2021 年底屆滿。後來為配合微電子中心發展，園方要重新安排附近土地的用途，當中包括喵坊的廠房。"],
      ["三年，夠不夠一間廠起步？", "2022 年 9 月，科技園公司行政總裁黃克強在電台否認迫遷，指園方已經把租期延長一年。喵坊創辦人葉文琪在同一節目反問，若一開始就知道只能做三年，怎會投資一千萬港元設廠？雙方對當初可以留多久的理解，顯然有分歧。"],
      ["多了九個月，還是要搬", "園方其後再給予寬限，先延至 2023 年 6 月底，最後延至同年 9 月底。爭取到的時間讓喵坊可以籌備搬遷，卻改變不了要交還元朗廠房的結果。喵坊後來落腳粉嶺坪輋，繼續把廢紙和棉麻纖維打成紙漿。"],
      ["下一份租約，應該點計？", "若問喵坊能否選擇留在原址，答案是不能。若問科技園公司有沒有在三年租期一到就把喵坊趕出去，延長租期的紀錄也很清楚。更值得問的是，下一次公共機構把工業用地短租給要裝機、試產的回收廠時，誰來算清楚拆廠、搬遷和停產這筆帳？"],
    ],
    source: "香港科技園公司・2022 年租約聲明",
    url: "https://www.hkstp.org/zh-hk/park-life/news-and-events/news/statement-regarding-secure-information-disposal-services-limited-ssid",
  },
  {
    slug: "transport",
    category: "園區生活",
    image: "bus",
    alt: "雙層巴士駛過科學園金蛋",
    title: "第一次返科學園，搭咩車好？",
    summary: "大學站轉巴士，定係沙田站轉小巴？兩條東鐵線轉車路線，一次睇清。",
    sections: [
      ["由大學站出發", "搭東鐵線到大學站，轉乘 272K 巴士就可以去到科學園。第一次去見工或者開會，最好先問清楚對方喺邊一座，再對照園區地圖揀落車站。大家口中嘅「金蛋」好易認，但未必係最近目的地嘅地標。"],
      ["喺沙田轉小巴", "如果你本身喺沙田站附近，可以搭 27 號小巴入園。約埋同事一齊出發，記得講明係沙田定大學站集合，同樣搭東鐵線，一個唔留神就會各自在月台等人。"],
      ["放工之前", "朝早趕時間，落車之後未必有留意回程車站。食完午飯行多幾步，順便認路。出發前可以用下面嘅交通指南查閱路線同最新安排。"],
    ],
    source: "香港科技園公司・交通指南",
    url: "https://www.hkstp.org/zh-hk/visit/transportation",
  },
  {
    slug: "mif",
    category: "社區故事",
    image: "mif",
    alt: "一隻貓從一疊舊衣中探頭",
    title: "喵坊的循環再造故事，舊衣也能變成紙？",
    summary: "從紙包飲品盒到舊棉衫，看看喵坊如何把日常生活裏的纖維變成再生紙品。",
    sections: [
      ["一件穿破了的棉衫", "一件舊衫，還穿得下可以轉贈，破了可以拿來做抹布。當布料再也用不上，裏面的纖維還有甚麼用途？香港的喵坊（Mil Mill）把部分棉麻布料打成再生紙漿，讓這些纖維有機會變成另一件日用品。"],
      ["從飲品盒走到舊布料", "喵坊在 2019 年由回收紙包飲品盒起步，後來把棉麻也納入處理範圍。在粉嶺的廠房，回收物料經過處理製成漿板，再送到造紙廠，做成抹手紙、影印紙等產品。"],
      ["回收之後，誰會用？", "一間學校可以交出廢紙，又可以採購再生紙品。喵坊與學校、酒店和物業管理公司合作，把收集和採購連在一起。下次在辦公室添置紙品，不妨看看包裝上的物料說明，問問同事，園區每天用的紙來自哪裏。"],
    ],
    source: "喵坊 Mil Mill・我們的使命",
    url: "https://www.milmill.hk/vision",
  },
  {
    slug: "robot",
    category: "創科新聞",
    image: "robot",
    alt: "機械臂與人手的拼貼插畫",
    title: "邊個入水缸洗水缸？園區團隊研發清潔機械人",
    summary: "從前線工人的難題出發，香港智能建造研發中心把人工智能帶進大廈水缸。",
    sections: [
      ["一個很難走進去的工作間", "大廈水缸要定期清潔。以往工人要走進狹窄的密閉空間，才能把內壁洗乾淨。香港科技園公司在 2026 年 6 月 9 日公布，園區的香港智能建造研發中心（HKCRC）與政府部門和本地機構合作，研發了能夠進入水缸工作的機械人。"],
      ["讓機械人找出污漬", "機械人利用人工智能辨認污漬，再配合滾刷和高壓水清洗。研發期間，房協分享了管理人員清洗水缸時遇到的問題，讓工程團隊了解現場的限制。"],
      ["從實驗室走入大廈", "團隊已在建築署及房屋署管理的物業進行實地測試。對每天走進大廈的住戶來說，這類發明可能一直看不見。對負責保養大廈的工人來說，最重要的改變是少一次進入密閉空間的需要。"],
    ],
    source: "香港科技園公司・水箱清潔機械人項目新聞稿",
    url: "https://www.hkstp.org/zh-hk/park-life/news-and-events/news/hkcrc-ai-water-tank-cleaning-robot",
  },
  {
    slug: "waterfront",
    category: "園區生活",
    image: "bicycle",
    alt: "單車沿白石角海濱長廊駛過",
    title: "放工兜個圈，沿白石角海邊慢慢踩",
    summary: "收起工作訊息，從金蛋走到海旁，換個角度看吐露港和辦公室的窗。",
    sections: [
      ["由金蛋行出去", "平日約人，大家習慣講「金蛋見」。今次一樣喺高錕會議中心集合，不過唔趕住開會。沿住園區行到白石角海濱長廊，玻璃幕牆之間嘅一小片藍，慢慢變成完整嘅吐露港。"],
      ["揀一段最鍾意嘅路", "踩單車嘅朋友可以沿海濱單車徑兜一圈。想散步，就沿行人路慢慢行。去程望山，回程望返科學園，同一排辦公室嘅窗，日落前後會映住完全唔同嘅顏色。"],
      ["留低一個位置", "如果得十五分鐘，你會帶新同事去邊度吹風？記低附近最容易認嘅一座建築物，加埋由公司行過去嘅時間，就係一份可以傳畀下一個新人嘅散步指南。"],
    ],
    source: "香港旅遊發展局・香港科學園",
    url: "https://www.discoverhongkong.com/eng/place-to-go/travel.guide-hong-kong-science-park.html",
  },
] as const;

type Slug = (typeof chinese)[number]["slug"];
type Copy = {
  category: string;
  title: string;
  alt: string;
  summary: string;
  sections: readonly (readonly [string, string])[];
  source: string;
};

const english: Record<Slug, Copy> = {
  "mil-mill-lease": {
    category: "Community",
    title: "Was Mil Mill pushed out? The last set of keys at Yuen Long",
    alt: "A drinks carton and a factory key above industrial buildings in Yuen Long",
    summary: "HKSTP would not offer Mil Mill a long-term lease. The dispute exposed a gap between the time a landlord can spare and the time a recycling plant needs.",
    sections: [
      ["Before the keys came the scrap metal", "On 22 November 2023, Mil Mill announced that the last truckload of dismantled equipment had gone for scrap. The team had handed back the keys. It takes a few minutes to rinse, cut and flatten a drinks carton. Moving the production line that pulps it can mean losing some of the machinery altogether."],
      ["Who decides what happens to the land?", "The factory stood at Yuen Long InnoPark, formerly Yuen Long Industrial Estate. Hong Kong Science and Technology Parks Corporation (HKSTP) leased it to Secure Information Disposal Services Limited (SSID), the company behind Mil Mill. HKSTP says it explained the long-term plans at the 2018 tender. The original three-year tenancy ran until the end of 2021. HKSTP later said it needed to reorganise nearby sites, including the mill, for the development of its Microelectronics Centre."],
      ["What can a mill do in three years?", "In a September 2022 radio interview, HKSTP chief executive Albert Wong rejected the suggestion of a forced eviction, pointing to a one-year extension. On the same programme, Mil Mill’s founder asked why the company would have invested HK$10 million in a plant if it had expected only three years there. The two sides had different accounts of what the recycler could expect when it moved in."],
      ["Nine more months to move", "HKSTP gave the company until the end of June 2023 and then until the end of September. That bought time to plan a move. Staying in Yuen Long was still off the table. Mil Mill eventually relocated to Ping Che in Fanling, where it processes waste paper and fibres from cotton and linen."],
      ["What should the next lease cover?", "Could Mil Mill choose to stay? No. Did HKSTP make it leave as soon as the first three years were up? The extensions show otherwise. The next time a public landlord offers a short lease to a recycler that needs to install and test heavy machinery, who will budget for dismantling it, moving it and losing production time?"],
    ],
    source: "HKSTP’s 2022 statement on the lease",
  },
  transport: {
    category: "Park life",
    title: "First day at Science Park? Two ways to get there",
    alt: "A double-decker bus passing the Golden Egg",
    summary: "Take the bus from University Station or a minibus from Sha Tin. Both start on the East Rail Line.",
    sections: [
      ["From University Station", "Take the East Rail Line to University Station and change to the 272K bus. Heading to an interview or a meeting? Ask for the building number and check the park map before you choose a stop. The Golden Egg is easy to spot, but it may be a long walk from your destination."],
      ["From Sha Tin Station", "If you are already near Sha Tin Station, take green minibus 27 to the park. Meeting a colleague on the way? Agree on which station first. It is surprisingly easy to end up waiting for each other at different stops on the same line."],
      ["Plan the trip back", "If you rushed in this morning, take a few minutes after lunch to find the stop for your return journey. Check the transport guide below for current routes and service information."],
    ],
    source: "HKSTP transport guide",
  },
  mif: {
    category: "Community",
    title: "How Mil Mill turns worn-out clothes into paper",
    alt: "A tabby cat peeking out from a pile of old clothes",
    summary: "From drinks cartons to cotton shirts, a Hong Kong recycler gives everyday fibres another use.",
    sections: [
      ["One worn-out shirt", "A shirt that still fits someone else can be passed on. A torn one might become a cleaning rag. What happens when even the rag wears out? Mil Mill turns certain cotton and linen textiles into recycled pulp, giving their fibres another life."],
      ["From cartons to fabric", "Mil Mill began recycling drinks cartons in 2019 and later added cotton and linen. At its Fanling plant, the team processes recovered materials into sheets of pulp. Paper mills turn those sheets into products such as paper towels and copier paper."],
      ["Who buys the paper?", "A school that collects waste paper can also buy recycled paper. Mil Mill works with schools, hotels and property managers to connect those two decisions. Next time the office needs stationery, check the packaging. Where did the paper you use every day come from?"],
    ],
    source: "Mil Mill’s mission (Chinese)",
  },
  robot: {
    category: "Technology",
    title: "Who cleans the water tank? A Science Park team sends in a robot",
    alt: "A robotic arm reaching towards a human hand",
    summary: "A team at the Hong Kong Centre for Construction Robotics took a maintenance problem inside a water tank and designed a machine for the job.",
    sections: [
      ["A tight workspace", "Cleaning a building’s water tank traditionally means sending workers into a confined space to scrub the walls. On 9 June 2026, HKSTP announced that the Hong Kong Centre for Construction Robotics (HKCRC) had worked with government departments and local organisations on a robot that can go inside."],
      ["Spotting the dirt", "The robot uses AI to locate dirt, then tackles it with rollers and high-pressure water jets. The Housing Society shared examples of the problems that property managers encounter so engineers could design around conditions on site."],
      ["From lab to building", "The team tested the machine at properties managed by the Architectural Services Department and the Housing Department. Residents might never see it at work. For the maintenance crew, the difference could be one less trip into a confined space."],
    ],
    source: "HKSTP announcement on water tank cleaning robots",
  },
  waterfront: {
    category: "Park life",
    title: "The long way home along the Pak Shek Kok waterfront",
    alt: "A cyclist on the Pak Shek Kok promenade",
    summary: "Put work messages on hold and head from the Golden Egg to the harbour for another view of the office.",
    sections: [
      ["Meet at the Golden Egg", "It is the usual meeting point, but today nobody is rushing into a meeting. Walk from the Charles K. Kao Auditorium towards the Pak Shek Kok promenade. The sliver of blue between the glass buildings opens out into Tolo Harbour."],
      ["Pick your stretch", "Cycle along the waterfront track or take the footpath at a walking pace. Look towards the mountains on the way out and back at Science Park on the return. The same row of office windows catches a different colour on either side of sunset."],
      ["Save a spot", "If you had fifteen minutes to spare, where would you take a new colleague for a breath of air? A landmark and the walking time from your office are enough to pass a favourite route on to the next newcomer."],
    ],
    source: "Hong Kong Tourism Board guide to Science Park",
  },
};

const leaseSources = [
  ["科技園公司・用地安排及最後租期", "HKSTP on land use and extensions", "https://www.hkstp.org/en/park-life/news-and-events/news/hkstps-response-in-relation-to-the-lease-with-secure-information-disposal-services-limited-ssid"],
  ["am730・雙方電台訪問", "am730 on the radio interview (Chinese)", "https://www.am730.com.hk/article/340503"],
  ["Now 新聞・六個月寬限期", "Now News on the grace period (Chinese)", "https://news.now.com/home/local/player?newsId=492056"],
  ["東網・喵坊交還鎖匙", "on.cc on the handover (Chinese)", "https://hk.on.cc/hk/bkn/cnt/news/20231122/bkn-20231122092046104-1122_00822_001.html"],
  ["喵坊・粉嶺廠房", "Mil Mill on its Fanling plant (Chinese)", "https://www.milmill.hk/vision"],
];

export function storiesFor(lang: Language) {
  const business = businessStories.map((story) => ({
    ...story[lang],
    slug: story.slug,
    image: story.image,
    categoryKey: "商業故事",
    category: lang === "en" ? "Business" : "商業故事",
    sources: story.sources.map(([zh, en, url, englishUrl]) => (
      lang === "en" ? { label: en, url: englishUrl ?? url } : { label: zh, url }
    )),
  }));
  const archive = chinese.map((original) => {
    const en = english[original.slug];
    const copy = lang === "en" ? en : original;
    const url = lang === "en" && original.url.startsWith("https://www.hkstp.org/zh-hk/")
      ? original.url.replace("/zh-hk/", "/en/") : original.url;
    const sources = [{ label: copy.source, url }];
    if (original.slug === "mil-mill-lease") {
      for (const [zh, en, url] of leaseSources) sources.push({label: lang === "en" ? en : zh, url});
    }
    return { ...copy, slug: original.slug, image: original.image, categoryKey: original.category, sources };
  });
  return [...business, ...archive];
}

export function featuredStoriesFor(lang: Language) {
  const stories = storiesFor(lang);
  const lead = stories.find(({ slug }) => slug === "mil-mill-lease");
  return lead ? [lead, ...stories.filter((story) => story !== lead).slice(0, 3)] : stories.slice(0, 4);
}

export type Story = ReturnType<typeof storiesFor>[number];
export type StoryCard = Pick<Story, "slug" | "title" | "image" | "alt" | "category" | "summary">;
