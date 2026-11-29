---
title: 3.x 快速开始
lang: zh-CN
image: /branding/og-aurora.png
date: 2026-08-02
updatedAt: 2026-11-29
tags: guide, archive
author: Eightyfor
status: published
font: sans
---

## 3.x 快速开始

这是 3.x 的归档安装指南。3.x 是 Node + Astro + Vue CMS + `data/` 目录的结构；4.0 的整体布局接近，但部分路径和配置键已经变化。

### 安装

```bash
npm install
npm run dev
```

3.x 面向 Node 18/20。CMS 单独用 `npm run dev:cms` 启动；站点默认端口 4321。

### 数据布局

- 文章：`data/posts/<id>/index.md`
- 关于：`data/__about__/index.md`
- 站点设置：`data/site.yml`
- 个人资料：`data/profile.yml`

4.0 迁移会把关于页移到 `data/pages/about/`，并引入通用的 `data/pages/` 树。

### 升级前

当前设置请看 [4.0 手册](../../p/manual/)。上面的命令和路径只为仍在使用 3.x 的读者保留。
