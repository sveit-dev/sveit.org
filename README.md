# sveit.org

The Sveit site. Static HTML, CSS and JavaScript, no build step. A push to `main` deploys it to Cloudflare as a Worker with static assets, through the workflow in `.github/workflows/cloudflare.yml`.

- `index.html`: the page.
- `css/site.css`: tokens, type and layout from the Sveit design system v0.1.
- `js/specimen.js`: the specimen, one change from ticket to merge (NRD-144, pull request #409), defined once. The hero ledger, the problem, the work floor, the controls and the record read it. It also holds the replay clock of the hero ticker and the controls ledger. The identities, times and figures are invented.
- `js/hero.js`: the workshop on the hero, a simulated lane. Project `nord`, lane `api`, owner `k.vale` and the ticket numbers are invented.
- `js/blocks.js`: the interactive blocks under the hero (the problem, the troop builder, the work floor, the scheme, the record). The markup in `index.html` holds each block's default state as plain text, so the page reads in full with scripts off; `data-b`, `data-if` and `<template data-for>` (with its default rows marked `data-static`) name what a small binder at the foot of the file keeps up to date. The binder's comment lists the keys. The default is the complete state, the one a reader without scripts gets: every block at rest, the work floor at the merge with its record complete, the problem on Accountability without Sveit. Once scripts run, two blocks start their animation from another step: the work floor at intake, and under reduced motion the problem on "with Sveit". Every other block reads at first paint exactly as the default. When the specimen or a block changes, change the default in `index.html` with it. Every identity, owner and figure in the specimens is invented.
- Without scripts: the inline script in the head puts the class `js` on `<html>`. Controls, and phrases that promise them, carry `js-only` and show only under it; parts marked `nojs` stand in for them. Parts that stay visible but only act with scripts (the diagram parts, the ledger rows) carry `tabindex="-1"` and `data-js-focus`; the scripts put them back in the tab order.
- `fonts/`: Fragment Mono and Familjen Grotesk, Latin subsets, under the SIL Open Font License 1.1 (`OFL-FragmentMono.txt`, `OFL-FamiljenGrotesk.txt`).
- `favicon.svg`: the Sowilō rune on bottle green.
- `og-record.png`: the link preview, 1200 by 630, the specimen record in the page's type and colours, marked illustrative.
- `404.html`: the page served for a missing path. Its links start at the root, since it is served at any path.
- `robots.txt` and `sitemap.xml`: the one page, at `https://sveit.org/`.

The stylesheet and the four scripts are linked with a `?v=` tag in `index.html`, and the stylesheet in `404.html`. Change the tag whenever one of them changes, so no browser keeps an old copy beside a new page.

Local preview: open `index.html` in a browser, or run any static file server in this directory.

Publishing: `.github/cloudflare/publish.sh` copies the site's own files into `dist/` and fails on any top-level entry it does not know, so nothing else in the repository is served. `_headers` in the same folder sets the response headers and is never served as a file. The domain, its DNS records and the redirect from `www` are kept in the zone's own configuration, outside this repository.
