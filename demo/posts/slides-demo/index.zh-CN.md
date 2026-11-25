---
title: Chronicle 演示文稿
aiTranslated: true
sourceHash: c453959f
marp: true
theme: chronicle
accent-color: #e92
tinted-bg: true
---

<!-- paginate: true -->
<!-- _paginate: false -->
<!-- _class: lead -->
# Chronicle

## 本地优先 · Git 驱动 · Jamstack

*这套幻灯片就是一个 slides 文章——屏幕上的全部内容都来自一个 Markdown 文件。*

---

# 你正在看什么

一个 **slides 文章**——`data/posts/slides-demo/index.md`：

- Frontmatter `marp: true`（别名 `type: slides`）→ 渲染成幻灯片，而不是普通文章
- 正文使用 Marp 语法——`---` 分隔幻灯片，`# 标题` 是每页标题
- 构建时由 Marp 引擎在 **Chromium 内核（无头浏览器）** 中渲染
- 输出：**全屏演示**——浏览模式与演讲模式

同一个文件，同一段 git 历史。你的演示文稿和普通文章一样被版本管理。

---

# 问题所在

每个博客平台都希望你 **信任他们的服务器**。

| 平台 | 运行在 |
|------|--------|
| WordPress | 你的 VPS |
| Ghost | 你的 VPS |
| Medium | 他们的云 |
| Substack | 他们的云 |

如果你根本不需要服务器呢？

---

# 答案：文件系统

```text
data/                    ← 唯一数据源
├── site.yml             ← 站点配置（主题、SEO、功能）
├── profile.yml          ← 作者资料
├── friends.yml          ← 友链页面
├── collections.yml      ← 树形结构
├── posts/<id>/index.md  ← 你的文字（YAML + Markdown）
├── comments/<id>.json   ← 已审核评论
└── avatar/ background/ branding/ assets/
```

**没有数据库。没有 API。没有服务器。**
只有 Markdown、YAML 和 Git。

---

# 树形结构：合集

`collections.yml` 定义站点树——文章可以嵌进分组，分组还能再嵌分组：

```yaml
- name: Chronicle Guide
  slug: chronicle-guide
  nodes:
    - id: welcome-to-chronicle   # 一篇文章
      type: post
    - type: group                # 一个分组
      title: Deep Dives
      children:
        - id: git-deployment
          type: post
```

自动渲染：**面包屑 + 合集导航**。没有运行时遍历。

---

# Git 就是 API

```text
commit  = 保存
push    = 部署
pull    = 同步
```

- Manager（浏览器 CMS）写文件，再通过 `simple-git` 提交并推送
- CI 预构建扫描 `posts/` → 重建 `index.json` → `astro build` → 静态 HTML
- 静态文件落在任意 CDN / Pages——没有要打补丁的东西，也没有要额外备份的东西

---

# 写一个 Slides 文章

- Frontmatter：`marp: true`（或 `type: slides`）——再加 `theme`、`accent-color`、`tinted-bg`
- 文章字段：`title / date / tags / summary / status / font / type / marp / slideshow`
- `slideshow:` 嵌套配置（`theme`、`ratio`、`footer`）或平铺的 Marp 字段（`theme:`、`size:`、`footer:`）

```markdown
---
marp: true
theme: chronicle
accent-color: #e92
---
# 第一页

文字、代码、表格、图片——任何 Markdown 都可以。

---
# 第二页

![alt](image.webp)
```

在 CMS 的 **slides 模式** 中编辑和预览：缩略图条、单页预览、`F` 全屏、导出 **PPTX**。

---

# Marp 指令

全局指令影响整套演示；加 `_` 前缀可只作用于当前页。

| 指令 | 作用域 | 示例 |
|------|--------|------|
| `theme` | 全局 | `<!-- theme: chronicle -->` |
| `transition` | 全局 | `<!-- transition: fade -->` |
| `paginate` | 全局 | `<!-- paginate: true -->` |
| `class` | 局部 | `<!-- _class: lead -->` |
| `header` / `footer` | 局部 | `<!-- _footer: "Chronicle 3.x" -->` |
| `backgroundColor` | 局部 | `<!-- _backgroundColor: #fff -->` |

这套演示就在实时使用它们——看看封面和结尾页。

---

# 代码

```ts
// 数据直接从文件系统读取——没有 fetch，没有 API
import { readFileSync } from 'node:fs'
import { parseSlides } from '@chronicle/shared'

const md = readFileSync('data/posts/slides-demo/index.md', 'utf-8')
const { meta, slides } = parseSlides(md, renderSlide)
console.log(`${meta.slideCount} slides ready`)
```

围栏代码块带语法高亮；`bash` 代码块可以干净地复制粘贴。

---

# 演讲者备注

每一页都可以带 **演讲者备注**——写给你、对观众隐藏的文字：

- 在幻灯片内容后添加标记行 `<!-- speaker notes -->`
- 它之后直到下一张幻灯片的全部内容都属于备注
- 备注留在同一个 `index.md` 里——和演示一起版本管理
- 在 CMS 预览中可见，但永远不会渲染到发布的幻灯片上

用你发布的同一个文件排练。

---

# 你会得到什么

- 📝 Markdown 编辑器，实时分栏预览——外加专门的 **slides 模式**
- 🏷️ 合集——嵌套分组、面包屑、合集导航
- 💬 评论——静态 JSON 或 **Waline（无头）**
- 🔍 搜索——建议、全局搜索、全文搜索
- 📡 RSS + sitemap 自动生成
- 🌐 国际化——开箱支持中英文
- 🎨 主题——浅色、深色、跟随系统，以及每套演示独立的 slides 主题

---

# 图片管线

```text
photo.jpg
  ├── sharp → photo.webp（80% 质量）
  └── sharp → photo.avif（55% 质量）

浏览器选择最佳格式：
<picture>
  <source srcset="photo.avif" type="image/avif">
  <source srcset="photo.webp" type="image/webp">
  <img src="photo.jpg" alt="">
</picture>
```

`data/` 保留源图质量；压缩是 **CI/CD 的事**。零配置。

---

# Slides 不参与上一篇/下一篇

Slides 是全屏演示，不是文章——它们永远不会进入上一篇/下一篇导航：

- 当前页是 slides 文章 → 不渲染上一篇/下一篇
- slides 文章永远不会成为上一篇/下一篇的候选
- 普通文章会自然地绕开演示继续导航

---

# 从今天开始

```bash
git clone https://github.com/vanvanhasnophi/chronicle
cd chronicle/packages/manager
npm install && npm run dev   # 浏览器里的 CMS
```

1. 打开 CMS——本机受信任，无需登录
2. New Post → 创建为 **Slides**
3. 写 Marp Markdown，在 slides 模式预览
4. Sync → 提交 + 推送 → CI 发布
5. 你的博客——和你的演示——就上线了

---

<!-- _paginate: false -->
<!-- _class: lead -->
# 谢谢

**Chronicle**
*你的文字。你的文件。你的掌控。*

[github.com/vanvanhasnophi/chronicle](https://github.com/vanvanhasnophi/chronicle)
