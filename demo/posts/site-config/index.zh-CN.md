---
title: 站点配置
aiTranslated: true
sourceHash: 20b0a6f0
---

`data/site.yml` 是你 Chronicle 站点的中央控制面板。每一项全局行为——从链接的颜色到存在哪些页面——都在这里声明。本指南逐节讲解，并说明这些设置如何与系统的其余部分相连。

## `site.yml` 的工作原理

该文件在构建时由 Astro SSG 读取。没有运行时服务器，也没有数据库——改一个值再重新构建即可。Manager CMS 为每个字段提供了表单界面，但你也可以直接编辑 YAML。

`site.yml` 是一棵**树**，而不是一串扁平的键。设置被归入若干顶层区块，每个区块负责站点的一个领域：

```
homepage      — 身份与首页布局（siteName、description、mode、cards、最近更新）
appearance    — 主题、强调色、字体、语言、性能模式
rss           — RSS 订阅开关
analytics     — 多后端流量分析（GA / Cloudflare / Umami / Plausible / Baidu）
post          — 文章页设置（页头元信息、TOC、合集导航、文末区块、评论）
```

接着是**每个插件一个区块**，各自带有自己的 `enabled` 开关和配置：

```
search             — 搜索建议、全局搜索、全文搜索
comments           — 评论总开关 + 后端（waline、attitude、图片上传）
reading-experience — 目录、文末区块
friends            — /friends 页面（数据在 friends.yml）
collections        — /collection 页面 + 合集导航
slides             — Marp 幻灯片渲染
```

禁用某个插件（`enabled: false`）意味着它的组件和样式根本不会进入构建——该功能就此消失，就像从未安装过一样。本演示站点启用了所有插件，方便你体验完整功能；不需要的可以关掉。

有两个值过去放在 `site.yml` 里——浅色/深色基础背景色——现在归属于 `data/background/background.yml`，与其他背景元数据放在一起。请参阅下文外观（Appearance）下的*基础颜色*一节。

Manager 在**设置**下镜像了这一结构：**模板**（首页 / 外观）、**文章页**（`post` 树），以及列出所有插件并提供各自启用/禁用开关的**插件**页面。编辑器级别的设置（窗口外观、Git 与预览、重置）位于**设置 → 系统**。

### 快速开始

```bash
# 1. 安装所有包（npm workspaces，在仓库根目录执行）
npm run init

# 2. 本地 CMS（在浏览器中打开）
npm run dev:cms

# 3. 博客前端（直接读取 data/）
npm run dev:astro   # 本地开发服务器
npm run build:astro # data/ → dist/
```

部署就是普通的 `git push` → CI/CD（GitHub Actions：压缩图片 → Astro SSG → 部署 Pages）。`data/` 是唯一的数据源——没有需要配置的运行时服务器。

## 首页（`homepage`）

| 字段 | 说明 | 数据类型 | 示例 |
| --- | --- | --- | --- |
| `siteName` | 设置全局 `<title>`。影响首页 hero、RSS 订阅源和版权行。 | string | `Eightyfor's Blog` |
| `siteDescription` | 用于 `<meta name="description">`。影响搜索结果和首页中显示的描述。 | string | `This is the Personal Blog of Eightyfor.` |
| `icpNumber` | 在中国大陆托管的站点所需的 ICP 备案号。显示在版权行中。不适用时留空。 | string | `京ICP备XXXX号` |
| `homepageMode` | 首页布局模式。 | `"split"` \| `"cover"` \| `"cards"` | `split` |
| `singleColumnHomepage` | 无论屏幕宽度如何，都强制文章流排成单一窄栏。 | boolean | `false` |
| `cardVisibility` | 显示/隐藏首页侧边栏卡片。 | object | `{ author: true, taxonomy: true, activity: true }` |
| `recentUpdates` | “最近更新”卡片的阈值。 | object | `{ aggregateDays: 7, staleDays: 30 }` |

### `siteName`

