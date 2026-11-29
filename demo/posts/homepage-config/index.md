---
title: Homepage Configuration
lang: en
date: 2026-11-28
updatedAt: 2026-11-29
tags: guide, site
author: Eightyfor
status: published
font: sans
---

The homepage is configured inside `homepage` in `data/site.yml`. This article covers the layout modes, the card system, recent-update behavior and the footer links. Site identity and syndication live in [Site Configuration](post://site-config); colors, fonts and background live in [Appearance Configuration](post://appearance-config).

![Homepage settings in the Manager](settings.png "Manager → Settings → Site")

## Layout modes

`homepageMode` accepts three values:

| Mode | What it renders |
|---|---|
| `cover` | Full-screen cover with the site name and a short intro. |
| `split` | Split hero with the site name on one side and homepage cards beside it. |
| `cards` | Card-first homepage without the split hero. |

`cover` does not use the card area, so the width and column settings are disabled in that mode.

`cardFlowMaxWidth` caps the whole card area, including the footer, from 480 to 2400 px. Per-column widths still apply inside it.

## Columns and cards

`cardColumns` is the 4.0 layout system. It accepts up to three columns; each column has a `width` and an ordered `cards` list:

```yaml
homepage:
  cardFlowMaxWidth: 1400
  cardColumns:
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

Card types:

- `intro` — site name and description.
- `recent` — latest posts.
- `author` — the `site` profile card.
- `taxonomy` — quick links to tags/categories.
- `activity` — recent Git activity.

Cards may repeat, but a repeated card usually looks like a mistake. When `cardColumns` is set, it replaces the legacy `cardVisibility` and `singleColumnHomepage` toggles.

## Recent updates

`recentUpdates` controls the activity card:

```yaml
homepage:
  recentUpdates:
    staleDays: 30
    aggregateDays: 7
```

- `staleDays` — after this many days without a commit, the card shows a “it has been a while” message instead of activity details.
- `aggregateDays` — commits inside this window are grouped into one update list.

## Footer links

Footer links are part of `homepage`:

```yaml
homepage:
  footer:
    links:
      - label: About
        target: page
        value: about
      - label: Privacy
        target: page
        value: privacy
      - label: GitHub
        target: external
        value: https://github.com/vanvanhasnophi/chronicle
        newTab: true
```

`target` is `external`, `page` or `post`:

- `external` — `value` must start with `http(s)://` or `mailto:`.
- `page` — `value` is the page id; the link resolves to `/<locale>/p/<id>`.
- `post` — `value` is the post id.

When `links` is empty, Chronicle falls back to RSS, About and Privacy (if available). Once you add links, the list is authoritative: RSS is not added automatically, so include it yourself if you still want the feed link.

## Rendered result

![Rendered homepage](home.png "The homepage produced by these settings")

Changes are read at build time. Rebuild with `npm run build`, or keep `npm run dev` running while editing.
