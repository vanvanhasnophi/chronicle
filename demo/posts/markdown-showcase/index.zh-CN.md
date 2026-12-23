---
title: Markdown 语法展示
sourceHash: 4ddc04b5
---

Chronicle 使用 **markdown-it** 搭配一组精选插件来渲染 Markdown，再通过 **DOMPurify** 净化输出——内容在写入时由 Manager 清理，在读取时由 SSG 通过 `set:html` 注入，因此预览和发布页面始终一致。本文演示 Chronicle 支持的所有语法，从标题、表格到 KaTeX、Mermaid 和可折叠区块。

## 标题级别

`#` 到 `######` 会生成六个级别。**H1** 保留给文章标题（取自 frontmatter），因此正文各节从 H2 开始。下面的标题以 H3–H6 渲染，各有自己的字号和字重：

### 这是一个 H3 标题
#### 这是一个 H4 标题
##### 这是一个 H5 标题
###### 这是一个 H6 标题

## 文本格式

- **粗体**——用两个星号或下划线包裹
- *斜体*——用单个星号或下划线包裹
- ***粗体和斜体***——三个星号
- ~~删除线~~——用两个波浪号包裹
- `Inline code`——用反引号包裹，以等宽字体渲染
- Emoji——直接输入：🎉 ✅ 🚀

也支持脚注：这句话带有一个注释[^1]，它会在文章末尾渲染，并带有返回链接。

[^1]: 这是脚注文本。Chronicle 使用 markdown-it-footnote 收集并渲染脚注。

## 引用块

> Chronicle 是本地优先的：内容以 Markdown 和 YAML 的形式存放在 `data/` 中，**Git 就是 API**——提交即保存，推送即部署。
>
> — Chronicle 团队

引用由一条 2px 的竖线和次级文字标示——没有边框，也没有背景。嵌套引用会自然缩进：在一个 `>` 中再放一个 `>`。

### 提示框

在引用开头写上 `[!NOTE]`、`[!TIP]`、`[!IMPORTANT]`、`[!WARNING]` 或 `[!CAUTION]`，它就会变成一个带类型图标和本地化默认标题的彩色提示框。标记后面的文本会替换默认标题。

> [!NOTE]
> 读者即使快速浏览也应了解的有用信息。

> [!TIP]
> 帮助把事情做得更好或更轻松的实用建议。

> [!IMPORTANT] 请先阅读
> 读者实现目标所需了解的关键信息。

> [!WARNING]
> 需要立即关注的紧急信息。

> [!CAUTION]
> 提醒某些操作可能存在的风险或负面后果。

一个提示框可以包含多个区块——只有第一段带有标记：

> [!NOTE]
> 标记行以下的所有内容都保持为普通引用正文。
>
> - 提示框中的列表
> - 仍使用提示框的颜色样式
>
> ```js
> const works = true
> ```

## 列表

### 无序列表

- Chronicle 运行在你自己的机器上
- 无需服务器，无需数据库——只需文件
  - 每次变更都由 Git 进行版本控制
  - 随时回滚任何内容

### 有序列表

1. 写一篇文章
2. 在本地预览
3. 提交并推送
4. CI 构建并部署——文章上线

### 任务列表

- [x] 构建 CMS
- [x] 发布 4.0
- [ ] 统治世界

任务列表会渲染为只读复选框；复选框状态由 `[x]` / `[ ]` 标记控制。

## 表格

| 功能 | 状态 | 备注 |
|:--------|:------:|------:|
| Markdown 编辑 | ✅ | 分屏预览 |
| 集合 | ✅ | 嵌套分组 + 面包屑导航 |
| 评论 | ✅ | 静态 JSON 或 Waline |
| RSS | ✅ | 自动生成 |

`:---` 标记控制列的对齐方式——如上所示，分别为左对齐、居中和右对齐。在小屏幕上，表格会换行并支持横向滚动。

## 链接

