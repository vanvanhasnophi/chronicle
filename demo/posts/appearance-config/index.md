---
title: Appearance Configuration
lang: en
date: 2026-11-28
updatedAt: 2026-11-29
tags: guide, appearance
author: Eightyfor
status: published
font: sans
---

`appearance` in `data/site.yml` controls the site's visual defaults: theme, accent, fonts, base colors, performance mode and branding icons. The background image, video and layer stack live in a separate file, `data/background/background.yml`.

![Appearance settings in the Manager](settings.png "Manager → Settings → Appearance")

## Theme and accent

```yaml
appearance:
  theme: follow
  accent: '#10b981'
```

- `theme` — `follow`, `light`, or `dark`. `follow` uses the reader's system preference.
- `accent` — accent color for links, buttons and highlights.

The reader can still switch theme from the site UI; `theme` only sets the default.

## Fonts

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

`font` selects the body family: `sans`, `serif`, or `mono`. `fontSources` is optional; when a `family` and `url` are set, Chronicle emits an `@font-face` rule and points the matching CSS variable at it. Without `fontSources`, the bundled font stack is used.

## Locale and performance

```yaml
appearance:
  locale: follow
  defaultPerformanceMode: auto
```

- `locale` — default interface language. The settings schema accepts `follow`, `en`, `zh-CN` and future codes; the shipped site routes are `en` and `zh`.
- `defaultPerformanceMode` — `auto`, `full` or `reduced`. Readers can override it.

## Base colors

```yaml
appearance:
  baseColorLight: '#f8fafc'
  baseColorDark: '#0b1220'
```

These override the page base color in each theme. Leave them empty to use the theme defaults.

## Branding icons

`appearance.brandingIcons` manages the favicon, Apple touch icon, PWA icons and the default OG image. The Manager writes the files directly to `data/branding/`; the build copies them to the site root. Keep the same filenames when replacing them by hand.

## Background

The background is not configured in `site.yml`. It has its own file and its own media directory:

```text
data/background/
  background.yml
  image.webp
  video.mp4
```

A minimal config:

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

`layers` is a **top-first** stack: the first entry is painted above the next. An empty list means a plain background; there is no implicit aurora or dots layer.

Each layer supports:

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

- `type` — `image`, `video`, or `html`.
- `displayMode` — `light`, `dark`, or `both`.
- `opacity` — layer opacity.
- `htmlType` — `texture` or `fx` for HTML layers.
- `texture` — e.g. `dots`, `grain`, `lines`.
- `preset` — an FX preset such as `aurora`, `nexttale`, `gradient`, `mesh`, `noise`.
- `params` — preset-specific values; the Manager exposes the supported fields.

`mode`, `posX`, `posY`, `size` and `blur` apply to image/video backgrounds. The Manager's background editor is the safest way to edit layers because it validates presets and offers a live preview.

## What this article does not cover

- Homepage layout and footer links: [Homepage Configuration](post://homepage-config)
- Site identity, RSS, analytics and plugin config paths: [Site Configuration](post://site-config)

Appearance is read at build time. Rebuild with `npm run build` after changing `site.yml` or `background.yml`.
