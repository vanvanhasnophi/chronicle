---
title: 个人资料配置
lang: zh-CN
sourceHash: 5b44c2e7
---

`data/profile.yml` 保存站点的身份信息。4.0 支持**多个 profile**，不只是一个作者：`site` profile 用来生成站点作者卡，友链卡片也可以引用项目或访客 profile。

![Manager 中的 Profiles](profiles.png "Manager → Settings → Profiles")

## 文件结构

```yaml
profiles:
  site:
    kind: person
    name: Eightyfor
    bio: Writing about local-first publishing.
    loc: Shanghai
    link: https://example.com
    accounts:
      - platform: GitHub
        handle: eightyfor
        url: https://github.com/eightyfor
    avatar: ''
```

旧的单 profile 写法仍然能用：

```yaml
kind: person
name: Eightyfor
bio: Writing about local-first publishing.
```

Chronicle 会把它统一成 `profiles.site`，所以模板和插件拿到的结构是一样的。

## 字段

| 字段 | 类型 | 说明 |
|---|---|---|
| `kind` | `person` \| `project` | profile 选择器和卡片会用到。 |
| `name` | string | 必填。 |
| `avatar` | 图片 URL/路径 | 留空则自动找头像。 |
| `bio` | string | 作者卡使用，也是友链简介的兜底。 |
| `loc` | string | 可选的位置。旧数据可能写 `location`，会被统一。 |
| `link` | URL | 个人资料的主页链接。 |
| `accounts` | array | `platform`、`handle`、`url` 条目。 |
| `attributes` | object | 留给模板的自由扩展字段。 |
| `i18n` | object | 按语言覆盖的字段。 |

## 自动找头像

`avatar` 为空时，Chronicle 会按顺序找：

```text
data/avatar/<profile-id>.<ext>
data/avatar/<profile-id>/<第一张图片>
```

取第一个匹配到的。对 `site` profile 来说，就是 `data/avatar/site.jpg` 或 `data/avatar/site/…`；旧的 `data/avatar/meow.jpg` 只要 id 对得上也会用到。不想用自动发现，就显式设置 `avatar`。

## 哪些地方会用到 profile

- **文章末尾作者卡**（reading-experience 插件开启时）使用 `site` profile。
- **文章署名**支持 `$site$`，会解析成 `site` profile 的 `name`。
- **友链卡片**按 id 引用 profile，名字、头像、简介和链接都从 profile 来。
- **About 页面**是独立页面，位于 `data/pages/about/`，**不会**自动渲染 profile 卡片。

## About 是页面，不是 profile

About 页面在：

```text
data/pages/about/index.md
```

渲染在 `/<locale>/p/about/`，和其他静态页一样编辑。标题、摘要和正文都来自 Markdown frontmatter，不来自 `profile.yml`。旧的 `showProfileCard` / `aboutPage` 设置已经移除；页面需要作者卡的话，可以直接在 Markdown 里放一个，或者单独做一个页面区块。

![About 页面](about.png "作为普通静态页的 About 页面")

## 编辑个人资料

在 Manager 的 **Settings → Profiles** 里编辑，或直接改 `data/profile.yml`。Manager 支持增删 profile、选择头像、账号链接和按语言的展示信息。

主作者保留 `site` id；其他 id 可以自己取，但要保持稳定，因为友链卡片和文章署名会引用它们。
