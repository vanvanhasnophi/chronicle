---
title: 欢迎来到 Chronicle
summary: Chronicle 是一个本地优先、以 Git 为底层的 Jamstack 博客平台。没有服务器，没有数据库——只有 Markdown、YAML 和 Git。它的前端是一个轻量核心，功能则以插件形式注册。
sourceHash: 06391b42
---

欢迎来到 **Chronicle**——这是本地优先、以 Git 为底层的 Jamstack 博客系统 Chronicle 的 4.0 版本。本文是你的起点：它说明了 Chronicle 是什么、四层架构如何运作，以及本博客中的示例文章如何同时充当它的文档。

## 核心理念

Chronicle 建立在三条原则之上：

1. **本地优先** —— 一切都以 Markdown 和 YAML 的形式存放在你的文件系统上。没有数据库，没有 API 服务器，也没有运行时服务。你的内容就是普通文件，你可以用已有的工具读取、比对差异并备份。
2. **无服务器** —— 博客由 Astro SSG 构建生成（`data/` → `dist/`），并在本地浏览器 CMS（即 Manager）中编辑。请求时没有任何服务在运行；输出是纯静态 HTML，可托管在任何地方。
3. **Git 就是 API** —— 没有需要调用的同步端点。`git commit` 保存改动，`git push` 部署改动，`git pull` 同步改动。身份验证就是你的 SSH 密钥；版本历史、分支和回滚都免费获得。

因为没有服务器，系统的三个部分各自只负责一件事：**构建** = Astro SSG（`data/` → `dist/`），**编辑** = 浏览器中的 Manager（直接读写 `data/`），**部署** = git push → CI/CD → CDN。

## 四层架构

Chronicle 的前端由**轻量核心 + 可插拔功能**构成。核心负责渲染文章和页面，对搜索、评论、合集、友链或幻灯片一无所知——这些是自行注册的*插件*。

```
┌──────────────────────────────────────────────────────────┐
│ Core (mainboard) — data contract + page skeleton         │
│ · Renders posts/pages; owns routing, layout, i18n        │
│ · Knows nothing about search/comments/collections/...    │
├──────────────────────────────────────────────────────────┤
│ Plugins — register via manifest                         │
│ · search / comments / reading-experience / friends       │
│   / collections / slides                                 │
│ · Each = pages + slots + data hooks + settings schema    │
├──────────────────────────────────────────────────────────┤
│ Theme — all styles live in the theme                     │
│ · tokens / global / critical CSS, component styles       │
├──────────────────────────────────────────────────────────┤
│ Manager — schema-driven CMS, adapts via template manifest│
└──────────────────────────────────────────────────────────┘
```

**本演示站点启用了搜索、评论、阅读体验、友链、合集、杂志和幻灯片**（AI 增强关闭），让你看到完整的功能集。在 `data/site.yml`（或 Manager 的插件页面）中关闭任意插件，它的页面、组件和样式就会从下一次构建中消失——其他一切不变。这正是这套架构的关键：核心保持小巧，每项功能都是可选的。

## `data/` —— 唯一事实来源

所有内容和配置都位于 `data/` 下。没有 `site/` 目录，没有转换步骤，也没有双源同步——`data/` 是唯一的事实来源，Manager 和构建过程都直接读取它。

两条规则让目录树保持可预测：

- **YAML 给人看，JSON 给程序用。** 配置和内容（`site.yml`、`profile.yml`、`friends.yml`、`collections.yml`、文章 frontmatter）都是 YAML——带注释、可手工编辑、git diff 干净。JSON 只留给程序写入的文件：`posts/index.json`（派生的文章索引）和 `comments/{id}.json`（静态评论）。
- **目录就是命名空间。** 没有晦涩的文件前缀。文件夹告诉你文件是什么：`posts/<id>/index.md` 是一篇文章，`background/` 存放站点背景。

关键文件如下：

