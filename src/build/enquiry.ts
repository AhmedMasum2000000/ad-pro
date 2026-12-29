/**
 * The reason to call, and the form beside it.
 *
 * Prices stay off the site, so the page has to offer something a price list
 * cannot: the three best spots for this visitor's customers, what is free on
 * their dates, and a mockup of their ad on the spot, all free. The words live
 * here once and appear wherever the enquiry section does.
 *
 * The form has no server behind it. public/enquiry.js checks it and opens
 * WhatsApp (or a mail) with the message written, tagged with the page name so
 * the office can see which page brought the lead.
 */

import { areaPath, areas } from '../data/areas';
import { cityGroups, company } from '../data/site';
import { cityPath } from './seo';
import { link } from './seoPages';

export const COST_PAGE = 'faq-billboard-advertising-cost-bangladesh.html';

export const OFFER =
  'Tell us your customers and dates. Get your three best spots, what’s free, and a free mockup of your ad there.';

const esc = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** `page` tags the message; `area` fills in the city on a city's own page. */
export function buildEnquiry(page: string, area = ''): string {
  const tag = `[ADPRO-${page === 'index' ? 'home' : page}]`;
  const wa = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(
    `${tag}\nHello AD PRO, please send my three best billboard spots.\nMy customers:\nCity or area:\nDates:`,
  )}`;

  return `
        <section class="gl-section gl-padding_lr enquiry" id="enquiry">
          <div class="css-grid-wrapper">
            <div class="grid-item grid-45 xsm-grid-100" data-reveal>
              <span class="eyebrow">Free when you call</span>
              <h2 class="accent-title">Get your three best billboard spots</h2>
              <p>Tell us your customers and dates. You get:</p>
              <ul class="checklist">
                <li><strong>Your three best spots</strong> for the people you want to reach</li>
                <li><strong>What’s free</strong> on your dates</li>
                <li><strong>A free mockup</strong> of your ad on the spot</li>
              </ul>
              <div class="btn-wrapper">
                <a class="btn btn--primary addHover" href="tel:${esc(company.phoneHref)}"><span class="btn__label">Call ${esc(company.phoneLocal)}</span></a>
                <a class="btn addHover" href="${esc(wa)}" rel="noopener noreferrer" target="_blank"><span class="btn__label">WhatsApp</span></a>
              </div>
            </div>
            <div class="grid-item grid-55 xsm-grid-100" data-reveal>
              <form class="brief" novalidate data-enquiry="${esc(tag)}" data-whatsapp="${esc(company.whatsapp)}" action="mailto:${esc(company.email)}" method="post" enctype="text/plain">
                <h3 class="enquiry__title">Or send us your plan</h3>
                <div class="brief__row">
                  <div><label for="enq-name">Your name</label><input id="enq-name" name="name" autocomplete="name" required /></div>
                  <div><label for="enq-phone">Mobile number</label><input id="enq-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="01XXXXXXXXX" required /></div>
                </div>
                <div><label for="enq-customers">Who are your customers? (optional)</label><input id="enq-customers" name="customers" placeholder="For example: students, office workers" /></div>
                <div><label for="enq-area">City or area</label><input id="enq-area" name="area" value="${esc(area)}" placeholder="For example: Gulshan and Dhanmondi" required /></div>
                <div class="brief__row">
                  <div><label for="enq-start">Start date (optional)</label><input id="enq-start" name="start" type="date" /></div>
                  <div><label for="enq-length">For how long</label><select id="enq-length" name="length"><option value="">Not sure yet</option><option>A few days</option><option>1 to 2 weeks</option><option>1 month</option><option>3 months or more</option><option>1 year</option></select></div>
                </div>
                <div class="brief__row">
                  <div><label for="enq-type">Billboard type</label><select id="enq-type" name="type"><option value="">Help me choose</option><option>Digital (LED)</option><option>Static (printed)</option><option>Both</option><option>LED truck, transit or event</option></select></div>
                  <div><label for="enq-budget">Budget (optional)</label><input id="enq-budget" name="budget" placeholder="A rough figure is fine" /></div>
                </div>
                <div class="btn-wrapper">
                  <button class="btn btn--primary addHover" type="submit"><span class="btn__label">Send on WhatsApp</span></button>
                  <button class="btn addHover" type="submit" name="via" value="mail"><span class="btn__label">Send by email</span></button>
                </div>
                <p class="enquiry__note">WhatsApp opens with your details filled in. Press send there. We reply with a written plan and price within one working day.</p>
              </form>
            </div>
          </div>
        </section>`;
}

/** The home page's city list, in words people search for. */
export function buildWhere(): string {
  const items = cityGroups
    .map((g) => `<li>${link(cityPath(g.slug), `Billboards in ${g.city}`)} (${g.boards.length})</li>`)
    .join('');
  return `
        <section class="gl-section gl-padding_lr" data-reveal>
          <div class="css-grid-wrapper">
            <div class="grid-item grid-40 xsm-grid-100">
              <span class="eyebrow">Pick a city</span>
              <h2 class="accent-title">Where you can advertise</h2>
            </div>
            <div class="grid-item grid-60 xsm-grid-100">
              <p>See every screen in a city, with a photo and the exact size.</p>
              <ul class="city-links">${items}</ul>
              <p>In Dhaka, go straight to your area: ${areas.map((a) => link(areaPath(a.slug), a.name)).join(', ')}.</p>
              <p>Not sure where to start? Read about the ${link('faq-best-billboard-locations-in-dhaka.html', 'best billboard locations in Dhaka')}, or see our ${link('work.html', 'outdoor advertising campaigns')} for Aarong, Royal Enfield and Haier.</p>
            </div>
          </div>
        </section>`;
}

/** The home page's short answer about price. */
export function buildCostTeaser(): string {
  return `
        <section class="gl-section gl-padding_lr" data-reveal>
          <div class="css-grid-wrapper">
            <div class="grid-item grid-40 xsm-grid-100">
              <span class="eyebrow">Price</span>
              <h2 class="accent-title">What does a billboard cost?</h2>
            </div>
            <div class="grid-item grid-60 xsm-grid-100">
              <p>The price depends on the place, the size, the minutes per day, how long you run and the season. Our guide to ${link(COST_PAGE, 'billboard advertising cost in Bangladesh')} explains each part and what a fair quote should include.</p>
              <p>Compare a ${link('digital-billboards.html', 'digital billboard in Dhaka')} with ${link('static-billboards.html', 'static billboard rent')}. Planning for the festival season? Read about ${link('news-ramadan-eid-outdoor-advertising-bangladesh.html', 'Ramadan advertising in Bangladesh')} early, because those weeks fill first.</p>
            </div>
          </div>
        </section>`;
}
