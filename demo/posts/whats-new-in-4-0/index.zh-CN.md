---
title: Chronicle 4.0 有什么新变化
summary: Chronicle 4.0（Next Tale）带来版本化内容模型、文章译文、独立合集页面，以及更简单的新站创建方式。
aiTranslated: true
sourceHash: 5e9a5d1d
---

Chronicle 4.0 的代号是 **Next Tale**。它延续 3.x 的承诺——`data/` 里的 Markdown + YAML、Astro 渲染、本地优先的 CMS——同时让内容模型变得显式、可翻译，也更容易开始使用。

## 版本化的内容模型

`data/site.yml` 现在带有 `contentModel: 1`，这是一个独立于应用版本号的整数。构建会拒绝更新模型写入的数据，并在缺少标记时给出提示，因此不匹配会直接报错，而不是渲染出错误的结构。

文章仍放在 `data/posts/`，支持两种形态：

```text
data/posts/<id>/index.md   目录形态（附件放在同目录）
data/posts/<id>.md         单文件形态（无附件）
```

`npm run migrate:v4` 会升级 3.x 的数据目录：写入标记、把 `data/__about__/index.md` 移到 `data/pages/about/index.md`，并先写备份。加 `--dry-run` 可以先看计划；重复执行不会产生额外改动。

## 页面：关于与法律条款

`data/pages/<id>/index.md` 存放关于页与法律文档。法律页面渲染在 `/<locale>/legal/<id>/`，用 `effectiveDate` 显示生效日期；在 `status: published` 之前保持草稿（不生成路由、不进 sitemap）。页脚会自动链接已发布的法律页。

## 译文放在原文旁边

译文就是并列文件——目录文章用 `index.<lang>.md`，单文件文章用 `<id>.<lang>.md`。原文用 `lang:` 声明语言，译文可以覆盖 `title`、`summary`、`tags` 和 `image`。缺少译文时会回退原文并显示“暂无译文”提示；`hreflang` 只声明真正存在内容的语言。译文记录生成时的 `sourceHash`，原文正文变化后构建会标记译文过期。

这篇文章就有译文：切换语言，或对比 `/zh/post/whats-new-in-4-0/` 与 `/en/post/whats-new-in-4-0/`。中文文件标记了 `aiTranslated: true`，所以会显示 AI 翻译徽章。

## 合集拥有独立页面

合集仍是 `data/collections.yml` 里的编辑树，但归属改成多对多：一篇文章可以出现在多个合集里，每条归属保留分组路径。合集支持 `primary`、`completed` 和 `appendMode`（CMS 新文章插入 `end` / `start`）。

每个合集有自己的页面 `/<locale>/collection/<slug>/`，索引在 `/<locale>/collection/`；slug 来自 `slug:` 或名称的 slug 化结果。`collections` 插件现在只负责数据，新的 `magazine` 插件负责合集页面与导航——可以只关掉 UI 而保留数据，也可以两者都关。

## 标签与精选

`data/tags.yml` 为标签提供规范名、描述和别名，因此 `astrojs` 与 `Astro` 会在搜索、筛选和相关文章中合并。旧的 `featured` / `精选` 魔法标签被布尔值 `featured: true` 取代。

## CMS 新增

CMS 增加了 **Pages** 标签页（关于/法律内容）、合集编辑器的标志位、文章的多合集展示，以及带合集封面设置的 magazine 插件入口。内容索引升级到 `indexVersion: 2`，客户端可以看到每一条合集归属。

## 工具与性能

- `npm create chronicle-blog my-site` 可以生成带初始内容的独立站点。
- 资源管线生成 480 / 960 / 1440 px 的 WebP + AVIF 变体，页面输出 `srcset`/`sizes`；dev server 会按需生成变体。
- 构建默认仍是全量重建（见 `docs/builds.md`）；`--keep-astro-cache` 供迭代内容时使用。
- RSS 端点在功能对齐评估后保留自定义实现；`astro:assets` 仅用于主题自有图片（见 `docs/astro-ecosystem.md`）。

## 升级

1. 备份 `data/`（迁移本身也会备份）。
2. 运行 `npm run migrate:v4 -- --dry-run`，再运行 `npm run migrate:v4`。
3. 运行 `npm run check:astro` 与 `npm run build:astro`。
4. 在 CMS 里检查新的页面与译文文件。

已有文章的 URL 布局不变：相同的文章 URL、相同的 sitemap 条目、相同的 about 页面渲染——demo 迁移前后都是 41 页与 32 个 sitemap URL。
