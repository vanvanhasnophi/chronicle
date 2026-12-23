---
title: 合集配置
lang: zh-CN
sourceHash: 6dfb3121
---

合集把零散文章组织成有顺序的系列。一个合集就是一棵由文章 id 和 group 组成的树；站点会生成 `/collection/` 总览、`/collection/<slug>/` 详情页，并在属于该合集的文章页上显示可选的导航面板。

![合集页面](collection.png "带封面和节点树的合集页面")

## 数据位置

```text
data/
  plugins/collections/config.yml      插件开关 + 文章导航
  plugins/collections/content.yml     合集树
```

旧站点可以保留 `data/collections.yml` 或 `data/site.yml` 里的 `collections:` 区块，插件会做兼容读取。Manager 写的是 4.0 文件。

配置：

```yaml
# data/plugins/collections/config.yml
enabled: true
post:
  collectionNav:
    enabled: true
    alwaysCollapsed: false
```

- `enabled` 是插件开关。
- `post.collectionNav.enabled` 控制文章页是否显示合集面板。
- `post.collectionNav.alwaysCollapsed` 让面板默认折叠。

## 合集字段

```yaml
collections:
  - name: 4.x Manual
    slug: 4-x-manual
    description: Task-oriented documentation for Chronicle 4.x.
    cover: /branding/collection-4-0.png
    primary: true
    appendMode: end
    completed: false
    i18n:
      zh-CN:
        name: 4.x 手册
        description: 面向任务的 Chronicle 4.x 文档。
    nodes:
      - id: getting-started
        type: post
      - id: ''
        type: group
        title: Configuration
        i18n:
          zh-CN:
            title: 配置
        children:
          - id: site-config
            type: post
          - id: profile-config
            type: post
```

| 字段 | 作用 |
|---|---|
| `name` / `slug` | 合集名称和 URL 标识，都必填。 |
| `description` | 显示在合集总览和详情页。 |
| `cover` | 可选封面。 |
| `nodes` | 文章和 group 组成的有序树。 |
| `primary` | 文章属于多个合集时的默认合集。 |
| `completed` | 表示系列已经完结。 |
| `appendMode` | CMS 新增文章时插到 `end` 还是 `start`。 |
| `i18n` | 按语言覆盖名称/标题和描述。 |

## 节点类型

**文章节点**按 id 引用已有文章：

```yaml
- id: comments-config
  type: post
```

**Group** 是一个带子节点的标题：

```yaml
- id: ''
  type: group
  title: Configuration
  children:
    - id: site-config
      type: post
```

Group 的 `id` 必须为空，读者看到的是 `title`。Group 可以嵌套。`nodes` 里的顺序就是合集页和文章侧栏的顺序。

## 路由与导航

- `/collection/` —— 所有可见合集，带封面和描述。
- `/collection/<slug>/` —— 单个合集，按树形展示。
- 文章侧栏 —— `post.collectionNav.enabled` 为 true 时显示合集面板。
- 上一篇/下一篇 —— 由 reading-experience 插件配置；当它的 `prevNextScope` 为 `collection` 时，导航按合集顺序走，而不是全局文章顺序。

一篇文章可以属于多个合集。需要默认值时用 `primary` 合集。

## 封面

封面显示在合集卡片和详情页顶部。封面怎么展示由 magazine 插件负责（`data/plugins/magazine/config.yml`，`covers: true`）；合集本身只保存图片路径。

选择在原始宽高比下主体仍然清楚的图片。详情页会把它作为清晰的正文前景封面居中显示，最大高度 480px，不再把同一张图用作模糊的页面背景。

## 在 Manager 中编辑

打开 **Settings → Plugins → Collections**：

- 增删、排序合集；
- 在树里拖动文章和 group；
- 选择封面；
- 编辑本地化的名称和描述；
- 设置 `primary`、`completed`、`appendMode`。

Manager 写入 `data/plugins/collections/content.yml`。如果手改，文章 id 必须和文章目录/文件名一致；不存在的 id 会被跳过，不会生成死链接。

## 4.0 的变化

- 内容从 `data/collections.yml` 移到 `data/plugins/collections/content.yml`。
- 行为设置移到 `data/plugins/collections/config.yml`。
- 合集编辑器改成树形控件，group 可以嵌套。
- 封面和本地化描述有了专门字段。
- 文章侧栏改成插件设置，不再是核心页面设置。

旧文件仍然能构建，但新合集应该使用插件路径。
