---
title: 3.x Comments
lang: en
image: /branding/og-aurora.png
date: 2026-08-07
updatedAt: 2026-11-29
tags: guide, archive
author: Eightyfor
status: published
font: sans
---

## 3.x Comments

In 3.x comments were configured at the top level of `data/site.yml`:

```yaml
comments:
  enabled: true
  backend: waline
  walineServerUrl: https://comments.example.com
```

The comment island loaded on post pages only; the backend could be empty (local comments) or Waline.

### 4.0 change

4.0 moved the settings under the comments plugin and keeps the same Waline backend option. The comment block is now a plugin feature flag rather than a core page setting. See [Comments Configuration](../../post/comments-config/).
