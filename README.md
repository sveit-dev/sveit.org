# sveit.org

The Sveit site. Static HTML, CSS and JavaScript, no build step, served by GitHub Pages from the `main` branch through the workflow in `.github/workflows/pages.yml`.

- `index.html`: the page.
- `css/site.css`: tokens, type and layout from the Sveit design system v0.1.
- `js/specimen.js`: the specimen, one change from ticket to merge (NRD-144, pull request #409), defined once. The hero ledger, the problem, the work floor, the controls and the record read it. It also holds the replay clock of the hero ticker and the controls ledger. The identities, times and figures are invented.
- `js/hero.js`: the workshop on the hero, a simulated lane. Project `nord`, lane `api`, owner `k.vale` and the ticket numbers are invented.
- `js/blocks.js`: the interactive blocks under the hero (the problem, the troop builder, the work floor, the scheme, the record). The markup in `index.html` holds each block's default state as plain text, so the page reads in full with scripts off; `data-b`, `data-if` and `<template data-for>` (with its default rows marked `data-static`) name what a small binder at the foot of the file keeps up to date. The binder's comment lists the keys. When the specimen or a block changes, change the default text in `index.html` with it: it must read exactly as the scripts render it at first paint. Every identity, owner and figure in the specimens is invented.
- Without scripts: the inline script in the head puts the class `js` on `<html>`. Controls that only work with scripts carry `js-only` and show only under it; parts marked `nojs` stand in for them.
- `fonts/`: Fragment Mono and Familjen Grotesk, Latin subsets, under the SIL Open Font License 1.1 (`OFL-FragmentMono.txt`, `OFL-FamiljenGrotesk.txt`).
- `favicon.svg`: the Sowilō rune on bottle green.
- `og-record.png`: the link preview, 1200 by 630, the specimen record in the page's type and colours, marked illustrative.
- `404.html`: the page GitHub Pages serves for a missing path. Its links start at the root, since it is served at any path.
- `robots.txt` and `sitemap.xml`: the one page, at `https://sveit.org/`.

The stylesheet and the four scripts are linked with a `?v=` tag in `index.html`, and the stylesheet in `404.html`. Change the tag whenever one of them changes, so no browser keeps an old copy beside a new page.

Local preview: open `index.html` in a browser, or run any static file server in this directory.

Custom domain: add a `CNAME` file holding `sveit.org` and point the domain's DNS at GitHub Pages.
