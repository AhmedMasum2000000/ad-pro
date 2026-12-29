/**
 * Writes one HTML entry per billboard and per city.
 *
 * Rollup needs a real file on disk for every route, and there are 68 of them
 * — 58 sites and 10 cities. Hand-maintaining that many near-identical files
 * is how they drift, so they are generated here from src/data/boards.json,
 * the same file the TypeScript build reads.
 *
 * The files themselves are deliberately thin: a skeleton with one placeholder.
 * Everything visible is rendered by src/build/partials.ts at build time, so
 * the markup for a listing lives in one place and in one language.
 *
 * Runs as `prebuild`, so `npm run build` cannot forget it.
 */

import { existsSync, mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');

/*
  Entry files live in pages/ in the standalone repository and at the project
  root in the copy that deploys under /studio/. Rather than keep two versions
  of this script, it puts the generated routes wherever the hand-written ones
  already are — the same rule vite.config.ts uses to resolve its inputs.
*/
const pagesDir = existsSync(join(root, 'pages')) ? join(root, 'pages') : root;

const boards = JSON.parse(readFileSync(join(root, 'src/data/boards.json'), 'utf8'));
const citySlugs = [...new Set(boards.map((b) => b.citySlug))];

/*
  The question slugs are declared in TypeScript, which this plain Node script
  cannot import. Reading them out of the source with a regex is the smaller
  evil: the alternative is a second copy of the list that silently rots the
  first time somebody adds a question. If the shape of the data file changes,
  this throws rather than generating a short site.
*/
const slugsFrom = (file) => {
  const source = readFileSync(join(root, file), 'utf8');
  const found = [...source.matchAll(/^    slug: '([a-z0-9-]+)',$/gm)].map((m) => m[1]);
  if (found.length === 0) {
    throw new Error(`generate-listing-pages: found no slugs in ${file}`);
  }
  return found;
};

const faqSlugs = slugsFrom('src/data/faq.ts');
const newsSlugs = slugsFrom('src/data/articles.ts');
const caseSlugs = slugsFrom('src/data/cases.ts');
const areaSlugs = slugsFrom('src/data/areas.ts');

mkdirSync(pagesDir, { recursive: true });

// Clear the previous run first: a site renamed in the deck would otherwise
// leave its old page behind, and a stale route is worse than a missing one.
for (const file of readdirSync(pagesDir)) {
  if (/^(led|billboards|faq|news|work)-.+\.html$/.test(file)) unlinkSync(join(pagesDir, file));
}

// `main` is visible from the first paint — the old `hideOnLoad` class kept
// the page dark until the script ran, which with a slow network meant a dark
// page. The curtain alone covers the intro now. The services strip and the
// footer are placed here, after the body, so every generated route ends the
// same way the hand-written ones do.
const skeleton = (namespace, placeholder) => `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <meta name="theme-color" content="#07090e" />
    <meta name="color-scheme" content="dark" />
    <!--@HEAD-->
  </head>

  <body class="isLoading" data-barba="wrapper">
    <!--@SHELL-->

    <main class="all-content-wrapper margin-auto" id="main">
      <div class="page-content" data-barba="container" data-barba-namespace="${namespace}">
        ${placeholder}

        <!--@MARQUEE-->
        <!--@FOOTER-->
      </div>
    </main>

    <script type="module" src="/src/main.ts"></script>
  </body>
</html>
`;

let written = 0;

for (const board of boards) {
  writeFileSync(
    join(pagesDir, `led-${board.slug}.html`),
    skeleton('listing', '<!--@LISTING-->'),
  );
  written += 1;
}

for (const slug of citySlugs) {
  writeFileSync(
    join(pagesDir, `billboards-${slug}.html`),
    skeleton('city', '<!--@CITY-->'),
  );
  written += 1;
}

for (const slug of areaSlugs) {
  writeFileSync(join(pagesDir, `billboards-${slug}.html`), skeleton('area', '<!--@AREA-->'));
  written += 1;
}

for (const slug of faqSlugs) {
  writeFileSync(join(pagesDir, `faq-${slug}.html`), skeleton('answer', '<!--@ANSWER-->'));
  written += 1;
}

for (const slug of newsSlugs) {
  writeFileSync(join(pagesDir, `news-${slug}.html`), skeleton('article', '<!--@ARTICLE-->'));
  written += 1;
}

for (const slug of caseSlugs) {
  writeFileSync(join(pagesDir, `work-${slug}.html`), skeleton('case', '<!--@CASE-->'));
  written += 1;
}

console.log(
  `generate-listing-pages: ${written} routes (${boards.length} sites, ` +
    `${citySlugs.length} cities, ${areaSlugs.length} areas, ${faqSlugs.length} answers, ${newsSlugs.length} articles, ` +
    `${caseSlugs.length} case studies)`,
);
