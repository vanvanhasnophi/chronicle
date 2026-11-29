---
title: 3.x 友链
lang: zh-CN
image: /branding/og-aurora.png
date: 2026-08-06
updatedAt: 2026-11-29
tags: guide, archive
author: Eightyfor
status: published
font: sans
---

## 3.x 友链

3.x 的友链页读取 `data/friends.yml`，每个条目渲染成一张卡片：名称、描述、头像和链接。

### 3.x 字段

- `name`：显示名称
- `description`：一句话介绍
- `avatar`：头像 URL
- `url`：友链站点

### 4.0 的变化

4.0 保留同一个数据文件，但页面移入 friends 插件并增加 CMS 编辑器。路由仍是 `/friends/`，数据结构不变。见 [友链管理](../../post/friend-config/)。
