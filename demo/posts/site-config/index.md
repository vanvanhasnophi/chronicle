---
title: Site Configuration
lang: en
date: 2026-11-28
updatedAt: 2026-12-20
tags: guide, site
author: Eightyfor
status: published
font: sans
---

`data/site.yml` holds the **core** settings for a Chronicle 4.0 site. In 4.0 the file is no longer the only configuration file: plugins keep their own config next to their content, and the background has its own file. This guide maps where each setting actually lives and how the pieces fit together.

![Rendered site](site-home.png "The site configured by these settings")

## The 4.0 configuration layout

```text
data/
  site.yml                     site identity, homepage, appearance, RSS, analytics
  background/background.yml    background media and layer stack
  plugins/
    <plugin-id>/config.yml     plugin switch + behavior
    <plugin-id>/content.yml    plugin-owned content (friends, collections)
  posts/index.json             generated — never edit
```

Three rules matter:

1. **Core stays in `data/site.yml`.** Site name, homepage layout, appearance, RSS, analytics, and the post header live there.
2. **Plugin behavior lives in `data/plugins/<id>/config.yml`.** The Manager writes these files when you save a plugin settings page.
3. **Friends and collections keep their data in `content.yml`.** Their config files only hold switches and layout behavior.

Older sites may still have `friends:`, `collections:`, `comments:` or `reading-experience:` blocks in `site.yml`, or root `friends.yml` / `collections.yml`. Chronicle reads those as a fallback so a half-migrated site keeps building. Run `npm run migrate:plugins` when you want to move them into `data/plugins/`.

The `contentModel: 1` key pins the data layout. Leave it alone unless a migration explicitly changes it.

## Site identity

`homepage` starts with the values used in the header, footer, RSS and metadata:

```yaml
homepage:
  siteName: Chronicle
  siteDescription: Chronicle — a local-first, git-backed Jamstack blog.
  icpNumber: ''
```

- `siteName` is required.
- `siteDescription` is the default description for the homepage and feed.
- `icpNumber` is the optional China ICP filing number; empty hides it.

## Homepage and appearance

Homepage layout and footer links are covered in [Homepage Configuration](post://homepage-config). Color scheme, fonts, base colors, branding and the background layer stack are covered in [Appearance Configuration](post://appearance-config).

Both still live in the same data root: homepage and appearance in `data/site.yml`, the background in `data/background/background.yml`. This article covers the rest of the core file.

## Language packs and color locking

> **Applies to 4.1.0 and later.**

The Appearance page manages both language packs and color locking. The values live in `data/site.yml`:

```yaml
language:
  singleLang: true
  enabled:
    - zh-CN
    - en
appearance:
  lockColorScheme: false
```

- `language.singleLang` (default `true`) builds only the first enabled pack at the deployment root: no language prefix, no language routes, and no language menu. Set it to `false` to build one prefixed route tree per enabled pack.
- `language.enabled` is the ordered list of enabled template packs. **The first entry is the default language.** In the Appearance page's language manager, drag packs between the disabled and enabled columns or use the arrows; drag the enabled list to reorder it.
- **Color locking** uses `appearance.lockColorScheme`: when true readers stay on `appearance.colorScheme`, the reader switch is hidden, and a light or dark lock removes the unused color CSS at build time. `follow` keeps both schemes because the operating system still chooses.
- Available packs are listed in `packages/template-astro/src/locales/registry/builtin.json` (built-in) and `registry/installed.json` (installed); each pack is one `src/locales/<code>.json` dictionary. Install a pack from npm on the Plugins page or with `npx chronicle-gen language add <package>`, then enable it in the Appearance page.

Language management stays in the Appearance page for 4.1 and is planned to split into its own page in the next major release. Since 4.1.0, `appearance.locale` is no longer used; `appearance.theme` was renamed to `appearance.colorScheme` (the old key is still read as a fallback). See [Appearance Configuration](post://appearance-config).

## RSS and analytics

```yaml
rss: true

analytics:
  enabled: false
  backend: ''
```

`rss` toggles `/rss.xml` and the footer feed link. `analytics.enabled` is the master switch; `backend` selects one of:

- `ga` — Google Analytics via gtag
- `cloudflare` — Cloudflare Web Analytics
- `umami` — self-hosted Umami
- `plausible` — self-hosted Plausible
- `baidu` — Baidu Analytics

Only the fields for the selected backend are used. Leave `enabled: false` and `backend: ''` for a fully static site with no third-party scripts.

## Post header and reading experience

The post header remains a core setting:

```yaml
post:
  meta:
    metaUpdated: true
    metaStats: true
    metaAiBadge: true
    showTags: true
```

These toggle the updated date, word count / reading time, AI badge, and tags on article pages.

Everything after the article — table of contents, related posts, prev/next, author card, share buttons, floating TOC — is owned by the `reading-experience` plugin and stored in `data/plugins/reading-experience/config.yml`. Edit it under **Settings → Plugins → Reading Experience** or directly in the file. Do not look for `toc` or `endOfArticle` inside `site.yml` unless you are on a legacy layout.

## Plugins

Plugin settings are separate from `site.yml`. The Manager writes:

| Plugin | Config | Content |
|---|---|---|
| `search` | `data/plugins/search/config.yml` | — |
| `comments` | `data/plugins/comments/config.yml` | comments in `data/comments/<post>.json` |
| `reading-experience` | `data/plugins/reading-experience/config.yml` | — |
| `friends` | `data/plugins/friends/config.yml` | `data/plugins/friends/content.yml` |
| `collections` | `data/plugins/collections/config.yml` | `data/plugins/collections/content.yml` |
| `slides` | `data/plugins/slides/config.yml` | — |
| `magazine` | `data/plugins/magazine/config.yml` | — |
| `ai-enhance` | `data/plugins/ai-enhance/config.yml` | — |

Each config starts with `enabled: true|false`. Disable a plugin there instead of deleting its page; the site and the Manager both respect the switch.

A plugin's schema is the source of truth for its fields. The files under `packages/template-astro/src/plugins/<id>/schema.json` are what the Manager renders, so a setting is valid only if it appears there (or in the core schemas under `packages/template-astro/schemas/`).

## Editing workflow

You can use either path:

- **Manager** — `npm run dev:cms`, then Settings → Site / Appearance / Plugins. Forms write the same YAML files and preserve unrelated keys.
- **Editor** — change `data/site.yml`, `data/background/background.yml` or a plugin config directly, then run `npm run dev` or `npm run build`.

After a config change, verify with:

```bash
npm run check:astro
npm run build
```

`data/posts/index.json` is generated by the build and CMS. Do not edit it by hand; it is rewritten from frontmatter and collections.

## Migrating from 3.x

The 3.x layout kept `aboutPage`, comments, collections, friends and reading settings inside `site.yml`. 4.0 moves the about page to `data/pages/about/`, plugin behavior to `data/plugins/<id>/config.yml`, and content to `content.yml` files.

Use:

```bash
npm run migrate:v4 -- --dry-run
npm run migrate:v4
npm run migrate:plugins
```

Run the dry run first, keep the automatic backup, and only then edit the files by hand. Legacy keys are still read during the transition, but new settings should go into the 4.0 locations.
