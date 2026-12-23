---
title: "Covers & Carousel: A Calm First Screen"
lang: en
date: 2026-12-22
updatedAt: 2026-12-23
tags: guide, demo, carousel
featured: true
author: Eightyfor
status: published
cover: asset://carousel-aurora-night.png
summary: "A practical guide to configuring article covers and the built-in Carousel plugin: enabling it, editing slides and translations, placement, interaction, fallback behavior, and delivery constraints."
font: sans
---

This guide describes two related features: the optional cover image attached to an article, and the built-in Carousel plugin for the homepage. Both follow the same rule: presentation should support the content, not replace it. This article is also a working demo of the article-cover settings.

## Prerequisites: enable the Carousel plugin

The Carousel is a built-in plugin, but it must be enabled before it can be used.

1. In the CMS sidebar, open **Plugins**.
2. Select **Carousel**.
3. Enable the plugin with its enable switch and save.
4. After enabling, configure each carousel instance where it is used. The plugin page stores only plugin-wide behavior defaults in `config.yml`; it has no shared slides or `content.yml`. Use **Site → Home → Configure** for the cover deck, and each carousel card’s settings for card instances.

When the plugin is disabled, its content and settings are read-only, and it is not available as a homepage cover source or card-flow card type. After enabling it, choose whether and where it appears on the homepage in **Site → Home**.

## Article covers

### Configure the cover

Add an optional `cover` field to a post:

```yaml
title: "Covers & Carousel: A Calm First Screen"
cover: asset://carousel-aurora-night.png
```

The cover is rendered inside the Markdown image container, so it inherits the same preview behavior as a Markdown image: click the cover to open the FilePreviewModal. Its frame is centered and sized from the image's intrinsic aspect ratio, with a maximum height of 480px. The cover is a foreground image only; it is never used as a fixed or blurred page background.

### Control where covers appear

The three settings under **Posts → Cover Image** control different surfaces:

- `post.cover.list` — show covers on compact article-list cards.
- `post.cover.detail` — show the cover figure and its collapse control on the article page.
- `post.cover.collapsed` — start the article cover collapsed. Expanding or collapsing it does not change the page background.

On the article page, the cover follows the title and metadata and precedes the table of contents and body. Its disclosure control expands or collapses the image without removing it from the layout flow.

### Covers in lists and Focus Content

Blog-list Featured cards remain text-only and keep their text-only size. Compact cards may show a decorative thumbnail on the right edge, fading inward at 50% opacity. It sits behind the copy as an overlay and reserves no right padding, so the text column keeps its full width. Homepage Focus Content entries with a cover use the same right-edge overlay treatment. The thumbnail is absolutely positioned behind the copy and reserves no padding or grid row, so the text column keeps its full width and a cover does not increase the card height; it is hidden below 768px.

Compact covers use the 480w AVIF/WebP thumbnail with native lazy loading, async decoding, and low fetch priority. Up to 768px wide they are not requested. No cover should move the text it belongs to.

## Carousel configuration

The carousel is a data model, not a reusable content library. `data/plugins/carousel/config.yml` stores only the enable flag and behavior defaults. Slides and overrides belong to each placement: the cover deck uses `homepage.coverCarousel`, while each card uses its own `config` object.

Global defaults:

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

An independently configured cover deck:

```yaml
homepage:
  coverDeck: plugin:carousel
  coverCarousel:
    source: slides
    slides:
      - title: Experience Chronicle
        link: /post/markdown-showcase/
```

A card instance:

```yaml
cards:
  - type: carousel
    config:
      source: slides
      interval: 8000
      slides:
        - title: Start exploring
          link: /p/manual/
```

### Choose the slide source

- **Manual slides** (`source: slides`) use the ordered slide list from the Slides card editor.
- **Recent updates** (`source: recent`) reuses the Activity card's recent-updates source. App-version notices are excluded. Entries without a cover receive built-in fallback artwork, and an explicit empty image renders text-only.

### Edit a manual slide

Open the settings of the carousel instance you want to edit—**Configure** in the Home cover-deck row, or the settings button on a carousel card—then add or edit a slide in its Slides list. Slide order is display order and can be changed by dragging.

