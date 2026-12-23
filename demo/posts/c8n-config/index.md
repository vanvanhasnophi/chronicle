---
title: Collections Configuration
lang: en
date: 2026-11-28
updatedAt: 2026-11-29
tags: guide, collections
author: Eightyfor
status: published
font: sans
---

Collections turn loose posts into a guided series. A collection is a tree of post ids and groups; the site renders an overview at `/collection/`, a detail page at `/collection/<slug>/`, and an optional navigation panel on every article that belongs to it.

![A collection page](collection.png "A collection page with its cover and node tree")

## Where the data lives

```text
data/
  plugins/collections/config.yml      plugin switch + post navigation
  plugins/collections/content.yml     collections tree
```

Legacy sites can keep `data/collections.yml` or a `collections:` section in `data/site.yml`; the plugin reads those as a fallback. The Manager writes the 4.0 files.

Config:

```yaml
# data/plugins/collections/config.yml
enabled: true
post:
  collectionNav:
    enabled: true
    alwaysCollapsed: false
```

- `enabled` is the plugin switch.
- `post.collectionNav.enabled` shows the collection panel on article pages.
- `post.collectionNav.alwaysCollapsed` starts the panel collapsed.

## Collection fields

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

| Field | Purpose |
|---|---|
| `name` / `slug` | Canonical identity and URL. Both are required. |
| `description` | Shown on the collection overview and detail page. |
| `cover` | Optional cover image. |
| `nodes` | Ordered tree of posts and groups. |
| `primary` | Default collection when a post belongs to several. |
| `completed` | Marks the series as finished. |
| `appendMode` | Where the CMS inserts a newly added post: `end` or `start`. |
| `i18n` | Per-locale name/title and description overrides. |

## Node types

A **post node** references an existing post by id:

```yaml
- id: comments-config
  type: post
```

A **group node** is a heading with children:

```yaml
- id: ''
  type: group
  title: Configuration
  children:
    - id: site-config
      type: post
```

`id` must be empty on groups; the title is what readers see. Groups can nest. The order in `nodes` is the order on the collection page and in the article sidebar.

## Routes and navigation

- `/collection/` — all visible collections, with covers and descriptions.
- `/collection/<slug>/` — one collection, rendered as a tree.
- Article sidebar — the collection panel, when `post.collectionNav.enabled` is true.
- Prev/next — configured in the reading-experience plugin. When its `prevNextScope` is `collection`, navigation follows the collection order rather than the global post order.

A post can belong to multiple collections. The `primary` collection is used when the UI needs one default.

## Covers

The cover image is rendered on the collection card and at the top of the detail page. The magazine plugin owns the cover presentation (`data/plugins/magazine/config.yml`, `covers: true`); the collection itself only stores the image path.

Choose an image whose subject works at its natural aspect ratio. The detail page shows it as the sharp foreground cover—centered and capped at 480px tall—and never uses it as a blurred page background.

## Editing in the Manager

Open **Settings → Plugins → Collections**:

- add, reorder and delete collections;
- drag posts and groups in the tree;
- pick a cover;
- edit localized names and descriptions;
- set `primary`, `completed` and `appendMode`.

The Manager writes `data/plugins/collections/content.yml`. If you edit by hand, keep post ids identical to the post directory/file names; a missing id is skipped rather than rendering a dead link.

## What changed in 4.0

- Content moved from `data/collections.yml` to `data/plugins/collections/content.yml`.
- Behavior moved to `data/plugins/collections/config.yml`.
- The collection editor is a tree widget; groups can nest.
- Covers and localized descriptions are first-class fields.
- The article sidebar is a plugin setting, not a core page setting.

Legacy files still build, but new collections should use the plugin paths.
