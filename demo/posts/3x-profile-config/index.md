---
title: 3.x Profile Configuration
lang: en
image: /branding/og-aurora.png
date: 2026-08-04
updatedAt: 2026-11-29
tags: guide, archive
author: Eightyfor
status: published
font: sans
---

## 3.x Profile Configuration

3.x kept the author profile in `data/profile.yml`: name, bio, location, links and avatar.

### Profile fields

```yaml
name: Eightyfor
bio: Author of the site.
location: GitHub
links:
  - label: GitHub
    url: https://github.com/vanvanhasnophi/chronicle
```

The avatar was discovered from `data/avatar/`. The about page was a separate `data/__about__/index.md` file with its own layout.

### 4.0 change

In 4.0 the about content is a normal page at `data/pages/about/index.md`, with translations beside it. The profile file still exists for author cards and SEO; see [Profile Configuration](../../post/profile-config/).
