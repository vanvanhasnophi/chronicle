---
title: 外观配置
lang: zh-CN
sourceHash: 37fde0f3
---

`data/site.yml` 的 `appearance` 决定站点的视觉默认值：主题、强调色、字体、底色、性能模式和品牌图标。背景图片、视频和图层不在这里，单独放在 `data/background/background.yml`。

![Manager 中的外观设置](settings.png "Manager → Settings → Appearance")

## 主题与强调色

```yaml
appearance:
  theme: follow
  accent: '#10b981'
```

- `theme` —— `follow`、`light` 或 `dark`。`follow` 跟随读者的系统偏好。
- `accent` —— 链接、按钮和强调元素的颜色。

读者仍然可以在站点上切换主题；`theme` 只决定默认值。

## 字体

```yaml
appearance:
  font: sans
  fontSources:
    sans:
      family: Inter
      url: /assets/fonts/inter.woff2
    serif:
      family: Source Serif
      url: https://cdn.example.com/source-serif.woff2
```

`font` 选择正文字体：`sans`、`serif` 或 `mono`。`fontSources` 可选；设置 `family` 和 `url` 后，Chronicle 会生成 `@font-face`，并把对应的 CSS 变量指向它。不设置就用内置字体栈。

## 语言与性能

```yaml
appearance:
  locale: follow
  defaultPerformanceMode: auto
```

- `locale` —— 默认界面语言。配置 schema 支持 `follow`、`en`、`zh-CN` 以及以后新增的语言代码；目前构建出的站点路由是 `en` 和 `zh`。
- `defaultPerformanceMode` —— `auto`、`full` 或 `reduced`。读者可以自行切换。

## 底色

```yaml
appearance:
  baseColorLight: '#f8fafc'
  baseColorDark: '#0b1220'
```

分别覆盖亮色和暗色主题的页面底色。留空则使用主题默认值。

## 品牌图标

`appearance.brandingIcons` 负责 favicon、Apple touch icon、PWA 图标和默认 OG 图。Manager 会把文件直接写进 `data/branding/`，构建时复制到站点根目录。手动替换时保持文件名不变。

## 背景

背景不写在 `site.yml` 里，它有自己的配置文件和媒体目录：

```text
data/background/
  background.yml
  image.webp
  video.mp4
```

最小配置：

```yaml
mode: cover
posX: 50
posY: 50
size: 100
blur: 0
baseColorLight: ''
baseColorDark: ''
layers: []
```

`layers` 是**上层写在前面**的栈：第一项画在下一项之上。空列表就是纯背景，不存在隐式的 aurora 或 dots 层。

图层可以这样写：

```yaml
layers:
  - type: image
    src: /data/background/image.webp
    opacity: 80
    displayMode: both
  - type: html
    htmlType: texture
    texture: dots
    opacity: 50
    displayMode: light
    params:
      color1: '#00000020'
      density: 40
  - type: html
    htmlType: fx
    preset: aurora
    opacity: 30
    displayMode: both
    params:
      speed: 0.8
```

- `type` —— `image`、`video` 或 `html`。
- `displayMode` —— `light`、`dark` 或 `both`。
- `opacity` —— 图层不透明度。
- `htmlType` —— HTML 图层的 `texture` 或 `fx`。
- `texture` —— 例如 `dots`、`grain`、`lines`。
- `preset` —— FX 预设，例如 `aurora`、`nexttale`、`gradient`、`mesh`、`noise`。
- `params` —— 预设参数；Manager 会显示当前支持的字段。

`mode`、`posX`、`posY`、`size`、`blur` 作用于图片和视频背景。改图层时建议用 Manager 的背景编辑器，它会校验预设并提供实时预览。

## 这篇不涉及的内容

- 首页布局和页脚链接：[首页配置](post://homepage-config)
- 站点基本信息、RSS、统计和插件配置位置：[站点配置](post://site-config)

外观配置只在构建时读取。改完 `site.yml` 或 `background.yml` 后运行 `npm run build`。