```
data/
├── site.yml               # 站点配置（首页、外观、rss、analytics、post，
│                          #   以及每个已启用插件各一节）
├── profile.yml            # 作者资料
├── friends.yml            # 友链页面（friends 插件）
├── collections.yml        # 合集（collections 插件）
├── background/            # 站点背景媒体 + background.yml 图层栈
├── avatar/                # 作者头像
├── pages/                 # About 与自定义页面（pages 集合）
├── posts/
│   ├── index.json         # 文章索引（自动生成——切勿手动编辑）
│   └── <id>/index.md      # 每篇文章一个目录：frontmatter + Markdown 正文
└── comments/{id}.json     # 已批准的评论（Staticman 格式）
```

`site.yml` 是**按插件**分组的：先是核心部分（homepage/appearance/rss/analytics/post），然后是每个插件各一节，各自带有 `enabled` 开关和配置。禁用某个插件意味着它的配置节在构建时被忽略——该功能的组件和样式永远不会进入打包产物。

## 目录即数据源

Chronicle 对媒体资源遵循“放进去就能用”的模式：与其在 YAML 中保存图片路径，不如让规范目录*本身*成为数据。

- **`data/background/`** —— 站点背景媒体。图片和视频会自动发现；`background.yml` 保存图层栈（image / video / HTML，上层在前）以及 mode、position、blur。添加图层即可组合纹理、FX 和遮罩。
- **`data/avatar/`** —— 这里的任意图片就是作者头像。
- **`data/posts/<id>/`** —— 一篇文章就是一个以 id（通常是可读的 slug）命名的目录，其中包含 `index.md` 以及该文章专用的附件。

CMS 会把选中的图片复制到这些目录，构建时再将它们压缩为 WebP/AVIF。压缩属于 CI/CD 的职责，而不是编辑器的职责：`data/` 存放源质量的图片，构建流水线统一对它们进行优化。

## 示例文章就是文档

本博客附带了一些示例文章，它们同时充当使用文档。按顺序阅读，你就能覆盖整个系统：

| 文章 | 它教什么 |
| --- | --- |
| [快速上手](post://getting-started) | 安装与前置条件 |
| [站点配置](post://site-config) | `data/site.yml` —— 核心配置节 + 各插件配置节 |
| [个人资料配置](post://profile-config) | `data/profile.yml` —— 作者身份 |
| [友链管理](post://friend-config) | `data/friends.yml` —— 友情链接（friends 插件） |
| [合集指南](post://c8n-config) | `data/collections.yml` —— 系列与章节（collections 插件） |
| [评论配置](post://comments-config) | 静态 JSON 与 Waline 后端（comments 插件） |
| [Markdown 展示](post://markdown-showcase) | 完整的 Markdown 功能集 |
| [Chronicle 演示文稿](post://slides-demo) | 用 Markdown 编写幻灯片（slides 插件） |

从**快速上手**开始，通读各篇配置指南，然后探索 **Markdown 展示**和 **Chronicle 演示文稿**。

## 快速开始

1. **安装 CMS** —— 安装 Manager，在浏览器中启动它，然后打开你的仓库。它会扫描 `data/`，发现文章，并为每个 YAML 文件提供 schema 驱动的设置表单。
2. **写一篇文章** —— 点击“新建文章”，填写标题（目录 id 由标题派生），然后用 Markdown 写作。在 CMS 之外创建的文章会在启动时被自动发现。
3. **部署** —— 提交改动并推送。CI 会重新构建站点（`data/` → `dist/`），并把静态文件发布到你的 CDN。

如果你想从头开始，**Settings → System → Reset** 提供了三个级别——重置模板设置、CMS 配置，或完全清空 `data/`（一个 CLI 脚本也能完成同样的事）。

你在这个博客上看到的一切都只是磁盘上的文件。幕后没有任何魔法——打开 `data/`，整个站点就握在你手中。
