/* Merge spec §3.2 guide blocks into TURKEY_PLACES. */
(function () {
  var G = {
    hagia: {
      intro: "拜占庭主教堂遺址；行程為下車外觀拍照。若關閉或整修，可能改其他寺。",
      highlights: "圓頂、尖塔與歷史半島軸線",
      shots: ["圓頂與尖塔輪廓", "廣場遠景"],
      tips: ["尊重現場管制"]
    },
    blue: {
      intro: "鄂圖曼古典清真寺；行程入內參觀。",
      highlights: "六塔外觀與藍綠磁磚內飾",
      shots: ["庭院與宣禮塔", "廣場遠景"],
      tips: ["勿短褲／露肩", "女性備頭巾", "易穿脫的鞋", "尊重禱告空間"]
    },
    safranbolu: {
      intro: "UNESCO 鄂圖曼山城；長途後晚間抵民宿。民宿無空調；房型大小不一，抽籤或民宿安排。",
      highlights: "木屋街景、石板巷與山城輪廓",
      shots: ["木屋街景", "石板巷"],
      tips: ["民宿無空調", "房型大小不一，抽籤或民宿安排", "另備過夜小包", "無法接受配房方式者不宜此團型"]
    },
    hidirlik: {
      intro: "番紅花城制高點；俯瞰紅瓦屋頂與山谷。",
      highlights: "山城全景與坡地聚落層次",
      shots: ["山城全景", "紅瓦屋頂層次"],
      tips: ["登高望遠即可，勿為機位拖團"]
    },
    anitkabir: {
      intro: "安卡拉國父陵墓；需安檢。",
      highlights: "勝利之路與紀念廣場",
      shots: ["廣場與建築線條"],
      tips: ["大型背包不宜", "隨身小包入內", "安靜尊重"]
    },
    tuz: {
      intro: "安納托利亞內陸鹽湖；下車拍照。",
      highlights: "粉白鹽地與季節水量變化",
      shots: ["鹽湖白晶"],
      tips: ["水量與鳥況因季節而異"]
    },
    ceramic: {
      intro: "阿瓦諾斯一帶陶瓷觀光工坊。",
      tips: ["不需要可不買"]
    },
    fairy: {
      intro: "火山凝灰岩奇岩區；風化錐岩與谷地。",
      highlights: "妖精煙囪、駱駝岩輪廓",
      shots: ["錐岩／駱駝岩輪廓"],
      tips: ["若整修可能改玫瑰谷等"]
    },
    uchisar: {
      intro: "烏奇希薩岩城；凝灰岩峰制高點，行程入內。",
      highlights: "岩城俯瞰與岩居聚落",
      shots: ["岩城俯瞰"],
      tips: []
    },
    sisters: {
      intro: "三姊妹岩；並立蕈狀岩柱，常見下車拍照點。",
      highlights: "三座並立蕈狀岩",
      shots: ["三姊妹岩"],
      tips: []
    },
    carpet: {
      intro: "手工地毯工廠參觀。",
      tips: ["不需要可不買"]
    },
    sultanhani: {
      intro: "塞爾柱商隊驛站；下車外觀。",
      highlights: "石造拱門與方院格局",
      shots: ["拱門／中庭"],
      tips: []
    },
    sille: {
      intro: "孔亞近郊石灰岩聚落；與梅夫拉納同日動線。",
      highlights: "石屋巷與宗教遺跡",
      shots: ["石屋巷"],
      tips: ["相對靜謐，尊重宗教氛圍"]
    },
    mevlana: {
      intro: "魯米陵墓與博物館；入內參觀。",
      highlights: "綠圓頂與塞爾柱建築群",
      shots: ["綠圓頂輪廓", "庭院立面"],
      tips: ["尊重宗教空間"]
    },
    pamukkale: {
      intro: "石灰棚梯田與希拉波里斯古城；須脫鞋步行。",
      highlights: "白鈣棚層與羅馬劇場遺址",
      shots: ["白棚層層", "劇場遺址"],
      tips: ["地面濕滑", "穿易脫鞋", "小心腳步"]
    },
    latex: {
      intro: "乳膠產品展示選購點。",
      tips: ["不需要可不買"]
    },
    ephesus: {
      intro: "希臘羅馬古城；面積大，跟團走重點。",
      highlights: "塞爾蘇斯圖書館立面與大劇場",
      shots: ["圖書館立面", "劇場"],
      tips: ["遮陽與補水"]
    },
    leather: {
      intro: "皮衣展示／秀場性質。",
      tips: ["不需要可不買"]
    },
    izmir: {
      intro: "康納克鐘樓與 Asansör 百年電梯塔。",
      highlights: "港區廣場與愛琴海視野",
      shots: ["鐘樓廣場", "電梯塔海景"],
      tips: ["天氣好時沿海景觀加分"]
    },
    ulu: {
      intro: "早期鄂圖曼大清真寺；入內參觀。",
      highlights: "多圓頂外觀與中庭噴泉",
      shots: ["多圓頂外觀", "內部書法"],
      tips: ["頭巾／長褲", "若關閉可能改其他寺"]
    },
    bosphorus: {
      intro: "團體包船遊海峽；不另售自費、不擠公共船。",
      highlights: "歐亞兩岸輪廓與沿岸夏宮",
      shots: ["歐亞兩岸輪廓"],
      tips: []
    },
    spice: {
      intro: "埃及市集（香料市集）；下車拍照後往機場。",
      highlights: "拱廊市集與香料色彩",
      shots: ["市集色彩一瞥"],
      tips: ["預留安檢與退稅緩衝", "趕機則勿久逛"]
    }
  };
  var VISIT = {
  "hagia": [
    "站在廣場退遠一點，先看大圓頂下方如何靠半圓頂與厚實的扶壁把量體往外接，再看四座細長尖塔。",
    "同一棟建築看得到拜占庭的低闊圓頂、鄂圖曼後來加入的尖塔；隔著廣場和藍色清真寺對看，比只拍正面更有意思。",
    "本團是外觀拍照，留一張帶圓頂、扶壁和尖塔的側面全景，不為室內馬賽克另排隊。"
  ],
  "blue": [
    "入內先抬頭看主圓頂和一層層半圓頂，再從地面沿著大柱向上找伊茲尼克彩釉磚。",
    "外面用六座宣禮塔拉出輪廓，裡面靠高窗、圓頂和牆面花紋把視線往上帶。藍色不只是一個色塊，可找鬱金香一類的植物紋樣。",
    "遇禮拜或管制，改看外院拱廊與圓頂層次，不另排入內。"
  ],
  "safranbolu": [
    "看傳統住宅一樓的石基座、上層向巷道挑出的木構和窗列；同一條巷從轉角回望最容易看出來。",
    "這不是整齊劃一的街廓：坡道、門檻、高低不同的房屋連成山城，適合看老屋是怎麼跟地形相處的。",
    "若晚到又沒留散步時間，看民宿與附近一小段石板巷就好；白天全景留給隔天山丘。"
  ],
  "hidirlik": [
    "先找山谷兩側屋頂的高低，再沿一條巷道把視線從民居拉到山坡，不只盯著單一棟房子。",
    "在街上看到的是門窗與出挑木作，上山才看得出街道順坡、房子錯開的整體關係。",
    "拍一張包含斜坡、紅瓦與遠山的廣角，把找最佳機位的時間省下來。"
  ],
  "anitkabir": [
    "走到開闊處先回頭看獅子大道的進場軸線，再看紀念廣場與陵寢正面的長階、柱列。",
    "從較收束的步道進到大廣場，最後抬頭看陵寢，整個空間序列在引導人的情緒。",
    "安檢後先看廣場與陵寢外部；博物館不能跟上團體時不另外排。"
  ],
  "tuz": [
    "先看鹽灘、水線和天空的分界。水少看白色鹽殼與紋理，有水才看倒影，不預期一定碰到粉紅湖面。",
    "鹽湖有意思的是同一片地景會隨季節和水量改變；近看是晶紋，遠看幾乎沒有地平線的尺度感。",
    "只在領隊指定位置停留；地面濕軟就站在岸邊看，不為倒影往裡走。"
  ],
  "fairy": [
    "在德夫倫特先找駱駝岩的側面輪廓，再看看附近岩柱的粗細、上蓋與裂縫；到其他谷地時，同樣看岩層如何被切成不同形狀。",
    "火山沉積留下的岩層硬度不同，長期風化侵蝕後，才有細長岩柱或像帽子的外形。",
    "下車拍照只抓一個清楚側影和一張谷地全景；獵人谷若換停靠點，不必另找駱駝岩。"
  ],
  "uchisar": [
    "跟團可到哪就從哪看，先找岩面成排的洞口、門窗與通道；若能登高，再把下方聚落一起收進視線。",
    "這座岩城最有意思的不是外牆，而是人把地形本身變成空間。看洞口落在哪一層，比只看一個大岩柱更有意思。",
    "階梯陡或風大時，只看岩壁開口和坡地全景，不必堅持登頂。"
  ],
  "sisters": [
    "找三根獨立岩柱與頂端較深色的硬岩帽，從側移幾步的角度看，避免岩柱在畫面裡疊在一起。",
    "對比岩帽和下面較細的柱身，可直觀看出不同岩層的侵蝕速度。",
    "這是短停拍照點；找能把岩柱和後方谷地都收進去的位置即可。"
  ],
  "sultanhani": [
    "外觀先看入口高拱、門框的幾何石雕，以及旁邊幾乎沒有開窗的厚牆。",
    "華麗門頭和接近堡壘的外牆並置，反映商隊驛站既要迎客也要保護人、牲口與貨物。",
    "本團外觀拍照，優先看石雕門框；若沒入內，不把中庭和冬季大廳當必看。"
  ],
  "sille": [
    "沿主要街道看石造住宅、橋和溪谷的關係；若經過聖海倫娜教堂，留意它的石砌外觀。",
    "同樣是順坡蓋房，這裡的石材和溪谷街道，跟番紅花城的木構出挑很不同。",
    "時間短就沿原路走一小段，不為尚未確認的教堂開放另折返。"
  ],
  "mevlana": [
    "庭院先找陵墓的綠松石色、帶縱向稜線的塔頂；入內照動線看魯米墓室與陳列。",
    "這裡的重點是魯米與梅夫拉維傳統。旋轉舞只是理解這個傳統的入口，墓室與修行生活的展示更能補足脈絡。",
    "先看綠塔和主要墓室；不期待當天一定會有旋轉舞演出。"
  ],
  "pamukkale": [
    "白色石灰華梯田先看一層層池緣紋理；若團體動線能到古城劇場，再從看台望向舞台牆。",
    "最難得的是自然地景和羅馬溫泉城市就在同一處。梯田是礦物長時間沉積形成，劇場則讓人看出古城不只是浴場。",
    "若只能選一段，先保留白色梯田；劇場要爬坡，集合緊就不另繞。池裡水量依現場，不保證能拍到滿水倒影。"
  ],
  "ephesus": [
    "走到塞爾蘇斯圖書館先看雙層柱列、壁龕與前方街道視線如何收在立面上；再看大劇場的扇形看台和面向港口大道的軸線。",
    "圖書館展現羅馬時期公共建築的門面，大劇場展示城市的公共生活與規模。兩個點放在一起看，才不只是一路看斷柱。",
    "僅夠看兩處就選圖書館與大劇場。露台屋等額外區域不自行脫隊；石材步道雨濕時慢走。"
  ],
  "izmir": [
    "康納克鐘樓先看塔身的小柱、拱和細部，退到廣場邊把周圍城市活動一起帶入；百年電梯到上層時則回頭看老街與海灣的高差。",
    "一個看港城廣場的公共地標，另一個看老城如何用垂直交通把坡上坡下接起來。",
    "鐘樓是下車拍照；電梯若因排隊或天氣受限，從可到的觀景處看海灣即可。"
  ],
  "ulu": [
    "若能入內，先找室內中央的水池，再抬頭看好多座小圓頂怎麼由柱列分區，最後找柱面和牆上的大字書法。",
    "和藍色清真寺的大主圓頂不同，這裡的多圓頂讓室內形成較均勻的空間節奏，水池及書法讓視線一直有落點。",
    "只看三樣：中央水池、多圓頂、書法。若遇禮拜管制，就看外觀、不打擾。"
  ],
  "bosphorus": [
    "開船後先辨識兩岸方位，看到宮殿、清真寺、橋或堡壘時，觀察它們怎麼貼著岸線分布；可認多爾瑪巴赫切宮、奧塔科伊清真寺等，視船程而定。",
    "從海上看伊斯坦堡，最值得的是讀懂歐亞兩岸、海峽與城市的關係；岸邊建築不是單純排成一列。",
    "船程與碼頭未確認，不押一定看得到哪座橋；風大就在船艙窗邊看。"
  ],
  "spice": [
    "如果有餘裕入內，先看入口的石拱與室內券頂，沿主走道看看香料、果乾、土耳其軟糖如何陳列。",
    "它和大市集不是同一處，這一站的魅力是短短一段室內拱廊就能看到食材型市集的色彩與生活感。",
    "正式行程只列下車拍照，先聽清楚集合點；若時間真的不夠，以午餐與赴機場為先。"
  ]
};
  var REFERENCES = {
  "hagia": "https://www.ktb.gov.tr/EN-113776/ayasofya-hagia-sophia.html",
  "blue": "https://goturkiye.com/istanbul/blue-mosque",
  "safranbolu": "https://whc.unesco.org/en/list/614/",
  "hidirlik": "https://whc.unesco.org/en/list/614/",
  "anitkabir": "https://goturkiye.com/tr/ankara/gor",
  "tuz": "https://goturkiye.com/tr/lakes/goller-ic-anadolu",
  "fairy": "https://whc.unesco.org/en/list/357/",
  "uchisar": "https://goturkiye.com/nevsehir/48-hours",
  "sisters": "https://whc.unesco.org/en/list/357/",
  "sultanhani": "https://goturkiye.com/culturaljourneys/exploring-seljuk-architecture-in-konya",
  "sille": "https://goturkiye.com/tr/konya/konya-rotalari",
  "mevlana": "https://goturkiye.com/mevlanarumi/the-sufi-path-of-love",
  "pamukkale": "https://whc.unesco.org/en/list/485/",
  "ephesus": "https://whc.unesco.org/en/list/1018",
  "izmir": "https://goturkiye.com/tr/izmir/routes",
  "ulu": "https://goturkiye.com/tr/bursa/gor",
  "bosphorus": "https://whc.unesco.org/en/list/356",
  "spice": "https://istanbul.goturkiye.com/spice-bazaar"
};
  var P = window.TURKEY_PLACES || {};
  Object.keys(G).forEach(function (k) {
    if (P[k]) {
      P[k].guide = G[k];
      if (VISIT[k]) {
        P[k].guide.visit = VISIT[k];
        P[k].guide.reference = REFERENCES[k];
      }
    }
  });
  // This itinerary alone uses an expanded visitor guide; other trips keep the shared layout.
  var ui = window.SightGuideUI;
  if (ui && typeof ui.appendSightGuide === "function") {
    var fallback = ui.appendSightGuide;
    ui.appendSightGuide = function (parent, place, opts) {
      var g = place && place.guide;
      if (!g || !g.visit) return fallback(parent, place, opts);
      var box = document.createElement("div");
      box.className = "sightguide";
      var labels = ["先看什麼｜", "為什麼值得｜", "時間短怎麼取捨｜"];
      g.visit.forEach(function (copy, i) {
        var p = document.createElement("p");
        p.className = "why";
        var b = document.createElement("strong");
        b.textContent = labels[i];
        p.append(b, document.createTextNode(copy));
        box.append(p);
      });
      var meta = document.createElement("p");
      meta.className = "meta";
      if (g.shots && g.shots.length) {
        meta.append(document.createTextNode("拍照提示：" + g.shots.join("、") + "。 "));
      }
      if (g.reference) {
        var a = document.createElement("a");
        a.href = g.reference;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = "官方景點資料 ↗";
        meta.append(a);
      }
      box.append(meta);
      parent.append(box);
    };
  }
})();
