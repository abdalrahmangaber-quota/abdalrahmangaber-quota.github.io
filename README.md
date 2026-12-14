# 0xΛBDØ_ — portfolio

Static site. No framework, no build step, no npm install. Open `index.html` and it runs.

```
index.html    markup and section shells
styles.css    design tokens, dark and light themes, RTL rules
data.js       every project, team, version, timeline entry and interface string
app.js        rendering, navigation, filters, search, detail pages, lab demos
fonts/        self-hosted Space Grotesk, Inter, JetBrains Mono, IBM Plex Sans Arabic
assets/       favicon and the social preview image
```

## Editing content

Everything a visitor reads lives in `data.js`. Nothing in the markup carries a project
count: the number on the hero strip, the section header and the filters is calculated
from `DATA.projects.length` at load, and versions never add to it.

### `DATA.meta`
`name`, `handle`, `email`, `github`, `linkedin` (empty until the profile URL exists),
`cv` (empty until a PDF is supplied), `availability` (`open` | `limited` | `closed`) and
`availabilityNote` for the hero pill.

### `DATA.projects` — one object per project, 22 of them
| field | meaning |
| --- | --- |
| `id` | stable slug, used in URLs and cross links |
| `num` | display order on the card |
| `name`, `latin` | name, plus an optional Latin line for an Arabic name |
| `cats` | any of `mobile web ai desktop games security embedded academic` |
| `status` | `live done dev proto test paused verify` |
| `platforms` | short platform labels, printed LTR in both languages |
| `stack` | technology tags, shown on the card and in the detail |
| `github`, `demo` | real URLs only. Empty string means the section says there is none |
| `featured` | `true` gives the card the wider two-column frame |
| `art` | line-art motif for the card: `orbit`, `grid`, `arch`, `cube` |
| `en`, `ar` | `tag`, `overview`, `problem`, `idea`, `features[]`, `architecture` |
| `note` | optional callout: what still needs confirming |

A version, edition or platform port is **not** a project. It goes in `DATA.versions`.

### `DATA.versions` — keyed by project id
```js
spyant: [{ label: { en: "Case platform, V8", ar: "منصة القضايا، V8" },
           en: ["...", "..."], ar: ["...", "..."] }]
```
Grouped under the project in the detail page and never counted separately.

### `DATA.cats` and `DATA.statuses`
The nine category filters and the eight status filters, each with an `I18N` key.
A project can sit in several categories. Adding a category here adds the chip.

### `DATA.teams`
`name`, `role`, `body`, `mine` (the documented contribution), and `ids` of related projects.

### `DATA.stack` and `DATA.timeline`
Technology groups, each item listing the project ids that use it, and the dated build log.
A timeline entry links to its projects. Real dates only.

### `I18N.en` / `I18N.ar`
Interface strings, including every section heading, filter label and detail-page section
title. Both objects must keep the same keys; the page falls back to English if a key is
missing in Arabic.

## Placeholders still open

- `meta.linkedin` — the button says the link is pending instead of pointing nowhere.
- `meta.cv` — the CV button stays disabled until a PDF is added and named here.
- Contact form — validates and shows what it would send, then states that no mail
  service is connected. It never reports a fake success.
- Social preview — `assets/og.png` is a real capture of the hero. Once the site has a
  domain, point `og:image` at the absolute URL; some scrapers ignore relative paths.

## Checks run

Rendered in headless Chrome at 1440, 834 and 390 px, in both languages and both themes:
no console errors, no horizontal scroll, and the filters, search, detail pages, language
switch and theme switch were exercised in each combination.
