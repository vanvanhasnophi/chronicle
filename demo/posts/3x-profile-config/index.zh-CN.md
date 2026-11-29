---
title: 3.x 个人资料配置
lang: zh-CN
image: /branding/og-aurora.png
date: 2026-08-04
updatedAt: 2026-11-29
tags: guide, archive
author: Eightyfor
status: published
font: sans
---

## 3.x 个人资料配置

3.x 的作者资料在 `data/profile.yml`：名字、简介、位置、链接和头像。

### 资料字段

```yaml
name: Eightyfor
bio: Author of the site.
location: GitHub
links:
  - label: GitHub
    url: https://github.com/vanvanhasnophi/chronicle
```

头像从 `data/avatar/` 自动发现。关于页是单独的 `data/__about__/index.md`，有自己的布局。

### 4.0 的变化

4.0 的关于内容变成 `data/pages/about/index.md` 普通页面，翻译文件放在旁边。资料文件仍用于作者卡和 SEO；见 [个人资料配置](../../post/profile-config/)。
