---
title: 友链配置
lang: zh-CN
---

友链页由 friends 插件提供，地址是 `/<locale>/friends/`。4.0 的卡片不再重复存名字、头像和简介，而是指向一个 **profile**，这些信息都从 profile 取。

![友链页](friends.png "由 friends 插件渲染的友链页")

## 数据位置

```text
data/
  profile.yml                       profiles（作者卡和友链共用）
  plugins/friends/config.yml        enabled + globalStyle
  plugins/friends/content.yml       cards
```

旧站点仍可保留 `data/friends.yml` 或 `data/site.yml` 里的 `friends:` 区块，Chronicle 会做兼容读取。Manager 写的是 4.0 插件文件。运行 `npm run migrate:plugins` 可以把旧数据移过去。

配置文件负责行为：

```yaml
# data/plugins/friends/config.yml
enabled: true
globalStyle: left-sm
```

`globalStyle` 有三种：

| 样式 | 效果 |
|---|---|
| `left-sm` | 左侧小头像，卡片紧凑，每行能放更多。 |
| `left-lg` | 左侧大头像，每行少一些。 |
| `top-lg` | 大图在上，适合重点展示。 |

>[!NOTE]
> `friendsGlobalStyle` 已废弃但是仍可以使用。请使用 `globalStyle`。

![友链页不同 globalStyle 效果](image.png "不同 globalStyle 下友链页的显示效果" =x600)

## 卡片

卡片写在 `data/plugins/friends/content.yml`：

```yaml
cards:
  - profile: astro
    intro: The web framework behind Chronicle's static site generation.
    featured: true
    visible: true
  - profile: markdown
    intro: The plain-text syntax that powers every post.
```

| 字段 | 作用 |
|---|---|
| `profile` | `data/profile.yml` 里的 profile id，名字、头像、简介和链接都从这里来。 |
| `intro` | 可选的简介覆盖值；留空就用 profile 的 bio。 |
| `featured` | 置顶，拖拽排序也不会改变它的位置。 |
| `visible` | 设为 `false` 就不显示，但内容还在。 |
| `storyPostId` | 可选，关联一篇文章。 |

旧的 `name`、`avatar`、`link` 仍作为高级字段保留，供旧数据使用；新卡片应该用 `profile`。

## 身份信息都在 profile 里

`data/profile.yml` 可以保存多个 profile：

```yaml
profiles:
  astro:
    kind: project
    name: Astro
    avatar: https://astro.build/favicon.svg
    bio: Chronicle 静态站点生成背后的 Web 框架。
    link: https://astro.build
  markdown:
    kind: project
    name: Markdown
    bio: 驱动每篇文章的纯文本语法。
    link: https://commonmark.org
```

旧的单 profile 写法（顶层 `name`、`bio`、`avatar`）仍会当成 `site` profile 读取。卡片也可以直接引用 `site`。

Profile 在 Manager 的 **Settings → Profiles** 里编辑；友链卡片在 **Settings → Plugins → Friends** 里编辑。

## 顺序与可见性

`content.yml` 里的卡片顺序就是页面上的顺序。`featured: true` 会置顶；`visible: false` 只是不显示，内容不会丢。Manager 的拖拽会写回同一个数组顺序。

友链页是普通插件页：在 `config.yml` 里设 `enabled: false` 就能从构建中移除，不用删卡片。
