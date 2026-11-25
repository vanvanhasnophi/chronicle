---
title: 评论配置
aiTranslated: true
sourceHash: 6c927ee4
---

`data/site.yml` 控制着 Chronicle 站点上评论的工作方式。Chronicle 是本地优先的，没有运行时服务器，因此评论要么在构建时从磁盘上的静态 JSON 文件读取，要么通过无头 REST API 代理到自托管的 Waline 后端。本指南覆盖这两条路径，以及如何在它们之间切换。

## 设置项的位置

评论是一个**插件**。设置位于 `site.yml` 的 `comments` 区段中，有两级开关：

| 键 | 类型 | 作用 |
| --- | --- | --- |
| `comments.enabled` | boolean | 插件总开关。设为 `false` 会把评论（以及态度按钮）从构建中完全移除。 |
| `comments.comments` | boolean | 文章页上的评论区开关。设为 `false` 时，即使插件已开启，也会隐藏评论区。 |
| `comments.backend` + 相关项 | object | 后端选择 + 连接设置。仅在 `comments.comments` 为 `true` 时读取。 |

```yaml
# data/site.yml
comments:
  enabled: true               # 插件总开关
  comments: true              # 文章页上的评论区
  backend: waline             # ""（静态）或 "waline"
  walineServerUrl: https://waline-xxx.vercel.app
```

`comments.comments` 只有在 `comments.enabled` 开启时才有意义。如果你只是想在所有地方关闭评论，请设置 `comments.enabled: false`（或者设置 `comments.comments: false` 以保留插件但隐藏评论区）。

## 选择后端

`post.comments.backend` 接受两个值：

| 值 | 行为 |
| --- | --- |
| `""`（空） | **静态 JSON。** 评论在构建时从 `data/comments/{id}.json` 读取，并以只读方式渲染。没有提交表单。 |
| `waline` | **Waline，无头模式。** 评论通过自托管 Waline 服务器的 REST API 获取和提交，但使用 Chronicle 自己的 UI 渲染。 |

两者渲染出相同的评论列表、头像和回复树——区别只在于数据来自哪里（以及是否出现提交表单）。

## 静态评论（`backend: ""`）

这是默认方式。评论以 JSON 文件的形式存放，以文章 id 为键：

```
data/
├── comments/            # 已审核通过，公开
│   └── hello-world.json
└── comments-pending/    # 等待审核
    └── hello-world.json
```

目录即状态：`comments-pending/` 是审核队列，`comments/` 是最终发布的内容。每条记录都与 Staticman 兼容——`parent` 表示回复对象，`rootId` 表示线程根节点，`hidden` 表示软删除，`content` 中存放预先净化过的 HTML。

此模式是**构建时且只读的**：评论列表被固化进静态 HTML，也没有提交表单，所以访客无法发表评论。可以把静态模式用于只读的评论归档，当你希望访客能写评论时，再切换到 Waline。

## Waline（无头模式）

Waline 是一个自托管的评论后端（数据存储 + API）。Chronicle 以**无头**方式集成它——直接调用 Waline REST API，并用自己的标记和 CSS 绘制列表、表单、回复框和预览。不会加载任何第三方 SDK 或 `<script>`，因此评论区能保持站点的设计语言。

适配器把 Waline 的字段映射到 Chronicle 的评论模型：

| Waline | Chronicle | 说明 |
| --- | --- | --- |
| `objectId` | `id` | |
| `nick` | `author` | |
| `mail` | `email` | 提交时必填 |
| `link` | `website` | |
| `comment` | `content` | 由服务器渲染、净化后的 HTML |
| `time` / `insertedAt` | `date` | |
| `pid` / `rid` | `parent` / `rootId` | |
| `avatar` | `avatarUrl` | |
| `sticky` | `pinned` | 置顶徽章 |
| `addr` | `location` | 地理位置，绝不使用原始 IP |

Waline 服务器会把 Markdown 渲染成 HTML，并在存储前用 DOMPurify 净化，因此 Chronicle 直接渲染返回的 `content`——这与项目其余部分遵循的“写入时净化，读取时 `set:html`”规则一致。每篇文章都以 `/post/{id}` 作为它的 Waline 路径，因此一个评论线程会在所有语言版本间共享。评论区只有在滚动进入视野时才补充加载（IntersectionObserver），随后从后端获取实时评论并替换静态内容。

