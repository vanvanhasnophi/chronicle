---
title: 3.x Collections
lang: en
image: /branding/og-aurora.png
date: 2026-08-05
updatedAt: 2026-11-29
tags: guide, archive
author: Eightyfor
status: published
font: sans
---

## 3.x Collections

3.x grouped posts through the collections plugin. A collection listed its posts by id; the collection page rendered the tree, and the post sidebar showed the current collection.

### 3.x shape

- Collections were declared in `data/collections.yml`
- Nodes were a flat list of post ids or nested groups
- The collection route was `/collection/<slug>/`
- The post sidebar followed the collection order

### 4.0 change

4.0 keeps the collection model but adds `href` collections, localized names and descriptions, and a first-class collection builder in the CMS. New collections can live in `data/collections.yml` or be generated from the CMS.

For current behavior see [Collections Guide](../../post/c8n-config/).
