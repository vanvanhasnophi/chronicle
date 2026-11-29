---
title: 3.x Friends
lang: en
image: /branding/og-aurora.png
date: 2026-08-06
updatedAt: 2026-11-29
tags: guide, archive
author: Eightyfor
status: published
font: sans
---

## 3.x Friends

The 3.x friends page read `data/friends.yml` and rendered each entry as a card with name, description, avatar and URL.

### 3.x fields

- `name`: display name
- `description`: one-line introduction
- `avatar`: image URL
- `url`: friend site

### 4.0 change

4.0 keeps the same data file but moves the page into the friends plugin and adds a CMS editor. The route is still `/friends/`; the data shape is unchanged. See [Friends Management](../../post/friend-config/).
