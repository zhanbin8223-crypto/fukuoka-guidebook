/* Public sightseeing, restaurants, and transit. */
window.TRIP_DATA = {
  "schemaVersion": 1,
  "id": "fukuoka-2026",
  "kicker": "旅途的記錄 • FUKUOKA / BEPPU",
  "title": "福岡・別府 7 日",
  "subtitle": "中洲 → 天神 → 太宰府 → 門司港・下關 → 別府 → 博多",
  "startDate": "2026-12-08",
  "endDate": "2026-12-14",
  "introduction": "福岡、下關與別府的七日公開路線。餐廳與景點皆可取捨；營業及交通以官方公告為準。",
  "verifiedAt": "2026-12-01",
  "reminders": [
    {
      "id": "flights",
      "title": "✈️ 出發前查看航班及航廈",
      "status": "查閱",
      "done": false,
      "links": []
    },
    {
      "id": "hotels",
      "title": "🏨 確認住宿交通及行李寄放規則",
      "status": "查閱",
      "done": false,
      "links": []
    },
    {
      "id": "rakutenchi",
      "title": "🍲 樂天地 博多駅前店：牛腸鍋",
      "status": "查閱",
      "done": false,
      "links": []
    },
    {
      "id": "daidai",
      "title": "🍲 いろは 博多本店：中洲水炊鍋候選",
      "status": "查閱",
      "done": false,
      "links": [
        {
          "label": "博多味處 いろは博多本店官方地址",
          "url": "https://hakata-iroha.net/cn/shop/honten.php"
        }
      ]
    },
    {
      "id": "yoshizuka",
      "title": "🍣 博多魚がし：博多一番街 B1 夜間用餐候選",
      "status": "查閱",
      "done": false,
      "links": [
        {
          "label": "博多一番街",
          "url": "https://hakata-1bangai.com/floorguide/shop13.html"
        }
      ]
    },
    {
      "id": "ikura",
      "title": "🍳 Ikura 博多店：漢堡排蛋包飯備案",
      "status": "查閱",
      "done": false,
      "links": []
    },
    {
      "id": "sushiei",
      "title": "🍣 壽司榮：太宰府的彈性午餐候選",
      "status": "查閱",
      "done": false,
      "links": []
    },
    {
      "id": "gyotosakana",
      "title": "🍲 新三浦天神店：先看是否遇週三公休",
      "status": "查閱",
      "done": false,
      "links": [
        {
          "label": "新三浦店家資訊",
          "url": "https://shinmiura-tenjin.com/"
        }
      ]
    },
    {
      "id": "sonic",
      "title": "🚄 JR Sonic 連接博多與別府，出發前看官方班次",
      "status": "查閱",
      "done": false,
      "links": [
        {
          "url": "https://www.jrkyushu.co.jp/railway/",
          "label": "JR 九州"
        }
      ]
    },
    {
      "id": "teamlab",
      "title": "✨ teamLab：平日免選入場時段，仍須購票",
      "status": "查閱",
      "done": false,
      "links": [
        {
          "label": "teamLab 官方票務",
          "url": "https://www.teamlab.art/jp/e/fukuoka-castle/"
        }
      ]
    }
  ],
  "days": [
    {
      "date": "2026-12-08",
      "dateLabel": "12月8日（週二） ",
      "title": "台北→福岡・中洲",
      "highlights": "抵達福岡後先進城，晚餐可在中洲吃。いろは是水炊候選；太晚抵達就選附近簡餐，聖誕市集不硬排。",
      "hotel": {
        "name": "The BREAKFAST HOTEL 福岡中洲",
        "address": "福岡市博多区中洲3丁目6-19"
      },
      "photos": [
        {
          "src": "./assets/photos/01.jpg",
          "alt": "博多站前聖誕市集",
          "caption": "🎄 博多站前聖誕市集　晚上・熱紅酒配 2026 限定綠色馬克杯\n圖片：peikie.com"
        },
        {
          "src": "./assets/photos/02.jpg",
          "alt": "水炊き",
          "caption": "🍲 水炊き　晚餐 橙・雞白湯鍋\n圖片：All About Japan"
        }
      ],
      "stops": [
        {
          "id": "d1-s1",
          "time": "出發",
          "kind": "transport",
          "name": "✈️台北 → 福岡",
          "note": "搭機往福岡；抵達後走國際線入境。",
          "transit": {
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
          }
        },
        {
          "id": "d1-s2",
          "time": "抵達後",
          "kind": "transport",
          "name": "🚇抵達福岡機場",
          "note": "入境與領行李後，國際線免費接駁至國內線，再轉空港線。",
          "transit": {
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
          }
        },
        {
          "id": "d1-s3",
          "time": "抵達市區後",
          "kind": "stay",
          "name": "🏨入住中洲",
          "note": "先放行李；晚到可就近簡單吃。",
          "transit": {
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
          }
        },
        {
          "id": "d1-s5",
          "time": "20:00",
          "kind": "food",
          "name": "🍲いろは 博多本店",
          "note": "中洲地雞水炊鍋。先吃晚餐，市集看抵達時間和體力再加。隔天新三浦不必再吃一餐水炊。",
          "transit": {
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
          "optional": true
        },
        {
          "id": "d1-s4",
          "time": "晚上",
          "kind": "sight",
          "name": "🎄中洲散步＋博多站前聖誕市集",
          "note": "看體力；市集平日 16:00–23:00，免費入場。必喝熱紅酒配 2026 限定綠色馬克杯（杯子不單賣，跟飲料一起買）；中洲河邊屋台吃燒拉麵，清流公園「中洲十番」一份 ¥950",
          "transit": {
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
          "optional": true
        }
      ]
    },
    {
      "date": "2026-12-09",
      "dateLabel": "12月9日（週三） ",
      "title": "天神散步・福岡城跡・teamLab",
      "highlights": [
        "飯店早餐慢慢吃，上午自由逛天神。新三浦有開且餓了再去；下午福岡城跡，17:30 武蔵天神店吃和牛，約 19:15 再回城跡看 teamLab。"
      ],
      "hotel": {
        "name": "The BREAKFAST HOTEL 福岡中洲",
        "address": "福岡市博多区中洲3丁目6-19"
      },
      "photos": [
        {
          "src": "./assets/photos/04.jpg",
          "alt": "福岡城跡・舞鶴公園",
          "caption": "🏯 福岡城跡・舞鶴公園　15:50 天守台看市區\n圖片：i-fukuoka.jp"
        },
        {
          "src": "./assets/photos/05.jpg",
          "alt": "teamLab 福岡城跡",
          "caption": "✨ teamLab 福岡城跡　19:15 光之祭\n圖片：PR Times"
        }
      ],
      "stops": [
        {
          "id": "d2-s1",
          "time": "早餐後",
          "kind": "transport",
          "name": "🚄早餐後往天神",
          "note": "先吃早餐，出門時間不硬卡；中洲川端到天神搭空港線一站。",
          "transit": {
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
          }
        },
        {
          "id": "d2-s2",
          "time": "10:30",
          "kind": "sight",
          "name": "🗼Umakamon Street",
          "note": "水鏡天満宮旁的美食小巷，約 10 間小店；名店「真」只賣鯖一枚燒定食（¥900），11:00 開門先看排隊人潮。停留約 30 分（10:30–11:00），不在這裡吃正餐",
          "transit": {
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
          }
        },
        {
          "id": "d2-s3",
          "time": "上午，自由逛",
          "kind": "shop",
          "name": "🛍️Mina 天神＋天神地下街",
          "note": "吃完早餐再逛。男裝可逛 Dice&Dice 周邊與福岡 PARCO；地下街順手看 PRESS BUTTER SAND 和伊都きんぐ。",
          "transit": {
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
          }
        },
        {
          "id": "d2-s4",
          "time": "午餐候選",
          "kind": "food",
          "name": "🍲午餐候選：新三浦 天神店",
          "note": "有開且餓了再去。水だき小鉢定食 ¥2,850／人，午餐最後點餐 14:15；部分週三休。可改華味鳥 KITTE 午餐小鍋，或直接跳過。",
          "transit": {
            "to": "d2-s6",
            "kind": "subway",
            "title": "新三浦 天神店 天神ビルB1F → 福岡城跡 舞鶴公園",
            "origin": "新三浦 天神店 天神ビルB1F",
            "destination": "福岡城跡 舞鶴公園",
            "summary": "空港線天神 → 赤坂，再步行往城跡。",
            "steps": [
              "搭空港線往姪浜方向至赤坂。",
              "出站依舞鶴公園方向步行。"
            ],
            "warnings": [],
            "sources": [],
            "uncertainty": "",
            "mapReady": true,
            "from": "d2-s4"
          },
          "optional": true
        },
        {
          "id": "d2-s6",
          "time": "下午",
          "kind": "sight",
          "name": "🏯福岡城跡・舞鶴公園",
          "note": "福岡城跡、天守台慢慢逛；和晚上 teamLab 之間留休息時間。",
          "transit": {
            "to": "d2-s10",
            "kind": "subway",
            "title": "福岡城跡 舞鶴公園 → 黒毛和牛 博多牛まぶし 武蔵 天神店",
            "origin": "福岡城跡 舞鶴公園",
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
          }
        },
        {
          "id": "d2-s10",
          "kind": "food",
          "name": "🥩晚餐：武蔵 天神店（黑毛和牛牛まぶし）",
          "time": "17:30",
          "note": "本日主餐。天神南站旁，渡辺通 5-24-30 地下 1 樓；先吃原味，再加藥味，最後用出汁做茶泡飯。從城跡過來後，吃完回城跡看 teamLab；排隊久就把 teamLab 入場往後挪。",
          "transit": {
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
          }
        },
        {
          "id": "d2-s7",
          "time": "約 19:15（彈性）",
          "kind": "sight",
          "name": "✨teamLab 福岡城跡",
          "note": "晚上可去；請按官方開放時間與入場規則。",
          "transit": {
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
          }
        },
        {
          "id": "d2-s8",
          "time": "回程",
          "kind": "food",
          "name": "🍜宵夜 ShinShin 天神本店",
          "note": "teamLab 回程在天神順路；清爽系豚骨，兩人分一碗＋餃子；不餓就跳過",
          "transit": {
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
          "optional": true
        },
        {
          "id": "d2-s9",
          "time": "約 21:00 後",
          "kind": "transport",
          "name": "🚄回 中洲住宿區",
          "note": "宵夜可略過；回中洲選空港線至中洲川端，或按體力步行。",
          "transit": {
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
          }
        }
      ]
    },
    {
      "date": "2026-12-10",
      "dateLabel": "12月10日（週四） ",
      "title": "太宰府・川端・博多運河城",
      "highlights": "早餐後再出發去太宰府；先走天滿宮、表參道。壽司榮看胃口，晚餐可吃樂天地牛腸鍋。",
      "hotel": {
        "name": "The BREAKFAST HOTEL 福岡中洲",
        "address": "福岡市博多区中洲3丁目6-19"
      },
      "photos": [
        {
          "src": "./assets/photos/06.jpg",
          "alt": "太宰府天滿宮",
          "caption": "⛩️ 太宰府天滿宮　約 14:00 本殿・御神牛・飛梅\n圖片：chictrip"
        }
      ],
      "stops": [
        {
          "id": "d3-s1",
          "time": "早餐後",
          "kind": "transport",
          "name": "🚄早餐後往太宰府",
          "note": "吃完飯店早餐再出發；西鐵福岡（天神）站搭特急／急行→西鐵二日市站換乘太宰府線→太宰府站，約 35 分，單程 ¥480；二日市一定要下車換車，別坐過站；IC 卡可用；約 10:45 抵達",
          "transit": {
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
          }
        },
        {
          "id": "d3-s2",
          "time": "選配",
          "kind": "food",
          "name": "🍜一蘭 太宰府參道店",
          "note": "五角合格拉麵；到站先直奔，排隊抓 20–30 分；合格套餐 ¥1,410",
          "transit": {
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
          "optional": true
        },
        {
          "id": "d3-s3",
          "time": "11:40",
          "kind": "sight",
          "name": "🍦表參道逛街＋梅枝餅",
          "note": "現烤梅枝餅約 ¥150／個；星巴克太宰府店也在這條街",
          "transit": {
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
          }
        },
        {
          "id": "d3-s4",
          "time": "午間（選配）",
          "kind": "food",
          "name": "🍣午餐候選：壽司榮",
          "note": "早餐若已吃生魚片又不餓，可以直接略過，不用為午餐趕時間。",
          "transit": {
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
          "optional": true
        },
        {
          "id": "d3-s5",
          "time": "約 14:00",
          "kind": "sight",
          "name": "⛩️太宰府天滿宮",
          "note": "本殿、御神牛、飛梅；學問御守在這裡買",
          "transit": {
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
          }
        },
        {
          "id": "d3-s6",
          "time": "15:55",
          "kind": "sight",
          "name": "⛩️竈門神社",
          "note": "社區巴士約 10 分；結緣御守有名，12 月還有晚楓",
          "transit": {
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
          }
        },
        {
          "id": "d3-s7",
          "time": "17:35",
          "kind": "shop",
          "name": "🛍️川端商店街",
          "note": "17:35–18:05；名物川端善哉廣場只開週五到週日，週四吃不到。想吃麵選老店「博多川端どさんこ」味噌拉麵＋炒飯；各店約 10:00–20:00，不要留到晚上才逛",
          "transit": {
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
          }
        },
        {
          "id": "d3-s8",
          "time": "18:10",
          "kind": "sight",
          "name": "⛩️櫛田神社",
          "note": "18:10–18:30；川端旁步行約 5 分；授與所約 17:00 關門，以參拜＋看飾山笠為主",
          "transit": {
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
          }
        },
        {
          "id": "d3-s9",
          "time": "約 18:30・可略",
          "kind": "shop",
          "name": "🛍️博多運河城",
          "note": "只有動線順才逛；最晚約 18:50 離開，目標 19:05 到樂天地。延誤直接去晚餐。",
          "transit": {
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
          "optional": true
        },
        {
          "id": "d3-s10",
          "time": "19:15",
          "kind": "food",
          "name": "🍲晚餐 樂天地牛腸鍋 博多駅前店",
          "note": "店名是「樂天地 博多駅前店」，不是其他分店。",
          "transit": {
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
          }
        },
        {
          "id": "d3-s11",
          "time": "晚餐後",
          "kind": "food",
          "name": "🍜大地烏龍麵 博多站地下店",
          "note": "加碼收尾：兩人分一碗，約 ¥400–1,000；太飽或已打烊就跳過，12/11 早上路過博多站也能補",
          "transit": {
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
          "optional": true
        }
      ]
    },
    {
      "date": "2026-12-11",
      "dateLabel": "12月11日（週五） ",
      "title": "唐戶市場・皿倉山｜天氣好再走",
      "highlights": [
        "早餐優先選魚ト肴（07:00）；想睡飽就吃飯店，不必兩間都吃。唐戶市場＋皿倉山視時間與能見度取捨。宮地嶽只在改走宗像線時順路安排。"
      ],
      "hotel": {
        "name": "東急ステイ博多",
        "address": "福岡市博多区博多駅南1-11-11"
      },
      "photos": [
        {
          "src": "./assets/photos/07.jpg",
          "alt": "宮地嶽神社・光之道",
          "caption": "備案景點：宮地嶽神社。12 月不逢夕陽對齊參道的「光之道」。"
        }
      ],
      "stops": [
        {
          "id": "d4-s1",
          "time": "07:00（也可吃飯店）",
          "kind": "food",
          "name": "🐟早餐：魚ト肴 いとおかし",
          "note": "春吉 3-25-27，早上 7 點開門，有海鮮丼和舟盛。想特地吃就把它當成飯店早餐的替代，不用吃兩次；想睡飽或排太長就回飯店吃，吃完再退房。",
          "transit": {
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
          }
        },
        {
          "id": "d4-s2",
          "time": "早餐後",
          "kind": "stay",
          "name": "🧳退房・博多站寄物",
          "note": "以博多站置物櫃為備案；大件行李先看有沒有空櫃，取件後再入住。",
          "transit": {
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
          }
        },
        {
          "id": "d4-s3",
          "time": "午前至午後（候選）",
          "kind": "sight",
          "name": "🐟門司港・唐戶市場",
          "note": "博多 → 小倉 → JR 門司港 → 關門聯絡船到唐戶。船程約 5 分；週五活きいき馬関街 10:00–15:00，可只逛不用再吃一頓生魚片。",
          "experience": [
            {
              "title": "唐戶市場｜先看兩攤，再吃同一種魚",
              "text": "唐戶從 1909 年路邊蔬果攤起步，1924 年有了魚市場；週五的「馬關街」是魚販把魚做成握壽司讓人現吃。看到「ふく」就是下關對河豚的叫法。兩人可以先繞一圈看價格與當日魚種，再各挑一兩貫河豚或當季魚，到港邊邊吃邊看往返的船。沒胃口也不必吃第二頓生魚片。",
              "links": [
                [
                  "市場的由來",
                  "https://www.karatoichiba.com/about/"
                ],
                [
                  "馬關街攤位",
                  "https://www.karatoichiba.com/bakangai/"
                ]
              ]
            },
            {
              "title": "還有 15–20 分鐘｜市場對面的河豚銅像",
              "text": "走到亀山八幡宮，找一隻河豚銅像，再回頭看唐戶市場和海峽。剛才是魚攤上看見「ふく」，這裡看的是河豚如何成為下關的象徵；趕船就略過。",
              "links": [
                [
                  "亀山八幡宮地圖",
                  "https://www.google.com/maps/search/?api=1&query=%E4%BA%80%E5%B1%B1%E5%85%AB%E5%B9%A1%E5%AE%AE%20%E4%B8%8B%E9%96%A2"
                ],
                [
                  "下關觀光介紹",
                  "https://www.stca-kanko.or.jp/mice/uniquevenue/%E4%BA%80%E5%B1%B1%E5%85%AB%E5%B9%A1%E5%AE%AE/"
                ]
              ]
            },
            {
              "title": "門司港｜從船走回鐵路的起點",
              "text": "回程下船後留 30–45 分鐘：先看舊門司稅關的紅磚與花崗岩，再走回 1914 年的木造門司港站，找月台附近的「0哩」標。稅關管的是海上貨物，車站是九州鐵路起點；兩棟合在一起，看的是港口怎麼把人和貨接進九州。",
              "links": [
                [
                  "舊門司稅關",
                  "https://mojiko-retoro9.jp/spot/former_moji_customs_bldg/"
                ],
                [
                  "門司港站與 0 哩標",
                  "https://www.mojiko.info/spot/jrmojiko.html"
                ]
              ]
            },
            {
              "title": "想換個市場｜小倉旦過市場（備案）",
              "text": "從 JR 小倉站步行約 10 分鐘。唐戶偏海鮮屋台，旦過看北九州居民買熟食、蔬菜和漬物；想吃一口在地味，可找用米糠床燉煮的鯖魚或沙丁魚「ぬか炊き」。適合替換唐戶，不用兩個市場都跑。",
              "links": [
                [
                  "旦過市場地圖",
                  "https://www.google.com/maps/search/?api=1&query=%E6%97%A6%E9%81%8E%E5%B8%82%E5%A0%B4%20%E5%8C%97%E4%B9%9D%E5%B7%9E"
                ],
                [
                  "北九州觀光介紹",
                  "https://kitakyushucity.guide/spots/detail/e7989e2b-323a-468c-97cc-36697211a8f2"
                ]
              ]
            }
          ],
          "transit": {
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
          }
        },
        {
          "id": "d4-s4",
          "time": "下午（選配）",
          "kind": "sight",
          "name": "🚡皿倉山・夜景（看天）",
          "note": "天氣清楚才上山。門司港回 JR 八幡，從山麓搭纜車與斜坡車；平日免費接駁自 16:45 起，想更早可從八幡搭計程車。先確認末班及運行。",
          "experience": [
            {
              "title": "皿倉山｜先找紅橋，再沿著海灣看",
              "text": "上到展望台，先找洞海灣上紅色的若戶大橋，再沿著海灣辨認工廠燈與住宅街燈。這片工業海岸和八幡製鐵的發展有關；天還沒全黑時先看地形，入夜再看同一個方向，會更容易讀懂這座城市。只想看夜景就搭 16:45 接駁；想看日落就提早到八幡、從車站搭計程車。",
              "links": [
                [
                  "北九州山頂眺望介紹",
                  "https://www.city.kitakyushu.lg.jp/yahatahigashi/w5100134.html"
                ],
                [
                  "北九州工業港的由來",
                  "https://www.city.kitakyushu.lg.jp/tobata/file_0010.html"
                ]
              ]
            },
            {
              "title": "山頂起霧｜不用再跑八幡",
              "text": "出發前看纜車官網山頂狀況。看不到城市就把時間留給門司港；想看港灣、天氣又允許時，可在港邊散步或去門司港展望室。接駁回八幡的冬季末班是山麓 20:15，別把下山壓在最後一班。",
              "links": [
                [
                  "纜車與山頂天氣",
                  "https://www.sarakurayama-cablecar.co.jp/"
                ],
                [
                  "門司港展望室",
                  "https://mojiko-retoro9.jp/spot/mojiko_retro_observation_room/"
                ]
              ]
            }
          ],
          "transit": {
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
          "optional": true
        },
        {
          "id": "d4-s5",
          "time": "傍晚後",
          "kind": "stay",
          "name": "🏨回博多、取行李入住",
          "note": "住博多就近休息；晚到不用再繞天神。",
          "transit": {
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
          }
        },
        {
          "id": "d4-s6",
          "time": "晚餐（看回程）",
          "kind": "food",
          "name": "🍽️博多就近吃／元村炸牛排（天神備案）",
          "note": "看完夜景較晚就留在博多。若提早回來又想去天神，可吃元村炸牛排；兼虎是另一個選擇，不用連吃。",
          "transit": {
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
          }
        },
        {
          "id": "d4-s7",
          "time": "天神晚餐或宵夜（選配）",
          "kind": "food",
          "name": "🍜麵屋兼虎 天神本店",
          "note": "濃厚沾麵，想嚐味兩人可分一碗；已吃元村、排隊太長或回程較晚就跳過。",
          "transit": {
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
          "optional": true
        },
        {
          "id": "d4-s8",
          "time": "晚餐後・看體力",
          "kind": "sight",
          "name": "🎄天神／博多聖誕市集",
          "note": "若仍有體力，挑博多或天神其中一個市集。",
          "transit": {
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
          "optional": true
        }
      ]
    },
    {
      "date": "2026-12-12",
      "dateLabel": "12月12日（週六） ",
      "title": "長濱鮮魚市場・別府地獄",
      "highlights": [
        "DACOMECCA 或長濱魚市場擇一順路，不趕掉 Sonic。到別府先去海地獄、鐵輪；晚餐とよ常本店或海鮮いづつ。"
      ],
      "hotel": {
        "name": "SKY Tower Sweet 4",
        "address": "別府市浜町13-10"
      },
      "photos": [
        {
          "src": "./assets/photos/08.jpg",
          "alt": "別府 海地獄",
          "caption": "♨️ 別府 海地獄　14:30 鐵輪五地獄・藍色溫泉池\n圖片：Club Tourism"
        }
      ],
      "stops": [
        {
          "id": "d5-s1",
          "time": "約 08:30–09:00",
          "kind": "stay",
          "name": "🏨博多站周邊退房・輕裝出發",
          "note": "退房後輕裝出發；先確認是否可寄放，或使用博多站置物櫃。",
          "transit": {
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
          }
        },
        {
          "id": "d5-s7",
          "kind": "food",
          "name": "🍞DACOMECCA 麵包",
          "time": "約 09:00（順路）",
          "note": "博多口步行約 3 分鐘。可買明太子法國麵包或香腸堡；排太長就跳過，早上不硬塞兩個加碼，以搭上 Sonic 為主。",
          "optional": true,
          "transit": {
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
          }
        },
        {
          "id": "d5-s2",
          "time": "早上（有餘裕才去）",
          "kind": "sight",
          "name": "🐟長濱鮮魚市場 市民感謝日",
          "note": "市民感謝日：鮮魚販售到 11:00。若搭 11:20 Sonic，建議約 10:20 離開；麵包店排久就不再繞市場。",
          "transit": {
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
          "optional": true
        },
        {
          "id": "d5-s3",
          "time": "上午看班次",
          "kind": "transport",
          "name": "🚄JR Sonic 特急 → 別府",
          "note": "JR Sonic 連接博多與別府，出發前查看班次。",
          "transit": {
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
                "label": "JR九州：Sonic 早特3與改票規定",
                "url": "https://www.jrkyushu.co.jp/railway/netyoyaku/route/oita/"
              }
            ],
            "uncertainty": "",
            "mapReady": true,
            "from": "d5-s3"
          }
        },
        {
          "id": "d5-s4",
          "time": "約 14:30–17:00",
          "kind": "sight",
          "name": "♨️別府地獄巡迴・鐵輪五地獄",
          "note": "鐵輪地獄 17:00 關。優先海地獄，再按時間逛其餘；共通券 ¥2,400，可在兩天內各處使用一次，血池與龍卷留隔天。",
          "transit": {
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
          }
        },
        {
          "id": "d5-s5",
          "time": "傍晚（選一間）",
          "kind": "food",
          "name": "🍤晚餐：とよ常本店／海鮮いづつ",
          "note": "想吃特上天丼選とよ常本店；想吃海鮮就改海鮮いづつ。兩家擇一，吃完回住宿泡湯。",
          "transit": {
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
          }
        },
        {
          "id": "d5-s6",
          "time": "晚上",
          "kind": "stay",
          "name": "🏨Check-in 別府住宿區・泡湯",
          "note": "今晚留在別府，按住宿規定入住。",
          "transit": {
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
          }
        }
      ]
    },
    {
      "date": "2026-12-13",
      "dateLabel": "12月13日（週日） ",
      "title": "鶴見岳（看天）・鐵輪地獄蒸・博多晚餐",
      "highlights": "鶴見岳看天氣；雲厚或停駛就改血池、龍卷。鐵輪地獄蒸只排一次。回博多後留在車站附近用餐，不特地繞路。",
      "hotel": {
        "name": "JR九州ホテル ブラッサム福岡",
        "address": "福岡市博多区博多駅東2-2-4"
      },
      "photos": [
        {
          "src": "./assets/photos/09.jpg",
          "alt": "鶴見岳纜車",
          "caption": "🚡 鶴見岳纜車　10:30 纜車上山看霧氷\n圖片：colatour"
        },
        {
          "src": "./assets/photos/10.jpg",
          "alt": "血池地獄",
          "caption": "♨️ 血池地獄　12:10 紅色溫泉池\n圖片：harapekoyamagourmet"
        }
      ],
      "stops": [
        {
          "id": "d6-s1",
          "time": "約 08:30–09:00",
          "kind": "stay",
          "name": "🏨別府住宿區退房",
          "note": "有機會看霧冰才早出發，別等到 10:00 才退房。先安排輕裝或寄物，再抓巴士和纜車候車。",
          "transit": {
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
          }
        },
        {
          "id": "d6-s2",
          "time": "約 09:00–11:00（看天氣）",
          "kind": "sight",
          "name": "🚡鶴見岳纜車站 → 上鶴見岳",
          "note": "冬季 09:00 開；霧冰不保證。先看即時影像、風況和運行。若停駛、低能見度或轉乘太擠，就直接去血池／龍卷。火山地貌備案：若願意搭約 35 分鐘計程車，可用塚原溫泉公開噴氣展望區取代纜車，別兩個都塞。",
          "transit": {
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
          "optional": true
        },
        {
          "id": "d6-s3",
          "time": "約 12:00–13:00",
          "kind": "sight",
          "name": "♨️血池地獄＋龍卷地獄",
          "note": "天候不適合上鶴見岳，就優先走血池＋龍卷。兩處相鄰；龍卷噴發需等現場時刻。",
          "transit": {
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
          }
        },
        {
          "id": "d6-s4",
          "time": "約 13:30–14:00",
          "kind": "food",
          "name": "♨️地獄蒸工房 午餐",
          "note": "地獄蒸主打蒸物原味；排太久改鐵輪附近吃。原市區散步和東洋軒不是必排。",
          "transit": {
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
          }
        },
        {
          "id": "d6-s5",
          "time": "有空才去",
          "kind": "sight",
          "name": "♨️別府市區散步",
          "note": "竹瓦溫泉一帶＋站前商店街約 35 分；竹瓦溫泉是 1938 年的木造地標，名物砂湯 ¥1,500 不用預約、現場排。站前商店街買地獄蒸布丁、溫泉粉",
          "transit": {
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
          "optional": true
        },
        {
          "id": "d6-s6",
          "time": "有空才去",
          "kind": "food",
          "name": "🍗東洋軒",
          "note": "已有地獄蒸午餐就跳過，不在回程前塞第二頓。",
          "transit": {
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
                "label": "JR九州早特變更與誤車規定",
                "url": "https://www.jrkyushu.co.jp/railway/netyoyaku/cancel/index.html"
              }
            ],
            "uncertainty": "",
            "mapReady": true,
            "from": "d6-s6"
          },
          "optional": true
        },
        {
          "id": "d6-s7",
          "time": "16:18（候選）",
          "kind": "transport",
          "name": "🚄Sonic 回博多",
          "note": "JR Sonic 連接博多與別府，出發前查看班次。",
          "transit": {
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
                "label": "JR九州早特變更與誤車規定",
                "url": "https://www.jrkyushu.co.jp/railway/netyoyaku/cancel/index.html"
              },
              {
                "label": "JR九州：Sonic 早特3與改票規定",
                "url": "https://www.jrkyushu.co.jp/railway/netyoyaku/route/oita/"
              }
            ],
            "uncertainty": "",
            "mapReady": false,
            "from": "d6-s7"
          }
        },
        {
          "id": "d6-s10",
          "time": "晚上",
          "kind": "stay",
          "name": "🏨Check-in 博多站周邊住宿",
          "note": "按選定住宿分店找到博多口或筑紫口，先放行李再用餐。",
          "transit": {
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
          }
        },
        {
          "id": "d6-s8",
          "time": "晚餐後或 12/11",
          "kind": "shop",
          "name": "🛍️博多站買齊伴手禮",
          "note": "伴手禮可提早買，不特地壓縮晚餐。",
          "transit": {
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
          "optional": true
        },
        {
          "id": "d6-s11",
          "time": "回博多後",
          "kind": "food",
          "name": "🍣晚餐候選：博多魚がし",
          "note": "博多站「博多一番街」B1，可按盤點；想吃熱食可改 Ikura 或車站附近定食。",
          "transit": {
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
          "choice": "primary"
        },
        {
          "id": "d6-s9",
          "time": "晚上",
          "kind": "food",
          "name": "🍳晚餐 Ikura 博多店（備案）",
          "note": "想改吃熱食，可選漢堡排蛋包飯；視排隊與體力。",
          "transit": {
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
          "choice": "alternate"
        }
      ],
      "choice": {
        "id": "dinner",
        "label": "晚餐擇一",
        "default": "primary",
        "options": [
          {
            "value": "primary",
            "label": "博多魚がし"
          },
          {
            "value": "alternate",
            "label": "Ikura 博多店"
          }
        ]
      }
    },
    {
      "date": "2026-12-14",
      "dateLabel": "12月14日（週一） ",
      "title": "博多→福岡機場→台北",
      "highlights": "⭐ 今日亮點：平安回家，伴手禮已買齊\n🍜 今日餐食：機場／機上簡單吃",
      "photos": [],
      "stops": [
        {
          "id": "d7-s1",
          "time": "出發前",
          "kind": "stay",
          "name": "🏨離開博多住宿區",
          "note": "依航班時間倒推，不排購物或景點。",
          "transit": {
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
          }
        },
        {
          "id": "d7-s2",
          "time": "07:45–08:00 出發",
          "kind": "transport",
          "name": "🚇博多 → 福岡機場",
          "note": "目標約 08:30 抵達國際線航廈。地鐵福岡空港站連國內線，須轉免費接駁去國際線，預留候車時間。",
          "transit": {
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
          }
        },
        {
          "id": "d7-s3",
          "time": "回程",
          "kind": "transport",
          "name": "✈️福岡 → 台北",
          "note": "預留國際線報到、安檢和出境時間。",
          "transit": {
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
        }
      ]
    }
  ]
};
