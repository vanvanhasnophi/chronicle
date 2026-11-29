---
title: Profile Configuration
lang: en
date: 2026-11-28
updatedAt: 2026-11-29
tags: guide, profile
author: Eightyfor
status: published
font: sans
---

`data/profile.yml` is the site's identity file. In 4.0 it can hold **multiple profiles**, not just one author: the `site` profile drives the site author card, and project or guest profiles can be referenced by friends cards.

![Profiles in the Manager](profiles.png "Manager → Settings → Profiles")

## The file shape

```yaml
profiles:
  site:
    kind: person
    name: Eightyfor
    bio: Writing about local-first publishing.
    loc: Shanghai
    link: https://example.com
    accounts:
      - platform: GitHub
        handle: eightyfor
        url: https://github.com/eightyfor
    avatar: ''
```

The old single-profile shape is still accepted:

```yaml
kind: person
name: Eightyfor
bio: Writing about local-first publishing.
```

It is normalised to `profiles.site`, so templates and plugins see the same data either way.

## Fields

| Field | Type | Notes |
|---|---|---|
| `kind` | `person` \| `project` | Used by profile pickers and cards. |
| `name` | string | Required. |
| `avatar` | image URL/path | Empty triggers avatar discovery. |
| `bio` | string | Used by author cards and as the friends intro fallback. |
| `loc` | string | Optional location. Old data may use `location`; it is normalised. |
| `link` | URL | The profile's home link. |
| `accounts` | array | `platform`, `handle`, `url` entries. |
| `attributes` | object | Free-form extras for templates. |
| `i18n` | object | Per-locale overrides. |

## Avatar discovery

If `avatar` is empty, Chronicle looks for:

```text
data/avatar/<profile-id>.<ext>
data/avatar/<profile-id>/<first-image>
```

The first match wins. For the `site` profile that means `data/avatar/site.jpg` or `data/avatar/site/…`; a legacy file such as `data/avatar/meow.jpg` is picked up when the profile id matches. Set `avatar` explicitly if you want to override discovery.

## What uses the profile

- **Author card** at the end of an article (if the reading-experience plugin enables it) uses the `site` profile.
- **Post bylines** accept `$site$` as the author token; it resolves to the `site` profile's name.
- **Friends cards** reference a profile by id and inherit its name, avatar, bio and link.
- **About page** is separate: it is a normal Markdown page at `data/pages/about/` and does **not** automatically render the profile card.

## About is a page, not a profile

The About page lives at:

```text
data/pages/about/index.md
```

It renders at `/<locale>/p/about/` and is edited like any other static page. Its title, summary and body come from Markdown frontmatter, not from `profile.yml`. The old `showProfileCard` / `aboutPage` settings are gone; if you want a profile card on the page, place one in the Markdown or build a page-specific block.

![About page](about.png "The About page as a normal static page")

## Editing profiles

Use **Settings → Profiles** in the Manager, or edit `data/profile.yml` directly. The Manager supports adding/deleting profiles, avatar selection, account links and per-locale display data.

Keep the `site` id for the main author; other ids are free-form but should stay stable, because friends cards and post bylines reference them.
