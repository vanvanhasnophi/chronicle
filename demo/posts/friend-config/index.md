---
title: Friends Configuration
lang: en
date: 2026-11-28
updatedAt: 2026-11-29
tags: guide, friends
author: Eightyfor
status: published
font: sans
---

The friends page is a plugin-owned blogroll at `/<locale>/friends/`. In 4.0 a card no longer duplicates a name, avatar and bio: it points at a **profile**, and the profile supplies the identity.

![Friends page](friends.png "The friends page rendered from the friends plugin")

## Where the data lives

```text
data/
  profile.yml                       profiles (shared by author cards and friends)
  plugins/friends/config.yml        enabled + globalStyle
  plugins/friends/content.yml       cards
```

Legacy sites can still keep `data/friends.yml` or a `friends:` section in `data/site.yml`; Chronicle reads those as a fallback. The Manager writes the 4.0 plugin files. Run `npm run migrate:plugins` to move legacy data.

The config file holds behavior:

```yaml
# data/plugins/friends/config.yml
enabled: true
globalStyle: left-sm
```

`globalStyle` is one of:

| Style | Result |
|---|---|
| `left-sm` | Small avatar on the left, compact cards, more per row. |
| `left-lg` | Large avatar on the left, fewer cards per row. |
| `top-lg` | Large image on top, feature-style cards. |

>[!NOTE]
> `friendsGlobalStyle` is deprecated but still works. Use `globalStyle` instead.

![Friends page in different globalStyle values](image.png "Different globalStyle values for the friends page" =x600)

## Cards

Cards live in `data/plugins/friends/content.yml`:

```yaml
cards:
  - profile: astro
    intro: The web framework behind Chronicle's static site generation.
    featured: true
    visible: true
  - profile: markdown
    intro: The plain-text syntax that powers every post.
```

| Field | Purpose |
|---|---|
| `profile` | Id of an entry in `data/profile.yml`. Supplies name, avatar, bio and link. |
| `intro` | Optional override for the profile bio shown on the card. Leave empty to use the bio. |
| `featured` | Pin the card to the top, regardless of drag order. |
| `visible` | Set to `false` to hide the card without deleting it. |
| `storyPostId` | Optional post id to link as a related story. |

The legacy fields `name`, `avatar`, `link` and `homeUrl` still exist as advanced fields for old data, but new cards should use `profile`. `homeUrl` is accepted as an alias of `link`, so older card data keeps working.

## Profiles are the identity source

`data/profile.yml` can hold multiple profiles:

```yaml
profiles:
  astro:
    kind: project
    name: Astro
    avatar: https://astro.build/favicon.svg
    bio: The web framework behind Chronicle's static site generation.
    link: https://astro.build
  markdown:
    kind: project
    name: Markdown
    bio: The plain-text syntax that powers every post.
    link: https://commonmark.org
```

The old single-profile shape (`name`, `bio`, `avatar` at the top level) is still read as the `site` profile. A card can reference `site` like any other profile.

Profiles can be edited under **Settings → Profiles** in the Manager. Friends cards are under **Settings → Plugins → Friends**.

## Ordering and visibility

The card order in `content.yml` is the render order. `featured: true` lifts a card above the rest; `visible: false` removes it without losing its copy. Drag-and-drop in the Manager writes the same array order.

The friends page is a normal plugin page: turn the plugin off in `config.yml` (`enabled: false`) to remove it from the build without deleting the cards.
