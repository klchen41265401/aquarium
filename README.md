# 快速存取中心

一個具有波浪動畫背景的快速存取網站，使用 Vue 3 + Vite 構建。

## ✨ 功能特色

- 🌊 流暢的波浪動畫背景
- 🐠 可愛的魚群游動效果
- 📱 完全響應式設計
- 🎨 漸層色彩背景
- 🔗 系統快速連結卡片
- 📦 應用程式下載功能
- 📜 歷史版本管理

## 🚀 部署到 GitHub Pages

### 步驟 1: 準備 GitHub 倉庫

1. 在 GitHub 上創建一個新的倉庫
2. 將本地代碼推送到 GitHub：

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/你的用戶名/你的倉庫名.git
git push -u origin main
```

### 步驟 2: 啟用 GitHub Pages

1. 進入你的 GitHub 倉庫
2. 點擊 **Settings** (設定)
3. 在左側菜單中找到 **Pages**
4. 在 **Source** (來源) 部分，選擇 **GitHub Actions**

### 步驟 3: 自動部署

本項目已經配置了 GitHub Actions，當你推送代碼到 `main` 分支時，會自動：
- 安裝依賴
- 構建項目
- 部署到 GitHub Pages

部署完成後，你的網站將可以通過以下網址訪問：
```
https://你的用戶名.github.io/你的倉庫名/
```

## 💻 本地開發

### 安裝依賴

```bash
npm install
```

### 開發模式

```bash
npm run dev
```

訪問 `http://localhost:5173` 查看開發版本

### 構建生產版本

```bash
npm run build
```

構建產物將生成在 `dist` 目錄中

### 預覽生產版本

```bash
npm run preview
```

## 📁 專案結構

```
.
├── .github/
│   └── workflows/
│       └── deploy.yml        # GitHub Actions 自動部署配置
├── public/                   # 靜態資源
│   └── favicon.ico           # 網站圖標
├── src/
│   ├── assets/              # 資源文件（圖片、樣式等）
│   ├── components/          # Vue 組件
│   │   └── WaveCanvas.vue   # 波浪動畫組件
│   ├── App.vue              # 主應用組件
│   ├── main.js              # 應用入口
│   └── style.css            # 全局樣式
├── index.html               # HTML 模板
├── package.json             # 項目配置和依賴
└── vite.config.js           # Vite 配置
```

## 🛠️ 技術棧

- **Vue 3** - 漸進式 JavaScript 框架
- **Vite** - 下一代前端構建工具
- **Sass** - CSS 預處理器
- **GitHub Actions** - CI/CD 自動化部署

## 📝 自定義配置

### 修改系統連結

編輯 `src/App.vue` 中的連結卡片：

```vue
<div class="link-card">
  <h3>你的系統名稱</h3>
  <a href="你的系統網址" class="access-button">
    <!-- SVG 圖標 -->
    前往系統
  </a>
</div>
```

### 修改主題色彩

在 `src/App.vue` 的 `<style>` 部分修改漸層色彩：

```css
background: linear-gradient(to bottom, 
  rgba(255, 255, 144, 0.5) 13.9423%, 
  rgba(193, 236, 200, 0.5) 39.9038%, 
  /* 更多漸層色彩 */
);
```

## 📄 許可證

本項目為原型設計，可自由使用和修改。

## 🤝 貢獻

歡迎提交 Issue 和 Pull Request！

---

**注意事項：**
- 確保在 GitHub 倉庫設定中啟用了 GitHub Pages
- 首次部署可能需要等待幾分鐘
- 如果遇到問題，請檢查 Actions 標籤頁中的構建日誌
