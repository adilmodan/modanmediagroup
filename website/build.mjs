// Zero-dependency static site build for Modan Media Group.
//
//   node build.mjs          -> writes the finished site to ./dist
//
// Pages live in src/pages (hand-written HTML) and src/data/services.mjs
// (the four service pages, generated from one template). Shared pieces live
// in src/partials. Tokens understood in any page or partial:
//
//   {{> name}}            include src/partials/name.html
//   {{root}}              relative path back to the site root ("" or "../")
//   {{title}} {{description}} {{bodyClass}}   from the page's meta line
//   {{nav:key}}           aria-current="page" when the page's nav === key
//   {{icon:name}}         inline SVG icon from src/data/icons.mjs
//   {{work:carousel}}     work cards for the homepage band
//   {{work:grid}}         all work cards (Work page)
//   {{work:service:slug}} work cards tagged with one service
//   {{startingPrice:slug}} "From $X" badge from services-and-prices.json (blank if unset)
//   {{viz:name}}          CSS illustration from src/data/viz.mjs
//   {{home:section}}      homepage section from src/data/home.mjs
//   {{year}}              current year
//
// A page starts with:  <!--meta {"title": "...", "description": "...", "nav": "work"} -->

import { readFile, writeFile, mkdir, rm, cp, readdir } from 'node:fs/promises';
import { join, dirname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

import { icon } from './src/data/icons.mjs';
import { renderWorkCards, work } from './src/data/work.mjs';
import { services, renderServicePage, startingPriceHtml } from './src/data/services.mjs';
import { homeSections } from './src/data/home.mjs';
import { viz } from './src/data/viz.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const SRC = join(ROOT, 'src');
const OUT = join(ROOT, 'dist');
const SITE_NAME = 'Modan Media Group';

const partialCache = new Map();
async function partial(name) {
  if (!partialCache.has(name)) {
    partialCache.set(name, await readFile(join(SRC, 'partials', `${name}.html`), 'utf8'));
  }
  return partialCache.get(name);
}

async function expandIncludes(html, depth = 0) {
  if (depth > 8) throw new Error('Partial include depth exceeded (circular include?)');
  const re = /\{\{>\s*([\w-]+)\s*\}\}/g;
  const names = [...new Set([...html.matchAll(re)].map((m) => m[1]))];
  if (!names.length) return html;
  for (const name of names) {
    const body = await partial(name);
    html = html.replaceAll(new RegExp(`\\{\\{>\\s*${name}\\s*\\}\\}`, 'g'), body);
  }
  return expandIncludes(html, depth + 1);
}

function applyTokens(html, meta, root) {
  const title = meta.title ? `${meta.title} | ${SITE_NAME}` : `${SITE_NAME} | Websites, AI, and podcast consulting in the San Francisco Bay Area`;
  return html
    .replaceAll('{{title}}', title)
    .replaceAll('{{description}}', meta.description ?? '')
    .replaceAll('{{bodyClass}}', meta.bodyClass ?? '')
    .replaceAll('{{year}}', String(new Date().getFullYear()))
    .replace(/\{\{nav:([\w-]+)\}\}/g, (_, key) => (meta.nav === key ? ' aria-current="page"' : ''))
    .replace(/\{\{startingPrice:([\w-]+)\}\}/g, (_, slug) => startingPriceHtml(slug))
    .replace(/\{\{viz:([\w-]+)\}\}/g, (_, name) => viz(name))
    .replace(/\{\{icon:([\w-]+)\}\}/g, (_, name) => icon(name))
    .replace(/\{\{work:carousel\}\}/g, () => renderWorkCards(work.filter((w) => w.featured), { root, variant: 'band' }))
    .replace(/\{\{work:grid\}\}/g, () => renderWorkCards(work, { root, variant: 'grid' }))
    .replace(/\{\{work:service:([\w-]+)\}\}/g, (_, slug) =>
      renderWorkCards(work.filter((w) => w.service === slug || w.alsoFor?.includes(slug)), { root, variant: 'grid' }))
    // {{root}} last, because rendered fragments above also contain it.
    .replaceAll('{{root}}', root);
}

function parseMeta(src, file) {
  const m = src.match(/^<!--meta\s+(\{[\s\S]*?\})\s*-->\s*/);
  if (!m) return { meta: {}, body: src };
  try {
    return { meta: JSON.parse(m[1]), body: src.slice(m[0].length) };
  } catch (err) {
    throw new Error(`Bad meta JSON in ${file}: ${err.message}`);
  }
}

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(p)));
    else if (entry.name.endsWith('.html')) out.push(p);
  }
  return out;
}

