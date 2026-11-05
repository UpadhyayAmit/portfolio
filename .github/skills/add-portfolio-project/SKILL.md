---
name: add-portfolio-project
description: 'Use when adding a new project to the "Projects" or "Recent Work" sections of the amitupadhyay.com portfolio site, or updating the RSS feed with a new launch.'
---

# Adding a Project to the Portfolio

## Steps

1. Add an entry to the `projects` array in `src/pages/projects.astro` — fields: `title`, `tagline`, `image` (path under `public/`), `stack` (string array), `description`, `lesson` (one-sentence engineering takeaway), `category`, `metrics` (2 label/value pairs), `live`, `github`.
2. If the project should also appear on the homepage "Recent Work" strip, add a matching entry to the `recentWork` array in `src/pages/index.astro` (shape: `name`, `category`, `stack`, `description`, `metric`, `image`, `github`, `live`).
3. Add the project image to `public/` at the path referenced (aspect ratio should match existing images — wide screenshot style).
4. Add a launch entry to `src/pages/rss.xml.js`'s `items` array (`title`, `description`, `pubDate`, `link`) — this file is hand-maintained, not generated.
5. Keep `lesson`/description copy factual and specific (e.g. "WebAssembly unlocks powerful client-side capabilities without server costs") — this is the site's differentiator versus generic portfolio copy.
