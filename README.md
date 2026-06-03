# 大哥的个人网站 🚀

一个现代化、响应式的个人网站，包含完整的个人展示功能。

## ✨ 功能特性

### 🎨 已实现组件

- **社交链接组件** - 圆形头像 + 社交按钮，悬停动画
- **技能标签组件** - 渐变色背景，带图标，自动换行
- **时间线组件** - 工作经历展示，清晰时间轴
- **联系按钮组件** - 带图标的按钮，悬停上浮效果
- **项目展示组件** - 卡片式项目列表
- **博客列表组件** - 文章列表，带日期和标签
- **留言表单** - 联系表单（可接 Formspree）
- **暗黑模式** - 一键切换深色主题
- **移动端菜单** - 汉堡菜单，适配手机

### 🛠️ 技术栈

- **HTML5** - 语义化结构
- **CSS3** - 渐变、动画、响应式
- **JavaScript** - 交互功能
- **Font Awesome** - 图标库

## 📁 文件结构

```
my-website/
├── index.html      # 主页面
├── styles.css      # 样式文件
├── script.js       # 交互脚本
└── README.md       # 说明文档
```

## 🚀 快速开始

### 本地预览

直接打开 `index.html` 文件即可在浏览器中预览。

### 使用 Live Server（推荐）

1. 在 VS Code 中安装 Live Server 扩展
2. 右键 `index.html` → Open with Live Server
3. 自动在浏览器中打开并支持热更新

### 部署到 GitHub Pages

1. 推送代码到 GitHub 仓库
2. 进入仓库 Settings → Pages
3. 选择 `main` 分支，保存
4. 访问 `https://BloodSuckerBest.github.io/my-website/`

## 🎯 自定义指南

### 修改个人信息

在 `index.html` 中搜索并修改：

- **姓名**：搜索 "大哥" 替换为你的名字
- **头像**：修改 `.avatar` 的 `src` 属性
- **社交链接**：修改 `.social-links` 中的 `href`
- **技能标签**：在 `.skill-tags` 中添加/删除技能
- **工作经历**：在 `.timeline-item` 中修改经历
- **项目展示**：在 `.project-card` 中修改项目

### 修改颜色主题

在 `styles.css` 的 `:root` 中修改颜色变量：

```css
:root {
    --primary-color: #667eea;      /* 主色调 */
    --secondary-color: #764ba2;    /* 辅助色 */
    --accent-color: #f093fb;       /* 强调色 */
}
```

### 添加新技能

在 `index.html` 的技能区域添加：

```html
<span class="skill-tag your-language">
    <i class="fab fa-your-icon"></i> 技能名称
</span>
```

然后在 `styles.css` 中添加对应颜色：

```css
.skill-tag.your-language {
    background: linear-gradient(135deg, #color1, #color2);
    color: white;
}
```

### 配置联系表单

1. 访问 [Formspree](https://formspree.io/) 注册
2. 创建新表单，获取表单 ID
3. 在 `index.html` 中替换 `your-form-id`

## 📱 响应式支持

网站已完美适配：

- ✅ 桌面端（1920px+）
- ✅ 笔记本（1366px - 1920px）
- ✅ 平板（768px - 1366px）
- ✅ 手机（320px - 768px）

## 🎨 可用图标

使用 Font Awesome 图标库，访问 [Font Awesome](https://fontawesome.com/icons) 查找更多图标。

常用图标类名：

- GitHub: `fab fa-github`
- 微信：`fab fa-weixin`
- 邮箱：`fas fa-envelope`
- LinkedIn: `fab fa-linkedin-in`
- 技能图标：`fab fa-java`, `fab fa-vuejs`, `fab fa-react` 等

## 📝 待办事项

- [ ] 添加照片墙组件
- [ ] 添加技能进度条组件
- [ ] 集成真实博客系统
- [ ] 添加访客统计
- [ ] 添加评论功能

## 📄 许可证

MIT License

---

**Made with ❤️ by 大哥**
