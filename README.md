# sveit.org

The Sveit site. Static HTML, CSS and JavaScript, no build step, served by GitHub Pages from the `main` branch through the workflow in `.github/workflows/pages.yml`.

- `index.html`: the home page, six beats: the hero floor, one change followed by scroll, nine rules to try, the measured result, the troop builder and the contact. It holds every block in its complete default state as plain markup, so it reads in full with scripts off: the hero at its first frame, the change at the merge with its record complete, the first rule, two lanes in the builder.
- `css/home.css` and `js/home.js`: the home page's stylesheet and script. `js/home.js` holds the specimen as the home page tells it, the five troops, and the functions that printed the default markup in `index.html`; when a block or the specimen changes there, change the default in `index.html` with it. The home page also loads `js/worlds.js` for the station drawings.
- On the home page the world moves on by itself about every seven seconds while the hero is on screen, until a visitor picks one. A pick is stored as `sveit-world`; nothing is stored without one. Under reduced motion nothing moves and the world stays. The floor has one Pause control.
- `access/index.html`: the record, the limits and the controls in full, the page that was the home page until 25 December 2026. It uses `css/site.css` and the four scripts below, one folder up.
- `css/site.css`: tokens, type and layout of the access page, from the Sveit design system v0.1.
- `js/specimen.js`: the specimen, one change from ticket to merge (NRD-144, pull request #409), defined once. The hero ledger, the problem, the work floor, the controls and the record read it. It also holds the replay clock of the hero ticker and the controls ledger. The identities, times and figures are invented.
- `js/hero.js`: the workshop on the hero, a simulated lane. Project `nord`, lane `api`, owner `k.vale` and the ticket numbers are invented.
- `js/blocks.js`: the interactive blocks under the hero (the problem, the troop builder, the work floor, the scheme, the record). The markup in `index.html` holds each block's default state as plain text, so the page reads in full with scripts off; `data-b`, `data-if` and `<template data-for>` (with its default rows marked `data-static`) name what a small binder at the foot of the file keeps up to date. The binder's comment lists the keys. The default is the complete state, the one a reader without scripts gets: every block at rest, the work floor at the merge with its record complete, the problem on Accountability without Sveit. Once scripts run, two blocks start their animation from another step: the work floor at intake, and under reduced motion the problem on "with Sveit". Every other block reads at first paint exactly as the default. When the specimen or a block changes, change the default in `index.html` with it. Every identity, owner and figure in the specimens is invented.
- Without scripts: the inline script in the head puts the class `js` on `<html>`. Controls, and phrases that promise them, carry `js-only` and show only under it; parts marked `nojs` stand in for them. Parts that stay visible but only act with scripts (the diagram parts, the ledger rows) carry `tabindex="-1"` and `data-js-focus`; the scripts put them back in the tab order.
- `fonts/`: Fragment Mono and Familjen Grotesk, Latin subsets, under the SIL Open Font License 1.1 (`OFL-FragmentMono.txt`, `OFL-FamiljenGrotesk.txt`).
- `favicon.svg`: the Sowilō rune on bottle green.
- `og-record.png`: the link preview, 1200 by 630, the specimen record in the page's type and colours, marked illustrative.
- `404.html`: the page GitHub Pages serves for a missing path. Its links start at the root, since it is served at any path.
- `robots.txt` and `sitemap.xml`: the two pages, `https://sveit.org/` and `https://sveit.org/access/`.

The stylesheets and the scripts are linked with a `?v=` tag in `index.html` and `access/index.html`, and the stylesheet in `404.html`. Change the tag whenever one of them changes, so no browser keeps an old copy beside a new page.

Local preview: open `index.html` in a browser, or run any static file server in this directory.

Custom domain: add a `CNAME` file holding `sveit.org` and point the domain's DNS at GitHub Pages.
