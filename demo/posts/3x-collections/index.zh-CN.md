---
title: 3.x 合集
lang: zh-CN
image: /branding/og-aurora.png
date: 2026-08-05
updatedAt: 2026-11-29
tags: guide, archive
author: Eightyfor
status: published
font: sans
---

## 3.x 合集

3.x 通过 collections 插件把文章分组。合集按文章 id 列出节点，合集页渲染树，文章侧栏显示当前合集。

### 3.x 的形态

- 合集在 `data/collections.yml` 声明
- 节点是文章 id 的平铺列表或嵌套 group
- 合集路由是 `/collection/<slug>/`
- 文章侧栏跟随合集顺序

### 4.0 的变化

4.0 保留合集模型，但增加了 `href` 合集、本地化名称/描述，以及 CMS 里的合集构建器。新合集可以写在 `data/collections.yml`，也可以由 CMS 生成。

当前行为见 [合集指南](../../post/c8n-config/)。
