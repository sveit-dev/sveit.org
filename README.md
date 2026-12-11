# sveit.org

The Sveit site. Static HTML, CSS and JavaScript, no build step, served by GitHub Pages from the `main` branch through the workflow in `.github/workflows/pages.yml`.

- `index.html`: the page.
- `css/site.css`: tokens, type and layout from the Sveit design system v0.1.
- `js/specimen.js`: the specimen, one change from ticket to merge (NRD-144, pull request #409), defined once. The hero ledger, the problem, the work floor, the controls and the record read it. It also holds the replay clock of the hero ticker and the controls ledger. The identities, times and figures are invented.
- `js/hero.js`: the workshop on the hero, a simulated lane. Project `nord`, lane `api`, owner `k.vale` and the ticket numbers are invented.
- `js/blocks.js`: the interactive blocks under the hero (the problem, the troop builder, the work floor, the scheme, the record). The markup in `index.html` carries `{{holes}}`, `data-if` and `<template data-for>`; a small binder at the foot of the file fills them. Every identity, owner and figure in the specimens is invented.
- `fonts/`: Fragment Mono and Familjen Grotesk, Latin subsets, under the SIL Open Font License 1.1 (`OFL-FragmentMono.txt`, `OFL-FamiljenGrotesk.txt`).
- `favicon.svg`: the Sowilō rune on bottle green.

The stylesheet and the four scripts are linked with a `?v=` tag in `index.html`. Change the tag whenever one of them changes, so no browser keeps an old copy beside a new page.

Local preview: open `index.html` in a browser, or run any static file server in this directory.

Custom domain: add a `CNAME` file holding `sveit.org` and point the domain's DNS at GitHub Pages.
