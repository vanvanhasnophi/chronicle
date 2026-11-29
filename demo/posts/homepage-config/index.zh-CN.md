---
title: 首页配置
lang: zh-CN
sourceHash: 0d180b7a
---

首页配置写在 `data/site.yml` 的 `homepage` 下。这篇只讲布局模式、卡片、最近更新和页脚链接；站点基本信息与订阅见 [站点配置](post://site-config)，颜色、字体和背景见 [外观配置](post://appearance-config)。

![Manager 中的首页设置](settings.png "Manager → Settings → Site")

## 布局模式

`homepageMode` 有三个可选值：

| 模式 | 效果 |
|---|---|
| `cover` | 全屏封面，显示站点名和简短介绍。 |
| `split` | 分栏首屏，一侧是站点名，另一侧是首页卡片。 |
| `cards` | 不要分栏首屏，直接从卡片开始。 |

`cover` 不显示卡片区，Manager 会禁用宽度和列设置。

`cardFlowMaxWidth` 限制整个卡片区（含页脚）的宽度，范围 480–2400 px。每列仍可在其中设置自己的宽度。

## 列与卡片

`cardColumns` 决定 4.0 首页的卡片布局，最多三列；每列有 `width` 和按顺序排列的 `cards`：

```yaml
homepage:
  cardFlowMaxWidth: 1400
  cardColumns:
    - width: 250
      cards:
        - type: intro
        - type: recent
    - width: 150
      cards:
        - type: author
        - type: taxonomy
        - type: activity
```

卡片类型：

- `intro` —— 站点名和描述。
- `recent` —— 最新文章。
- `author` —— `site` 个人资料（profile）的作者卡。
- `taxonomy` —— 标签和分类的快捷入口。
- `activity` —— 最近的 Git 动态。

卡片可以重复，但通常没必要，看起来也容易像误操作。设置 `cardColumns` 后，旧的 `cardVisibility` 和 `singleColumnHomepage` 就不再起作用。

## 最近更新

`recentUpdates` 控制动态卡片的内容：

```yaml
homepage:
  recentUpdates:
    staleDays: 30
    aggregateDays: 7
```

- `staleDays` —— 超过设定天数没有提交时，卡片显示“已有比较长的时间未更新”，不再列具体动态。
- `aggregateDays` —— 窗口内的提交会合并成一条更新列表。

## 页脚链接

页脚链接也写在 `homepage` 下：

```yaml
homepage:
  footer:
    links:
      - label: About
        target: page
        value: about
      - label: Privacy
        target: page
        value: privacy
      - label: GitHub
        target: external
        value: https://github.com/vanvanhasnophi/chronicle
        newTab: true
```

`target` 可以是 `external`、`page` 或 `post`：

- `external` —— `value` 必须以 `http(s)://` 或 `mailto:` 开头。
- `page` —— `value` 是页面 id，链接生成到 `/<locale>/p/<id>`。
- `post` —— `value` 是文章 id。

`links` 为空时，Chronicle 会回退到 RSS、About 和 Privacy（存在的话）。一旦自己加了链接，就只按这个列表生成：RSS 不会自动出现，需要就手动加。

## 渲染结果

![渲染后的首页](home.png "这些设置产生的首页")

这些设置只在构建时读取。运行 `npm run build` 重新构建；编辑期间可以让 `npm run dev` 一直开着。
