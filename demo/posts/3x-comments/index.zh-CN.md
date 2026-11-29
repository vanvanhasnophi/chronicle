---
title: 3.x 评论
lang: zh-CN
image: /branding/og-aurora.png
date: 2026-08-07
updatedAt: 2026-11-29
tags: guide, archive
author: Eightyfor
status: published
font: sans
---

## 3.x 评论

3.x 的评论配置在 `data/site.yml` 顶层：

```yaml
comments:
  enabled: true
  backend: waline
  walineServerUrl: https://comments.example.com
```

评论 island 只在文章页加载；后端可以是空（本地评论）或 Waline。

### 4.0 的变化

4.0 把配置移到 comments 插件下，保留相同的 Waline 后端选项。评论现在是插件 feature flag，而不是核心页面设置。见 [评论配置](../../post/comments-config/)。
