/**
 * The search layer: what each page says about itself and where it points.
 *
 * src/data/seo-pages.json holds one title and description per page, one alt
 * text per photograph, the screens nearest to each screen, and the links that
 * belong on each page. Edit the words there. Descriptions stay at or under
 * 150 characters; scripts/check-seo.mjs stops a build that breaks this.
 */

import seo from '../data/seo-pages.json';

interface PageSeo {
  title: string;
  description: string;
  image?: string;
}

const data = seo as unknown as {
  pages: Record<string, PageSeo>;
  photoAlt: Record<string, string>;
  workAlt: Record<string, string>;
  shortName: Record<string, string>;
  nearby: Record<string, string[]>;
  guide: Record<string, [string, string]>;
  more: Record<string, [string, string][]>;
  also: Record<string, [string, string]>;
};

const esc = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

export const pageSeo = (name: string): PageSeo | undefined => data.pages[name];

/** The words a link to a screen uses: "Gulshan Circle 1 billboard". */
export const screenLabel = (slug: string): string => `${data.shortName[slug]} billboard`;
export const shortName = (slug: string): string => data.shortName[slug];

/** The six screens closest to this one, nearest first. */
export const nearbySlugs = (slug: string): string[] => data.nearby[slug] ?? [];

/** The one guide a reader of this screen's page would want next. */
export const guideFor = (slug: string): [href: string, words: string] => data.guide[slug];

const COST_WORDS = [
  'billboard advertising cost in Bangladesh',
  'digital billboard price in Bangladesh',
  'billboard price in Bangladesh',
  'LED billboard price in Bangladesh',
];
const DIGITAL_WORDS = [
  'digital billboards in Bangladesh',
  'LED billboards in Bangladesh',
  'all our digital billboards',
];
export const costWords = (i: number): string => COST_WORDS[i % COST_WORDS.length];
export const digitalWords = (i: number): string => DIGITAL_WORDS[i % DIGITAL_WORDS.length];

export const link = (href: string, words: string): string =>
  `<a class="text-link" href="${esc(href)}">${esc(words)}</a>`;

/** A second reading link for screens that sit beside another medium. */
export const alsoFor = (slug: string): string =>
  data.also[slug] ? ` You can also book ${link(...data.also[slug])}.` : '';

/** The alt text of a picture by its path under public/. */
export const imageAlt = (path: string): string | undefined =>
  data.workAlt[path] ?? data.photoAlt[/^boards\/(.+)\.jpg$/.exec(path)?.[1] ?? ''];

/** Every photograph gets its alt text from one list, wherever it appears. */
export function applyAlts(html: string): string {
  return html.replace(/<img\b[^>]*>/g, (tag) => {
    const src = /\bsrc="\/([^"]+)"/.exec(tag)?.[1] ?? '';
    const slug = /^boards\/(.+?)(?:-(?:600|900|1400))?\.(?:jpg|webp)$/.exec(src)?.[1];
    const alt = slug ? data.photoAlt[slug] : data.workAlt[src];
    return alt ? tag.replace(/\balt="[^"]*"/, `alt="${esc(alt)}"`) : tag;
  });
}

/** Fills `<!--@MORE-->` with the page's planned links that it does not have yet. */
export function applyMore(html: string, name: string): string {
  if (!html.includes('<!--@MORE-->')) return html;
  const body = html.slice(html.indexOf('<main'), html.indexOf('<footer'));
  const items = (data.more[name] ?? []).filter(([href]) => !body.includes(`href="${href}"`));
  const block = items.length
    ? `
        <section class="gl-section gl-padding_lr" data-reveal>
          <div class="css-grid-wrapper">
            <div class="grid-item grid-40 xsm-grid-100">
              <span class="eyebrow">Before you book</span>
              <h2 class="accent-title">Useful next</h2>
            </div>
            <div class="grid-item grid-60 xsm-grid-100">
              <ul class="city-links">${items.map(([href, words]) => `<li>${link(href, cap(words))}</li>`).join('')}</ul>
            </div>
          </div>
        </section>
`
    : '';
  return html.replace('<!--@MORE-->', block);
}