设置 `<title>` 标签、首页 hero 文案、RSS 订阅源标题和页脚版权行。请挑一个简短的名字——它到处都会出现。好的站点名是 3-6 个词。它不必与你的域名一致，只是一个人类可读的标签。

### `siteDescription`

会成为 `<meta name="description">` 和 Open Graph 摘要。搜索引擎和社交平台用它生成预览卡片。请控制在 160 个字符以内，写成一句真正的话，而不是关键词堆砌。如果留空，就不会输出 description meta 标签。

### `icpNumber`

仅适用于在中国大陆托管的站点。填写后会渲染在页脚版权行中。不需要 ICP 备案就留空——不会生成占位符或空元素。

### `homepageMode`

首页布局模式。默认为 `split`。

#### 卡片

信息卡片流，包含最新文章、作者信息等内容。

![卡片模式](image-2.png "卡片模式下的首页" =70%x)

#### 封面

全屏封面（可通过 HTML 自由编辑），用于展示站点标题等内容。

![封面模式](image-4.png "封面模式下的首页" =70%x)

#### 分栏（默认）

结合了另外两种模式的特点：首屏是带 hero 的封面，信息卡片从底部微微探出。向下滚动即可查看卡片。

![分栏模式](image-3.png "分栏模式下的首页，向下滚动可查看卡片" =70%x)

### `singleColumnHomepage`
> 仅在 `cards` 和 `split` 模式下生效

当设为 `true` 时，即使在宽屏上也会把信息流卡片压入一条狭窄的阅读栏。

![单栏](image-5.png "单栏模式下的分栏首页" =70%x)

![多栏](image-6.png "多栏模式下的分栏首页" =70%x)

### `cardVisibility`
> 仅在 `cards` 和 `split` 模式下生效

控制首页显示哪些侧边栏卡片。可用的键有 `author`（个人资料卡）、`taxonomy`（标签云和合集链接）和 `activity`（最近评论与互动）。将某个键设为 `false` 即可隐藏该卡片。省略的键默认可见。这只是外观层面的设置——底层数据不受影响。

### `recentUpdates`

驱动“最近更新”卡片。有两个阈值：

- **`aggregateDays`**（默认 `7`）：这么多天内的提交会被汇总进“最近更新”的内容列表。
- **`staleDays`**（默认 `30`）：如果最近一次提交早于这么多天，卡片会显示“已有一阵没有更新”的提示，而不显示更新内容。

## 外观（`appearance`）

| 字段 | 说明 | 数据类型 | 示例 |
| --- | --- | --- | --- |
| `theme` | 配色方案。`"follow"` 跟随访客操作系统的偏好。 | `"follow"` \| `"light"` \| `"dark"` | `follow` |
| `accent` | 十六进制强调色。用于链接、按钮、选中高亮和首页渐变。 | string（有效的 RGB #Hex 色值） | `#10b981` |
| `font` | 正文字体族。影响全站所有文本（文章内容除外）。 | `"sans"` \| `"serif"` \| `"mono"` | `sans` |
| `locale` | 导航、按钮、日期和搜索的默认界面语言。不会翻译文章内容。 | `"follow"` \| `"en"` \| `"zh"` | `follow` |
| `defaultPerformanceMode` | 默认视觉效果等级——控制背景模糊、发光和 GPU 合成效果。用户可通过站点页眉中的开关覆盖。 | `"auto"` \| `"full"` \| `"reduced"` | `auto` |

> **3.x 中已改名：** 过去扁平的 `frontendTheme`、`frontendAccent`、`frontendFont` 和 `frontendLocale` 键已不复存在。它们现在是 `appearance` 区块下的 `theme`、`accent`、`font` 和 `locale`。

### `theme`

选择配色方案。`"follow"`（默认）遵循访客操作系统级的浅色/深色偏好，避免主题闪烁带来的突兀感。`"light"` 和 `"dark"` 则无视系统设置，强制使用指定模式。

![深色模式首页](image-7.png "深色模式下的首页" =70%x)

### `accent`

