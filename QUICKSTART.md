# 🚀 快速開始指南

## 立即部署到 GitHub Pages

### 方法 1：使用命令行（推薦）

```bash
# 1. 進入專案目錄
cd aquarium

# 2. 初始化 Git（如果還沒有）
git init

# 3. 添加所有文件
git add .

# 4. 提交更改
git commit -m "Initial commit for GitHub Pages"

# 5. 創建 main 分支
git branch -M main

# 6. 添加你的 GitHub 倉庫（替換成你的倉庫網址）
git remote add origin https://github.com/你的用戶名/你的倉庫名.git

# 7. 推送到 GitHub
git push -u origin main
```

### 方法 2：使用 GitHub Desktop

1. 打開 GitHub Desktop
2. File → Add Local Repository → 選擇 `aquarium` 資料夾
3. 點擊 "Publish repository"
4. 填寫倉庫名稱，選擇 Public
5. 點擊 "Publish repository"

### 啟用 GitHub Pages

1. 前往你的 GitHub 倉庫頁面
2. Settings → Pages
3. Build and deployment → Source → 選擇 "GitHub Actions"
4. 等待自動部署完成

### 訪問網站

部署完成後訪問：
```
https://你的用戶名.github.io/你的倉庫名/
```

---

📖 詳細說明請查看 [DEPLOYMENT.md](./DEPLOYMENT.md)
