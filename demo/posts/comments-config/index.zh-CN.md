---
title: 评论配置
lang: zh-CN
sourceHash: 9da59039
---

4.0 里评论是一个插件功能。它可以从磁盘读取静态 JSON 评论，也可以连接自托管的 Waline 服务；目前代码只支持这两种。

![评论设置](settings.png "Manager → Settings → Plugins → Comments")

## 设置位置

```text
data/
  plugins/comments/config.yml     插件开关 + 评论设置
  comments/<post-id>.json         静态评论线程
```

旧站点可能还在 `data/site.yml` 里有顶层 `comments:` 区块，Chronicle 会做兼容读取。Manager 写的是插件文件：

```yaml
# data/plugins/comments/config.yml
enabled: true
comments:
  comments: true
  backend: ''
  walineServerUrl: ''
  attitude: true
  showGeoAddress: true
  imageUploadEnabled: false
  imageUploadEndpoint: ''
  imageUploadToken: ''
```

`enabled` 是插件开关，嵌套的 `comments.comments` 是文章页开关。两个都开着，评论区才会显示。

## 静态 JSON

`backend: ''` 会在构建时读取 `data/comments/<post-id>.json`：

```json
[
  {
    "id": "c1",
    "name": "Reader",
    "content": "<p>A comment.</p>",
    "date": "2026-11-28T10:00:00.000Z"
  }
]
```

这个模式**只读**：没有提交表单，也没有待审核队列。适合导入已有评论、做归档，或只放少量精选评论。要让读者发评论，得用 Waline。

## Waline

配置：

```yaml
comments:
  backend: waline
  walineServerUrl: https://comments.example.com
```

`walineServerUrl` 填服务根地址，不要追加 `/api/comment`；适配器会自己拼 API 路径。评论通过 Waline 的 headless REST API 获取和提交，用 Chronicle 自己的 UI 渲染，不加载 Waline 脚本或 SDK。

每篇文章在 Waline 里用 `/post/<post-id>` 作为路径，所以所有语言共用一个评论线程。评论区滚动到视口时才加载。

只有 Waline 会用的开关：

- `attitude` —— 点赞/点踩。
- `showGeoAddress` —— 显示评论者所在地区，不显示原始 IP。
- `imageUploadEnabled` —— 允许评论带图。
- `imageUploadEndpoint` / `imageUploadToken` —— 图床地址和令牌。

## 审核

审核交给 Waline：打开 `https://<your-server>/ui`，用管理员账号登录后批准、隐藏或删除评论。

新评论是直接显示还是等待审核，由 Waline 服务端的 `COMMENT_AUDIT` 环境变量决定，不是 Chronicle：

- `COMMENT_AUDIT=true` —— 新评论等待审核。
- 不设置或 `false` —— 立即显示。

反垃圾、邮件通知和 IP 处理也都是 Waline 服务端的设置。Manager 没有评论管理面板。

## 关闭评论

把插件顶层的 `enabled` 设为 `false`，所有文章的评论都会移除。把 `comments.comments` 设为 `false`，插件还装着，但评论区不显示。两个开关是故意分开的：一个是插件级，一个是文章页级。