一个十六进制颜色代码，用于给链接、按钮、文本选中和首页 hero 渐变着色。默认的翠绿色（`#10b981`）刻意保持了中性。请分别在浅色和深色模式下测试你的选择——在白底上很跳的颜色，在黑底上可能完全消失。必须包含 `#` 前缀。

### `font`

设置阅读字体。`"sans"` 干净现代——也是默认值。`"serif"` 带有文学、传统的质感。`"mono"` 适合技术或代码类站点。标题、代码块和界面框架使用单独的样式，不受此设置影响。

*这不会影响文章内的字体。*
你可以在 CMS 编辑器中或文章的 frontmatter 里为单篇文章配置字体。

![衬线字体下的文章页](image-10.png "衬线字体下的文章页，正文不受影响" =70%x)

### `locale`

控制导航标签、按钮文本、日期格式和搜索界面的默认界面语言。`"follow"` 会从浏览器的 `Accept-Language` 头中检测——这是面向多语言受众的最佳选择。这不会翻译文章内容；每篇文章的语言是固定的。

### `defaultPerformanceMode`

设置用户做出明确选择之前的默认视觉效果等级。它控制背景模糊、盒阴影、发光叠加等 CSS 效果以及其他 GPU 合成工作——**不是图片质量或压缩**（那些由 CI/CD 在构建时处理）。

- **`auto`（默认）：** 在运行时检测设备能力。CPU 核心少于 4 个、内存小于 4 GB，或启用了 `prefers-reduced-motion` → 表现为 `reduced`。否则 → `full`。95% 的情况下都是正确选择。
- **`full`：** 无条件启用所有视觉效果。在桌面和旗舰手机上效果最佳；在低端设备上可能让风扇狂转。
- **`reduced`：** 没有背景模糊、没有发光、没有昂贵的 CSS 滤镜。在老旧硬件上更轻更快。

用户的选择会保存到 `localStorage`，并跨会话保留。此设置只决定用户切换之前的起点。

### 基础颜色（`baseColorLight` / `baseColorDark`）

> **3.x 中已迁移：** 它们不再是 `site.yml` 里的 `frontendBackgroundColorLight` / `frontendBackgroundColorDark` 键，而是存放在 **`data/background/background.yml`** 中，与其他背景元数据（模式、位置、模糊、叠加层）放在一起。

它们覆盖所有页面内容背后的基础背景色，取代由主题推导出的默认值。每种主题各有自己的颜色：

- **浅色模式**（`baseColorLight`）：访客处于浅色模式时应用。
- **深色模式**（`baseColorDark`）：访客处于深色模式时应用。

你可以只设一个、两个都设，或都不设。颜色留空时，系统会回退到主题默认值——深色模式用深色背景，浅色模式用浅色背景。

这与背景*图片*不是一回事。颜色位于基础层，在任何背景图片和叠加层之下。如果你设置了背景图片，当图片有透明区域或尚未加载时，颜色就会透出来。如果你没有设置图片，颜色就是页面背景。

使用场景：

- 为偏阅读的博客添一层暖纸色：`baseColorLight: "#f5f0eb"`
- 深色模式开发者站点的深海军蓝：`baseColorDark: "#0d1117"`
- 不用动 CSS 就匹配你的品牌色板。

背景**图片和视频**会从 `data/background/` 目录自动发现——该目录就是数据源，YAML 中不存储 URL。`data/avatar/` 中的作者头像也是如此。在 CMS 中，你可以在**设置 → 模板 → 外观**的“背景”分组里管理所有这些内容。

## 搜索（`search`）

| 字段 | 说明 | 数据类型 | 示例 |
| --- | --- | --- | --- |
| `searchSuggestions` | 访客在搜索框中输入时，提示匹配的标签和标题。 | boolean | `true` |
| `globalSearch` | 让访客在任何页面用 Ctrl/Cmd+K 或 `/` 打开搜索浮层。 | boolean | `true` |
| `fullTextSearch` | 让查询匹配文章全文，而不只是标题和摘要。 | boolean | `true` |

### `searchSuggestions`

在访客输入时提示匹配的标签和文章标题，让他们更快找到内容，并在不知道确切措辞的情况下发现相关主题。停用它，就只剩一个没有任何提示的普通搜索框。默认开启。