### 部署 Waline 服务器

服务器是你唯一需要自己托管的东西。最快的途径是 Vercel + LeanCloud：

1. 创建一个 LeanCloud 应用，并从 **Settings → App Keys** 复制它的 **APP ID**、**APP Key** 和 **Master Key**。
2. 从 [`@waline/vercel`](https://www.npmjs.com/package/@waline/vercel) 模板把 Waline 服务器部署到 Vercel。
3. 将 `LEAN_ID`、`LEAN_KEY` 和 `LEAN_MASTER_KEY` 设置为 Vercel 环境变量，然后重新部署。
4. 部署后的 URL（例如 `https://waline-xxx.vercel.app`）就是你的 `walineServerUrl`。

部署完成后，访问一次 `https://<your-server>/ui`——第一个注册的账户会成为管理员。

### 配置它

```yaml
# data/site.yml
comments: true
post:
  comments:
    backend: waline
    walineServerUrl: https://waline-xxx.vercel.app
```

把 `walineServerUrl` 设为服务器根地址——**不要追加 `/api/comment`**，适配器会自己构建该路径。可以在这里的 `site.yml` 中配置，也可以通过 **Manager → Settings → Post → Comments** 配置，后者写入的是同一个文件。

### 态度、位置和图片

`post.comments` 下还有三个额外开关（都是 Waline 专属，后端为静态时会隐藏）：

- **`attitude`**（默认 `true`）——文章的点赞/点踩栏，通过 Waline 的 reaction API 渲染。
- **`showGeoAddress`**（默认 `true`）——显示评论者根据 IP 得出的地理位置（例如“中国 北京市”）。原始 IP **绝不**显示，该字段不可用时会省略。
- **`imageUploadEnabled` / `imageUploadEndpoint` / `imageUploadToken`**（默认关闭）——允许评论者上传图片。上传会发往你配置的**外部图床**：接口接收 multipart 的 `file`，并返回 JSON 中的 `url` 字段（lsky-pro 风格为 `data.links.url`）；若设置了 token，会以 `Authorization: Bearer <token>` 发送。

```yaml
post:
  comments:
    backend: waline
    walineServerUrl: https://waline-xxx.vercel.app
    attitude: true
    showGeoAddress: true
    imageUploadEnabled: true
    imageUploadEndpoint: https://img.example.com/api/upload
    imageUploadToken: your-token
```

### 审核与待审核队列

评论审核**完全交由 Waline 管理后台**处理，地址是 `https://<your-server>/ui`——第一个注册的账户即管理员，在那里通过、隐藏或删除评论。本地 Manager CMS 在 3.x 中**没有评论管理面板**；`comments-pending/` 只为基于文件（静态 JSON）的流程而存在。

新评论是立即发布还是留待审核，**由 Waline 服务器**通过其 `COMMENT_AUDIT` 环境变量决定，而不是由 Chronicle 决定。前端只提交内容，从不发送状态字段。

| 设置 | 结果 |
| --- | --- |
| `COMMENT_AUDIT=true`（或 `1`） | 新评论默认为**待审核**——在 Waline 管理后台通过前，不会出现在公开列表中。 |
| 未设置 / `false` / `0` | 新评论会立即**通过**并马上出现。 |

在你托管 Waline 服务器的地方设置它：

- **Vercel** → Project Settings → Environment Variables → 添加 `COMMENT_AUDIT` = `true`，然后重新部署。
- **Docker** → `docker run ... -e COMMENT_AUDIT=true`。
- **`.env`** → 添加一行 `COMMENT_AUDIT=true`。

无论哪种方式，都不需要改动 Chronicle 侧：公开的 `GET /api/comment` 接口只返回已通过的评论，因此待审核的评论在你批准之前不会出现。

## 说明

- **改动需要重新构建。** 这是一个静态站点——修改 `site.yml` 只有在执行 `npx astro build`（或由 Manager 提交/推送触发 CI）之后才会生效。
- **分页。** Waline 列表每页加载 20 条评论，并显示“加载更多”按钮；评论数反映该线程上的全部评论。
- **静态与 Waline 互斥。** 一个 `post.comments.backend` 值会全站生效；不支持按文章单独覆盖。
- **垃圾评论、邮件通知和 IP 记录都在服务器侧。** 它们是 Waline 服务器的环境变量——Chronicle 只负责呈现。
