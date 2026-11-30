/* Duplicate this folder for a new trip. Edit ONLY the data below and add photos. */
window.TRIP_DATA = {
  "schemaVersion": 1,
  "id": "new-trip",
  "kicker": "MY TRAVEL JOURNAL • TEMPLATE",
  "title": "［請填入旅程名稱］",
  "subtitle": "［城市一］ → ［城市二］",
  "startDate": "",
  "endDate": "",
  "travelers": 2,
  "introduction": "這是可複製的新旅程範本。所有方括號都是待填資料，不代表實際行程或交通建議。",
  "reminders": [
    {
      "id": "tickets",
      "title": "［交通票券／機票確認］",
      "status": "待確認",
      "done": false,
      "links": []
    },
    {
      "id": "lodging",
      "title": "［飯店名稱與入住日期］",
      "status": "待確認",
      "done": false,
      "links": []
    }
  ],
  "days": [
    {
      "date": "",
      "dateLabel": "［日期／星期］",
      "title": "［第一天的主題］",
      "background": "",
      "highlights": "［今日亮點／餐廳／需要注意的事情］",
      "hotel": {
        "name": "［飯店名稱］",
        "address": "［飯店地址］",
        "bookingUrl": ""
      },
      "photos": [],
      "stops": [
        {
          "id": "d1-s1",
          "time": "09:00",
          "kind": "transport",
          "name": "［第一站／車站］",
          "note": "［站名、月台、方向與搭車提醒］",
          "transit": {
            "to": "d1-s2",
            "kind": "mixed",
            "title": "［前往下一站］",
            "origin": "",
            "destination": "",
            "summary": "［點到點交通方式］",
            "steps": [
              "［搭乘哪一條線、前往哪一個方向］",
              "［在哪一站下車、如何辨認出口］"
            ],
            "warnings": [
              "［容易混淆的路線或車站］"
            ],
            "sources": [],
            "uncertainty": "［填寫資料查核日期；班次以官方當日資訊為準］"
          }
        },
        {
          "id": "d1-s2",
          "time": "12:00",
          "kind": "food",
          "name": "［餐廳名稱］",
          "note": "［營業、預約與用餐提醒］",
          "optional": true,
          "transit": {
            "to": "d1-s3",
            "kind": "walk",
            "title": "［步行前往景點］",
            "origin": "",
            "destination": "",
            "summary": "［步行時間與入口］",
            "steps": [],
            "warnings": [],
            "sources": []
          }
        },
        {
          "id": "d1-s3",
          "time": "15:00",
          "kind": "sight",
          "name": "［景點名稱］",
          "note": "［門票、動線、注意事項］",
          "transit": {
            "to": null,
            "kind": "walk",
            "title": "［返回今晚飯店］",
            "origin": "",
            "destination": "",
            "summary": "［返回住宿的交通］",
            "steps": [],
            "warnings": [],
            "sources": []
          }
        }
      ]
    }
  ]
};