### `globalSearch`

添加一个全站搜索浮层，访客可在任何页面用 Ctrl/Cmd+K 或 `/` 唤起，无需先跳到搜索页就能搜索。它返回的结果与专门的搜索页相同。如果你希望搜索只存在于自己的页面上，可以关掉它。默认开启。

![文章页中的全局搜索](image.png "文章页中的全局搜索" =70%x)

### `fullTextSearch`

让访客在文章正文内部搜索，而不只是标题、摘要和标签。构建时会从文章正文生成全文索引（`full_index.json`）。当某个词匹配到文章内的文本时，搜索结果中会显示并高亮那段文字，因此即使关键词没出现在标题里，一次查询也能找到那篇文章。默认开启。

## 评论总开关（`comments`）

评论插件区块。`enabled` 是插件总开关——当它为 `false` 时，评论区、态度按钮和整个评论功能都会从构建中消失。在此之内，`comments` 专门控制文章页上的评论区（也就是文章页评论分组引用的同一个标志）；当它为 `false` 时，无论每篇文章的评论后端是什么，都不会渲染评论区。

## 页面开关（`aboutPage`）

| 字段 | 说明 | 数据类型 | 示例 |
| --- | --- | --- | --- |
| `aboutPage` | 启用关于页面，内容取自 `data/__about__/index.md`。 | boolean | `true` |

### `aboutPage`

启用后，会用与博客文章相同的 Markdown 渲染管线，从 `data/__about__/index.md` 生成关于页面。如果你还没写关于页面，请保持关闭，以免出现一个空页面。

