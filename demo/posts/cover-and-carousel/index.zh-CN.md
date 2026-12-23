---
title: "封面与轮播：克制而有层次的首屏"
lang: zh-CN
summary: 文章封面与内置轮播插件的配置和使用指南：启用插件、编辑幻灯片与翻译、设置首页位置，以及交互、回退和交付约束。
---

本文说明两项相关功能：文章可选的前景封面图，以及首页使用的内置 Carousel 插件。两者遵循同一原则：呈现方式应服务于内容，而不是取代内容。这篇文章本身也是文章封面设置的演示样例。

## 前提：先启用 Carousel 插件

Carousel 是内置插件，但使用前需要先启用。

1. 在 CMS 左侧进入 **插件**。
2. 选择 **Carousel**。
3. 打开 **启用此功能** 开关并保存。
4. 启用后，在轮播实际使用的位置分别配置实例。「插件 → Carousel」只保存启用开关和全局行为默认值（`config.yml`），不再有共享幻灯片或 `content.yml`。封面轮播在 **Site → Home → 配置** 中编辑，每张轮播卡片在自己的设置中编辑。

插件关闭时，其内容和设置会变为只读，也不会作为首页封面来源或卡片流类型出现。启用之后，再到 **Site → Home** 决定是否以及在哪里使用它。

## 文章封面

### 设置封面

为文章添加可选的 `cover` 字段：

```yaml
title: "封面与轮播：克制而有层次的首屏"
cover: asset://carousel-aurora-night.png
```

封面使用 Markdown 图片容器渲染，因此拥有相同的预览方式：点击封面可以打开 FilePreviewModal。外框居中，按图片原始宽高比决定尺寸，最大高度为 480px。封面只作为正文中的前景图片，不会被绘制成固定的或模糊的页面背景。

### 控制封面的显示位置

**文章 → 封面图** 下的三个设置分别控制不同表面：

- `post.cover.list`：在紧凑文章列表卡片中显示封面缩略图。
- `post.cover.detail`：在正文页显示封面图和折叠控制。
- `post.cover.collapsed`：正文页首次打开时默认折叠封面。展开或折叠都不会改变页面背景。

在正文页中，封面位于标题与元信息之后、目录和正文之前。折叠控制只切换图片的展开状态，不会把封面移出文档布局流。

### 文章列表与焦点内容中的封面

博客列表的 Featured 卡片保持纯文字，不显示封面。compact 卡片可以在右侧边缘显示装饰缩略图：图片向内渐隐，透明度为 50%，始终位于文字后方。它是叠加层，不预留右侧内边距，因此文字栏保持完整宽度。首页「焦点内容」中带封面的条目也使用同一套右侧叠加处理。缩略图绝对定位在文字后方，不预留内边距，也不增加新的网格行，因此文字栏保持完整宽度，封面也不会把卡片撑高；在 768px 以下宽度会隐藏。

compact 封面只使用 480w 的 AVIF/WebP 缩略图，并采用原生懒加载、异步解码和低抓取优先级。在 768px 及以下宽度不会发起图片请求。封面不应造成所属文字的位置变化。

## 轮播配置

轮播是一个数据模型，不是可复用的内容库。`data/plugins/carousel/config.yml` 只保存启用开关与全局行为默认值；幻灯片和覆盖设置属于每个使用位置：封面轮播写入 `homepage.coverCarousel`，每张卡片写入自己的 `config` 对象。

全局默认值：

```yaml
# data/plugins/carousel/config.yml
enabled: true
autoplay: true
interval: 5200
loop: true
pauseOnHover: true
showArrows: true
showDots: true
imageFit: cover
```

独立配置的封面轮播：

```yaml
homepage:
  coverDeck: plugin:carousel
  coverCarousel:
    source: slides
    slides:
      - title: 感受 Chronicle
        link: /post/markdown-showcase/
```

独立配置的轮播卡片：

```yaml
cards:
  - type: carousel
    config:
      source: slides
      interval: 8000
      slides:
        - title: 开始探索
          link: /p/manual/
```

### 选择内容来源

- **手动幻灯片**（`source: slides`）：读取有序的手动幻灯片列表。
- **最近更新**（`source: recent`）：复用首页「动态」卡片的最近更新数据源，并排除 App 版本更新提示。没有封面的条目会获得内置兜底图；显式设置为空图片的条目仅显示文字。

### 编辑手动幻灯片

打开要编辑的轮播实例设置——首页封面轮播行中的「配置」，或某张轮播卡片的设置按钮——然后在其「幻灯片」列表中新增或编辑。列表顺序就是展示顺序，可拖动调整。

