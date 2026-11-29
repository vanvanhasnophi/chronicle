---
title: 3.x Getting Started
lang: en
image: /branding/og-aurora.png
date: 2026-08-02
updatedAt: 2026-11-29
tags: guide, archive
author: Eightyfor
status: published
font: sans
---

## 3.x Getting Started

This is the archived 3.x setup guide. Chronicle 3.x was a Node-based Astro site with a Vue CMS and a `data/` directory; the 4.0 layout is close, but some paths and configuration keys changed.

### Install

```bash
npm install
npm run dev
```

3.x targeted Node 18 and 20. The CMS ran separately with `npm run dev:cms`; the site used port 4321 by default.

### Data layout

- Posts: `data/posts/<id>/index.md`
- About: `data/__about__/index.md`
- Site settings: `data/site.yml`
- Profile: `data/profile.yml`

The 4.0 migration moves the about page to `data/pages/about/` and adds a generic `data/pages/` tree.

### Before upgrading

Read the [4.0 manual](../../p/manual/) for the current setup. The 3.x commands and paths above are preserved only for readers still on the 3.x line.
