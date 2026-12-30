/**
 * Renders src/data/guides.ts: the longer reading and the questions on the
 * service, agency and city pages. Same sections and styles as the area pages.
 */

import { guides, type GuideBlock } from '../data/guides';
import { boardBySlug } from '../data/site';
import { num, sizeWords } from './boardCopy';
import { esc, rich } from './faqPages';
import { boardPath } from './seo';
import { link, shortName } from './seoPages';

/** Links and emphasis, plus {{slug}} for a screen and {{size:slug}} for its size. */
const text = (value: string): string =>
  rich(value).replace(/\{\{(size:)?([a-z0-9-]+)\}\}/g, (_, size: string | undefined, slug: string) => {
    const board = boardBySlug(slug);
    if (!board) throw new Error(`guides.ts names a screen that does not exist: ${slug}`);
    return size ? num(sizeWords(board)) : link(boardPath(board), shortName(slug));
  });

function block(b: GuideBlock): string {
  if ('p' in b) return `<p>${text(b.p)}</p>`;
  if ('ul' in b) return `<ul class="article-list">${b.ul.map((i) => `<li>${text(i)}</li>`).join('')}</ul>`;
  if ('ol' in b) {
    return `<ol class="article-list article-list--numbered">${b.ol.map((i) => `<li>${text(i)}</li>`).join('')}</ol>`;
  }
  const rows = b.rows
    .map(
      ([first, ...rest]) =>
        `<tr><th scope="row">${text(first)}</th>${rest
          .map((cell, i) => `<td data-label="${esc(b.head[i + 1])}">${text(cell)}</td>`)
          .join('')}</tr>`,
    )
    .join('');
  return `<div class="table-scroll"><table class="compare-table compare-table--guide">
                <caption class="visually-hidden">${esc(b.caption)}</caption>
                <thead><tr>${b.head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead>
                <tbody>${rows}</tbody>
              </table></div>`;
}

export function buildGuide(name: string): string {
  const guide = guides[name];
  if (!guide) return '';
  return guide.sections
    .map(
      (s) => `
        <section class="gl-section gl-padding_lr" data-reveal>
          <div class="css-grid-wrapper">
            <div class="grid-item grid-40 xsm-grid-100">
              <span class="eyebrow">${esc(s.eyebrow)}</span>
              <h2 class="accent-title">${esc(s.title)}</h2>
            </div>
            <div class="grid-item grid-60 xsm-grid-100 guide">
              ${s.blocks.map(block).join('\n              ')}
            </div>
          </div>
        </section>`,
    )
    .join('\n');
}

export function buildGuideFaq(name: string): string {
  const guide = guides[name];
  if (!guide) return '';
  const items = guide.faq
    .map(
      (f) => `
            <details class="faq__item" data-reveal-item>
              <summary class="faq__q">${esc(f.q)}<span class="faq__marker" aria-hidden="true"></span></summary>
              <div class="faq__a"><p>${esc(f.a)}</p></div>
            </details>`,
    )
    .join('');
  return `
        <section class="gl-section gl-padding_lr">
          <header class="section-head" data-reveal>
            <span class="eyebrow">Good to know</span>
            <h2 data-split="words">${esc(guide.faqTitle)}</h2>
          </header>
          <div class="faq" data-reveal>${items}
          </div>
        </section>`;
}
