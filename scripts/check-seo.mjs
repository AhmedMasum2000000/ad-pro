/**
 * Stops a deploy that would lose search ranking or serve a 404.
 *
 *     node scripts/check-seo.mjs [dist]        check the build
 *     node scripts/check-seo.mjs dist --write  accept the build as the baseline
 *
 * scripts/seo-baseline.json records what search engines already know about
 * each published URL: title, description, canonical, H1 and structured-data
 * types. A redesign may change anything else. If one of these is meant to
 * change, change it, run with --write and commit the new baseline, so the
 * decision shows up in review.
 *
 * It also follows every internal link, image, script and stylesheet in the
 * built HTML and fails if the file is not there.
 */

import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const dist = resolve(root, args.find((a) => !a.startsWith('--')) ?? 'dist');
const baselineFile = join(root, 'scripts/seo-baseline.json');

const decode = (s) =>
  s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const text = (html) =>
  decode(html.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '')).replace(/[\s\u00a0]+/g, ' ')
    .replace(/[\u200b\u2060]/g, '').replace(/\u2011/g, '-').trim();
const attr = (tag, name) => decode(new RegExp(`\\b${name}="([^"]*)"`).exec(tag)?.[1] ?? '');
const find = (html, re) => re.exec(html)?.[0] ?? '';

function read(html, page) {
  const types = new Set();
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let data;
    try { data = JSON.parse(json); } catch { throw new Error(`${page}: structured data is not valid JSON`); }
    JSON.stringify(data, (k, v) => { if (k === '@type') [v].flat().forEach((t) => types.add(t)); return v; });
  }
  return {
    title: text(/<title>([\s\S]*?)<\/title>/.exec(html)?.[1] ?? ''),
    description: attr(find(html, /<meta name="description"[^>]*>/), 'content'),
    canonical: attr(find(html, /<link rel="canonical"[^>]*>/), 'href'),
    h1: [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => text(m[1])).join(' | '),
    schema: [...types].sort(),
  };
}

const pages = readdirSync(dist).filter((f) => f.endsWith('.html') && f !== '404.html').sort();
const errors = [];
const built = {};
const links = new Map();

for (const page of [...pages, '404.html']) {
  const html = readFileSync(join(dist, page), 'utf8');
  if (page !== '404.html') built[page] = read(html, page);
  const refs = [...html.matchAll(/\s(?:href|src)="([^"]+)"/g)].map((m) => decode(m[1]));
  for (const [, set] of html.matchAll(/\ssrcset="([^"]+)"/g)) set.split(',').forEach((c) => refs.push(c.trim().split(/\s+/)[0]));
  for (const [, url] of html.matchAll(/url\((?:&#39;|&quot;|['"])?([^)'"&]+)/g)) refs.push(url);
  for (const ref of refs) {
    if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(ref)) continue;
    const path = decodeURIComponent(ref.split(/[?#]/)[0]).replace(/^\/(?:ad-pro\/)?/, '') || 'index.html';
    const file = join(dist, path);
    if (!existsSync(file) || statSync(file).isDirectory()) errors.push(`${page}: links to ${ref}, which is not in the build`);
    else if (path.endsWith('.html') && path !== page) links.set(path, (links.get(path) ?? new Set()).add(page));
  }
}

if (args.includes('--write')) {
  writeFileSync(baselineFile, `${JSON.stringify(built, null, 1)}\n`);
  console.log(`check-seo: baseline written for ${pages.length} pages`);
}

const baseline = JSON.parse(readFileSync(baselineFile, 'utf8'));
for (const [page, was] of Object.entries(baseline)) {
  const now = built[page];
  if (!now) { errors.push(`${page}: was published and is missing from the build`); continue; }
  for (const key of ['title', 'description', 'canonical', 'h1']) {
    // The preview is built for another address, so only the page is compared.
    const norm = (v) => (key === 'canonical' ? v.replace(/^https?:\/\/[^/]+\/(?:ad-pro\/)?/, '/') : v);
    if (norm(now[key]) !== norm(was[key])) errors.push(`${page}: ${key} changed\n    was: ${was[key]}\n    now: ${now[key]}`);
  }
  for (const type of was.schema) if (!now.schema.includes(type)) errors.push(`${page}: lost ${type} structured data`);
}

// Content rules: short unique descriptions, no figures from the rate card, alt
// text on every photograph, and no template marker left behind.
const seen = new Map();
for (const page of [...pages, '404.html']) {
  const html = readFileSync(join(dist, page), 'utf8');
  if (/(?:BDT|Tk\.?|৳) ?[0-9][0-9,]*/.test(html)) errors.push(`${page}: shows a price`);
  if (html.includes('<!--@')) errors.push(`${page}: has an unfilled template marker`);
  if (/&lt;\/?(?:a|p|strong|em|span)\b|\{\{/.test(html)) errors.push(`${page}: shows raw markup as text`);
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) if (!attr(tag, 'alt')) errors.push(`${page}: image without alt text ${attr(tag, 'src')}`);
  const d = built[page]?.description;
  if (d === undefined) continue;
  if (d.length > 150) errors.push(`${page}: description is ${d.length} characters, the limit is 150`);
  if (seen.has(d)) errors.push(`${page}: same description as ${seen.get(d)}`);
  seen.set(d, page);
}

const sitemap = readFileSync(join(dist, 'sitemap.xml'), 'utf8');
const listed = new Set([...sitemap.matchAll(/<loc>https?:\/\/[^/]+\/(?:ad-pro\/)?([^<]*)<\/loc>/g)].map((m) => m[1] || 'index.html'));
for (const page of pages) {
  if (!listed.has(page)) errors.push(`${page}: missing from sitemap.xml`);
  if (page !== 'index.html' && !links.has(page)) errors.push(`${page}: no other page links to it`);
}
for (const page of listed) if (!pages.includes(page)) errors.push(`sitemap.xml lists ${page}, which is not in the build`);

if (errors.length) {
  console.error(`check-seo: ${errors.length} problem(s)\n`);
  for (const e of [...new Set(errors)].slice(0, 80)) console.error(`  ${e}`);
  process.exit(1);
}
console.log(`check-seo: ${pages.length} pages, ${Object.keys(baseline).length} in the baseline; every URL, title, description, H1 and internal link holds`);
