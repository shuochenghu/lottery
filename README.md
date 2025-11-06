# 🎉 尾牙抽獎神器 | Year-end Party Lottery System

企業尾牙、春酒活動專用線上抽獎系統。支援 Google 登入、獎品與員工管理、雙模式抽獎（員工自抽輪盤、長官抽員工）及重抽功能。

## ✨ 主要功能

- 🔐 **社群帳號登入**：支援 Google 帳號及其他社群帳號快速登入
- 🎁 **獎品管理**：輕鬆建立抽獎專案、管理獎品與參與員工
- 🎯 **員工自抽模式**：互動式輪盤抽獎，讓員工自己轉動命運輪盤
- 👔 **長官抽獎模式**：由長官抽出幸運員工，增添活動互動性
- 🔄 **重抽功能**：支援重新抽獎，確保公平與彈性

## 🚀 快速開始

### 環境需求

- Node.js 18.0 或更高版本
- npm 或 yarn

### 安裝步驟

1. **克隆專案**

```bash
git clone <repository-url>
cd lottery
```

2. **安裝依賴**

```bash
npm install
```

3. **設定環境變數**

複製 `.env.example` 到 `.env` 並填入必要的設定：

```bash
cp .env.example .env
```

編輯 `.env` 文件：

```env
# Database
DATABASE_URL="file:./dev.db"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-change-this-in-production"

# Google OAuth
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

### 設定 Google OAuth

1. 前往 [Google Cloud Console](https://console.cloud.google.com/)
2. 建立新專案或選擇現有專案
3. 啟用 Google+ API
4. 建立 OAuth 2.0 憑證
5. 將授權的重新導向 URI 設定為：
   - 開發環境：`http://localhost:3000/api/auth/callback/google`
   - 正式環境：`https://your-domain.com/api/auth/callback/google`
6. 將 Client ID 和 Client Secret 填入 `.env` 文件

### 初始化資料庫

```bash
npx prisma generate
npx prisma db push
```

### 啟動開發伺服器

```bash
npm run dev
```

開啟瀏覽器訪問 [http://localhost:3000](http://localhost:3000)

## 📖 使用指南

### 建立抽獎專案

1. 使用 Google 帳號登入
2. 點擊「建立新專案」
3. 輸入專案名稱和描述
4. 開始新增獎品和員工

### 管理獎品

- 新增獎品資訊（名稱、數量、描述、圖片）
- 編輯或刪除現有獎品
- 設定每個獎品的數量

### 管理員工

- 手動新增參與員工
- 批次匯入員工名單（CSV 格式）
- 編輯或刪除員工資料

### 進行抽獎

#### 員工自抽模式

1. 選擇要抽的獎品
2. 員工點擊「開始抽獎」
3. 輪盤轉動並顯示中獎結果

#### 長官抽獎模式

1. 選擇要抽的獎品
2. 長官點擊「開始抽獎」
3. 系統隨機抽出幸運員工

### 重抽功能

如需重新抽獎，可在抽獎結果頁面點擊「重抽」按鈕。

## 🛠 技術架構

- **框架**：Next.js 14 (App Router)
- **語言**：TypeScript
- **樣式**：Tailwind CSS
- **認證**：NextAuth.js v5
- **資料庫**：SQLite (開發) / PostgreSQL (生產)
- **ORM**：Prisma

## 📁 專案結構

```
lottery/
├── prisma/
│   └── schema.prisma      # 資料庫結構定義
├── public/                # 靜態資源
├── src/
│   ├── app/              # Next.js App Router 頁面
│   │   ├── api/          # API 路由
│   │   ├── auth/         # 認證相關頁面
│   │   ├── dashboard/    # 控制台頁面
│   │   └── about/        # 關於頁面
│   ├── components/       # React 元件
│   ├── lib/              # 工具函式與設定
│   └── types/            # TypeScript 型別定義
├── .env                  # 環境變數 (不提交到 Git)
├── .env.example          # 環境變數範例
└── package.json          # 專案依賴
```

## 🚢 部署

### Vercel 部署（推薦）

1. 推送代碼到 GitHub
2. 在 [Vercel](https://vercel.com) 匯入專案
3. 設定環境變數
4. 部署

### 環境變數設定

確保在正式環境設定以下環境變數：

- `DATABASE_URL`：正式資料庫連線字串
- `NEXTAUTH_URL`：正式網域
- `NEXTAUTH_SECRET`：安全的隨機字串
- `GOOGLE_CLIENT_ID`：Google OAuth Client ID
- `GOOGLE_CLIENT_SECRET`：Google OAuth Client Secret

## 📝 開發

### 可用的腳本

- `npm run dev`：啟動開發伺服器
- `npm run build`：建置正式版本
- `npm run start`：啟動正式伺服器
- `npm run lint`：執行程式碼檢查

### 資料庫管理

```bash
# 生成 Prisma Client
npx prisma generate

# 同步資料庫結構
npx prisma db push

# 開啟資料庫管理介面
npx prisma studio
```

## 🤝 貢獻

歡迎提交 Issue 或 Pull Request！

## 📄 授權

MIT License

## 🙋 支援

如有任何問題或建議，請透過 Issue 回報。

---

讓您的尾牙活動更加精彩有趣！✨
