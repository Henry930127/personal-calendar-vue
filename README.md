# 待辦事項管理系統

本專案是一個使用 Vue、Node.js、Express 與 MySQL 開發的待辦事項管理系統。

使用者可以透過網頁介面新增、查詢、修改與刪除待辦事項，並設定分類、優先程度、截止日期與備註。系統也提供完成狀態切換、統計資料與操作紀錄功能。

## 系統功能

- 新增待辦事項
- 查詢所有待辦事項
- 修改待辦事項
- 刪除待辦事項
- 標記待辦事項為已完成
- 將已完成事項恢復為未完成
- 設定事項分類
- 設定優先程度
- 設定截止日期與備註
- 查看待辦事項統計資料
- 查看操作紀錄
- 透過 Vue Router 切換不同頁面

## 使用技術

### 前端

- Vue 3
- Vue Router
- Vite
- JavaScript
- HTML
- CSS

### 後端

- Node.js
- Express
- MySQL2
- CORS
- dotenv

### 資料庫

- MySQL

## 專案結構

```text
personal-calendar-vue/
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── router/
│   │   ├── views/
│   │   ├── App.vue
│   │   ├── main.js
│   │   └── style.css
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

## 系統頁面

本系統包含以下頁面：

- 待辦列表
- 統計資料
- 操作紀錄
- 關於系統

## API 說明

| 功能 | HTTP 方法 | API 路徑 |
|---|---|---|
| 查詢分類 | GET | `/categories` |
| 查詢待辦事項 | GET | `/todos` |
| 新增待辦事項 | POST | `/todos` |
| 修改待辦事項 | PUT | `/todos/:id` |
| 標記完成 | PUT | `/todos/:id/done` |
| 恢復未完成 | PUT | `/todos/:id/undone` |
| 刪除待辦事項 | DELETE | `/todos/:id` |
| 查詢操作紀錄 | GET | `/logs` |
| 查詢統計資料 | GET | `/stats` |

## 安裝方式

### 1. 下載專案

```bash
git clone https://github.com/Henry930127/personal-calendar-vue.git
```

進入專案：

```bash
cd personal-calendar-vue
```

### 2. 安裝後端套件

```bash
cd backend
npm install
```

### 3. 設定後端環境變數

在 `backend` 資料夾中，複製 `.env.example` 並建立 `.env`：

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=你的資料庫密碼
DB_NAME=todo_project
DB_CHARSET=utf8mb4
PORT=3000
```

請勿將 `.env` 上傳至 GitHub。

### 4. 啟動後端

```bash
node server.js
```

後端預設執行位置：

```text
http://localhost:3000
```

### 5. 安裝前端套件

開啟另一個終端機：

```bash
cd frontend
npm install
```

### 6. 啟動前端

```bash
npm run dev
```

前端預設執行位置通常為：

```text
http://localhost:5173
```

## 資料庫說明

本系統使用的資料庫名稱為：

```text
todo_project
```

主要資料表包含：

- `users`
- `categories`
- `todos`
- `todo_logs`

其中 `todos` 為主要資料表，用來儲存待辦事項；`todo_logs` 用來記錄新增、修改、完成、恢復與刪除等操作。

## 環境變數

| 名稱 | 說明 |
|---|---|
| `DB_HOST` | MySQL 主機位置 |
| `DB_USER` | MySQL 使用者名稱 |
| `DB_PASSWORD` | MySQL 密碼 |
| `DB_NAME` | 資料庫名稱 |
| `DB_CHARSET` | 資料庫字元編碼 |
| `PORT` | 後端執行連接埠 |

## 未來可擴充功能

- 使用者登入與註冊
- 關鍵字搜尋
- 日期提醒
- 任務排序
- 圖表統計
- 分頁功能
- 多使用者資料管理

## 作者

李忠翰

GitHub：Henry930127
