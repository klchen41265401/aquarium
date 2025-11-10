# 📁 專案結構說明

```
aquarium/
│
├── .github/                      # GitHub 配置
│   └── workflows/
│       └── deploy.yml           # GitHub Actions 自動部署配置
│
├── node_modules/                # npm 依賴包（不提交到 Git）
│
├── public/                      # 公共靜態資源
│   ├── favicon.ico             # 網站圖標
│   ├── android-chrome-*.png    # Android 圖標
│   ├── apple-touch-icon*.png   # iOS 圖標
│   └── favicon-*.png           # 各尺寸 favicon
│
├── src/                         # 源代碼目錄
│   ├── assets/                 # 資源文件
│   │   └── logo.svg           # Logo 圖片（已移除使用）
│   │
│   ├── components/             # Vue 組件
│   │   └── WaveCanvas.vue     # 波浪動畫組件
│   │
│   ├── apk/                    # APK 文件目錄
│   │   ├── current/           # 當前版本
│   │   └── history/           # 歷史版本
│   │
│   ├── fishicon/              # 魚圖標資源
│   │
│   ├── App.vue                # 主應用組件
│   ├── main.js                # 應用入口文件
│   └── style.css              # 全局樣式
│
├── .git/                       # Git 版本控制（自動生成）
│
├── .gitignore                  # Git 忽略文件配置
├── index.html                  # HTML 模板
├── package.json                # npm 配置和依賴
├── package-lock.json           # 依賴鎖定文件
├── vite.config.js             # Vite 構建配置
│
├── README.md                   # 專案說明文檔
├── DEPLOYMENT.md              # 部署指南
├── QUICKSTART.md              # 快速開始指南
├── CHANGES.md                 # 更改摘要
└── PROJECT_STRUCTURE.md       # 本文件

```

## 📄 重要文件說明

### 配置文件

#### `package.json`
- 定義專案依賴和腳本
- 當前依賴：Vue 3, Vite, Sass
- 可用腳本：dev, build, preview

#### `vite.config.js`
- Vite 構建工具配置
- 設定 `base: './'` 用於 GitHub Pages
- 配置 Vue 插件

#### `.gitignore`
- 定義不提交到 Git 的文件
- 忽略 node_modules, dist 等

#### `.github/workflows/deploy.yml`
- GitHub Actions 自動部署配置
- 推送到 main 分支時自動觸發
- 自動構建並部署到 GitHub Pages

### 源代碼

#### `index.html`
- 應用的 HTML 模板
- 包含 meta 標籤和基本結構
- 載入 Vue 應用

#### `src/main.js`
```javascript
import { createApp } from 'vue'
import App from './App.vue'
import './style.css'

createApp(App).mount('#app')
```
- 創建 Vue 應用實例
- 掛載到 #app 元素

#### `src/App.vue`
- 主應用組件
- 包含波浪背景、系統連結、下載功能
- 響應式設計

#### `src/components/WaveCanvas.vue`
- 波浪動畫組件
- Canvas 繪製波浪效果
- 魚群動畫

#### `src/style.css`
- 全局 CSS reset
- 基礎樣式設定

### 文檔文件

#### `README.md`
- 專案概述
- 功能介紹
- 開發和部署指南

#### `DEPLOYMENT.md`
- 詳細部署步驟
- GitHub Pages 設定
- 常見問題解答

#### `QUICKSTART.md`
- 快速部署指南
- 簡化的操作流程

#### `CHANGES.md`
- 專案整理摘要
- 已完成的更改列表
- 優化說明

## 🔨 構建產物

運行 `npm run build` 後會生成：

```
dist/                           # 構建輸出目錄（不提交到 Git）
├── assets/                    # 處理後的資源
│   ├── index-[hash].js       # 打包後的 JavaScript
│   └── index-[hash].css      # 打包後的 CSS
├── public 內容                # 複製的公共文件
└── index.html                 # 處理後的 HTML
```

## 📦 依賴說明

### 生產依賴 (dependencies)
- **vue**: ^3.3.4 - Vue 3 框架

### 開發依賴 (devDependencies)
- **@vitejs/plugin-vue**: ^4.3.4 - Vite 的 Vue 插件
- **sass**: ^1.93.3 - CSS 預處理器
- **vite**: ^4.4.9 - 構建工具

## 🚫 已移除的文件

這些文件在整理過程中已被刪除：

- ❌ `server.js` - Express 後端伺服器
- ❌ `.gitlab-ci.yml` - GitLab CI 配置

## 📝 文件命名規範

- **組件文件**: PascalCase (例: WaveCanvas.vue)
- **配置文件**: kebab-case (例: vite.config.js)
- **文檔文件**: UPPERCASE.md (例: README.md)

## 💡 開發提示

### 添加新組件
1. 在 `src/components/` 創建 `.vue` 文件
2. 在 `App.vue` 中導入和使用

### 修改樣式
- 全局樣式：編輯 `src/style.css`
- 組件樣式：在組件的 `<style>` 標籤中

### 添加資源
- 圖片/字體：放在 `src/assets/`
- 公共文件：放在 `public/`

### 修改配置
- 構建配置：編輯 `vite.config.js`
- 部署配置：編輯 `.github/workflows/deploy.yml`

---

📖 更多信息請參考其他文檔文件
