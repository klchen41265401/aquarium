# GitHub Pages 部署檢查清單

## ✅ 部署前檢查

### 1. 確認文件已更新
- [x] 已刪除 `server.js`
- [x] 已刪除 `.gitlab-ci.yml`
- [x] 已更新 `package.json`（移除 express 依賴）
- [x] 已配置 `vite.config.js`（添加 base 路徑）
- [x] 已創建 `.github/workflows/deploy.yml`
- [x] 已創建 `README.md`
- [x] 已創建 `.gitignore`

### 2. 測試本地構建

在部署前，請先在本地測試構建：

```bash
# 安裝依賴
npm install

# 構建項目
npm run build

# 預覽構建結果
npm run preview
```

### 3. GitHub 設定步驟

#### 3.1 創建 GitHub 倉庫
1. 登入 GitHub
2. 點擊右上角 "+" → "New repository"
3. 填寫倉庫名稱（例如：quick-access-hub）
4. 選擇 Public（公開）
5. 點擊 "Create repository"

#### 3.2 推送代碼到 GitHub

```bash
# 初始化 Git（如果還沒有）
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit: Clean version for GitHub Pages"

# 設定 main 分支
git branch -M main

# 添加遠程倉庫（替換成你的倉庫網址）
git remote add origin https://github.com/你的用戶名/你的倉庫名.git

# 推送到 GitHub
git push -u origin main
```

#### 3.3 啟用 GitHub Pages

1. 進入你的 GitHub 倉庫頁面
2. 點擊 **Settings**（設定）
3. 在左側菜單找到 **Pages**
4. 在 **Build and deployment** 部分：
   - Source: 選擇 **GitHub Actions**
5. 保存設定

#### 3.4 等待部署完成

1. 點擊倉庫頂部的 **Actions** 標籤
2. 查看 "Deploy to GitHub Pages" 工作流程
3. 等待綠色勾勾出現（表示部署成功）
4. 部署完成後，在 Settings → Pages 中會看到你的網站網址

### 4. 訪問你的網站

部署成功後，你的網站將可以通過以下網址訪問：

```
https://你的用戶名.github.io/你的倉庫名/
```

例如：
- 用戶名：john-doe
- 倉庫名：quick-access-hub
- 網站網址：https://john-doe.github.io/quick-access-hub/

### 5. 後續更新

每次更新代碼後：

```bash
git add .
git commit -m "更新說明"
git push
```

推送後會自動觸發部署，無需手動操作。

## 🔧 常見問題

### Q: 為什麼我的網站顯示 404？
A: 
- 確認 GitHub Pages 已啟用
- 檢查 Actions 是否成功執行
- 確認訪問的網址正確（包含倉庫名稱）

### Q: 樣式或圖片無法載入？
A: 
- 確認 `vite.config.js` 中的 `base: './'` 已設定
- 重新構建並推送

### Q: Actions 執行失敗？
A: 
- 檢查 Actions 日誌中的錯誤訊息
- 確認 `package.json` 中的依賴沒有問題
- 確認 Node 版本兼容（建議使用 Node 18）

### Q: 如何使用自定義域名？
A: 
1. 在倉庫根目錄創建 `CNAME` 文件
2. 文件內容為你的域名（例如：`www.example.com`）
3. 在域名商設定 DNS CNAME 記錄指向 `你的用戶名.github.io`

## 📞 需要幫助？

- [GitHub Pages 官方文檔](https://docs.github.com/en/pages)
- [Vite 部署指南](https://vitejs.dev/guide/static-deploy.html)
- [Vue 3 官方文檔](https://vuejs.org/)

---

祝你部署順利！🎉
