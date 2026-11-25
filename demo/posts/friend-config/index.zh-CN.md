---
title: 友链管理
aiTranslated: true
sourceHash: f3d4f8a5
---

`data/friends.yml` 构建 `/friends` 页面——一份友链清单，收录你想分享给读者的外部链接，指向人物、项目或社区。它是一个单独的 YAML 文件，包含全局卡片样式和一个可排序的友链卡片列表。

## 友链页面的用途

友链页面有几重用途：

- **互惠链接** — 链接到你常读的博客和网站，其中许多也会回链。这能在个人网站之间织起一张信任之网。
- **项目展示** — 突出你参与的工具、库或社区。
- **读者发现** — 为你的读者提供一条精心挑选的路径，通向你自己归档之外的内容。

## 启用页面

友链是一个**插件**。`/friends` 路由由插件在 `data/site.yml` 的 `friends` 部分中的 `enabled` 开关控制：

```yaml
friends:
  enabled: true
```

设为 `false` 时（或移除该插件时），构建阶段不会生成该路由——`/friends` 会返回 404，导航中也不会出现链接。数据文件仍然可以存在，只是不会被渲染。该开关位于 CMS 的**插件**页面。

## `friends.yml` 的结构

该文件有两个键：

| 字段 | 描述 | 数据类型 | 示例 |
| --- | --- | --- | --- |
| `globalStyle` | 作为全局覆盖应用到所有卡片的卡片布局预设。控制头像位置、尺寸和网格列数。 | `"left-sm"` \| `"left-lg"` \| `"top-lg"` | `left-lg` |
| `cards` | 可排序的友链卡片列表。数组中的顺序即渲染顺序。 | 对象数组 | — |

### `globalStyle`

一个预设字符串，强制每张卡片使用相同的布局。共有三种样式，每种都有不同的视觉分量：

| 样式 | 网格 | 卡片尺寸 | 媒体尺寸 | 适合场景 |
| --- | --- | --- | --- | --- |
| `left-sm` | 3 列 | 300×150px | 120×120px | 密集型目录——友链很多、布局紧凑 |
| `left-lg` | 2 列 | 500×250px | 200×200px | 均衡展示——适合大多数网站 |
| `top-lg` | 2 列 | 500×600px | 360px（通栏） | 主打式展示——卡片更少，视觉冲击更强 |

所有样式都是响应式的。屏幕宽度小于 760px 时，网格收拢为单列，卡片纵向堆叠。屏幕宽度在 760–980px 之间时，`left-sm` 使用 2 列；屏幕宽度小于 1040px 时，`left-lg` 和 `top-lg` 降为单列。

![三种卡片样式并排对比](image.jpg "left-sm、left-lg 和 top-lg 卡片样式对比" =70%x)

### `cards`

`cards` 数组中的每一项：

| 字段 | 描述 | 数据类型 | 示例 |
| --- | --- | --- | --- |
| `name` | 卡片标题的显示名称。保持简短——它紧挨着头像。必填。最多 60 个字符。 | 字符串 | `Astro` |
| `avatar` | 作为卡片视觉锚点的图片。可以是外部 URL（`https://...`）或 `asset://` 本地资源。建议使用正方形比例。 | 字符串 | `https://astro.build/favicon.svg` |
| `intro` | 一句话描述。最多 200 个字符。 | 字符串 | `The web framework behind Chronicle's static site generation.` |
| `homeUrl` | 目标链接。点击卡片会在新标签页中打开它。必须以 `https://` 或 `http://` 开头。必填。 | 字符串 | `https://astro.build` |

#### `name`

卡片中渲染的显示标题。使用人名、项目名或网站标题。保持简短——它与头像和简介文字共用空间。过长的名称会通过 CSS overflow 以省略号截断。

#### `avatar`

显示在卡片媒体区域的图片。既支持外部 URL（`https://...`），也支持引用本地资源的 `asset://` 协议 URL。图片采用懒加载（`loading="lazy"`）。如果图片加载失败（URL 失效、资源缺失、网络错误），会改为显示条纹占位图案。网站图标、项目 logo 和正方形头像照片都很合适。实际渲染尺寸取决于卡片样式（见上表）。所有图片都使用 `object-fit: cover`。

#### `intro`

一句话描述，回答“我为什么要点击”。描述这个网站或这个人是关于什么的，而不是生平细节。像“每周深度解析数据库内部机制”这样的写法胜过“John 的博客”。

#### `homeUrl`

链接目标。点击卡片任意位置都会通过 `window.open(href, '_blank')` 在新的浏览器标签页中打开该 URL。必须包含协议——schema 会用 `^https?://.*` 模式校验。失效或无法访问的 URL 不会在构建时被发现；请定期测试你的链接。

## 在 CMS 中编辑

你不必手动编辑 YAML。在管理器中打开**设置 → 友链**（Settings → Friends）。这是一个由 schema 驱动的设置页面（`SchemaSettingsPage`，schema id 为 `chronicle:friends`），绑定到 `data/friends.yml`：

- `globalStyle` — 卡片样式选择器，带三种布局的实时预览。
- `cards` — 可排序的卡片列表编辑器：每一行编辑 `name`、`avatar`、`intro` 和 `homeUrl`。拖动行即可重新排序；你看到的顺序就是渲染顺序。头像字段是一个图片选择器，可接受外部 URL 或 `asset://` 本地资源。

## 示例

```yaml
globalStyle: left-lg
cards:
  - name: Astro
    avatar: https://astro.build/favicon.svg
    intro: The web framework behind Chronicle's static site generation.
    homeUrl: https://astro.build

  - name: Mermaid
    avatar: https://mermaid.js.org/favicon.ico
    intro: JavaScript diagramming library — flowcharts and sequence diagrams in Markdown.
    homeUrl: https://mermaid.js.org

  - name: KaTeX
    avatar: https://katex.org/favicon.ico
    intro: The fastest math typesetting library for the web. Renders LaTeX in posts.
    homeUrl: https://katex.org
```

## 排序与维护

卡片按 YAML 数组顺序渲染——不排序、不打乱。顺序完全由你控制。把你最亲近的关系或最相关的链接放在前面。通过移动数组中的条目来重新排序，或在 CMS 的卡片列表编辑器中拖动行。

卡片数量没有硬性上限，但超过 20–30 条后，页面就会失去精选的感觉。一份简短、维护良好的列表比一份无所不包的目录更有价值。定期检查并清理失效链接。
