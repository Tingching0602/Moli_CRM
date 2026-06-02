# 墨梨工作室 CRM

Vue 3 + Vite 前端 / Express 後端 / JSON 檔案儲存（不需要任何資料庫安裝）

## 快速啟動

```bash
# 1. 安裝套件
npm install

# 2. 同時啟動前後端
npm run dev
```

前端：http://localhost:5173  
後端 API：http://localhost:3001

## 資料存在哪

所有資料自動存在 `server/molin.db.json`，純文字 JSON 格式，可以直接用記事本開啟查看。

## 專案結構

```
molin-crm/
├── server/
│   ├── index.js          # Express 路由
│   ├── db.js             # JSON 檔案讀寫
│   └── molin.db.json     # 資料庫（自動建立）
├── src/
│   ├── App.vue
│   ├── api.js
│   ├── style.css
│   └── components/
│       ├── OverviewTab.vue
│       ├── ClientsTab.vue
│       ├── ScheduleTab.vue
│       ├── IncomeTab.vue
│       └── CollabTab.vue
├── index.html
├── vite.config.js
└── package.json
```
