---
name: add-portfolio-project
description: 'Use when adding a new project to the "Projects" or "Recent Work" sections of the amitupadhyay.com portfolio site, or updating the RSS feed with a new launch.'
---

# Adding a Project to the Portfolio

## Steps

1. Add an entry to the `projects` array in `src/data/projects.ts` (type `Project`): `slug` (also the `/projects#slug` anchor), `title`, `tagline`, `category`, `image` (path under `public/`), `live`, `github`, `stack`, `metrics` (2 label/value pairs; the first shows as the badge on the home card), `problem`, `constraints` (list), `design` (list), `tradeoff`, `lesson`.
2. To feature it on the homepage "Systems I've Shipped" strip, add its `slug` to the `featured` array in `src/pages/index.astro`. Otherwise it appears under "Also building" only if added to `ecosystem` there.
3. Add the project image to `public/` at the path referenced (aspect ratio should match existing images — wide screenshot style).
4. Add a launch entry to `src/pages/rss.xml.js`'s `items` array (`title`, `description`, `pubDate`, `link`) — this file is hand-maintained, not generated.
5. Keep `problem`/`tradeoff`/`lesson` copy factual and specific (e.g. "WebAssembly unlocks powerful client-side capabilities without server costs") — this is the site's differentiator versus generic portfolio copy.