> **合集页和朋友页不再从 `site.yml` 开关。** 它们是插件：启用 `collections` / `friends` 区块（`enabled: true`），`/collection` / `/friends` 页面及其导航链接就会出现；禁用它们，这些路由返回 404，也不会出现导航链接。数据文件（`collections.yml`、`friends.yml`）仍可存在——只是不会被渲染。参见[合集指南](post://c8n-config)和[朋友管理](post://friend-config)。

## RSS（`rss`）

在 `/rss.xml` 生成 RSS 2.0 订阅源。RSS 阅读器、RSS 转邮件服务和播客目录都依赖它。需要在 `astro.config.mjs` 中有有效的 `site` URL 才能构建绝对地址的订阅源链接。

## 流量分析（`analytics`）

支持可插拔后端的流量分析。`enabled` 是总开关；`backend` 选择服务商，每个服务商都有自己的凭据字段。自定义事件只有 Google Analytics 会用到——其他后端自动追踪。

| 字段 | 说明 | 数据类型 | 示例 |
| --- | --- | --- | --- |
| `enabled` | 分析集成的总开关。 | boolean | `false` |
| `backend` | 分析服务商。 | `""` \| `"ga"` \| `"cloudflare"` \| `"umami"` \| `"plausible"` \| `"baidu"` | `""` |
| `gaMeasurementId` | Google Analytics 4 衡量 ID。 | string | `G-XXXXXXXXXX` |
| `cloudflareToken` | Cloudflare Web Analytics 令牌。 | string | — |
| `umamiServerUrl` | Umami 服务器 URL（自托管）。 | string | — |
| `umamiWebsiteId` | Umami 网站 ID。 | string | — |
| `plausibleServerUrl` | Plausible 服务器 URL（自托管）。 | string | — |
| `plausibleDomain` | Plausible 域名。 | string | — |
| `baiduId` | 百度分析 ID（`hm.js?` 之后的部分）。 | string | — |

> **3.x 中已改名：** 旧的扁平 `traffic` 开关已移除。分析现在是 `analytics` 区块，包含 `enabled` + `backend` + 各后端凭据，支持 Google Analytics、Cloudflare、Umami、Plausible 和 Baidu。

当 `enabled: false`（默认值）时，完全不会加载分析脚本。当 `enabled: true` 时，把 `backend` 设为其中一个服务商并填写它的字段——`ga` 填 `gaMeasurementId`，`cloudflare` 填 `cloudflareToken`，`umami` 填 `umamiServerUrl` + `umamiWebsiteId`，`plausible` 填 `plausibleServerUrl` + `plausibleDomain`，`baidu` 填 `baiduId`。脚本会注入每个页面，且不会阻塞渲染。

## 文章页（`post`）

单篇文章页面如何渲染的全部内容都在 `post` 区块下：

| 区块 | 用途 |
| --- | --- |
| `post.meta` | 页头元信息：更新日期、字数和阅读时间、AI 徽章、标签。 |
| `post.toc` | 目录：内联、悬浮、移动端控制。 |
| `post.collectionNav` | 文章页上的合集导航面板。 |
| `post.endOfArticle` | 相关文章、上一篇/下一篇导航、作者卡片、分享按钮。 |
| `post.comments` | 评论后端和评论选项。 |

### `post.meta`

控制文章的页头区域：

- **`metaUpdated`** — 文章被修改后显示“更新于”日期。
- **`metaStats`** — 显示字数和预计阅读时间。
- **`metaAiBadge`** — 为 AI 辅助的文章显示 AI 徽章。
- **`showTags`** — 显示文章的标签。

全部默认为 `true`。

### `post.toc`

控制目录：

- **`enabled`** — 目录总开关。
- **`inlineToc`** — 在文章顶部内联渲染目录。
- **`tocFloat`** — 在文章旁边渲染悬浮目录。
- **`tocFloatAlwaysExpanded`** — 让悬浮目录始终保持展开：没有背景/模糊，条目永不折叠成线，内容会预留右侧空间。会覆盖折叠开关。
- **`mobileTocControl`** — 在移动设备上显示目录控件。

### `post.collectionNav`

- **`enabled`** — 在文章页显示合集导航面板。
- **`alwaysCollapsed`** — 初始以折叠状态显示面板。

### `post.endOfArticle`

#### `relatedPosts`

显示一个“相关文章”区块，在构建时根据共享的标签和合集推导（3 篇）。

#### `prevNext` —— 上一篇 / 下一篇导航

切换文章末尾的上一篇/下一篇导航。两种模式和一个范围设置控制它的行为：

- **`prevNextMode`** — `"both"`（上一篇 + 下一篇）或 `"next-only"`（仅下一篇）。
- **`prevNextScope`** — `"global"`（所有文章，按日期排序）或 `"collection"`（同一合集内）。默认为 `collection`。
- **`prevNextOrder`** — `"desc"`（最新在前，默认）或 `"asc"`（最旧在前）。仅在范围为 `global` 时生效；合集顺序始终来自 `collections.yml`。

导航遵循四条规则：

1. 在 `next-only` 模式下，完全不会渲染“上一篇”占位。
2. 序列中的最后一篇文章仍会渲染“你已到达最后一篇”的占位，而不是直接消失。
3. 范围为 `collection` 时，不属于任何合集的文章不显示上一篇/下一篇导航。
4. 幻灯片文章被完全排除——既不会作为当前页面，也不会作为候选。

#### `authorCard`

在文章末尾显示作者卡片。根据作者卡片规则，**仅当**文章恰好只有一位作者，且该作者是站点自己的作者（文章 frontmatter 中的 `$site$` 占位符，或与 `profile.name` 匹配的名字）时才显示卡片。多作者文章永远不会显示该卡片。

#### `share` / `shareChannels`

切换分享按钮并选择渠道。`shareChannels` 是一个可排序列表——顺序即渲染顺序——可选 `twitter`、`weibo` 和 `linkedin`（默认：三者全部）。

### `post.comments`

评论后端及其选项：

| 字段 | 说明 | 数据类型 | 示例 |
| --- | --- | --- | --- |
| `backend` | 评论后端。`""` = 静态 JSON，`"waline"` = Waline 无头 API。 | `""` \| `"waline"` | `""` |
| `walineServerUrl` | Waline 服务器 URL。当 `backend` 为 `"waline"` 时必填。 | string | `https://waline.example.com` |
| `attitude` | 文章态度（喜欢 / 不喜欢），通过 Waline reaction API 渲染。后端不是 Waline 时隐藏。 | boolean | `true` |
| `showGeoAddress` | 显示由 IP 推导出的评论者位置（例如“中国 · 北京”）——绝不显示原始 IP。不可用时省略。 | boolean | `true` |
| `imageUploadEnabled` | 允许评论中带图片，图片上传到外部图床。关闭时：评论不能包含图片。 | boolean | `false` |
| `imageUploadEndpoint` | 图床上传 URL。期望收到 `POST` multipart 文件，并返回 JSON 中的 `url` 字段（lsky-pro 风格：`data.links.url`）。 | string | — |
| `imageUploadToken` | 图床令牌，以 `Authorization: Bearer <token>` 发送。 | string | — |

**3.x 中评论系统的工作方式：**

- **`backend: ""`（静态 JSON）：** 评论存储在 `data/comments/{id}.json` 中，以只读方式渲染。公开提交表单被禁用——没有任何互动。
- **`backend: "waline"`（无头）：** Chronicle 针对 Waline 无头 REST API 渲染自己的评论 UI——不加载第三方 Waline SDK。访客可以发表评论、表态（喜欢/不喜欢），如果配置了图床还可以附带图片。
- **审核：** 评论审核交给 Waline 管理后台 `<server>/ui`。本地 Manager CMS 不再有评论管理面板。
- **快照：** SSG 始终从 `data/comments/{id}.json` 渲染；在 Waline 模式下，当评论区滚动进入视野时，客户端会拉取实时评论并替换静态内容。

## 全局重置（设置 → 系统 → 重置）

**设置 → 系统 → 重置**页面提供三项独立操作，每项都有对应的 CLI（都支持 `--dry-run` 预览而不写入）：

| 操作 | 作用 | CLI |
| --- | --- | --- |
| **重置模板设置** | 将 `data/site.yml`、`profile.yml`、`friends.yml`、`collections.yml` 和 `background/background.yml` 重置为 schema 默认值——手写注释和未改动的键会被保留。 | `node scripts/reset-site.mjs` |
| **重置 CMS 配置** | 将编辑器工作区配置（`.chronicle/workspace.json`）重置为系统设置的默认值。 | `node scripts/reset-cms.mjs` |
| **清空 data/** | 删除所有内容：文章（包括 `index.json`）、评论、待审核评论、媒体、头像和背景图片、品牌设置以及关于页面。目录结构和 YAML 数据文件会保留。 | `node scripts/reset-data.mjs` |

运行 **`node scripts/init-clean.mjs`** 会按顺序执行这三项，让站点回到全新的、schema 默认的状态。

## 设置之间的关联

`site.yml` 配置站点*如何*渲染；内容本身位于 `data/` 下的其他文件：

- **`profile.yml`** — 作者资料（showProfileCard、name、bio、location、links）。文章 frontmatter 中的 `$site$` 占位符指向站点自己的作者。
- **`friends.yml`** — 朋友页卡片和全局样式。
- **`collections.yml`** — 合集定义；`nodes` 树可以嵌套分组。
- **`background/background.yml`** — 背景元数据，包括 `baseColorLight` / `baseColorDark`。
- **`posts/<id>/index.md`** — 每篇文章（frontmatter + Markdown 正文）；**`posts/index.json`** — 程序生成的文章索引。

从站点配置开始。先把标题、描述和外观调好。然后再去处理 profile、friends 和 collections——每一项都建立在你这里所做的设置之上。

## 4.0 新增内容

- `contentModel: 1` 固定数据布局；构建会拒绝更新版本的数据模型。
- `magazine:` 控制合集 UI（默认启用，`covers` 控制合集索引页上的封面图片）。
- `tags.yml`（单独的文件）添加标签描述和别名。
- `ai-enhance.enabled` 开启 AI 摘要/翻译徽章 UI。

CMS 使用 YAML Document API 写入此文件，因此手写注释和它未编辑的键在保存后仍会保留。
