# Chrome启动页部署指南

本指南将帮助您将静态网页部署到GitHub Pages，并设置为Chrome浏览器的启动页。

## 第一步：在GitHub上创建仓库并部署

### 1. 创建GitHub仓库

1. 登录 [GitHub](https://github.com)
2. 点击右上角的 **"+"** 按钮，选择 **"New repository"**
3. 填写仓库信息：
   - **Repository name**: `chrome-startpage` (或您喜欢的名称)
   - **Description**: Chrome启动页
   - **Visibility**: 选择 **Public** (GitHub Pages免费版需要公开仓库)
   - **不要**勾选 "Initialize this repository with a README"
4. 点击 **"Create repository"**

### 2. 上传文件到GitHub

#### 方法一：使用Git命令行（推荐）

在项目文件夹中打开终端/命令行，执行以下命令：

```bash
# 初始化Git仓库
git init

# 添加所有文件
git add .

# 提交文件
git commit -m "Initial commit: Chrome startpage"

# 添加远程仓库（将YOUR_USERNAME替换为您的GitHub用户名）
git remote add origin https://github.com/YOUR_USERNAME/chrome-startpage.git

# 推送到GitHub
git branch -M main
git push -u origin main
```

#### 方法二：使用GitHub网页界面

1. 在GitHub仓库页面，点击 **"uploading an existing file"**
2. 将项目中的三个文件拖拽到页面：
   - `index.html`
   - `style.css`
   - `script.js`
3. 在页面底部填写提交信息，点击 **"Commit changes"**

### 3. 启用GitHub Pages

1. 在GitHub仓库页面，点击 **"Settings"** (设置)
2. 在左侧菜单中找到 **"Pages"** (页面)
3. 在 **"Source"** (源) 部分：
   - 选择 **"Deploy from a branch"**
   - **Branch** 选择 `main`
   - **Folder** 选择 `/ (root)`
4. 点击 **"Save"** (保存)
5. 等待几分钟，GitHub会生成您的网站地址：
   - 格式：`https://YOUR_USERNAME.github.io/chrome-startpage/`

### 4. 验证部署

1. 访问您的GitHub Pages地址
2. 确认页面正常显示
3. 如果页面显示404，等待几分钟后刷新（首次部署可能需要5-10分钟）

## 第二步：设置为Chrome启动页

### 方法一：通过Chrome设置（推荐）

1. 打开Chrome浏览器
2. 点击右上角 **三个点** (⋮) → **"设置"** (Settings)
3. 在左侧菜单中找到 **"启动时"** (On startup)
4. 选择 **"打开特定网页或一组网页"** (Open a specific page or set of pages)
5. 点击 **"添加新网页"** (Add a new page)
6. 输入您的GitHub Pages地址：
   ```
   https://YOUR_USERNAME.github.io/chrome-startpage/
   ```
7. 点击 **"添加"** (Add)
8. 关闭设置页面

### 方法二：使用Chrome扩展（高级用户）

如果您想要更多控制，可以使用扩展如：
- **New Tab Redirect** - 可以设置新标签页和启动页
- **Custom New Tab Page** - 自定义新标签页

### 方法三：使用命令行参数（开发者）

在Chrome快捷方式中添加启动参数：
```
--homepage=https://YOUR_USERNAME.github.io/chrome-startpage/
```

## 第三步：更新和维护

### 更新网站内容

当您修改了本地文件后，需要推送到GitHub：

```bash
# 添加修改的文件
git add .

# 提交更改
git commit -m "Update: 描述您的更改"

# 推送到GitHub
git push
```

GitHub Pages会自动更新（通常需要1-2分钟）。

## 常见问题

### Q: GitHub Pages显示404错误？
**A:** 
- 确认仓库是Public（公开的）
- 确认已正确启用GitHub Pages
- 等待5-10分钟后刷新
- 检查文件路径是否正确（index.html必须在根目录）

### Q: 页面样式丢失？
**A:** 
- 检查CSS文件路径是否正确
- 确认所有文件都已上传到GitHub
- 检查浏览器控制台是否有错误

### Q: 如何自定义域名？
**A:** 
- 在GitHub Pages设置中添加自定义域名
- 需要配置DNS记录指向GitHub

### Q: Chrome启动页不生效？
**A:** 
- 确认URL输入正确（包括https://）
- 清除浏览器缓存后重试
- 检查是否有扩展程序干扰

## 安全提示

1. **公开仓库**：GitHub Pages免费版需要公开仓库，您的代码将对所有人可见
2. **敏感信息**：不要在代码中硬编码API密钥或敏感信息
3. **HTTPS**：GitHub Pages自动提供HTTPS加密

## 下一步优化

- 添加自定义域名
- 使用GitHub Actions自动部署
- 添加网站图标（favicon）
- 优化加载速度
- 添加PWA支持（离线访问）

---

**需要帮助？** 查看 [GitHub Pages文档](https://docs.github.com/en/pages) 或提交Issue。

