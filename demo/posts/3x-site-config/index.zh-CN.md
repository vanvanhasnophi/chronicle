---
title: 3.x 站点配置
lang: zh-CN
image: /branding/og-aurora.png
date: 2026-08-03
updatedAt: 2026-11-29
tags: guide, archive
author: Eightyfor
status: published
font: sans
---

## 3.x 站点配置

3.x 的站点配置在 `data/site.yml`。大多数顶级区块在 4.0 看起来仍然熟悉，但页面和插件已经拆分。

### 3.x 的键

- `homepage`：站点名、描述、首页卡片、页脚链接
- `appearance`：主题、强调色、字体
- `aboutPage`：关于页文案和链接
- `post`：文章元信息与阅读设置
- `comments`：评论后端和选项

### 4.0 的变化

- `aboutPage` 已移除；关于页变成 `data/pages/about/` 下的普通页面
- 评论移到 `comments` 插件区块
- 合集和友链变成插件自己的配置
- 所有独立页面都在 `data/pages/`

只有固定在 3.x 时才需要保留上面的键。4.0 请按 [站点配置](../../post/site-config/) 操作。
