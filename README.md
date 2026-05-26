# 🚀 Personal Portfolio Template

> 一个暗色系、数据驱动的个人作品集网站模板。改一个 JS 文件就能建好你的个人站。

**在线演示** → [查看 Demo](#) | **截图预览** → [docs/screenshots/](docs/screenshots/)

![preview](docs/screenshots/homepage-original.png)

> ⚠️ 截图中的人物信息为原作者示例，使用时请替换为你自己的内容。

---

## ✨ 特点

- **纯前端**：HTML + CSS + JS，无需框架、无需构建、无需服务器
- **数据驱动**：只改一个 JS 文件（`portfolio-root.js`）就能更新全站内容
- **暗色主题**：渐变背景 + 毛玻璃效果 + 3D 作品轮播
- **响应式**：手机、平板、桌面都能用
- **一页展示**：个人介绍 → 经历 → 作品 → 联系方式，一屏搞定
- **即开即用**：双击 `index.html` 就能看效果

---

## 📁 文件结构

```
portfolio-template/
├── index.html              # 主页（结构文件，一般不用改）
├── portfolio-root.js       # 🔧 核心！所有内容在这里改
├── styles.css              # 样式（可选：改颜色、字体）
├── contact.html            # 联系页面
├── script.js               # 通用脚本
├── portfolio/              # 作品集子页面样式
│   ├── index.html
│   ├── styles.css
│   └── script.js
├── assets/                 # 图片、头像、背景
│   ├── avatar-small.jpg    # 你的头像（小）
│   ├── avatar.jpg          # 你的头像（大）
│   └── station-bg.svg      # 背景装饰
└── docs/screenshots/       # 截图预览
```

---

## 🚀 快速开始

### 1. 下载

```bash
git clone https://github.com/YOUR_USERNAME/portfolio-template.git
cd portfolio-template
```

### 2. 改内容

打开 `portfolio-root.js`，找到最上面的 `siteData` 对象，把占位内容替换成你的真实信息：

```js
const siteData = {
  name: "你的名字",           // 显示在导航栏和页脚
  initials: "YN",             // 头像占位字母
  title: "你的定位",          // 主标题
  eyebrow: "技能A · 技能B",   // 副标题小字
  summary: [                  // 主页简介（逐行显示）
    "你的背景",
    "你做过什么",
    "你的核心能力",
    "你现在在做什么",
  ],
  // ... 继续往下改
};
```

### 3. 放头像

把你的头像放到 `assets/` 目录，命名为 `avatar-small.jpg`（建议 200x200px）。

### 4. 打开看效果

双击 `index.html`，或者用本地服务器：

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000
```

### 5. 部署

免费部署方案（任选一个）：

| 平台 | 操作 | 适合 |
|------|------|------|
| **GitHub Pages** | 推到 GitHub → Settings → Pages → 选分支 | 最简单 |
| **Vercel** | 连接 GitHub 仓库 → 自动部署 | 自定义域名 |
| **Netlify** | 拖拽文件夹到 netlify.com | 最快上线 |
| **Cloudflare Pages** | 连接仓库 → 自动部署 | 全球 CDN |

---

## 🔧 自定义指南

### 改颜色

打开 `styles.css`，修改最上面的 CSS 变量：

```css
:root {
  --bg: #0a0e1a;           /* 背景色 */
  --accent: #5eead4;        /* 主题色（青绿） */
  --accent-2: #38bdf8;      /* 辅助色（蓝） */
  --accent-warm: #fbbf24;   /* 暖色（金） */
}
```

### 改经历

在 `portfolio-root.js` 的 `experiences` 数组里添加/删除：

```js
experiences: [
  {
    date: "2024 - Now",
    role: "你的角色",
    company: "公司名",
    description: "描述你做了什么",
    tags: ["Skill A", "Skill B"],
  },
  // 继续添加...
],
```

### 改作品

在 `works` 数组里添加/删除：

```js
works: [
  {
    category: "在线体验",    // 或 "工具型作品"、"文章作品"
    title: "作品名称",
    description: "作品描述",
    tags: ["Tag1", "Tag2"],
    url: "./works/your-work.html",  // 或外部链接
  },
],
```

### 改联系方式

在 `contacts` 和 `socials` 数组里修改：

```js
contacts: [
  { label: "WeChat", value: "your_wechat", href: "#", emoji: "💬" },
  { label: "Email", emoji: "✉️", values: [
    { value: "your@email.com", href: "mailto:your@email.com" },
  ]},
],
```

---

## 📐 架构说明

这个模板的设计理念是**数据与渲染分离**：

```
portfolio-root.js (数据)  →  renderSite() (渲染)  →  index.html (展示)
        ↑                         ↑                       ↑
   你只改这里              自动处理                用户看到的
```

- **index.html**：只有结构（section、div、id），没有内容
- **portfolio-root.js**：所有内容在 `siteData` 对象里
- **styles.css**：所有样式，支持 CSS 变量自定义

改内容 = 改 `siteData`，不碰 HTML。
改样式 = 改 CSS 变量，不碰 JS。

---

## 🙏 致谢

- 设计灵感：现代暗色系作品集风格
- 技术栈：纯 HTML/CSS/JS，零依赖
- 字体：Inter（Google Fonts）+ 系统中文字体

---

## 📄 License

MIT License — 自由使用、修改、商用。

---

## 💡 常见问题

**Q: 需要学 React/Vue 吗？**
A: 不需要。纯 HTML + CSS + JS，打开就能用。

**Q: 能加博客功能吗？**
A: 可以。在 `content/drafts/` 放 Markdown 文件，用 `script.js` 加载渲染。

**Q: 能改亮色主题吗？**
A: 可以。把 CSS 变量里的颜色改成亮色系就行。

**Q: 手机端好用吗？**
A: 已经做了响应式，手机、平板、桌面都能用。

**Q: 能加自定义域名吗？**
A: 能。部署到 GitHub Pages / Vercel / Netlify 后，在设置里绑定域名即可。
