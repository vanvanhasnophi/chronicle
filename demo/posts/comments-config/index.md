---
title: Comments Configuration
lang: en
date: 2026-11-28
updatedAt: 2026-11-29
tags: guide, comments
author: Eightyfor
status: published
font: sans
---

Comments are a plugin feature in 4.0. The plugin can read a static JSON thread from disk or talk to a self-hosted Waline server; there is no other backend adapter in the current code.

![Comments settings](settings.png "Manager → Settings → Plugins → Comments")

## Where the settings live

```text
data/
  plugins/comments/config.yml     plugin switch + comment settings
  comments/<post-id>.json         static comment threads
```

A legacy site may still have a top-level `comments:` block in `data/site.yml`; it is read as a fallback. The Manager writes the plugin file:

```yaml
# data/plugins/comments/config.yml
enabled: true
comments:
  comments: true
  backend: ''
  walineServerUrl: ''
  attitude: true
  showGeoAddress: true
  imageUploadEnabled: false
  imageUploadEndpoint: ''
  imageUploadToken: ''
```

`enabled` is the plugin switch. The nested `comments.comments` is the post-page switch; both must be on for comments to render.

## Static JSON

`backend: ''` reads `data/comments/<post-id>.json` at build time:

```json
[
  {
    "id": "c1",
    "name": "Reader",
    "content": "<p>A comment.</p>",
    "date": "2026-11-28T10:00:00.000Z"
  }
]
```

This mode is **read-only**: there is no submission form and no pending queue. It is useful for importing an existing thread, an archive, or a small set of curated comments. To accept new comments, use Waline.

## Waline

Set:

```yaml
comments:
  backend: waline
  walineServerUrl: https://comments.example.com
```

`walineServerUrl` is the server root — do not append `/api/comment`; the adapter adds the API path. Comments are fetched and submitted over Waline's headless REST API and rendered with Chronicle's own markup, so no Waline script or SDK is loaded.

Each post uses `/post/<post-id>` as its Waline path, so all locales share one thread. The thread hydrates when it scrolls into view.

Waline-only switches:

- `attitude` — like/dislike reactions.
- `showGeoAddress` — show the commenter's derived location, never the raw IP.
- `imageUploadEnabled` — allow images in comments.
- `imageUploadEndpoint` / `imageUploadToken` — the image host used for uploads.

## Moderation

Moderation belongs to Waline. Open `https://<your-server>/ui` and sign in with the administrator account to approve, hide or delete comments.

Whether a new comment is published immediately or held for review is controlled by the Waline server's `COMMENT_AUDIT` environment variable — not by Chronicle:

- `COMMENT_AUDIT=true` — new comments wait for approval.
- unset or `false` — new comments appear immediately.

Spam checks, email notifications and IP handling are also server-side Waline settings. The Manager has no comment-management panel.

## Turning comments off

Set the plugin's top-level `enabled: false` to remove comments from every post. Set `comments.comments: false` to keep the plugin installed but hide the block. The two switches are intentional: the first is installation-level, the second is page-level.
