---
title: 3.x Site Configuration
lang: en
image: /branding/og-aurora.png
date: 2026-08-03
updatedAt: 2026-11-29
tags: guide, archive
author: Eightyfor
status: published
font: sans
---

## 3.x Site Configuration

The 3.x site was configured through `data/site.yml`. Most top-level sections still look familiar in 4.0, but the page and plugin split changed.

### 3.x keys

- `homepage`: site name, description, homepage cards, footer links
- `appearance`: theme, accent, font
- `aboutPage`: about-page copy and links
- `post`: post metadata and reading settings
- `comments`: comment backend and options

### What changed in 4.0

- `aboutPage` is gone; about is a normal page in `data/pages/about/`
- comments moved under the `comments` plugin block
- collections and friends became plugin-owned configuration
- all standalone pages live under `data/pages/`

Keep the 3.x keys only if you are pinned to 3.x. For 4.0, follow [Site Configuration](../../post/site-config/).
