#!/usr/bin/env node
// Weekly live check: every sitemap URL must answer 200, be indexable and declare its own canonical.
// Usage: BASE=https://www.amitupadhyay.com node scripts/ci/site-health.mjs

const base = (process.env.BASE ?? 'https://www.amitupadhyay.com').replace(/\/+$/, '');
const headers = { 'user-agent': 'site-health-check (+github actions)' };
const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());

async function get(url) {
  const res = await fetch(url, { headers, redirect: 'manual', signal: AbortSignal.timeout(30000) });
  return { status: res.status, body: await res.text() };
}

const problems = [];
const index = await get(`${base}/sitemap-index.xml`);
if (index.status !== 200) {
  console.log(`::error::sitemap-index.xml answered ${index.status}`);
  process.exit(1);
}

const urls = [];
for (const child of locs(index.body)) {
  const sm = await get(child);
  if (sm.status !== 200) problems.push(`${child} answered ${sm.status}`);
  else urls.push(...locs(sm.body));
}

for (const url of urls) {
  try {
    const { status, body } = await get(url);
    const canonical = body.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i)?.[1];
    if (status !== 200) problems.push(`${url} answered ${status}`);
    else if (/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(body)) problems.push(`${url} is noindex`);
    else if (canonical !== url) problems.push(`${url} canonical is ${canonical ?? '(missing)'}`);
    else console.log(`ok  ${url}`);
  } catch (e) {
    problems.push(`${url} failed: ${e.message}`);
  }
}

const notFound = await get(`${base}/no-such-page-${Date.now()}`);
if (notFound.status !== 404) problems.push(`unknown URL answered ${notFound.status} (expected 404)`);
else console.log('ok  unknown URL answers 404');

for (const p of problems) console.log(`::error::${p}`);
console.log(`\nChecked ${urls.length} URLs, ${problems.length} problem(s).`);
process.exit(problems.length ? 1 : 0);
