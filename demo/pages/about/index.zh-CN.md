---
title: 关于
lang: zh-CN
type: article
visibility: visible
summary: Chronicle 是一个本地优先、Git 驱动的 Jamstack 博客平台。
---

## 关于 Chronicle

Chronicle 是一个**本地优先、Git 驱动的 Jamstack 博客平台**。我们相信内容应该由你掌控——以纯文件的形式，留在你的磁盘上。

### 理念

大多数博客平台让你在便利和所有权之间二选一：

- SaaS 平台拥有你的数据，也可能一夜之间消失
- 传统 CMS 需要服务器、数据库和持续维护
- 静态站点生成器给你控制权，却缺少写作体验

Chronicle 走的是另一条路。**你的内容就是一个 Git 仓库。** CMS 只是一个直接编辑磁盘文件的 App：没有 API，没有数据库，也没有锁定。

### 技术栈

| 层 | 技术 |
|----|------|
| 编辑器 | Vue 3 + CodeMirror（浏览器；可选 Electron 外壳） |
| 构建 | Astro SSG |
| 图片 | Sharp → WebP + AVIF |
| Markdown | markdown-it + KaTeX + Mermaid |
| 部署 | GitHub Actions → Pages |

### 开源

Chronicle 使用 MIT 许可证，公开开发。

[在 GitHub 查看 →](https://github.com/vanvanhasnophi/chronicle)
