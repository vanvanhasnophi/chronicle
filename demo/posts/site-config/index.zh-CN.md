---
title: 站点配置
lang: zh-CN
sourceHash: 00fb2873
---

`data/site.yml` 管的是 Chronicle 4.0 的**核心配置**。4.0 不再把所有东西都堆在一个文件里：插件有自己的配置和内容，背景也单独存放。下面按实际文件位置讲清楚每项配置放在哪、彼此怎么配合。

![渲染后的站点](site-home.png "这些设置配置出的站点")

## 4.0 的配置结构

```text
data/
  site.yml                     站点基本信息、首页、外观、RSS、统计
  background/background.yml    背景媒体和图层栈
  plugins/
    <plugin-id>/config.yml     插件开关 + 行为设置
    <plugin-id>/content.yml    插件内容（友链、合集）
  posts/index.json             构建生成——不要手改
```

先记住三点：

1. **核心配置在 `data/site.yml`。** 站点名、首页布局、外观、RSS、统计和文章页头都在这里。
2. **插件行为在 `data/plugins/<id>/config.yml`。** 在 Manager 里保存插件设置，写的就是这个文件。
3. **友链和合集的数据在 `content.yml`。** 它们的 `config.yml` 只放开关和布局行为。

旧站点可能还在 `site.yml` 里保留 `friends:`、`collections:`、`comments:` 或 `reading-experience:`，或者根目录还有 `friends.yml` / `collections.yml`。Chronicle 会读这些旧位置做兼容，所以迁移到一半也能正常构建。准备好后运行 `npm run migrate:plugins`，把数据移到 `data/plugins/`。

`contentModel: 1` 固定数据布局。除非迁移明确要求，不要改它。

## 站点基本信息

`homepage` 先定义站点身份，这些值会用在页头、页脚、RSS 和元信息里：

```yaml
homepage:
  siteName: Chronicle
  siteDescription: Chronicle — a local-first, git-backed Jamstack blog.
  icpNumber: ''
```

- `siteName` 必填。
- `siteDescription` 是首页和订阅源的默认描述。
- `icpNumber` 是中国大陆 ICP 备案号，可选；留空就不显示。

## 首页与外观

首页布局、页脚链接放在 [首页配置](post://homepage-config)；配色方案、字体、底色、品牌图标和背景图层放在 [外观配置](post://appearance-config)。

这些配置仍在同一个数据根里：首页和外观在 `data/site.yml`，背景在 `data/background/background.yml`。这篇只讲核心文件剩下的部分。

## 语言包与配色锁定

> **适用于 4.1.0 及以上版本。**

语言包和配色锁定都由外观页管理，值保存在 `data/site.yml`：

```yaml
language:
  singleLang: true
  enabled:
    - zh-CN
    - en
appearance:
  lockColorScheme: false
```

- `language.singleLang`（默认 `true`）只在部署根目录构建第一个启用的语言：没有语言前缀、没有语言路由，也没有语言菜单。设为 `false` 后为每个启用的语言包构建一套带语言前缀的路由树。
- `language.enabled` 是有序的启用语言包列表，**第一项是默认语言**。外观页的语言管理可在两栏之间拖动语言包，或使用箭头移动；已启用列表可拖动排序。
- **配色锁定** 使用 `appearance.lockColorScheme`：为 true 时读者固定在 `appearance.colorScheme`，切换入口隐藏；锁定为浅色或深色时，构建会移除未启用的配色 CSS。`follow` 保留两套样式，由系统决定。
- 可用语言包列在 `packages/template-astro/src/locales/registry/builtin.json`（内置）与 `registry/installed.json`（已安装）；每个语言包由一份 `src/locales/<code>.json` 词典组成。可在插件页从 npm 安装，或运行 `npx chronicle-gen language add <package>`，然后在外观页启用。

语言管理在 4.1 中仍放在外观页，计划在下个大版本拆成独立页面。从 4.1.0 起，`appearance.locale` 不再使用；`appearance.theme` 改名为 `appearance.colorScheme`（旧键仍作为兼容回退读取）。见[外观配置](post://appearance-config)。

## RSS 与统计

```yaml
rss: true

analytics:
  enabled: false
  backend: ''
```

`rss` 控制 `/rss.xml` 和页脚里的订阅链接。`analytics.enabled` 是总开关；`backend` 可选：

- `ga` —— Google Analytics（gtag）
- `cloudflare` —— Cloudflare Web Analytics
- `umami` —— 自托管 Umami
- `plausible` —— 自托管 Plausible
- `baidu` —— 百度统计

只有当前后端对应的字段会生效。想保持纯静态、不加载任何第三方脚本，就保持 `enabled: false`、`backend: ''`。

## 文章页头与阅读体验

文章页头仍然属于核心配置：

```yaml
post:
  meta:
    metaUpdated: true
    metaStats: true
    metaAiBadge: true
    showTags: true
```

这几项分别控制更新日期、字数/阅读时间、AI 标记和标签。

正文之后的部分——目录、相关文章、上一篇/下一篇、作者卡、分享按钮、浮动目录——归 `reading-experience` 插件管，配置在 `data/plugins/reading-experience/config.yml`。在 **Settings → Plugins → Reading Experience** 里改，或直接编辑文件。除非你还在用旧布局，否则不要在 `site.yml` 里找 `toc` 或 `endOfArticle`。

## 插件

插件配置和 `site.yml` 是分开的。Manager 会写这些文件：

| 插件 | 配置 | 内容 |
|---|---|---|
| `search` | `data/plugins/search/config.yml` | — |
| `comments` | `data/plugins/comments/config.yml` | 评论在 `data/comments/<post>.json` |
| `reading-experience` | `data/plugins/reading-experience/config.yml` | — |
| `friends` | `data/plugins/friends/config.yml` | `data/plugins/friends/content.yml` |
| `collections` | `data/plugins/collections/config.yml` | `data/plugins/collections/content.yml` |
| `slides` | `data/plugins/slides/config.yml` | — |
| `magazine` | `data/plugins/magazine/config.yml` | — |
| `ai-enhance` | `data/plugins/ai-enhance/config.yml` | — |

每个插件的 `config.yml` 顶层都有 `enabled: true|false`。要停用插件就改这里，不要删页面；站点和 Manager 都会遵守这个开关。

字段以插件 schema 为准。Manager 渲染表单时读的是 `packages/template-astro/src/plugins/<id>/schema.json`，所以一个设置只有出现在那里（或 `packages/template-astro/schemas/` 的核心 schema）才算有效。

## 编辑方式

两种方式都行：

- **Manager** —— 运行 `npm run dev:cms`，进 Settings → Site / Appearance / Plugins。表单写同样的 YAML，并保留没改过的键。
- **直接编辑** —— 改 `data/site.yml`、`data/background/background.yml` 或插件配置，然后运行 `npm run dev` 或 `npm run build`。

改完跑一遍：

```bash
npm run check:astro
npm run build
```

`data/posts/index.json` 由构建和 CMS 生成，不要手改；每次都会根据 frontmatter 和合集重写。

## 从 3.x 迁移

3.x 把 `aboutPage`、评论、合集、友链和阅读设置都塞在 `site.yml` 里。4.0 把 About 移到 `data/pages/about/`，插件行为移到 `data/plugins/<id>/config.yml`，内容移到 `content.yml`。

```bash
npm run migrate:v4 -- --dry-run
npm run migrate:v4
npm run migrate:plugins
```

先跑 dry run，保留自动备份，再手工调整。过渡期旧键仍然会读，但新配置应该写进 4.0 的位置。
