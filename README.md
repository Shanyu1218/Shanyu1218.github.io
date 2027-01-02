# Shanyu1218 · 云梦泽

> Per aspera ad astra · 循此苦旅，以达星辰

- **线上地址**：<https://shanyu1218.github.io/>
- **RSS 订阅**：<https://shanyu1218.github.io/rss.xml>
- **开源协议**：代码遵循 [MIT License](./LICENSE)，文章内容遵循 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)

基于 [Astro](https://astro.build)（初始脚手架源自 [Fuwari](https://github.com/saicaca/fuwari)）深度定制的个人主页与数字花园，用于记录技术笔记、随笔思考、书影音游「回响」、近况与友链。

---

## 技术实现路径

### 1. 基础框架与部署链路

- **核心技术栈**：Astro 5 + Svelte 5 + Tailwind CSS 3 + Stylus + TypeScript，包管理使用 `pnpm`。
- **全文检索**：构建完成后通过 [Pagefind](https://pagefind.app/) 对 `dist/` 生成纯静态分词索引（`astro build && pagefind --site dist`），无需后端服务。
- **CI/CD 自动化**：通过 [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) 监听 `main` 分支推送，在 GitHub Actions 中自动完成依赖安装、静态构建与 GitHub Pages 发布。

### 2. 双设计语言与双色主题架构

- **消除首屏闪烁**：在 [`astro.config.mjs`](./astro.config.mjs) 中启用 `build.inlineStylesheets: "always"` 内联样式，避免 GitHub Pages 环境下样式加载延迟造成的 FOUC。
- **首屏同步注入**：[`src/layouts/Layout.astro`](./src/layouts/Layout.astro) 在 `<head>` 中通过内联脚本于首屏绘制前同步读取 `localStorage`：
  - `site-style`：切换两套独立前端视觉体系——**`starfield`**（VHS × Starfield NASA-punk 默认风格）与 **`journal`**（墨青纸面刊物风格），通过 `html[data-style]` 驱动全局 CSS 变量与组件视觉。
  - `theme`：切换亮色 / 暗色模式，并联动切换代码块高亮主题（Expressive Code `github-light` / `github-dark`）与 Giscus 评论区主题。

### 3. 内容集合与 Markdown / 公式管线

- **内容集合（Content Collections）**：
  - `src/content/posts/`：博客文章（支持多分类数组、标签、封面图、草稿状态）。
  - `src/content/culture/`：「回响」文化记录，细分为 `musicals`（音乐剧）、`books`（书）、`music`（音乐）、`games`（游戏）四个子板块。
  - `src/content/thoughts/`：「涟漪」短随想；`src/content/spec/`：`about.md` 与 `now.md` 独立页面。
  - `src/data/friends.json`：友链与社团数据；`src/data/quotes.ts`：48 条精选随机语录。
- **Markdown 与公式增强**：
  - 数学公式：`remark-math` + 自定义插件 [`remark-latex-delimiters.mjs`](./src/plugins/remark-latex-delimiters.mjs) + `rehype-katex`，同时兼容 `$...$`、`$$...$$` 以及 `\(...\)`、`\[...\]` 定界符。
  - 代码高亮：`astro-expressive-code` 配合行号、折叠区块、自定义语言徽标与复制按钮，并额外配置 `systemverilog` / `sv` 语法别名。
  - 扩展语法：支持 GitHub Admonitions 提示框、GitHub 仓库卡片、自动标题锚点、阅读时长估算与摘要提取。

### 4. 无刷新过渡与交互组件

- **页面过渡**：接入 `@swup/astro` 实现 SPA 级无刷新切换与链接预加载，配合自定义过渡动画与 TOC 同步更新。
- **评论系统**：基于 [Giscus](https://giscus.app/) 在每篇文章底部及独立留言板 `/guestbook/` 挂载评论，针对 Swup 页面缓存做了安全重挂载与快速跳转处理。
- **阅读与统计**：内置 PhotoSwipe 图片灯箱、OverlayScrollbars、阅读进度与目录工具，以及 Vercount 静态访问统计。

### 5. 构建期静态图片优化

- 在 [`scripts/photos.mjs`](./scripts/photos.mjs) 中编写了自定义 Astro 集成钩子（`astro:build:done`）：
  - 使用 `sharp` 自动处理构建产物中的 `images/posts/` 图片，校正 EXIF 旋转方向并生成 `640w`、`1080w`、`1600w` 多分辨率 WebP 变体。
  - 自动改写输出 HTML 中的 `<img>` 标签，补充 `srcset`、`sizes`、`width`/`height`、`decoding="async"` 与按需 `loading="lazy"`，同时完全不改动仓库源图片与 CMS 链接路径。

### 6. 在线写作与预览工作流

- **Pages CMS 托管**：通过 [`.pages.yml`](./.pages.yml) 映射全站集合与图片上传目录（`public/images/posts`），可直接在线发布文章、回响、近况与友链。
- **纯源码模式 + 实时公式预览**：为避免富文本编辑器破坏 LaTeX 公式与 Markdown 结构，CMS 正文字段统一配置为 Markdown 源码模式（`type: code`），并额外构建了独立的在线实时预览页 `/preview/`（已在 `sitemap` 中过滤）。

---

## 演进与大更新记录

### v1.0 · 建站初始化与基础能力搭建（2026-12-22）
- 基于 Fuwari 模板初始化 Astro 博客仓库并完成域名与站点个性化配置。
- 移除模板示例文章，新增多分类支持、自定义星雾 Favicon、头像与社交外链（GitHub / Bilibili / Steam / 网易云音乐）。
- 接入 Giscus 文章评论与独立 `/guestbook/` 留言板；启用 `inlineStylesheets: "always"` 解决 GitHub Pages 首屏无样式问题。
- 引入 Pages CMS（`.pages.yml`）并加固文章 Frontmatter Schema。

### v1.5 · 内容版图扩展与「回响」重构（2026-12-22）
- 新增文化墙、阅读进度、随机语录（扩展至 48 条并支持切换）与 Vercount 统计。
- 将文化墙升级为四板块文章集合并定名为 **「回响」（`/culture/`）**，支持音乐剧、书、音乐、游戏独立归档与评分短评；统一全站归档时间线。
- 新增 `/now/` 近况页、首页欢迎卡片（WelcomeHero）与关于页社团卡片（GeekPie / GeekPie_HPC）。
- 引入构建期图片响应式 WebP 优化脚本（`scripts/photos.mjs`）。

### v2.0 · 刊物美学大改版与双色阅读体验（2026-12-28 ~ 2026-12-29）
- **视觉重构**：将整站重构为克制的 **「墨青纸面刊物风格（Muted Ink-Teal Editorial Journal）」**，统一排版节奏、留白比例与导航激活状态。
- **阅读与代码体验**：重做纸面浅色代码块并新增 `systemverilog` / `sv` 别名，优化侧栏头像与刊物列宽比例。
- **暗色模式回归与联动**：上线 **「墨岩暗色刊物模式（Ink-Slate Dark）」**，实现亮/暗双代码高亮与 Giscus 评论主题自动同步。
- **评论体验修复**：为每篇文章底部补充刊物风评论区标题与快速跳转，解决 Swup 缓存切换下 Giscus 挂载失效的问题。

### v2.5 · 公式工作流、友链模块与极简去噪（2026-12-30 ~ 2026-12-31）
- **LaTeX 与写作流升级**：编写 `remark-latex-delimiters` 支持 `\(...\)` 与 `\[...\]` 语法；将 Pages CMS 正文切换为纯 Markdown 源码模式；新增 `/preview/` 在线实时渲染预览工作台。
- **友链模块**：新增独立 `/friends/` 友链与社团页，替换顶部导航中的随想入口，并接入 Pages CMS 可视化维护。
- **极简去噪**：清理具有模板/AI 感的大写眉标、顶部装饰色条与冗余侧栏挂件，使版面回归纯粹的文字与排版层次。

### v3.0 · VHS × Starfield NASA-punk 视觉与双风格切换（2027-01-01）
- 设计并上线全新的 **VHS × Starfield NASA-punk** 视觉风格作为站点默认样式，涵盖导航栏、侧栏资料卡、首页欢迎区、卡片、页脚与 Markdown 正文排版。
- 保留原有的刊物美学，在全站实现 **双风格无缝切换器（`starfield` / `journal`）**，并与亮/暗模式解耦正交组合。

---

## 项目结构

```text
.
├── .github/workflows/   # GitHub Actions 构建与 GitHub Pages 部署流水线
├── .pages.yml           # Pages CMS 内容集合与媒体配置
├── astro.config.mjs     # Astro / Swup / Expressive Code / Markdown 与图片钩子配置
├── scripts/
│   ├── new-post.js      # 本地新建文章脚本
│   └── photos.mjs       # 构建后响应式 WebP 图片优化钩子
├── public/              # 静态资源、Favicon 与文章图片（public/images/posts）
└── src/
    ├── components/      # 导航、文章卡片、评论、阅读工具与侧栏组件
    ├── content/         # posts / culture / thoughts / spec 内容集合
    ├── data/            # friends.json 友链社团数据、quotes.ts 随机语录
    ├── layouts/         # 全局布局与首屏主题/风格同步脚本
    ├── pages/           # 首页、归档、近况、回响、友链、留言板、/preview/ 等路由
    ├── plugins/         # 自定义 Remark / Rehype / Expressive Code 插件
    └── styles/          # 全局样式、Markdown 排版与双风格主题变量
```

---

## 本地开发命令

| 命令 | 说明 |
| :--- | :--- |
| `pnpm install` | 安装依赖（要求 Node.js >= 20、pnpm >= 9） |
| `pnpm dev` | 启动本地开发服务器（`http://localhost:4321`） |
| `pnpm build` | 构建静态站点至 `dist/` 并生成 Pagefind 搜索索引 |
| `pnpm preview` | 本地预览构建产物 |
| `pnpm check` | 运行 Astro 类型与模板检查 |
| `pnpm format` | 使用 Biome 格式化 `src/` 代码 |
| `pnpm new-post <filename>` | 快速创建一篇新博客文章 |

---

## 致谢

- 初始博客模板：[saicaca/fuwari](https://github.com/saicaca/fuwari)
- 静态站点框架：[Astro](https://astro.build)
- 在线内容管理：[Pages CMS](https://pagescms.org)
- 评论系统：[Giscus](https://giscus.app)
