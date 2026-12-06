#!/usr/bin/env node
// Pre-deploy gate. Runs on the CI runner against the build output; makes no HTTP request.
//
// For every URL the sitemap promises:
//   - prerendered page: its HTML exists, is not noindex, and declares a canonical equal to the sitemap URL
//   - otherwise: a Vercel route sends it to the server function (else it would 404 in production)
// Also checks the prerendered page count stays in range.
//
// Usage: node scripts/ci/verify-build.mjs [outputDir]   (default .vercel/output)
// Env:   MIN_PRERENDERED, MAX_PRERENDERED (optional)

import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.argv[2] ?? '.vercel/output';
const staticDir = join(outDir, 'static');
const configPath = join(outDir, 'config.json');
const min = Number(process.env.MIN_PRERENDERED ?? 1);
const max = Number(process.env.MAX_PRERENDERED ?? 1000);

const errors = [];
const fail = (msg) => {
  errors.push(msg);
  console.log(`::error::${msg}`);
};

if (!existsSync(staticDir)) {
  console.log(`::error::${staticDir} not found. Run the build first.`);
  process.exit(1);
}

// ---- sitemap URLs (follow the index to each child sitemap in the build output)
const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
const indexPath = join(staticDir, 'sitemap-index.xml');
if (!existsSync(indexPath)) {
  console.log(`::error::${indexPath} not found.`);
  process.exit(1);
}
const urls = [];
for (const child of locs(readFileSync(indexPath, 'utf8'))) {
  const file = join(staticDir, new URL(child).pathname);
  if (!existsSync(file)) {
    fail(`sitemap index lists ${child}, but ${file} is not in the build`);
    continue;
  }
  urls.push(...locs(readFileSync(file, 'utf8')));
}
if (urls.length === 0) fail('the sitemap lists no URLs');

// ---- server routes from the Vercel build output config
const routes = existsSync(configPath)
  ? (JSON.parse(readFileSync(configPath, 'utf8')).routes ?? []).filter((r) => r.src && r.dest)
  : [];
const servedByFunction = (path) => routes.some((r) => new RegExp(r.src).test(path));

const htmlFor = (path) => {
  const clean = path.replace(/\/+$/, '');
  const candidates = clean === '' ? ['index.html'] : [`${clean.slice(1)}/index.html`, `${clean.slice(1)}.html`];
  return candidates.map((c) => join(staticDir, c)).find((f) => existsSync(f));
};

let prerendered = 0;
let onDemand = 0;
for (const url of urls) {
  const { pathname } = new URL(url);
  const file = htmlFor(pathname);
  if (file) {
    prerendered++;
    const html = readFileSync(file, 'utf8');
    if (/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html)) fail(`${pathname} is noindex but listed in the sitemap`);
    const canonical = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i)?.[1];
    if (canonical !== url) fail(`${pathname} canonical is ${canonical ?? '(missing)'}, sitemap says ${url}`);
    else console.log(`ok   static     ${pathname}`);
  } else if (servedByFunction(pathname)) {
    onDemand++;
    console.log(`ok   on-demand  ${pathname}`);
  } else {
    fail(`${pathname} is in the sitemap but neither prerendered nor routed to a function (404 in production)`);
  }
}

// ---- prerendered page count (all HTML files, not just sitemap ones)
const countHtml = (dir) =>
  readdirSync(dir).reduce((n, name) => {
    const p = join(dir, name);
    return n + (statSync(p).isDirectory() ? countHtml(p) : name.endsWith('.html') ? 1 : 0);
  }, 0);
const totalHtml = countHtml(staticDir);
if (totalHtml < min || totalHtml > max) fail(`${totalHtml} HTML files in the build; expected ${min}-${max}`);

console.log(`\n${urls.length} sitemap URLs: ${prerendered} prerendered, ${onDemand} on demand. ${totalHtml} HTML files in the build.`);
if (errors.length) {
  console.log(`${errors.length} problem(s). Not deploying.`);
  process.exit(1);
}
