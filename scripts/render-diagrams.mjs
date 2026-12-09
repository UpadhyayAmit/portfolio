// Renders diagrams/*.mmd (Mermaid source) to public/diagrams/*.svg.
// Run locally after editing a diagram:  npm run diagrams
// The SVGs are committed, so CI and Vercel never need Mermaid or a browser,
// and pages ship zero diagram JavaScript.
// Set PUPPETEER_EXECUTABLE_PATH to use an already-installed Chrome/Chromium.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { join, basename } from 'node:path';
import { tmpdir } from 'node:os';

const src = 'diagrams';
const out = 'public/diagrams';
mkdirSync(out, { recursive: true });

const puppeteerCfg = join(tmpdir(), 'mmdc-puppeteer.json');
writeFileSync(
  puppeteerCfg,
  JSON.stringify({
    ...(process.env.PUPPETEER_EXECUTABLE_PATH ? { executablePath: process.env.PUPPETEER_EXECUTABLE_PATH } : {}),
    args: ['--no-sandbox'],
  })
);

const files = readdirSync(src).filter((f) => f.endsWith('.mmd'));
const sizes = {};
for (const f of files) {
  const target = join(out, basename(f, '.mmd') + '.svg');
  execFileSync(
    'npx',
    ['-y', '@mermaid-js/mermaid-cli@11', '-i', join(src, f), '-o', target, '-c', join(src, 'config.json'), '-p', puppeteerCfg, '-b', 'transparent', '-q'],
    { stdio: 'inherit' }
  );
  const vb = readFileSync(target, 'utf8').match(/viewBox="([\d.\s-]+)"/)[1].split(/\s+/).map(Number);
  sizes[basename(f, '.mmd')] = { width: Math.round(vb[2]), height: Math.round(vb[3]) };
  console.log('rendered', target);
}
// Intrinsic sizes let <img> reserve space and avoid layout shift.
writeFileSync('src/data/diagram-sizes.json', JSON.stringify(sizes, null, 2) + '\n');
rmSync(puppeteerCfg, { force: true });
