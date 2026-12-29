/**
 * The work section: an index and one page per case study.
 *
 * Shares the article typography and the FAQ's block renderer. The one block
 * of its own is `work`, a campaign photograph from public/work/ — unlike the
 * FAQ's `photo` block, it does not link to a listing, because most of these
 * campaigns ran somewhere that is not a bookable screen.
 */

import { company } from '../data/site';
import { caseBySlug, cases, type CaseBlock, type CasePhoto, type CaseStudy } from '../data/cases';
import { faqBySlug } from '../data/faq';
import { articleHead, buildCta, esc, faqPath, renderBlock, rich } from './faqPages';

export const WORK_HUB = 'work.html';
export const casePath = (slug: string): string => `work-${slug}.html`;

function figure(photo: CasePhoto, eager = false): string {
  return `
          <figure class="article-figure work-figure">
            <img class="work-figure__img" src="/work/${esc(photo.src)}" alt="${esc(photo.alt)}"
                 width="${photo.width}" height="${photo.height}"
                 ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" />
            <figcaption class="article-figure__caption">${rich(photo.caption)}</figcaption>
          </figure>`;
}

const block = (b: CaseBlock): string => (b.kind === 'work' ? figure(b) : renderBlock(b));

function card(c: CaseStudy): string {
  return `
          <li class="news-card" data-reveal-item>
            <a class="news-card__link work-card__link" href="${esc(casePath(c.slug))}">
              <img class="work-card__img" src="/work/${esc(c.cover.src)}" alt=""
                   width="${c.cover.width}" height="${c.cover.height}" loading="lazy" decoding="async" />
              <span class="news-card__topic">${esc(c.client)}</span>
              <span class="news-card__title">${esc(c.shortTitle)}</span>
              <span class="news-card__stand">${esc(c.standfirst)}</span>
              <span class="news-card__meta">${esc(c.formats.join(' · '))}</span>
            </a>
          </li>`;
}

function answersRail(c: CaseStudy): string {
  const items = c.answers
    .map((slug) => {
      const a = faqBySlug(slug);
      if (!a) throw new Error(`Case study "${c.slug}" references unknown question "${slug}"`);
      return `
          <li class="related-q__item" data-reveal-item>
            <a class="related-q__link" href="${esc(faqPath(a.slug))}">
              <span class="related-q__question">${esc(a.question)}</span>
              <span class="related-q__cat">${esc(a.category)}</span>
            </a>
          </li>`;
    })
    .join('');

  return `
        <section class="gl-section gl-padding_lr">
          <header class="section-head" data-reveal>
            <span class="eyebrow">Go deeper</span>
            <h2 data-split="words">Planning something similar?</h2>
          </header>
          <ul class="related-q ruled" data-reveal>${items}</ul>
        </section>`;
}

export function buildCase(slug: string): string {
  const c = caseBySlug(slug);
  if (!c) throw new Error(`No case study with slug "${slug}"`);

  const facts = [c.place, c.when, c.formats.join(', ')].filter((f): f is string => Boolean(f));

  return `
        ${articleHead({
          readout: `OUR WORK · ${c.place.toUpperCase()}`,
          crumbs: [{ label: 'Our work', href: WORK_HUB }, { label: c.shortTitle }],
          eyebrow: c.client,
          title: esc(c.title),
          lede: esc(c.standfirst),
          after: `<p class="dateline">${facts
            .map((f) => `<span>${esc(f)}</span>`)
            .join('<span aria-hidden="true">·</span>')}</p>`,
        })}

        <section class="gl-section gl-padding_lr">
          <article class="article" data-reveal>
            ${figure(c.cover, true)}
            ${c.body.map(block).join('\n')}
          </article>
        </section>

        ${answersRail(c)}

        <section class="gl-section gl-padding_lr">
          <header class="section-head" data-reveal>
            <span class="eyebrow">Our work</span>
            <h2 data-split="words">More campaigns</h2>
          </header>
          <ul class="news-grid" data-reveal>${cases
            .filter((other) => other.slug !== c.slug)
            .map(card)
            .join('')}</ul>
        </section>

        <!--@MORE-->

        ${buildCta(
          'Opening a store or launching a product? Tell us the town and the date.',
          `We will come back with the formats that fit. Call ${company.phone}.`,
        )}`;
}

export function buildWorkHub(): string {
  return `
        ${articleHead({
          readout: `OUR WORK · ${String(cases.length).padStart(2, '0')} CAMPAIGNS`,
          eyebrow: 'Our work',
          title: 'Campaigns on the street',
          lede: 'Billboards, LED trucks and opening days, photographed where they ran.',
        })}

        <section class="gl-section gl-padding_lr">
          <ul class="news-grid" data-reveal>${cases.map(card).join('')}</ul>
        </section>`;
}
