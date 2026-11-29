---
title: What's New in Chronicle 4.0
date: 2026-11-25
updatedAt: 2026-11-25
tags: release, guide
featured: true
lang: en
status: published
summary: Chronicle 4.0 (Next Tale) brings a versioned content model, per-post translations, per-collection pages and a simpler way to start a new site.
font: sans
---

Chronicle 4.0 is codenamed **Next Tale**. It keeps the promise of the 3.x line
— Markdown + YAML in `data/`, Astro rendering, a local-first CMS — and makes the
content model explicit, translatable and easier to start with.

## A versioned content model

`data/site.yml` now carries `contentModel: 1`, an integer that is independent of
the app version. The build refuses data written for a newer model and warns when
the marker is missing, so a mismatch fails loudly instead of rendering the wrong
shape.

Posts still live in `data/posts/`, in either shape:

```text
data/posts/<id>/index.md   folder post (attachments live beside it)
data/posts/<id>.md         flat post (no attachments)
```

`npm run migrate:v4` upgrades a 3.x data directory: it pins the marker, moves
`data/__about__/index.md` to `data/pages/about/index.md` and writes a backup
first. Run it with `--dry-run` to see the plan; running it twice is a no-op.

## Pages: about and legal

`data/pages/<id>/index.md` holds the about page and custom pages. Custom pages
render at `/<locale>/p/<id>/`, choose `type: article | html`, and stay hidden
(no route, no sitemap entry) until `visibility: visible`. The footer links
visible pages automatically.

## Translations beside the source

A translation is a sibling file — `index.<lang>.md` for a folder post,
`<id>.<lang>.md` for a flat one. The source declares its language with `lang:`,
and a translation may override `title`, `summary`, `tags` and `image`.
Missing translations fall back to the source with an "untranslated" notice;
`hreflang` only advertises locales that actually have content. A translation
records the `sourceHash` it was made from, so the build flags stale translations
after the source body changes.

This post is translated: open the language switcher, or compare `/zh/post/whats-new-in-4-0/`
with `/en/post/whats-new-in-4-0/`. The Chinese file is marked `aiTranslated: true`,
which is why it shows an AI-translation badge.

## Collections with their own pages

Collections stay an editorial tree in `data/collections.yml`, but membership is
now many-to-many: a post can appear in several collections, and each membership
keeps its group path. Collections support `primary`, `completed` and
`appendMode` (`end` / `start` for new CMS entries).

Every collection has its own page at `/<locale>/collection/<slug>/`, with an
index at `/<locale>/collection/`; slugs come from `slug:` or the slugified name.
The `collections` plugin is now data-only, while the new `magazine` plugin owns
the collection pages and navigation — you can disable the UI without losing the
data, or disable both.

## Tags and featured posts

`data/tags.yml` gives tags canonical names, descriptions and aliases, so
`astrojs` and `Astro` merge in search, filters and related posts. The old
`featured` / `精选` magic tag is replaced by the boolean `featured: true`.

## CMS additions

The CMS gained a **Pages** tab for about/legal content, collection flags in the
collection editor, a multi-collection view on posts, and a magazine plugin entry
with its collection-cover setting. The content index moved to `indexVersion: 2`
so clients see every collection membership.

## Background studio

`data/background/background.yml` is now a layer stack, ordered **top-first**:
the first entry paints above the rest. A layer is an image, a video, or an HTML
layer, and HTML layers come in four kinds:

- `fx` — a preset wash (`aurora`, `gradient`, `mesh`, `noise`) with its own colors and speed.
- `texture` — a mask-based pattern (`grain`, `dots`, `grid`, `scanlines`) with `density` and `rotation`; scan-capable textures can add a moving highlight (`scan: true` plus `angle`, `speed`, `width`, `scanColor`).
- `overlay` — a solid or blurred scrim (`overlayColor`, `overlayOpacity`, `overlayBlur`).
- `custom` — raw HTML.

Video options now live on the video layer itself (`autoplay`, `loop`,
`playbackRate`). The old top-level `videoAutoplay` / `videoLoop` /
`videoPlaybackRate` keys are gone, and so are the theme-wide `overlayLight*` /
`overlayDark*` keys: add an `overlay` layer when you need to dim the background,
so the scrim is visible in the stack.

```yaml
layers:
  # top-first: this texture paints above the aurora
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

The CMS **Background Studio** edits the stack with a live preview, a light/dark
preview, drag-to-reorder (first row = top layer), and a per-layer inspector; new
layers are inserted at the top. The aurora preset itself renders two
independently animated sheets with slightly different periods, so the bands
cross instead of sliding as one image.

## Tooling and performance

- `npm create chronicle-blog my-site` scaffolds a standalone site with starter
  content.
- The asset pipeline emits 480 / 960 / 1440 px WebP + AVIF variants, and pages
  emit `srcset`/`sizes`; the dev server generates variants on demand.
- The build stays a full rebuild by default (documented in `docs/builds.md`);
  `--keep-astro-cache` is available for iterative content work.
- The RSS endpoint stays custom after a feature-parity review, and
  `astro:assets` is reserved for theme-owned images (see `docs/astro-ecosystem.md`).

## Upgrading

1. Back up `data/` (the migration also does this).
2. Run `npm run migrate:v4 -- --dry-run`, then `npm run migrate:v4`.
3. Run `npm run check:astro` and `npm run build:astro`.
4. Review the new pages and translation files in the CMS.

The URL layout for existing posts is unchanged: same post URLs, same sitemap
entries, same rendered about page — the demo migration produced the same 41
pages and 32 sitemap URLs before and after.
