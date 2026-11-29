---
title: 隐私
lang: zh-CN
type: article
visibility: visible
updatedAt: 2026-11-25
summary: Chronicle demo 如何处理你的数据。
---

这是一个演示用隐私页面。Chronicle 模板本身没有后端：静态站点在构建时读取
`data/` 里的 Markdown 和 YAML，然后只提供纯静态文件。评论、搜索和 CMS 都是
可选插件——如果不使用，可以在 `data/site.yml` 里关闭。

法律页面在设置 `status: published` 之前都是草稿；发布后会获得
`/<locale>/legal/<id>/` 路由、sitemap 条目和页脚链接。