- 外部链接：[Chronicle](https://chr.eightyfor.top)
- 内部文章：[欢迎来到 Chronicle](post://welcome-to-chronicle)
- 内部页面：[手册](page://manual)
- 共享资源：[meow.jpg](asset://meow.jpg)
- Markdown 文档：[README](https://github.com/vanvanhasnophi/chronicle/blob/main/README.md)

`post://<id>` 和 `page://<slug>` 协议都按 **id/slug** 链接，而不是写死语言路径。它们会解析成 `/{当前语言}/post/<id>` 和 `/{当前语言}/p/<slug>`。由于 id 永不改变，内部链接在重命名后依然有效。

**链接和文件卡片是两回事。** 以可预览扩展名（`.pdf`、`.txt`、`.zip`、`.docx`、音频、视频……）结尾的 URL 会变成文件卡片。其他所有内容都保持为普通行内链接——包括 Markdown 文档，因此 `[English](README.md)` 始终是链接，绝不会变成卡片。

若要为*看起来*像文件的 URL 强制生成普通链接，请在它前面加上 `open:`：

- 卡片：[notes.txt](notes.txt)——扩展名会把它变成卡片
- 同一文件，强制作为普通链接：[notes.txt 的普通链接](open:notes.txt)

## 文件卡片

卡片会显示图标、链接文本和文件类型。类型取自扩展名；当 URL 没有可用的扩展名时，则取自 `type:` 前缀：

[notes.txt](notes.txt)

当卡片与文本处于同一行时，它会缩小为紧凑的行内胶囊——打开 [notes.txt](notes.txt) 附件，或查看[瀑布照片](document:waterfall.jpg)，然后继续阅读。

| 前缀 | 卡片类型 |
|:--|:--|
| `audio:` | 音频 |
| `video:` | 视频 |
| `document:` / `doc:` | 文档 |
| `text:` / `code:` | 代码 / 文本 |
| `archive:` | 归档 |
| `attach:` / `file:` | 文件 |
| `link:` | 链接——在新标签页中打开 |
| `mailto:` | 电子邮件 |

前缀优先于扩展名，因此 `document:waterfall.jpg` 会渲染成指向该图片的文档卡片。卡片可以点击：音频和视频原地播放，PDF 和文本则在预览浮层中打开（文本预览保留语法高亮）。

## 代码块

围栏代码块可以在开头的反引号后添加语言标签。每个代码块都是一张代码卡片，**没有标题栏或页脚**：悬停、聚焦或触摸时会出现带**语言标签和复制按钮**的浮动工具栏，长代码块会自动折叠。超过 15 行的代码块会折叠为 10 行并显示**展开**按钮，超过 30 行的代码块会显示**查看全部**，点击后在预览浮层中打开带高亮的源码。

下面三个代码块分别展示短、中、长三种长度：

```ts
// Short: build a post URL for the current locale
export function postUrl(locale: string, id: string): string {
  const prefix = locale === 'en' ? '' : `/${locale}`
  return `${prefix}/post/${encodeURIComponent(id)}`
}
```

```python
# Medium: build a tag index from local Markdown posts
from collections import defaultdict
from pathlib import Path

def read_tags(path: Path) -> list[str]:
    raw = path.read_text(encoding="utf-8")
    if not raw.startswith("---"):
        return []
    header = raw.split("---", 2)[1]
    for line in header.splitlines():
        if line.startswith("tags:"):
            return [t.strip() for t in line[5:].split(",") if t.strip()]
    return []

def build_index(posts_dir: Path) -> dict[str, list[str]]:
    index = defaultdict(list)
    for post in sorted(posts_dir.glob("*/index.md")):
        for tag in read_tags(post):
            index[tag].append(post.parent.name)
    return dict(index)
```

```ts
// Long: rebuild the search index from local posts
import { readdirSync, readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"

interface IndexEntry {
  id: string
  title: string
  tags: string[]
  excerpt: string
}

function parseFrontmatter(raw: string): Record<string, string> {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (!match) return {}
  const meta: Record<string, string> = {}
  for (const line of match[1].split(/\r?\n/)) {
    const index = line.indexOf(":")
    if (index === -1) continue
    meta[line.slice(0, index).trim()] = line.slice(index + 1).trim()
  }
  return meta
}
export function buildSearchIndex(root: string): IndexEntry[] {
  const postsDir = join(root, "posts")
  const entries: IndexEntry[] = []
  for (const id of readdirSync(postsDir)) {
    const raw = readFileSync(join(postsDir, id, "index.md"), "utf8")
    const meta = parseFrontmatter(raw)
    if (meta.status !== "published") continue
    const body = raw.replace(/^---[\s\S]*?---/, "").replace(/\s+/g, " ")
    entries.push({
      id,
      title: meta.title ?? id,
      tags: (meta.tags ?? "").split(",").map((tag) => tag.trim()).filter(Boolean),
      excerpt: body.trim().slice(0, 160),
    })
  }
  writeFileSync(join(postsDir, "index.json"), JSON.stringify(entries, null, 2))
  return entries
}
```

行内代码——例如 `npm run build` 或 `data/posts/<id>/index.md`——使用反引号包裹，并与周围的文本保持在同一行。
## 图片

Chronicle 支持五种引用图片的方式，每一种都会经过图片处理流程（懒加载、占位符和图片加载失败时的回退）。外部 URL 会通过该流程的代理获取。点击插图会打开预览浮层，可用滚轮或双指缩放并拖动平移。

**单独占据一行**的图片会作为插图：它会获得一个外层容器、加载占位符和一个可选说明文字。**与文本同处一行**的图片则保持行内形式——没有外层容器，没有占位符，保持自然尺寸——因此它就像句子中的一个字形，而不会打断段落。

可选附加项：引号内的 `title` 会成为说明文字，`=WxH` 后缀用于提示尺寸，以便渲染器在加载时预留空间——例如 `![alt](image.png "Caption" =600x400)`。

### 1. 附件——文章目录中的图片

把文件放在 `index.md` 旁边，按文件名引用即可。不需要前缀：

`![Attachment example: Waterfall](waterfall.jpg "Huangguoshu Waterfall, Guizhou, China" =x300)`

![附件示例：瀑布](waterfall.jpg "中国贵州黄果树瀑布" =x300)

### 2. 共享资源——`asset://`，来自 `data/assets/`

上传一次到 `data/assets/`，就能通过 `asset://` 协议在任意文章中复用。非常适合跨文章共享的徽标和照片：

`![Asset example: Kitten](asset://meow.jpg "A cute kitten from data/assets/" =x300)`

![资源示例：小猫](asset://meow.jpg "来自 data/assets/ 的一只可爱小猫" =x300)

### 3. 外部 URL——网络上的任意图片

可以从 CDN 或图床直接外链；构建时会获取并优化它：

![外部示例](https://picsum.photos/id/29/800/600 "照片来自 Lorem Picsum——由图片处理流程的代理处理")

### 4. 行内图片——句子中的图片

把图片放在与文本同一行，它就会保持行内，并维持自然尺寸。这正是图标、emoji 风格标记和小徽章适合采用的形式：

“Type” ![行内图标](icon.svg) 在句子中就像一个字形，多个图片还可以共处一行：![甲](icon.svg) ![乙](icon.svg)。

### 5. 链接图片——同时作为链接的图片

把图片包进链接后，图片会保持行内，点击时则会跟随链接——徽章永远不会打开图片查看器：

[![Chronicle](icon.svg)](https://chr.eightyfor.top)

同样的规则也适用于真正的徽章。`[![Version](https://img.shields.io/badge/version-4.0.0-2f855a)](CHANGELOG.md)` 会将徽章渲染为行内，并指向更新日志。

## KaTeX 数学公式

行内公式用单个美元符号包裹：$E = mc^2$。块级公式则放在双美元符号块中：

$$
\int_{-\infty}^{\infty} e^{-x^2} \, dx = \sqrt{\pi}
$$

KaTeX 会在服务端和客户端渲染，因此公式在预览和发布页面中看起来完全一致。

## Mermaid 图表

```mermaid
graph LR
    Write[Write Markdown] --> Commit[Git Commit]
    Commit --> Push[Git Push]
    Push --> Build[CI Build]
    Build --> Deploy[Deploy to CDN]
```

Mermaid 围栏代码块会渲染为跟随当前配色的 SVG 图表——流程图、时序图、甘特图等。工具栏可以在图表和源码之间切换，并可在图片预览中打开图表。

## 可折叠区块

<details>
<summary>点击展开——净化机制如何运作</summary>

Markdown 由 markdown-it 转换为 HTML，然后由 DOMPurify 根据共享白名单进行清理。Manager 在写入时净化；SSG 在读取时通过 `set:html` 注入受信任的 HTML。两端运行的是同一套流程。

</details>

将任何内容——文本、列表，甚至代码块——包裹在 `<details>` / `<summary>` 中，即可让它折叠显示。

## 水平分隔线

---

线的上方是一节，下方是另一节。

## 名片

一小段结构化 HTML 也能做成完整的组件。这张名片就是普通标签加上 Markdown 样式表：

<div class="profile-card">
  <div class="profile-card__header">
    <div class="profile-card__avatar">
      <img src="/assets/meow.jpg" alt="Eightyfor" width="72" height="72" sizes="72px" />
    </div>
    <div class="profile-card__identity">
      <div class="profile-card__name">Eightyfor</div>
      <div class="profile-card__role">本地优先博客作者</div>
    </div>
  </div>
  <p class="profile-card__bio">写 Astro、本地数据，以及那些让博客真正属于你的小工具。</p>
  <div class="profile-card__links">
    <a class="profile-card__link" href="https://github.com/vanvanhasnophi/chronicle">GitHub</a>
    <a class="profile-card__link" href="https://chr.eightyfor.top">网站</a>
    <a class="profile-card__link" href="mailto:hello@example.com">邮件</a>
  </div>
</div>

## 本文背后的 `data/` 目录结构

| 路径 | 作用 |
|------|------|
| `data/posts/markdown-showcase/index.md` | frontmatter + Markdown 正文 |
| `data/posts/markdown-showcase/waterfall.jpg` | 本地附件 |
| `data/assets/meow.jpg` | 通过 `asset://` 共享的资源 |
| `data/background/`, `data/avatar/` | 自动发现的背景和头像 |

本文中的所有内容都以纯 Markdown 编写，并由你的文章所用的同一套处理流程渲染——写入时净化，读取时通过 `set:html` 渲染。
