---
title: 快速开始
aiTranslated: true
sourceHash: 05c2f797
---

欢迎使用 Chronicle —— 一套本地优先、以 Git 为后端的 Jamstack 博客系统。没有运行时服务器，没有 API，也没有数据库：内容以 YAML + Markdown 的形式存放在你的文件系统上，部署流程就是 `git push` → CI → CDN。

## 前置要求

- Node.js 22+
- Git
- 一个 GitHub 账号（用于部署）

## 安装

Chronicle 是一个 monorepo（npm workspaces）。在仓库根目录执行一条命令即可安装所有包：

```bash
npm run init
```

### CMS（浏览器端）

```bash
npm run dev:cms        # 在仓库根目录执行 —— 等价于 cd packages/manager && npm run dev
```

这会在浏览器中启动 CMS，地址是 **http://localhost:5173**。没有登录或身份验证：本机被视为可信，Manager 直接通过文件系统读写 `data/`。Git 操作（提交/推送）和本地构建都在应用内完成。

![首页](image.png "深色模式下的 CMS 首页" =70%x)

### 模板开发

```bash
npm run dev:astro      # 在仓库根目录执行 —— 博客模板位于 http://localhost:4321
npm run build:astro    # SSG 构建 → packages/template-astro/dist/
```

Astro 开发服务器会从 `data/` 渲染博客，并在你开发模板时实时重载。`npm run build:astro` 会从 `data/` 生成静态站点 → `dist/`。之后若要释放开发端口（5173 / 4321），运行 `npm run stop`。

## 撰写第一篇博文

1. 在 CMS 首页点击 **Editor**，或前往 **Content → Posts** 并点击 **New Post**。
2. 输入标题 —— 文章 id（通常是一个可读的 slug）由标题推导而来，并在创建时固定。
3. 在 Markdown 编辑器中写作，预览会实时更新。
4. 在 Metadata 面板中填写 **frontmatter 元数据**（标题、标签、状态、摘要、日期），然后保存。

每篇文章都以目录的形式存放在 `data/posts/<id>/` 下：

```
data/posts/hello-world/
├── index.md          ← YAML frontmatter + Markdown 正文
└── photo.png         ← 文章图片与文章放在同一目录
```

frontmatter 是纯内容 —— id 从不出现在其中。id 只存在于目录名和 `posts/index.json` 里，Manager 和 CI 会自动保持两者同步。随文章附带的图片只需放进同一个目录，然后在 Markdown 中引用。

## 部署

Chronicle 通过基于 Git 的 CI/CD 部署 —— 一次 `git push` 就够了。GitHub Actions 工作流如下：

```
推送到 main → 压缩图片 → Astro SSG（data/ → dist/）→ 部署到 Pages
```

CMS 的 **Sync Now** 按钮在本地完成同样的事：`git add -A && git commit && git push`。拉取即可同步。部署后的站点没有运行时服务器 —— `data/` 是唯一的数据来源，每次部署都是对它的静态构建。

## 配置

所有站点配置都以纯 YAML 的形式存放在 `data/` 中：

| 文件 | 控制的内容 |
|------|-----------------|
| `site.yml` | 站点渲染配置 —— 首页、外观、搜索、评论、统计 |
| `profile.yml` | 作者资料 —— 姓名、简介、所在地、链接 |
| `collections.yml` | 文章合集，可嵌套为分组 |
| `friends.yml` | 友链页卡片 + 全局样式 |
| `background/` | 站点背景图 + `background.yml` 元数据 |

你可以手动编辑这些文件，也可以使用 CMS 的 Settings 面板 —— 两种方式都有效。仅编辑器使用的状态（窗口大小、Git 配置、界面主题）单独存放在 `.chronicle/workspace.json` 中。

#### 参考指南

- [站点配置](link:post://site-config)
- [个人资料配置](link:post://profile-config)
- [合集指南](link:post://c8n-config)
- [友链管理](link:post://friend-config)

## 常用命令

所有脚本都定义在根目录的 `package.json` 中，并从仓库根目录运行。你真正会敲的其实只有这几个：

| 命令 | 作用 |
|:--|:--|
| `npm run init` | 安装所有 workspace 包（一次性初始化） |
| `npm run dev:cms` | CMS → http://localhost:5173（浏览器模式） |
| `npm run dev:astro` | 博客模板 → http://localhost:4321，从 `data/` 实时重载 |
| `npm run build:astro` | SSG 构建 → `dist/` —— 可部署的产物 |
| `npm run preview` | 在本地提供构建好的 `dist/`，用于部署前检查 |
| `npm run update` | 合并上游框架改动，同时保持 `data/` 和 `.chronicle/` 不变 |
| `npm run typecheck` | 对 manager / gen / shared 做类型检查 |
| `npm run stop` | 释放开发端口（5173 / 4321） |
| `npm run reset:site` | 将设置重置为 schema 默认值（`reset:cms`、`reset:data`、`init:clean`） |
| `npm run demo:fetch` | 将演示内容拉取到被 Git 忽略的 `demo/` 目录 |

单独运行 `npm run` 会列出全部脚本，`README.md` 中记录了每个脚本的用途 —— 包括各重置命令的 `--dry-run` 选项。其中有两个值得提醒：

- **`npm run update`** 会以 `-X theirs` 合并 `upstream/main`：冲突以上游为准解决，随后 `data/` 和 `.chronicle/` 会从备份中恢复。请先提交你的改动。
- **`npm run reset:data`** 会删除文章、评论、媒体和关于页面（YAML 设置会保留）。建议先运行 `npm run reset:data -- --dry-run` 看看。

## 后续步骤

- 浏览 **Markdown Showcase** 这篇博文，了解所有排版格式选项
- 创建一个**合集**，把相关文章归到一组
- 在 **Settings → Template** 中定制你的站点（首页、外观、搜索）

## 脚手架创建新站点

```bash
npm create chronicle-blog my-site
cd my-site
npm install
npm run dev
```

脚手架会复制模板，在 `data/` 中安装初始内容（一篇博文、一个关于页面和一个草稿状态的隐私页面），重写 `package.json` 并初始化 git。

## 升级 3.x 站点

4.0 通过 `contentModel: 1` 固定了数据布局，并把关于页面移入 `pages` 合集。在仓库根目录运行迁移：

```bash
npm run migrate:v4 -- --dry-run   # 查看迁移计划
npm run migrate:v4                # 写入备份后执行迁移
```

文章的 URL 结构保持不变。完整约定见 `docs/content-model.md` 和 `docs/versioning.md`。