- `image`：可选。省略时使用内置兜底封面；设为空字符串或 `null` 表示显式无图。
- `alt`：供屏幕阅读器使用的替代文字；留空时回退到标题。
- `title`、`description`：幻灯片的主要文案。
- `link`、`cta`：可选的跳转链接与链接文字。存在链接但不需要自定义 `cta` 时，会使用本地化的默认文字。
- `openInNewTab`：启用后在新标签页打开链接。

### 翻译幻灯片文案

手动幻灯片支持按语言添加译文。在幻灯片编辑弹窗中打开 **翻译** 区域，选择语言后点击加号添加；交互方式与静态页面的「选择语言 / 添加翻译」一致。

每种语言都可以翻译标题、描述、链接文字和替代文字。译文保存在该幻灯片的 `i18n` 映射中。站点渲染时会读取当前语言；某个译文字段缺失或为空时，仅该字段回退到基础幻灯片。图片、链接和新标签页设置由各语言共用。演示站点的三张幻灯片均提供了完整的简体中文译文。

### 播放行为

- `autoplay`：是否自动切换；默认开启。
- `interval`：自动切换间隔，单位毫秒；默认 5000，有效范围 2000–30000。
- `loop`：播放到最后一张后是否回到第一张。
- `pauseOnHover`：鼠标位于轮播上时是否暂停自动播放。

### 布局

- `showArrows`：存在多张幻灯片时显示上一张/下一张按钮。
- `showDots`：显示幻灯片指示点。
- `imageFit`：`cover` 填满画布并在需要时裁切；`contain` 完整显示图片。

## 将轮播放到首页

启用插件后，可在 **Site → Home** 将 Carousel 选作首页封面来源，或在站点数据中设置：

```yaml
homepage:
  coverDeck: plugin:carousel
```

也可以把轮播作为一种卡片加入首页卡片流：

```yaml
homepage:
  cardColumns:
    - fullWidth: true
      cards:
        - type: carousel
    - width: 250
      cards:
        - type: intro
        - type: recent
    - width: 150
      cards:
        - type: author
        - type: taxonomy
        - type: activity
```

首页编辑器把前导列与普通列放在同一张画布中，可以拖动卡片调整顺序或在栏位间移动。两种栏位都使用填充式轮播卡片，并沿用 CMS 控制台的字号和控制尺寸。舞台最小高度为桌面 350px、980px 以下 300px、700px 以下 260px；宽度填充所在栏位，并受卡片流最大宽度约束。

封面轮播铺满整个视口，上一张/下一张按钮位于左右边缘，指示点在标题上方。卡片式轮播使用统一的 `mtl-container` 提供边框、阴影与溢出裁切，不再额外嵌套面板标题。

## 交互与无障碍

每个渲染出的轮播都是一个小巧且零依赖的组件。开启 `loop` 时，前后按钮会循环切换；圆点可以直接选择幻灯片，自动播放遵守配置的间隔。启用 `pauseOnHover` 后，鼠标悬停会暂停，移开后恢复。非当前幻灯片会隐藏、不可交互，并从 Tab 顺序中移除；它的链接只有成为当前幻灯片时才可访问。系统设置为 `prefers-reduced-motion: reduce` 时，自动播放关闭，手动按钮仍可正常使用。

封面式与卡片式的上一张/下一张按钮平时都会隐藏，只有鼠标移入左右两侧的热区时才淡入；键盘聚焦时也会显示，触屏设备则保持可见。

## 图片、回退与空状态

手动幻灯片省略 `image` 时，轮播会循环使用三张内置柔焦封面（Aurora Night、Ember Dawn、Violet Tide）。把 `image` 设为空字符串或 `null` 是显式无图，该页仅显示文字。若手动列表或最近更新都没有可展示的内容，轮播会渲染一张显式无图的占位页，文案使用站点标题与描述，并提供本地化的 **查看文章** 操作。

文章封面的 FilePreviewModal 使用原始图片 URL。正文封面与列表缩略图是同一素材的不同视图，各自遵循自己的加载规则；移动端隐藏缩略图时，也不应为它预留空间。

## 性能验证

首页轮播的布局样式通过插件 critical 协议包含在首屏 CSS 中，因此组件样式延后加载时舞台不会跳动。更广泛的生产回归测试覆盖轮播与封面行为。

仓库同时提供生产性能检查命令：

```bash
npm run test:performance        # 生产构建速度 + 运行时 CLS/LCP/TBT
```

它可以与更早的 Git 版本比较，并输出 JSON 和独立的 HTML 报告：

```bash
npm run test:performance -- --baseline HEAD~1 --build-runs 3 --runtime-runs 2 \
  --json reports/performance/latest.json --html reports/performance/latest.html
```

基准测试在 Slow 4G 与 4 倍 CPU 降速下分别测量桌面端和移动端，并记录真实的布局偏移来源。性能是一项约束：移动端不展示的图片不仅应不可见，也不应发起请求。

更多配置可继续阅读[首页配置](post://homepage-config)和[站点配置](post://site-config)。
