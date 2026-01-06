# 贪吃蛇游戏

一个现代化的网页版贪吃蛇游戏，使用 HTML5 Canvas 和 JavaScript 开发。

## 功能特点

- 🎮 经典贪吃蛇玩法
- 📱 响应式设计，支持移动设备
- 🎯 得分系统和最高分记录（使用 localStorage 保存）
- ⌨️ 支持键盘和触屏按钮控制
- 🎨 美观的现代化界面设计

## 使用方法

1. 直接在浏览器中打开 `index.html` 文件即可开始游戏
2. 点击"开始游戏"按钮或按 Enter 键开始
3. 使用方向键（↑↓←→）或点击屏幕上的方向按钮控制蛇的移动
4. 吃到红色食物可以增加得分
5. 撞到墙壁或自己的身体游戏结束

## 游戏规则

- 控制蛇移动吃食物
- 每吃一个食物得 10 分
- 吃到食物后蛇会变长
- 撞到墙壁或自己的身体游戏结束
- 最高分会自动保存到浏览器本地存储

## 文件说明

- `index.html` - 主 HTML 文件
- `style.css` - 样式文件
- `game.js` - 游戏逻辑文件
- `README.md` - 说明文档

## 技术栈

- HTML5
- CSS3
- JavaScript (ES6+)
- Canvas API

## 浏览器兼容性

支持所有现代浏览器（Chrome、Firefox、Safari、Edge 等）

## 部署到网页

有几种免费的方式可以将游戏部署到互联网上，让别人通过链接访问：

### 方法一：GitHub Pages（推荐）

1. **创建 GitHub 账号**（如果还没有）
   - 访问 https://github.com 注册账号

2. **创建新仓库**
   - 点击右上角 "+" → "New repository"
   - 仓库名填写：`snake-game`（或其他名字）
   - 选择 Public（公开）
   - 点击 "Create repository"

3. **上传文件**
   - 在仓库页面点击 "uploading an existing file"
   - 将项目文件夹中的所有文件（index.html, style.css, game.js）拖拽上传
   - 点击 "Commit changes"

4. **启用 GitHub Pages**
   - 进入仓库的 Settings（设置）
   - 左侧菜单找到 "Pages"
   - Source 选择 "Deploy from a branch"
   - Branch 选择 "main" 或 "master"，文件夹选择 "/ (root)"
   - 点击 "Save"
   - 等待几分钟，GitHub 会生成一个链接，格式如：`https://你的用户名.github.io/snake-game/`

5. **分享链接**
   - 将生成的链接分享给朋友即可访问游戏

### 方法二：Netlify（最简单）

1. **访问 Netlify**
   - 访问 https://www.netlify.com
   - 使用 GitHub 账号登录（或注册新账号）

2. **部署项目**
   - 点击 "Add new site" → "Deploy manually"
   - 将项目文件夹拖拽到上传区域
   - 等待部署完成

3. **获取链接**
   - Netlify 会自动生成一个链接，格式如：`https://随机名称.netlify.app`
   - 可以点击 "Site settings" → "Change site name" 修改链接名称

### 方法三：Vercel

1. **访问 Vercel**
   - 访问 https://vercel.com
   - 使用 GitHub 账号登录

2. **导入项目**
   - 点击 "Add New Project"
   - 选择 GitHub 仓库（需要先上传到 GitHub）
   - 点击 "Deploy" 即可

3. **获取链接**
   - Vercel 会自动生成链接，格式如：`https://项目名.vercel.app`

### 方法四：使用 VS Code Live Server（本地测试）

如果只是想快速测试，可以使用 VS Code 的 Live Server 插件：
1. 安装 VS Code
2. 安装 "Live Server" 插件
3. 右键点击 `index.html` → "Open with Live Server"
4. 会在本地服务器运行，但只能在同一网络下访问

### 推荐方案

- **GitHub Pages**：适合长期使用，免费，稳定，可以绑定自定义域名
- **Netlify**：部署最简单，适合快速分享
- **Vercel**：部署速度快，适合开发者

选择其中一种方式即可，推荐使用 GitHub Pages，因为它完全免费且稳定。

