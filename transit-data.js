/* Public sightseeing, restaurants, and transit. */
window.FUKUOKA_TRANSIT = {
  "verifiedAt": "2026-12-01",
  "legs": [
    {
      "to": "d1-s2",
      "kind": "flight",
      "title": "桃園國際機場 → 福岡空港 國際線旅客ターミナル",
      "origin": "桃園國際機場",
      "destination": "福岡空港 國際線旅客ターミナル",
      "summary": "福岡機場國際線抵達後循入境指標。",
      "steps": [
        "福岡機場國際線抵達後循入境指標。"
      ],
      "warnings": [],
      "sources": [],
      "uncertainty": "",
      "mapReady": false,
      "from": "d1-s1"
    },
    {
      "to": "d1-s3",
      "kind": "mixed",
      "title": "福岡空港 国際線旅客ターミナル → 中洲住宿區",
      "origin": "福岡空港 国際線旅客ターミナル",
      "destination": "中洲住宿區",
      "summary": "國際線搭免費接駁到國內線，再搭地鐵空港線前往中洲川端。",
      "steps": [
        "國際線搭免費接駁到國內線，再搭地鐵空港線前往中洲川端。"
      ],
      "warnings": [],
      "sources": [
        {
          "label": "福岡機場：地下鐵與國際線接駁",
          "url": "https://www.fukuoka-airport.jp/access/subway.html"
        },
        {
          "label": "福岡機場免費航廈接駁",
          "url": "https://www.fukuoka-airport.jp/access/bus2.html"
        },
        {
          "label": "福岡市地下鐵路線與方向",
          "url": "https://subway.city.fukuoka.lg.jp/schedule/"
        }
      ],
      "uncertainty": "",
      "mapReady": false,
      "from": "d1-s2"
    },
    {
      "to": "d1-s5",
      "kind": "walk",
      "title": "中洲住宿區 → 博多味処 いろは 博多本店 福岡市博多区上川端町14-27",
      "origin": "中洲住宿區",
      "destination": "博多味処 いろは 博多本店 福岡市博多区上川端町14-27",
      "summary": "由中洲步行到上川端町的 いろは。",
      "steps": [
        "從中洲往上川端町方向步行。",
        "導航到「博多味処 いろは 博多本店」，核對上川端町14-27。"
      ],
      "warnings": [],
      "sources": [],
      "uncertainty": "",
      "mapReady": true,
      "from": "d1-s3"
    },
    {
      "to": "d1-s4",
      "kind": "mixed",
      "title": "博多味処 いろは 博多本店 福岡市博多区上川端町14-27 → 博多駅 博多口 駅前広場",
      "origin": "博多味処 いろは 博多本店 福岡市博多区上川端町14-27",
      "destination": "博多駅 博多口 駅前広場",
      "summary": "先選近的中洲散步；要逛博多站市集才去博多口。",
      "steps": [
        "留在中洲沿河散步，或走到中洲川端站。",
        "如要去博多站前市集，搭空港線往福岡空港方向至博多，走博多口。"
      ],
      "warnings": [
        "博多口與筑紫口在車站兩側；站前市集請找博多口。",
        "晚餐、排隊與市集當日收攤時間都需留意；此段可跳過。"
      ],
      "sources": [
        {
          "label": "福岡市地下鐵路線與方向",
          "url": "https://subway.city.fukuoka.lg.jp/schedule/"
        }
      ],
      "uncertainty": "",
      "mapReady": true,
      "from": "d1-s5"
    },
    {
      "to": null,
      "kind": "subway",
      "title": "博多駅 → 中洲住宿區",
      "origin": "博多駅",
      "destination": "中洲住宿區",
      "summary": "從博多搭空港線回中洲川端，由4號出口步行約2分鐘回飯店。",
      "steps": [
        "從博多站搭空港線往「姪浜・唐津方面」。"
      ],
      "warnings": [],
      "sources": [
        {
          "label": "福岡市地下鐵路線與方向",
          "url": "https://subway.city.fukuoka.lg.jp/schedule/"
        }
      ],
      "uncertainty": "",
      "mapReady": false,
      "from": "d1-s4"
    },
    {
      "to": "d2-s2",
      "kind": "subway",
      "title": "中洲住宿區 → 水鏡天満宮横丁 福岡市中央区天神",
      "origin": "中洲住宿區",
      "destination": "水鏡天満宮横丁 福岡市中央区天神",
      "summary": "先步行約2分鐘到中洲川端，再搭空港線到天神及步行至水鏡天滿宮旁巷弄。",
      "steps": [
        "搭空港線往「姪浜・唐津方面」，下一站「天神」下車。",
        "地面步行到「水鏡天満宮」旁的水鏡天満宮横丁。"
      ],
      "warnings": [
        "中洲川端到天神是1站；不要把天神南當成同一個月台。"
      ],
      "sources": [
        {
          "label": "福岡市地下鐵路線與方向",
          "url": "https://subway.city.fukuoka.lg.jp/schedule/"
        }
      ],
      "uncertainty": "",
      "mapReady": true,
      "from": "d2-s1"
    },
    {
      "to": "d2-s3",
      "kind": "walk",
      "title": "水鏡天満宮横丁 福岡市中央区天神 → ミーナ天神 福岡市中央区天神",
      "origin": "水鏡天満宮横丁 福岡市中央区天神",
      "destination": "ミーナ天神 福岡市中央区天神",
      "summary": "同屬天神步行區，先到Mina，再接地下街。",
      "steps": [
        "以ミーナ天神作第一個步行目的地。",
        "購物後依「天神地下街」指標進地下街。"
      ],
      "warnings": [
        "地下街出口多；離開前記下最近出口號碼，方便之後到餐廳。"
      ],
      "sources": [],
      "uncertainty": "",
      "mapReady": true,
      "from": "d2-s2"
    },
    {
      "to": "d2-s4",
      "kind": "walk",
      "title": "天神地下街 → 新三浦 天神店 天神ビルB1F",
      "origin": "天神地下街",
      "destination": "新三浦 天神店 天神ビルB1F",
      "summary": "往天神大樓 B1F；跳過午餐就直去福岡城跡。",
      "steps": [
        "循天神ビル地下連通道前往 B1F。"
      ],
      "warnings": [],
      "sources": [
        {
          "label": "新三浦店家資訊",
          "url": "https://shinmiura-tenjin.com/"
        }
      ],
      "uncertainty": "",
      "mapReady": true,
      "from": "d2-s3"
    },
    {
      "to": "d2-s6",
      "kind": "subway",
      "title": "新三浦 天神店 天神ビルB1F → 福岡城むかし探訪館",
      "origin": "新三浦 天神店 天神ビルB1F",
      "destination": "福岡城むかし探訪館",
      "summary": "空港線天神 → 赤坂，再步行往城跡。",
      "steps": [
        "搭空港線往姪浜方向至赤坂。",
        "赤坂站 2 號出口，經上之橋步行到探訪館。"
      ],
      "warnings": [],
      "sources": [],
      "uncertainty": "",
      "mapReady": true,
      "from": "d2-s4"
    },
    {
      "to": "d2-s10",
      "kind": "subway",
      "title": "福岡城むかし探訪館 → 黒毛和牛 博多牛まぶし 武蔵 天神店",
      "origin": "福岡城むかし探訪館",
      "destination": "黒毛和牛 博多牛まぶし 武蔵 天神店",
      "summary": "步行至赤坂或大濠公園站，依出發位置搭空港線到天神，再步行至天神南。",
      "steps": [
        "步行至赤坂或大濠公園站，依出發位置搭空港線到天神，再步行至天神南。"
      ],
      "warnings": [],
      "sources": [
        {
          "label": "武蔵官網",
          "url": "https://tenjintanyamusashi.owst.jp/"
        },
        {
          "label": "Google Maps",
          "url": "https://www.google.com/maps/search/?api=1&query=%E9%BB%92%E6%AF%9B%E5%92%8C%E7%89%9B%20%E5%8D%9A%E5%A4%9A%E7%89%9B%E3%81%BE%E3%81%B6%E3%81%97%20%E6%AD%A6%E8%94%B5%20%E5%A4%A9%E7%A5%9E%E5%BA%97"
        }
      ],
      "uncertainty": "",
      "mapReady": true,
      "from": "d2-s6"
    },
    {
      "to": "d2-s7",
      "kind": "subway",
      "title": "黒毛和牛 博多牛まぶし 武蔵 天神店 → teamLab 福岡城跡 舞鶴公園",
      "origin": "黒毛和牛 博多牛まぶし 武蔵 天神店",
      "destination": "teamLab 福岡城跡 舞鶴公園",
      "summary": "步行至天神站搭空港線到大濠公園站，再依官方入口指引前往。",
      "steps": [
        "步行至天神站搭空港線到大濠公園站，再依官方入口指引前往。"
      ],
      "warnings": [],
      "sources": [
        {
          "label": "活動資訊",
          "url": "https://www.crossroadfukuoka.jp/event/17386"
        }
      ],
      "uncertainty": "",
      "mapReady": true,
      "from": "d2-s10"
    },
    {
      "to": "d2-s8",
      "kind": "subway",
      "title": "福岡城跡 舞鶴公園 福岡市中央区 → 博多らーめん ShinShin 天神本店",
      "origin": "福岡城跡 舞鶴公園 福岡市中央区",
      "destination": "博多らーめん ShinShin 天神本店",
      "summary": "從離場出口步行至赤坂或大濠公園站，再搭空港線到天神。",
      "steps": [
        "依實際離場出口走到赤坂站或大濠公園站。",
        "搭空港線往「福岡空港方面」，天神下車。",
        "步行至ShinShin天神本店；不餓或排隊過長可跳過。"
      ],
      "warnings": [
        "另預留出園步行、候車與餐廳排隊時間。"
      ],
      "sources": [
        {
          "label": "福岡市地下鐵路線與方向",
          "url": "https://subway.city.fukuoka.lg.jp/schedule/"
        },
        {
          "label": "福岡縣觀光：teamLab光ノ祭2026–2027",
          "url": "https://www.crossroadfukuoka.jp/event/17386"
        }
      ],
      "uncertainty": "",
      "mapReady": true,
      "from": "d2-s7"
    },
    {
      "to": "d2-s9",
      "kind": "subway",
      "title": "博多らーめん ShinShin 天神本店 → 中洲住宿區",
      "origin": "博多らーめん ShinShin 天神本店",
      "destination": "中洲住宿區",
      "summary": "先步行到天神站，搭1站空港線回中洲川端。",
      "steps": [
        "天神站搭空港線往「福岡空港方面」。"
      ],
      "warnings": [],
      "sources": [
        {
          "label": "福岡市地下鐵路線與方向",
          "url": "https://subway.city.fukuoka.lg.jp/schedule/"
        }
      ],
      "uncertainty": "",
      "mapReady": false,
      "from": "d2-s8"
    },
    {
      "to": null,
      "kind": "end",
      "title": "當日行程結束",
      "origin": "中洲住宿區",
      "destination": "中洲住宿區",
      "summary": "宵夜可略過；回中洲選空港線至中洲川端，或按體力步行。",
      "steps": [
        "確認明日太宰府路線與天氣後休息。"
      ],
      "warnings": [],
      "sources": [],
      "uncertainty": "",
      "mapReady": false,
      "from": "d2-s9"
    },
    {
      "to": "d3-s2",
      "kind": "mixed",
      "title": "中洲川端駅 → 太宰府駅",
      "origin": "中洲川端駅",
      "destination": "太宰府駅",
      "summary": "到西鐵福岡（天神），在西鉄二日市轉太宰府線。",
      "steps": [
        "到西鐵福岡（天神），在西鉄二日市轉太宰府線。"
      ],
      "warnings": [
        "地鐵天神、西鐵福岡（天神）是不同閘門；需步行轉站。",
        "請找「西鉄二日市」，不是JR二日市。",
        "若搭到直達太宰府班次，依車上顯示續乘。"
      ],
      "sources": [
        {
          "label": "福岡市地下鐵路線與方向",
          "url": "https://subway.city.fukuoka.lg.jp/schedule/"
        },
        {
          "label": "太宰府天滿宮交通",
          "url": "https://www.dazaifutenmangu.or.jp/access"
        }
      ],
      "uncertainty": "",
      "mapReady": true,
      "from": "d3-s1"
    },
    {
      "to": "d3-s3",
      "kind": "walk",
      "title": "一蘭 太宰府参道店 福岡県太宰府市宰府2-6-2 → 太宰府天満宮 表参道",
      "origin": "一蘭 太宰府参道店 福岡県太宰府市宰府2-6-2",
      "destination": "太宰府天満宮 表参道",
      "summary": "沿參道散步，梅枝餅與咖啡依現場選店。",
      "steps": [
        "走向太宰府天滿宮方向的表參道。",
        "吃完與採買後，再前往天滿宮入口。"
      ],
      "warnings": [
        "參道用餐與買點心可能排隊，請另留時間。"
      ],
      "sources": [
        {
          "label": "太宰府天滿宮交通",
          "url": "https://www.dazaifutenmangu.or.jp/access"
        }
      ],
      "uncertainty": "",
      "mapReady": true,
      "from": "d3-s2"
    },
    {
      "to": "d3-s4",
      "kind": "walk",
      "title": "太宰府天満宮 表参道 → 太宰府天満宮 福岡県太宰府市宰府4-7-1",
      "origin": "太宰府天満宮 表参道",
      "destination": "太宰府天満宮 福岡県太宰府市宰府4-7-1",
      "summary": "沿參道步行進入天滿宮境內。",
      "steps": [
        "循太宰府天滿宮與御本殿方向指標前進。",
        "參拜動線依境內當日開放區域。"
      ],
      "warnings": [],
      "sources": [
        {
          "label": "太宰府天滿宮交通",
          "url": "https://www.dazaifutenmangu.or.jp/access"
        }
      ],
      "uncertainty": "",
      "mapReady": true,
      "from": "d3-s3"
    },
    {
      "to": "d3-s5",
      "kind": "walk",
      "title": "太宰府天満宮 福岡県太宰府市宰府4-7-1 → 寿し栄 福岡県太宰府市宰府3-3-6",
      "origin": "太宰府天満宮 福岡県太宰府市宰府4-7-1",
      "destination": "寿し栄 福岡県太宰府市宰府3-3-6",
      "summary": "步行前往宰府3-3-6的壽し榮。",
      "steps": [
        "離開境內後以宰府3-3-6的「寿し栄」定位。",
        "依預約或現場候位進店。"
      ],
      "warnings": [],
      "sources": [
        {
          "label": "太宰府天滿宮交通",
          "url": "https://www.dazaifutenmangu.or.jp/access"
        },
        {
          "label": "壽し榮官方地址",
          "url": "https://sushiei.net/"
        }
      ],
      "uncertainty": "",
      "mapReady": true,
      "from": "d3-s4"
    },
    {
      "to": "d3-s6",
      "kind": "bus",
      "title": "寿し栄 福岡県太宰府市宰府3-3-6 → 宝満宮 竈門神社 福岡県太宰府市内山883",
      "origin": "寿し栄 福岡県太宰府市宰府3-3-6",
      "destination": "宝満宮 竈門神社 福岡県太宰府市内山883",
      "summary": "步行到太宰府站前，搭まほろば號內山線。",
      "steps": [
        "步行到「西鉄太宰府駅」附近的まほろば號站牌；神社官方指示為福岡銀行太宰府支店前。",
        "搭「内山行き」，終點「内山」下車。",
        "由內山站牌步行進入竈門神社。"
      ],
      "warnings": [
        "「內山」是巴士方向與終點，不是地鐵站。",
        "公車車程之外要加候車與步行；請先看返程班表再上山。"
      ],
      "sources": [
        {
          "label": "壽し榮官方地址",
          "url": "https://sushiei.net/"
        },
        {
          "label": "竈門神社交通與內山站",
          "url": "https://kamadojinja.or.jp/access/"
        }
      ],
      "uncertainty": "",
      "mapReady": true,
      "from": "d3-s5"
    },
    {
      "to": "d3-s7",
      "kind": "mixed",
      "title": "宝満宮 竈門神社 福岡県太宰府市内山883 → 川端通商店街 福岡市博多区上川端町",
      "origin": "宝満宮 竈門神社 福岡県太宰府市内山883",
      "destination": "川端通商店街 福岡市博多区上川端町",
      "summary": "巴士回太宰府，西鐵回天神，再轉空港線到中洲川端。",
      "steps": [
        "內山站搭まほろば號回太宰府站方向，確認會停「西鉄太宰府駅」。",
        "太宰府線至西鉄二日市，換往西鉄福岡（天神）；直達班次依顯示續乘。",
        "步行轉地下鐵天神站，搭空港線往福岡空港方面，下一站中洲川端下車。",
        "步行至川端通商店街。"
      ],
      "warnings": [
        "巴士、西鐵及地鐵需多次轉乘，請另留候車與步行時間。"
      ],
      "sources": [
        {
          "label": "竈門神社交通與內山站",
          "url": "https://kamadojinja.or.jp/access/"
        },
        {
          "label": "太宰府天滿宮交通",
          "url": "https://www.dazaifutenmangu.or.jp/access"
        },
        {
          "label": "福岡市地下鐵路線與方向",
          "url": "https://subway.city.fukuoka.lg.jp/schedule/"
        }
      ],
      "uncertainty": "",
      "mapReady": true,
      "from": "d3-s6"
    },
    {
      "to": "d3-s8",
      "kind": "walk",
      "title": "川端通商店街 福岡市博多区上川端町 → 櫛田神社 福岡市博多区上川端町1-41",
      "origin": "川端通商店街 福岡市博多区上川端町",
      "destination": "櫛田神社 福岡市博多区上川端町1-41",
      "summary": "沿商店街往櫛田神社步行。",
      "steps": [
        "依櫛田神社入口指標離開商店街。",
        "晚間以參拜與外觀為主，授與所開放另行核對。"
      ],
      "warnings": [],
      "sources": [],
      "uncertainty": "",
      "mapReady": true,
      "from": "d3-s7"
    },
    {
      "to": "d3-s9",
      "kind": "walk",
      "title": "櫛田神社 福岡市博多区上川端町1-41 → キャナルシティ博多",
      "origin": "櫛田神社 福岡市博多区上川端町1-41",
      "destination": "キャナルシティ博多",
      "summary": "步行前往運河城，依當日表演位置選入口。",
      "steps": [
        "以キャナルシティ博多定位。"
      ],
      "warnings": [
        "預約晚餐前不宜增加長時間排隊。"
      ],
      "sources": [],
      "uncertainty": "",
      "mapReady": true,
      "from": "d3-s8"
    },
    {
      "to": "d3-s10",
      "kind": "walk",
      "title": "キャナルシティ博多 → 博多もつ鍋 楽天地 博多駅前店 福岡市博多区博多駅前3-20-5",
      "origin": "キャナルシティ博多",
      "destination": "博多もつ鍋 楽天地 博多駅前店 福岡市博多区博多駅前3-20-5",
      "summary": "步行至博多駅前店。",
      "steps": [
        "核對分店名稱與地址。",
        "前往博多駅前3-20-5寿ビル的樂天地博多駅前店。"
      ],
      "warnings": [
        "樂天地有多家博多分店；別只看品牌名稱，不只搜尋品牌名稱。"
      ],
      "sources": [],
      "uncertainty": "",
      "mapReady": true,
      "from": "d3-s9"
    },
    {
      "to": "d3-s11",
      "kind": "walk",
      "title": "博多もつ鍋 楽天地 博多駅前店 福岡市博多区博多駅前3-20-5 → 大地のうどん 博多駅ちかてん",
      "origin": "博多もつ鍋 楽天地 博多駅前店 福岡市博多区博多駅前3-20-5",
      "destination": "大地のうどん 博多駅ちかてん",
      "summary": "步行到大地烏龍麵博多站地下店；吃不下可直接回飯店。",
      "steps": [
        "離店後以「大地のうどん 博多駅ちかてん」完整店名導航。"
      ],
      "warnings": [
        "請找完整店名「大地のうどん 博多駅ちかてん」，並確認地下入口。"
      ],
      "sources": [],
      "uncertainty": "",
      "mapReady": true,
      "from": "d3-s10"
    },
    {
      "to": null,
      "kind": "subway",
      "title": "博多駅 → 中洲住宿區",
      "origin": "博多駅",
      "destination": "中洲住宿區",
      "summary": "晚餐／加碼後，從博多搭空港線回中洲川端。",
      "steps": [
        "博多站搭空港線往「姪浜・唐津方面」。"
      ],
      "warnings": [],
      "sources": [
        {
          "label": "福岡市地下鐵路線與方向",
          "url": "https://subway.city.fukuoka.lg.jp/schedule/"
        }
      ],
      "uncertainty": "",
      "mapReady": false,
      "from": "d3-s11"
    },
    {
      "to": "d4-s2",
      "kind": "mixed",
      "title": "魚ト肴 いとおかし 春吉３丁目25-27 → JR博多駅 博多 コインロッカー",
      "origin": "魚ト肴 いとおかし 春吉３丁目25-27",
      "destination": "JR博多駅 博多 コインロッカー",
      "summary": "吃完先回中洲飯店拿行李，再從中洲川端搭空港線往博多寄物；若改吃飯店早餐，退房後直接去博多。",
      "steps": [
        "吃完先回中洲飯店拿行李，再從中洲川端搭空港線往博多寄物；若改吃飯店早餐，退房後直接去博多。"
      ],
      "warnings": [],
      "sources": [
        {
          "label": "魚ト肴官網",
          "url": "https://itookashi.co.jp/itookashi/"
        },
        {
          "label": "Google Maps",
          "url": "https://www.google.com/maps/search/?api=1&query=%E9%AD%9A%E3%83%88%E8%82%B4%20%E3%81%84%E3%81%A8%E3%81%8A%E3%81%8B%E3%81%97%20%E6%98%A5%E5%90%89%EF%BC%93%E4%B8%81%E7%9B%AE25-27"
        }
      ],
      "uncertainty": "",
      "mapReady": true,
      "from": "d4-s1"
    },
    {
      "to": "d4-s3",
      "kind": "train",
      "title": "JR博多駅 博多 コインロッカー → 唐戸市場 下関市",
      "origin": "JR博多駅 博多 コインロッカー",
      "destination": "唐戸市場 下関市",
      "summary": "博多 → 小倉 → 門司港 → 聯絡船。",
      "steps": [
        "在小倉轉搭往門司港的 JR 線。",
        "到門司港後走路至關門連絡船乘船處，搭往唐戶。"
      ],
      "warnings": [],
      "sources": [
        {
          "label": "唐戶市場",
          "url": "https://www.city.shimonoseki.lg.jp/soshiki/62/2493.html"
        }
      ],
      "uncertainty": "",
      "mapReady": true,
      "from": "d4-s2"
    },
    {
      "to": "d4-s4",
      "kind": "train",
      "title": "唐戸市場 下関市 → 皿倉山ケーブルカー 山麓駅",
      "origin": "唐戸市場 下関市",
      "destination": "皿倉山ケーブルカー 山麓駅",
      "summary": "渡船回門司港，搭 JR 往八幡；再到纜車山麓站。",
      "steps": [
        "看當日班次，必要時在小倉轉車。"
      ],
      "warnings": [],
      "sources": [
        {
          "label": "皿倉山接駁",
          "url": "https://www.sarakurayama-cablecar.co.jp/shuttlebus/"
        }
      ],
      "uncertainty": "",
      "mapReady": true,
      "from": "d4-s3"
    },
    {
      "to": "d4-s5",
      "kind": "train",
      "title": "皿倉山ケーブルカー 山麓駅 → 博多站周邊",
      "origin": "皿倉山ケーブルカー 山麓駅",
      "destination": "博多站周邊",
      "summary": "回八幡站轉 JR 到博多。",
      "steps": [
        "回八幡站轉 JR 到博多。"
      ],
      "warnings": [],
      "sources": [
        {
          "label": "皿倉山纜車時刻",
          "url": "https://www.sarakurayama-cablecar.co.jp/timetable/"
        }
      ],
      "uncertainty": "",
      "mapReady": true,
      "from": "d4-s4"
    },
    {
      "to": "d4-s6",
      "kind": "walk",
      "title": "博多站周邊 → JR博多駅",
      "origin": "博多站周邊",
      "destination": "JR博多駅",
      "summary": "就近步行；加碼不必硬接。",
      "steps": [],
      "warnings": [],
      "sources": [],
      "uncertainty": "",
      "mapReady": true,
      "from": "d4-s5"
    },
    {
      "to": "d4-s7",
      "kind": "subway",
      "title": "JR博多駅 → 麺や兼虎 天神本店",
      "origin": "JR博多駅",
      "destination": "麺や兼虎 天神本店",
      "summary": "只有想逛天神才搭空港線，否則留在博多。",
      "steps": [],
      "warnings": [],
      "sources": [],
      "uncertainty": "",
      "mapReady": true,
      "from": "d4-s6"
    },
    {
      "to": "d4-s8",
      "kind": "walk",
      "title": "麺や兼虎 天神本店 → 福岡市役所西側ふれあい広場",
      "origin": "麺や兼虎 天神本店",
      "destination": "福岡市役所西側ふれあい広場",
      "summary": "就近步行；加碼不必硬接。",
      "steps": [],
      "warnings": [],
      "sources": [],
      "uncertainty": "",
      "mapReady": true,
      "from": "d4-s7"
    },
    {
      "to": null,
      "kind": "subway",
      "title": "天神駅 → 博多站周邊",
      "origin": "天神駅",
      "destination": "博多站周邊",
      "summary": "若在天神，搭空港線回博多；由東5號出口步行約7分鐘回博多站周邊。",
      "steps": [
        "天神站搭空港線往福岡空港方面，博多下車。"
      ],
      "warnings": [],
      "sources": [
        {
          "label": "福岡市地下鐵路線與方向",
          "url": "https://subway.city.fukuoka.lg.jp/schedule/"
        }
      ],
      "uncertainty": "",
      "mapReady": false,
      "from": "d4-s8"
    },
    {
      "to": "d5-s7",
      "kind": "walk",
      "title": "JR博多駅 博多口 → DACOMECCA 博多駅前4-14-1",
      "origin": "JR博多駅 博多口",
      "destination": "DACOMECCA 博多駅前4-14-1",
      "summary": "從博多口往博多駅前 4 丁目步行。",
      "steps": [
        "從博多口往博多駅前 4 丁目步行。"
      ],
      "warnings": [],
      "sources": [
        {
          "label": "Google Maps",
          "url": "https://www.google.com/maps/search/?api=1&query=DACOMECCA%20%E5%8D%9A%E5%A4%9A%E9%A7%85%E5%89%8D4-14-1"
        }
      ],
      "uncertainty": "",
      "mapReady": true,
      "from": "d5-s1"
    },
    {
      "to": "d5-s2",
      "kind": "subway",
      "title": "DACOMECCA 博多駅前4-14-1 → 長濱鮮魚市場 福岡市中央区長浜3丁目",
      "origin": "DACOMECCA 博多駅前4-14-1",
      "destination": "長濱鮮魚市場 福岡市中央区長浜3丁目",
      "summary": "回博多站搭空港線到赤坂，再走到市場；沒有餘裕就回博多站等車。",
      "steps": [
        "回博多站搭空港線到赤坂，再走到市場；沒有餘裕就回博多站等車。"
      ],
      "warnings": [],
      "sources": [],
      "uncertainty": "",
      "mapReady": true,
      "from": "d5-s7"
    },
    {
      "to": "d5-s3",
      "kind": "subway",
      "title": "福岡市中央卸売市場鮮魚市場 福岡市中央区長浜3丁目 → 博多駅 JR在来線改札",
      "origin": "福岡市中央卸売市場鮮魚市場 福岡市中央区長浜3丁目",
      "destination": "博多駅 JR在来線改札",
      "summary": "步行回赤坂，空港線到博多；出閘轉JR在來線。",
      "steps": [
        "由市場步行回赤坂站。",
        "搭空港線往福岡空港方面，博多站下車。",
        "出地下鐵閘門後循「JR在来線」指示；依電子看板找ソニック車次。",
        "若要領寄放行李或取票，先加進回站時間。"
      ],
      "warnings": [
        "不要走新幹線閘門；也不要為逛市場壓縮到最後一刻上車。"
      ],
      "sources": [
        {
          "label": "福岡市地下鐵路線與方向",
          "url": "https://subway.city.fukuoka.lg.jp/schedule/"
        },
        {
          "label": "JR九州 Sonic 乘車提醒",
          "url": "https://www.jrkyushu.co.jp/english/train/sonic.html"
        },
        {
          "label": "福岡縣：長濱鮮魚市場 12/12",
          "url": "https://www.crossroadfukuoka.jp/event/16126"
        }
      ],
      "uncertainty": "",
      "mapReady": true,
      "from": "d5-s2"
    },
    {
      "to": "d5-s4",
      "kind": "mixed",
      "title": "博多駅 → 海地獄 大分県別府市鉄輪",
      "origin": "博多駅",
      "destination": "海地獄 大分県別府市鉄輪",
      "summary": "Sonic直達別府後，西口轉亀の井巴士到海地獄／鐵輪。",
      "steps": [
        "先確認並購買相符車次的車票；由博多搭「ソニック」往別府、大分方向，在別府下車。",
        "同一班直達Sonic經小倉時會改變行進方向，留在車上續乘。",
        "別府出站走西口3號乘車處，按當日班表選2、5、7或41路。",
        "海地獄前或鐵輪下車，依所選路線實際停靠步行至海地獄；五地獄之間再依園區導覽步行。"
      ],
      "warnings": [
        "藍色和白色車身都可能是Sonic，請認車次、發車時間與目的地。",
        "請核對車票、套票或通票是否涵蓋特急費用；使用IC卡時也要確認特急券。",
        "海地獄前往鐵輪站牌2026/4/1–2027/3/31移設，請開官方位置圖。"
      ],
      "sources": [
        {
          "label": "JR九州 Sonic 乘車提醒",
          "url": "https://www.jrkyushu.co.jp/english/train/sonic.html"
        },
        {
          "label": "JR九州票種與特急券",
          "url": "https://www.jrkyushu.co.jp/english/guide/ticket_types.html"
        },
        {
          "label": "JR 九州：2枚きっぷ（自由席）",
          "url": "https://www.jrkyushu.co.jp/news/__icsFiles/afieldfile/2026/05/13/20260513_Review_of_the_two_ticket_system.pdf#page=2"
        }
      ],
      "uncertainty": "",
      "mapReady": true,
      "from": "d5-s3"
    },
    {
      "to": "d5-s5",
      "kind": "bus",
      "title": "鐵輪 → 別府市區晚餐",
      "origin": "鉄輪バスセンター ",
      "destination": "とよ常 本店 別府",
      "summary": "依營業狀況選とよ常本店或海鮮いづつ。",
      "steps": [
        "搭往別府站方向的巴士回市區，依選擇的店家步行。"
      ],
      "warnings": [],
      "sources": [
        {
          "label": "Google Maps",
          "url": "https://www.google.com/maps/search/?api=1&query=%E3%81%A8%E3%82%88%E5%B8%B8%20%E6%9C%AC%E5%BA%97%20%E5%88%A5%E5%BA%9C"
        },
        {
          "label": "海鮮いづつ地圖",
          "url": "https://www.google.com/maps/search/?api=1&query=%E6%B5%B7%E9%AE%AE%E3%81%84%E3%81%A5%E3%81%A4%20%E5%88%A5%E5%BA%9C"
        }
      ],
      "uncertainty": "",
      "mapReady": true,
      "from": "d5-s4"
    },
    {
      "to": "d5-s6",
      "kind": "mixed",
      "title": "とよ常 本店 別府 → 別府住宿區",
      "origin": "とよ常 本店 別府",
      "destination": "別府住宿區",
      "summary": "由晚餐店家前往住宿，步行或依當日時間搭車。",
      "steps": [
        "由晚餐店家前往住宿，步行或依當日時間搭車。"
      ],
      "warnings": [],
      "sources": [
        {
          "label": "Google Maps",
          "url": "https://www.google.com/maps/search/?api=1&query=%E3%81%A8%E3%82%88%E5%B8%B8%20%E6%9C%AC%E5%BA%97%20%E5%88%A5%E5%BA%9C"
        },
        {
          "label": "海鮮いづつ地圖",
          "url": "https://www.google.com/maps/search/?api=1&query=%E6%B5%B7%E9%AE%AE%E3%81%84%E3%81%A5%E3%81%A4%20%E5%88%A5%E5%BA%9C"
        }
      ],
      "uncertainty": "",
      "mapReady": true,
      "from": "d5-s5"
    },
    {
      "to": null,
      "kind": "end",
      "title": "當日行程結束",
      "origin": "別府住宿區",
      "destination": "別府住宿區",
      "summary": "今晚住 別府住宿區，入住後休息。",
      "steps": [
        "確認明早纜車運行狀態、寄放行李與回程列車。"
      ],
      "warnings": [],
      "sources": [],
      "uncertainty": "",
      "mapReady": false,
      "from": "d5-s6"
    },
    {
      "to": "d6-s2",
      "kind": "mixed",
      "title": "別府住宿區 → 別府ロープウェイ 別府高原駅",
      "origin": "別府住宿區",
      "destination": "別府ロープウェイ 別府高原駅",
      "summary": "從浜町飯店先到別府站西口，再搭36路到纜車山麓站。",
      "steps": [
        "西口1號乘車處搭亀の井36路往湯布院方向，在「別府ロープウェイ」下車。",
        "到山麓「別府高原駅」購票，再搭纜車上鶴見岳。"
      ],
      "warnings": [
        "「西口1號乘車處」不是「1路公車」。",
        "ゆふりん自2026/10/17起全班停駛，勿依舊攻略在東口等該車。",
        "先看纜車官方運行狀態；交通時間需含巴士候車與纜車候車。"
      ],
      "sources": [],
      "uncertainty": "",
      "mapReady": false,
      "from": "d6-s1"
    },
    {
      "to": "d6-s3",
      "kind": "mixed",
      "title": "別府ロープウェイ 別府高原駅 → 血の池地獄 大分県別府市野田778",
      "origin": "別府ロープウェイ 別府高原駅",
      "destination": "血の池地獄 大分県別府市野田778",
      "summary": "先下纜車；大眾交通需回別府站再換車，可評估計程車節省轉乘。",
      "steps": [
        "先搭纜車下山至別府高原站。",
        "搭36路往別府站西口，過站內通道到東口。",
        "東口搭26／26A路往血の池地獄方向，血の池地獄前下車。",
        "血池與龍卷在同區，可依入口指示步行銜接；若要省轉乘，可先詢計程車費用與可叫車性。"
      ],
      "warnings": [
        "大眾交通通常要回別府站換車；若保留纜車及兩個地獄，及早出發或計程車，不能保證中午前到血池。"
      ],
      "sources": [],
      "uncertainty": "",
      "mapReady": true,
      "from": "d6-s2"
    },
    {
      "to": "d6-s4",
      "kind": "bus",
      "title": "血の池地獄 大分県別府市野田778 → 地獄蒸し工房 鉄輪 大分県別府市風呂本5組",
      "origin": "血の池地獄 大分県別府市野田778",
      "destination": "地獄蒸し工房 鉄輪 大分県別府市風呂本5組",
      "summary": "血池地獄前搭往鐵輪的26路，抵達後步行至地獄蒸工房。",
      "steps": [
        "確認血の池地獄前站牌的「鉄輪」方向。",
        "搭26路往鐵輪，依當日班次確認下車站。",
        "鐵輪下車後步行至地獄蒸し工房鉄輪。"
      ],
      "warnings": [
        "不要搭成回亀川、別府站的反方向。",
        "七地獄共通券於購買日及翌日有效，每處可入場一次；巴士與餐費請另核對票券。"
      ],
      "sources": [],
      "uncertainty": "",
      "mapReady": true,
      "from": "d6-s3"
    },
    {
      "to": "d6-s5",
      "kind": "bus",
      "title": "地獄蒸し工房 鉄輪 大分県別府市風呂本5組 → 竹瓦温泉 大分県別府市元町16-23",
      "origin": "地獄蒸し工房 鉄輪 大分県別府市風呂本5組",
      "destination": "竹瓦温泉 大分県別府市元町16-23",
      "summary": "鐵輪5／7路回別府站，再從東口步行至竹瓦溫泉一帶。",
      "steps": [
        "步行到鐵輪巴士中心1號乘車處。",
        "搭回別府站較短路線5或7，依當日班表選車。",
        "過車站到東口，步行逛站前商店街及竹瓦溫泉一帶。"
      ],
      "warnings": [
        "若下午行程延誤，市區散步可跳過，先確保Sonic回程。"
      ],
      "sources": [],
      "uncertainty": "",
      "mapReady": true,
      "from": "d6-s4"
    },
    {
      "to": "d6-s6",
      "kind": "taxi",
      "title": "竹瓦温泉 大分県別府市元町16-23 → レストラン東洋軒 本店 大分県別府市石垣東7-8-22",
      "origin": "竹瓦温泉 大分県別府市元町16-23",
      "destination": "レストラン東洋軒 本店 大分県別府市石垣東7-8-22",
      "summary": "趕回程的安排下優先評估計程車；東洋軒本店不在站前步行圈。",
      "steps": [
        "搭車前給司機看石垣東7-8-22本店地址。",
        "若改巴士，店家官方列別府站／北浜搭24路到船小路，再步行。",
        "先確認候位狀況與最晚離店時間，來不及就跳過加碼。"
      ],
      "warnings": [
        "東洋軒另有トキハ別府店；不可把本店地址和百貨分店混用。"
      ],
      "sources": [],
      "uncertainty": "",
      "mapReady": true,
      "from": "d6-s5"
    },
    {
      "to": "d6-s7",
      "kind": "taxi",
      "title": "レストラン東洋軒 本店 大分県別府市石垣東7-8-22 → 別府駅 ",
      "origin": "レストラン東洋軒 本店 大分県別府市石垣東7-8-22",
      "destination": "別府駅 ",
      "summary": "先確認Sonic班次，再反推離店；回站後按看板找月台。",
      "steps": [
        "離店前請店家協助確認叫車，目的地說「別府駅」。",
        "如行李寄放他處，需先繞行取回，不可省略。",
        "依車站電子看板確認ソニック車次、發車時間與月台。"
      ],
      "warnings": [],
      "sources": [
        {
          "label": "JR九州 Sonic 乘車提醒",
          "url": "https://www.jrkyushu.co.jp/english/train/sonic.html"
        },
        {
          "label": "JR 九州：2枚きっぷ（自由席）",
          "url": "https://www.jrkyushu.co.jp/news/__icsFiles/afieldfile/2026/05/13/20260513_Review_of_the_two_ticket_system.pdf#page=2"
        }
      ],
      "uncertainty": "",
      "mapReady": true,
      "from": "d6-s6"
    },
    {
      "to": "d6-s10",
      "kind": "rail",
      "title": "別府駅 → 博多站周邊住宿",
      "origin": "別府駅",
      "destination": "博多站周邊住宿",
      "summary": "搭 JR Sonic 往博多；請以 JR 時刻表查班次。",
      "steps": [
        "搭 JR Sonic 往博多；請以 JR 時刻表查班次。"
      ],
      "warnings": [],
      "sources": [
        {
          "label": "JR九州 Sonic 乘車提醒",
          "url": "https://www.jrkyushu.co.jp/english/train/sonic.html"
        },
        {
          "label": "JR 九州：2枚きっぷ（自由席）",
          "url": "https://www.jrkyushu.co.jp/news/__icsFiles/afieldfile/2026/05/13/20260513_Review_of_the_two_ticket_system.pdf#page=2"
        },
        {
          "label": "JR 九州：2枚きっぷ（自由席）",
          "url": "https://www.jrkyushu.co.jp/news/__icsFiles/afieldfile/2026/05/13/20260513_Review_of_the_two_ticket_system.pdf#page=2"
        }
      ],
      "uncertainty": "",
      "mapReady": false,
      "from": "d6-s7"
    },
    {
      "to": "d6-s8",
      "kind": "walk",
      "title": "博多站周邊住宿 → 博多マイング JR博多駅",
      "origin": "博多站周邊住宿",
      "destination": "博多マイング JR博多駅",
      "summary": "取捨伴手禮與用餐，兩處都在博多站附近。",
      "steps": [],
      "warnings": [],
      "sources": [],
      "uncertainty": "",
      "mapReady": true,
      "from": "d6-s10"
    },
    {
      "to": "d6-s11",
      "kind": "walk",
      "title": "博多駅 マイング → 博多魚がし 博多一番街 B1",
      "origin": "博多駅 マイング",
      "destination": "博多魚がし 博多一番街 B1",
      "summary": "就近步行；加碼不必硬接。",
      "steps": [],
      "warnings": [],
      "sources": [],
      "uncertainty": "",
      "mapReady": true,
      "from": "d6-s8"
    },
    {
      "to": null,
      "kind": "subway",
      "title": "🍣晚餐候選：博多魚がし",
      "origin": "博多魚がし 博多一番街 B1",
      "destination": "",
      "summary": "博多一番街 B1，直接在博多站附近用餐。",
      "steps": [
        "地下通道循「博多一番街」標示。"
      ],
      "warnings": [],
      "sources": [
        {
          "label": "店家資訊",
          "url": "https://hakata-1bangai.com/floorguide/shop13.html"
        }
      ],
      "uncertainty": "",
      "mapReady": false,
      "from": "d6-s11"
    },
    {
      "to": "d6-s8",
      "kind": "walk",
      "title": "鉄板焼酒場 いくら 博多店 福岡市博多区博多駅前2-8-12 → 博多駅 マイング",
      "origin": "鉄板焼酒場 いくら 博多店 福岡市博多区博多駅前2-8-12",
      "destination": "博多駅 マイング",
      "summary": "依剩餘時間回博多站購物；也可提前至 12/11。",
      "steps": [
        "步行回博多站。",
        "視店家營業時間決定是否購物。"
      ],
      "warnings": [],
      "sources": [],
      "uncertainty": "",
      "mapReady": true,
      "from": "d6-s9"
    },
    {
      "to": "d7-s2",
      "kind": "walk",
      "title": "博多站周邊住宿 → 福岡空港駅",
      "origin": "博多站周邊住宿",
      "destination": "福岡空港駅",
      "summary": "由博多搭空港線至福岡空港。",
      "steps": [
        "由博多搭空港線至福岡空港。"
      ],
      "warnings": [],
      "sources": [
        {
          "label": "福岡市地下鐵路線與方向",
          "url": "https://subway.city.fukuoka.lg.jp/schedule/"
        }
      ],
      "uncertainty": "",
      "mapReady": false,
      "from": "d7-s1"
    },
    {
      "to": "d7-s3",
      "kind": "mixed",
      "title": "福岡空港駅 → 福岡空港 国際線旅客ターミナル",
      "origin": "福岡空港駅",
      "destination": "福岡空港 国際線旅客ターミナル",
      "summary": "地鐵站在國內線，轉免費接駁去國際線。",
      "steps": [
        "地鐵站在國內線，轉免費接駁去國際線。"
      ],
      "warnings": [],
      "sources": [
        {
          "label": "福岡機場：地下鐵與國際線接駁",
          "url": "https://www.fukuoka-airport.jp/access/subway.html"
        },
        {
          "label": "福岡機場免費航廈接駁",
          "url": "https://www.fukuoka-airport.jp/access/bus2.html"
        },
        {
          "label": "福岡市地下鐵路線與方向",
          "url": "https://subway.city.fukuoka.lg.jp/schedule/"
        }
      ],
      "uncertainty": "",
      "mapReady": true,
      "from": "d7-s2"
    },
    {
      "to": null,
      "kind": "end",
      "title": "福岡空港 → 台湾桃園国際空港",
      "origin": "福岡空港",
      "destination": "台湾桃園国際空港",
      "summary": "依機場指標通關。",
      "steps": [
        "依機場指標通關。"
      ],
      "warnings": [
        "起降時間皆以當地時間與航空公司最新通知為準。"
      ],
      "sources": [],
      "uncertainty": "",
      "mapReady": false,
      "from": "d7-s3"
    }
  ]
};
