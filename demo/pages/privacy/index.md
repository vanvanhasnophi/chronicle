---
title: Privacy
kind: legal
status: published
effectiveDate: 2026-11-25
updatedAt: 2026-11-25
summary: How the Chronicle demo handles your data.
---

This is a demo privacy page. The Chronicle template itself has no backend: the
static site reads Markdown and YAML from `data/` at build time and serves plain
files. Comments, search and the CMS are optional plugins — disable them in
`data/site.yml` if you do not use them.

Legal pages are drafts until you set `status: published`; once published they
get a route at `/<locale>/legal/<id>/`, a sitemap entry and a footer link.