// On Vercel (cleanUrls: true) link to /about instead of /about.html to skip a
// redirect. Locally we keep .html so dist/ also works opened straight from disk.
const CLEAN_URLS = Boolean(process.env.VERCEL || process.env.CLEAN_URLS);
function cleanLinks(html) {
  return html.replace(/href="(?![a-z]+:|#)([^"#?]*?)\.html([?#][^"]*)?"/g, (_, path, tail = '') => {
    let clean = path.replace(/(^|\/)index$/, '$1');
    if (clean === '') clean = './';
    return `href="${clean}${tail}"`;
  });
}

const rootFor = (outRel) => '../'.repeat(outRel.split(sep).length - 1);

async function emit(outRel, rawPage, file) {
  const { meta, body: rawBody } = parseMeta(rawPage, file);
  // 404.html is served at whatever URL was requested, so it needs root-absolute links.
  const root = meta.absoluteRoot ? '/' : rootFor(outRel);
  // Section renderers first: their output still contains includes/icons/root tokens.
  const body = rawBody.replace(/\{\{home:([\w-]+)\}\}/g, (_, name) => {
    if (!homeSections[name]) throw new Error(`Unknown home section {{home:${name}}} in ${file}`);
    return homeSections[name]();
  });
  const wrapped = `{{> head}}\n<body class="{{bodyClass}}">\n{{> header}}\n<main id="main">\n${body}\n</main>\n{{> footer}}\n{{> scripts}}\n</body>\n</html>\n`;
  let html = applyTokens(await expandIncludes(wrapped), meta, root);
  // Strip HTML comments so commented-out sections and notes never ship.
  html = html.replace(/<!--[\s\S]*?-->/g, '').replace(/\n\s*\n\s*\n/g, '\n\n');
  if (CLEAN_URLS) html = cleanLinks(html);
  const leftover = html.match(/\{\{[^}]*\}\}/);
  if (leftover) throw new Error(`Unresolved token ${leftover[0]} in ${outRel}`);
  const dest = join(OUT, outRel);
  await mkdir(dirname(dest), { recursive: true });
  await writeFile(dest, html);
  return outRel;
}

async function build() {
  await rm(OUT, { recursive: true, force: true });
  await mkdir(OUT, { recursive: true });

  const written = [];
  const pagesDir = join(SRC, 'pages');
  for (const file of await walk(pagesDir)) {
    written.push(await emit(relative(pagesDir, file), await readFile(file, 'utf8'), file));
  }
  for (const svc of services) {
    written.push(await emit(join('services', `${svc.slug}.html`), renderServicePage(svc), `services:${svc.slug}`));
  }

  await cp(join(SRC, 'assets'), join(OUT, 'assets'), { recursive: true });
  await cp(join(SRC, 'assets', 'favicon.svg'), join(OUT, 'favicon.svg'));
  await cp(join(SRC, 'assets', 'brand', 'apple-touch-icon.png'), join(OUT, 'apple-touch-icon.png'));
  await cp(join(SRC, 'assets', 'brand', 'og-image.png'), join(OUT, 'og-image.png'));
  await writeFile(join(OUT, 'robots.txt'), 'User-agent: *\nAllow: /\n');

  console.log(`Built ${written.length} pages into dist/:`);
  for (const w of written.sort()) console.log(`  ${w}`);
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});
