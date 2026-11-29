---
title: Chronicle 4.0 有什么新变化
summary: Chronicle 4.0（Next Tale）带来版本化内容模型、文章译文、独立合集页面，以及更简单的新站创建方式。
sourceHash: 238358d6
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

`data/pages/<id>/index.md` 存放关于页与自定义页面。自定义页面渲染在 `/<locale>/p/<id>/`，用 `type: article | html` 区分类型；在 `visibility: visible` 之前保持隐藏（不生成路由、不进 sitemap）。页脚会自动链接可见页面。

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

## 背景工作台

`data/background/background.yml` 现在是一个图层栈，顺序为**上层在前**：第一项绘制在最上面。图层可以是图片、视频或 HTML，其中 HTML 图层又分四种：

- `fx` —— 预设光效（`aurora`、`gradient`、`mesh`、`noise`），可调颜色与速度。
- `texture` —— 基于遮罩的纹理（`grain`、`dots`、`grid`、`scanlines`），可调 `density` 与 `rotation`；支持扫描的纹理可以叠加移动高光（`scan: true` 加上 `angle`、`speed`、`width`、`scanColor`）。
- `overlay` —— 纯色或模糊遮罩（`overlayColor`、`overlayOpacity`、`overlayBlur`）。
- `custom` —— 自定义 HTML。

视频参数现在属于视频图层自身（`autoplay`、`loop`、`playbackRate`）。旧的顶层 `videoAutoplay` / `videoLoop` / `videoPlaybackRate` 已删除；主题级的 `overlayLight*` / `overlayDark*` 也已删除——需要压暗背景时请添加 `overlay` 图层，这样遮罩会明确出现在图层栈里。

```yaml
layers:
  # 上层在前：这层纹理盖在极光之上
  - type: html
    htmlType: texture
    texture: dots
    params: { color1: "#ffffff20", density: 40, rotation: 0, scanColor: "#ffffff80", angle: 180, speed: 8, width: 25 }
    opacity: 100
    scan: true
    displayMode: dark
  - type: html
    htmlType: fx
    preset: aurora
    opacity: 28
    displayMode: both
```

CMS 的 **Background Studio** 可以编辑整个图层栈：实时预览、明暗主题预览、拖动排序（列表第一行在最上层）、逐图层检查器；新增图层会插入到最上面。极光预设本身也改成两张独立运动的薄片，周期略有差异，所以两条色带会交叉，而不是像一张图那样整体平移。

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
