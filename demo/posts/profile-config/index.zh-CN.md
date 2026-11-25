---
title: 个人资料配置
aiTranslated: true
sourceHash: d7f4be53
---

`data/profile.yml` 定义站点归谁所有，以及你在读者面前以什么样子出现。它驱动 About 页面和侧边栏里的个人资料卡片，提供 `$site$` 占位符展开后得到的站点作者名，并决定文章末尾何时显示作者卡片。这个文件很小——一个名字、一段简介、一个可选的位置，再加上几个链接——但正是它让一个站点显得有人住过，而不是千篇一律。

## 个人资料的用途

你的个人资料会供给三个地方：

1. **About 页面个人资料卡片** —— 头像、名字、简介、位置和链接，渲染在 About 页面 Markdown 正文之上。由 `showProfileCard` 控制。
2. **侧边栏作者卡片** —— 同一份个人资料数据渲染成一张紧凑的侧边栏卡片。同样由 `showProfileCard` 开关控制。
3. **文章作者身份** —— `name` 就是站点作者。在文章 frontmatter 中，占位符 `$site$` 表示“站点所有者”，并展开为 `profile.name`；它还决定文章末尾的作者卡片是否显示。

About 页面和个人资料是两件彼此独立的事：个人资料卡片由 `data/profile.yml` 驱动，而 About 页面的正文是写在 `data/__about__/index.md` 里的 Markdown，通过与博客文章相同的管线渲染。

## About 页面

About 页面有三个关键组成部分：页面开关、Markdown 正文和个人资料卡片。

### `aboutPage` —— 启用页面

`/about` 路由到底存不存在，由 `data/site.yml` 中顶层的 `aboutPage` 开关控制：

```yaml
# data/site.yml
aboutPage: true
```

CMS 中的 About & Profile 设置面板会把这个开关呈现得像是属于个人资料表单的一部分——它其实是在个人资料 schema 里用一个 `x-site-flag` 标记定义的，该标记会把它的值镜像到 `site.yml` 顶层的 `aboutPage` 键。在 CMS 里切换它，实际改动的文件是 `site.yml`；页面被禁用时，About 页面及其个人资料卡片都不会渲染。

### 页面正文 —— `data/__about__/index.md`

About 页面的正文是一个普通的 Markdown 文件：`data/__about__/index.md`。它走与博客文章相同的管线——标题、图片、代码块和内联 HTML 都能用。没有任何 YAML 字段存储这份内容；磁盘上的这个文件就是内容本身。

### `showProfileCard` —— 正文上方的卡片

为 `true` 时，个人资料卡片（头像 + 名字 + 简介 + 位置 + 链接）渲染在 About 页面顶部、Markdown 正文之上。设为 `false` 则只显示 Markdown 内容。这个开关位于 `data/profile.yml`，同时也控制侧边栏作者卡片。

![显示个人资料卡片的 About 页面](image.png "带个人资料卡片和 Markdown 正文的 About 页面" =70%x)

## 个人资料字段

| 字段 | 说明 | 类型 | 示例 |
| --- | --- | --- | --- |
| `name` | 站点作者的显示名称。必填；最多 60 个字符。 | string | `Eightyfor` |
| `bio` | 名字下方的一句简短标语。最多 300 个字符。 | string | `Full-stack developer writing about Rust and compilers.` |
| `location` | 带定位图标的自由文本位置。最多 100 个字符；在 CMS 中收在高级开关之后。 | string | `Beijing, China` |
| `links` | 社交链接，形如 `{label, url}` 的条目，按顺序渲染。 | array | 见下文 |

### `name`

你的显示名称，也是站点作者身份。它就是 `$site$` 展开后的值，也正是它让你在作者卡片层面成为“站点所有者”。真名、昵称或笔名都可以。如果它为空，而文章也没有声明作者，界面就会回退到本地化的“匿名”标签。

### `bio`

渲染在个人资料卡片上、你名字下方的一两句话。要当作标语来写，而不是简历：“Full-stack developer writing about Rust and compilers”比一整段话更好读。

### `location`

以一个小定位图标显示的任意文本。一个城市、一个国家、“互联网”，或者干脆什么都不填——它是开启话题的引子，不是地理追踪。没有地图，没有坐标，只有文本。

### `links`

由 `{label, url}` 对象组成的数组，按数组顺序在个人资料卡片上渲染成胶囊形的按钮。标签是纯文本（最多 30 个字符）；URL 必须是包含协议的完整 URI（`https://`）。

```yaml
links:
  - label: GitHub
    url: https://github.com/your-handle
  - label: Mastodon
    url: https://mastodon.social/@your-handle
  - label: Homepage
    url: https://yoursite.com
```

## 头像 —— 从 `data/avatar/` 自动发现

YAML 里不存头像 URL。头像是自动发现的：`data/avatar/` 里的第一张图片就是头像。把图片文件丢进该目录就行——不需要配置字段指向它，目录本身就是数据源。

个人资料 schema 里仍然声明了一个带图片选择器组件的 `avatar` 字段，好让 CMS 的设置表单能提供选择界面。它被标记为 `x-persist: false`，因此保存表单永远不会把头像值写进 `data/profile.yml`——CMS 会把选中的图片复制到 `data/avatar/`，磁盘上的文件就成了数据。要换头像就替换该文件；如果目录为空，就不渲染头像，卡片布局会自动调整。

## 作者身份 —— `$site$` 与文章末尾的作者卡片

文章 frontmatter 接受 `author` 字段，可以是单个值，也可以用逗号分隔（`author: Alice, Bob`，与 `tags` 的约定相同）。特殊占位符 `$site$` 表示“站点所有者”：

```yaml
author: $site$
```

读取时，`$site$` 展开为 `profile.name`，随后作者列表会忽略大小写去重，同时保持原有顺序。所以当个人资料名为 `Eightyfor` 时，`author: $site$, Eightyfor` 会合并成单个作者 `Eightyfor`。

文章末尾的作者卡片遵循一条规则：

- 卡片**仅在文章恰好只有一个作者、且该作者是站点所有者时**显示——写成 `$site$` 或与 `profile.name` 匹配都算。
- 多作者的文章从不显示该卡片。
- 没有作者的文章会回退到本地化的“匿名”标签，并且不显示卡片。

因此，对于客座文章，把客座作者的名字写进 `author`：个人资料仍会把你作为站点所有者链接回去，但文章不再附带作者卡片。

## 实用建议

发布之前先把个人资料填好——一个没有作者身份的站点会让人觉得被遗弃了。你不需要每一个社交链接；一个 GitHub 主页再加另一个平台，就足以表明你是真实存在、能联系到的。

配置一次，处处渲染：About 页面卡片、侧边栏卡片和文章末尾的作者卡片都取自同一份 `profile.yml` 数据，只是布局不同。