- `image` — optional. Omit it to use the built-in fallback artwork; set an empty string or `null` to render the slide without an image.
- `alt` — alternative text for screen readers. It falls back to the title when omitted.
- `title` and `description` — the main slide copy.
- `link` and `cta` — an optional destination and link label. Leave `cta` empty when a link is present to use the localised default label.
- `openInNewTab` — open the link in a new tab when enabled.

### Translate slide text

Manual slides support per-language copy. In the slide editor, open **Translations**, choose a language, and add it with the plus button. The editor follows the same choose-language / add-translation workflow used by Static Pages.

Each language can translate the title, description, link label, and alt text. Values are stored under the slide's `i18n` map. At render time the site selects the current locale; a missing or empty translated field falls back to the base slide for that field only. The image, link, and new-tab setting remain shared. The three slides in this demo include complete Simplified Chinese translations.

### Playback behavior

- `autoplay` — advance automatically. Default: enabled.
- `interval` — time between automatic advances in milliseconds. Default: 5000; valid range: 2000–30000.
- `loop` — return to the first slide after the last.
- `pauseOnHover` — pause automatic playback while the pointer is over the carousel.

### Layout

- `showArrows` — show previous/next controls when more than one slide exists.
- `showDots` — show slide indicators.
- `imageFit` — `cover` fills the slide and crops when necessary; `contain` shows the whole image.

## Place the Carousel on the homepage

After the plugin is enabled, choose it as the homepage cover source in **Site → Home** or with this setting:

```yaml
homepage:
  coverDeck: plugin:carousel
```

The carousel can also be inserted as a card in the homepage card flow:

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

The homepage editor treats the leading lane and regular columns as one board, so cards can be reordered or moved between lanes. Both layouts use the filled carousel card and the CMS dashboard type scale. The stage has a minimum height of 350px on desktop, 300px below 980px, and 260px below 700px; it fills the available column width up to the card-flow maximum.

The cover deck fills the viewport. Its previous/next controls sit at the left and right edges, and the slide indicators sit above the title. The card carousel uses the shared `mtl-container` border, shadow, and overflow clipping with no nested panel heading.

## Interaction and accessibility

Every rendered carousel is one small, dependency-free component. Previous/next arrows wrap when `loop` is enabled, dots select a slide directly, and autoplay observes the configured interval. Hovering pauses playback when `pauseOnHover` is enabled. An inactive slide is hidden, inert, and removed from the tab order; its links are reachable only from the active slide. With `prefers-reduced-motion: reduce`, autoplay stays off and manual controls remain available.

In both the cover and card layouts, the previous/next controls are hidden at rest and fade in when the pointer enters the left or right side hotspot. Keyboard focus reveals them, and touch devices keep them visible.

## Images, fallbacks, and empty states

When a manual slide omits `image`, the carousel rotates through three built-in soft-focus covers (Aurora Night, Ember Dawn, and Violet Tide). An empty string or `null` is an explicit opt-out and renders the slide text-only. If neither a manual nor recent source has anything displayable, the carousel renders one image-less placeholder using the site title and description with the localised **View Posts** action.

The article cover's FilePreviewModal uses the original image URL. Cover figures and list thumbnails are separate views of the same asset, with their own loading rules; hiding a mobile thumbnail also avoids reserving space for it.

## Performance validation

The homepage carousel's layout CSS is included in first paint through the plugin critical contract, preventing the hero from moving when component CSS is deferred. The wider layout regression test suite covers carousel and cover behaviour.

The repository also ships a production performance check:

```bash
npm run test:performance        # production build speed + runtime CLS/LCP/TBT
```

It can compare against an earlier Git ref and write JSON plus a self-contained HTML report:

```bash
npm run test:performance -- --baseline HEAD~1 --build-runs 3 --runtime-runs 2 \
  --json reports/performance/latest.json --html reports/performance/latest.html
```

The benchmark uses Slow 4G with 4× CPU slowdown on desktop and mobile, and records real layout-shift sources. Performance is treated as a constraint: an image that is not displayed on mobile should not merely be invisible, but should not be requested.

For related configuration, continue with [Homepage Configuration](post://homepage-config) and [Site Configuration](post://site-config).
