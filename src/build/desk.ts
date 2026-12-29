/**
 * The planning table: the home page's opening scene.
 *
 * A painted table seen from above, 4400 × 2800 units, with a road across it.
 * A toy CNG drives the road as the page scrolls and the camera follows, so
 * the visitor goes street → metro → map → spec → campaign → brief: the order
 * a campaign is actually planned in. src/motion/desk.ts moves the camera.
 *
 * Everything on the table is ordinary HTML. The photographs, the pins and the
 * station signs are links to real pages, and the chapters are an ordered list,
 * so the scene reads as a document with the script off.
 */

import { company } from '../data/site';
import { billboards, boardBySlug, cityGroups, type Billboard } from '../data/site';
import { cityPoints, outline } from '../data/bangladesh';
import { boardPath, cityPath } from './seo';
import { esc } from './faqPages';

/** Half-width, y and size of every chapter's framing; `m` is the phone's. */
export interface Stop {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  /** Camera centre when framed upright, if it differs from x. */
  mx?: number;
  mw: number;
  mh: number;
  /** The point on the road the CNG waits at. */
  road: [number, number];
}

export const stops: Stop[] = [
  { id: 'title', x: 2200, y: 1425, w: 1560, h: 900, mw: 660, mh: 1130, road: [1600, 1790] },
  { id: 'street', x: 930, y: 620, w: 960, h: 760, mw: 820, mh: 740, road: [1450, 700] },
  { id: 'metro', x: 2230, y: 740, w: 1660, h: 700, mw: 980, mh: 760, road: [2200, 330] },
  { id: 'map', x: 3520, y: 500, w: 840, h: 960, mw: 760, mh: 900, road: [3050, 560] },
  { id: 'spec', x: 3520, y: 2130, w: 1080, h: 800, mw: 1000, mh: 780, road: [2900, 1800] },
  { id: 'run', x: 2140, y: 2400, w: 1420, h: 760, mw: 940, mh: 640, road: [2150, 2003] },
  { id: 'brief', x: 800, mx: 650, y: 2110, w: 1040, h: 700, mw: 720, mh: 640, road: [1370, 2300] },
];

const ROUTE =
  'M2560 1880 L1900 1880 C1560 1880 1470 1760 1450 1500 C1430 1260 1450 1000 1450 700 C1450 430 1500 330 1720 330 L2700 330 C2980 330 3050 400 3050 560 C3050 900 2960 1300 2920 1560 C2890 1760 2910 1840 2890 1930 C2860 2050 2780 2050 2640 2030 C2420 2000 1900 2000 1700 2010 C1450 2020 1370 2090 1370 2300 L1370 2900';

interface Place {
  x: number;
  y: number;
  w: number;
  r?: number;
  z?: number;
  extra?: string;
}

const at = ({ x, y, w, r = 0, z = 6, extra = '' }: Place): string =>
  `style="--x:${x}px;--y:${y}px;--w:${w}px;--r:${r}deg;--z:${z}px;${extra}"`;

/* --- things on the table ----------------------------------------------------- */

const must = (slug: string): Billboard => {
  const b = boardBySlug(slug);
  if (!b) throw new Error(`The planning table shows an unknown site "${slug}"`);
  return b;
};

const print = (o: { href: string; src: string; alt: string; note: string; ratio?: string }, p: Place): string => `
        <a class="desk__item print" data-loose href="${esc(o.href)}" draggable="false" ${at(p)}>
          <img src="/${esc(o.src)}" alt="${esc(o.alt)}" ${o.ratio ? `style="aspect-ratio:${o.ratio}"` : ''} width="600" height="400" loading="lazy" decoding="async" draggable="false" />
          <span class="print__note">${esc(o.note)}</span>
        </a>`;

const sitePrint = (slug: string, note: string, p: Place): string => {
  const b = must(slug);
  return print({ href: boardPath(b), src: b.image, alt: `${b.title} LED billboard, ${b.city}`, note }, p);
};

/** A flower in the manner of rickshaw painting: rings of petals, flat colour. */
function flower(rings: [count: number, radius: number, width: number, fill: string][], heart = '#ff7a1a'): string {
  const petals = rings
    .map(([n, r, w, fill]) =>
      Array.from({ length: n }, (_, i) => {
        const a = (360 / n) * i;
        return `<path d="M0 0C${-w} ${-r * 0.45} ${-w * 0.7} ${-r} 0 ${-r}C${w * 0.7} ${-r} ${w} ${-r * 0.45} 0 0Z" fill="${fill}" stroke="#f4f7fb" stroke-width="1.6" transform="rotate(${a})"/>`;
      }).join(''),
    )
    .join('');
  return `${petals}<circle r="9" fill="${heart}" stroke="#07090e" stroke-width="2"/>`;
}

const LOTUS = flower(
  [
    [12, 58, 15, '#1e3a63'],
    [10, 50, 15, '#2c6fc6'],
    [8, 34, 11, '#6ba3e8'],
  ],
  '#ff7a1a',
);
const ASTER = flower(
  [
    [10, 50, 14, '#2c6fc6'],
    [10, 40, 12, '#f4f7fb'],
    [6, 24, 9, '#6ba3e8'],
  ],
  '#ff7a1a',
);
const bloom = (body: string): string => `<svg viewBox="-62 -62 124 124" aria-hidden="true">${body}</svg>`;

/* --- the metro --------------------------------------------------------------- */

/** MRT Line 6, north to south. A slug marks a stop that shares its junction
    with one of our screens. */
const STATIONS: [name: string, slug?: string][] = [
  ['Uttara North'],
  ['Uttara Center'],
  ['Uttara South'],
  ['Pallabi'],
  ['Mirpur 11'],
  ['Mirpur 10', 'dhaka-mirpur-10-circle-4-screens'],
  ['Kazipara'],
  ['Shewrapara'],
  ['Agargaon'],
  ['Bijoy Sarani', 'dhaka-bijoy-saroni-mor'],
  ['Farmgate'],
  ['Karwan Bazar', 'dhaka-karwan-bazar'],
  ['Shahbagh'],
  ['Dhaka University'],
  ['Secretariat'],
  ['Motijheel'],
];

const METRO_X0 = 390;
const METRO_STEP = 230;

function metro(): string {
  const signs = STATIONS.map(([name, slug], i) => {
    const style = `style="left:${METRO_X0 + i * METRO_STEP + 400}px"`;
    return slug
      ? `<a class="metro__stop metro__stop--ours" ${style} href="${esc(boardPath(must(slug)))}" draggable="false">${esc(name)}</a>`
      : `<span class="metro__stop" ${style} aria-hidden="true">${esc(name)}</span>`;
  }).join('');

  const train = (dir: string): string =>
    `<div class="metro__train metro__train--${dir}" aria-hidden="true">${'<i></i>'.repeat(6)}</div>`;

  return `
        <div class="metro">
          <div class="metro__deck" aria-hidden="true"></div>
          ${train('south')}${train('north')}
          ${signs}
        </div>`;
}

/* --- the map ----------------------------------------------------------------- */

/** Four cities crowd the capital at this scale; their labels fan out. */
const PIN_SIDE: Record<string, string> = {
  dhaka: ' map__pin--up',
  narayanganj: ' map__pin--left',
  cumilla: ' map__pin--right',
  feni: ' map__pin--right',
};

function map(): string {
  const pins = cityGroups
    .map((g) => {
      const p = cityPoints[g.slug];
      if (!p) throw new Error(`No map coordinates for "${g.slug}"`);
      const side = PIN_SIDE[g.slug] ?? '';
      return `<a class="map__pin${side}" href="${esc(cityPath(g.slug))}" draggable="false" style="left:${((p[0] + 20) / 490) * 100}%;top:${((p[1] + 10) / 650) * 100}%"><b>${esc(g.city)}</b> <i>${g.boards.length}</i></a>`;
    })
    .join('');
  const [dx, dy] = cityPoints.dhaka;
  const strings = cityGroups
    .filter((g) => g.slug !== 'dhaka')
    .map((g) => {
      const [x, y] = cityPoints[g.slug];
      return `<path d="M${dx} ${dy}Q${(dx + x) / 2} ${(dy + y) / 2 + 9} ${x} ${y}"/>`;
    })
    .join('');

  return `
        <div class="desk__item map" ${at({ x: 3520, y: 480, w: 660, r: 2.5, z: 8 })}>
          <svg viewBox="-20 -10 490 650" aria-hidden="true">
            <path class="map__land" d="${outline}"/>
            <g class="map__string">${strings}</g>
          </svg>
          ${pins}
          <span class="map__title" aria-hidden="true">${billboards.length} screens · ${cityGroups.length} cities</span>
        </div>`;
}

/* --- the drawing ------------------------------------------------------------- */

function drawing(): string {
  const b = must('dhaka-gulshan-circle-1-upper');
  return `
        <a class="desk__item drawing" href="${esc(boardPath(b))}" draggable="false" ${at({ x: 3500, y: 2130, w: 940, r: -2, z: 8 })}>
          <img src="/table/gulshan-1-screen.jpg" alt="${esc(b.title)} LED billboard, ${esc(b.city)}" width="600" height="400" loading="lazy" decoding="async" draggable="false" />
          <span class="drawing__w" aria-hidden="true"><b>30 ft</b></span>
          <span class="drawing__h" aria-hidden="true"><b>20 ft</b></span>
          <span class="drawing__block">
            <b>${esc(b.title)}</b>
            <span>LED ${esc(b.ledModel)}</span><span>${esc(b.schedule)}</span><span>Faces ${esc(b.facing)}</span>
          </span>
        </a>`;
}

/* --- small props --------------------------------------------------------------- */

const CNG = `
          <g class="cng" data-cng>
            <rect x="-33" y="20" width="9" height="30" rx="4" fill="#10151c"/><rect x="24" y="20" width="9" height="30" rx="4" fill="#10151c"/>
            <rect x="-5" y="-60" width="10" height="22" rx="4" fill="#10151c"/>
            <path d="M0-56C20-56 26-34 28-14V46Q28 56 18 56H-18Q-28 56-28 46V-14C-26-34-20-56 0-56Z" fill="#ff7a1a" stroke="#8a3500" stroke-width="2"/>
            <path d="M-19-27Q0-42 19-27L23-10H-23Z" fill="#cfe2fa" stroke="#8a3500" stroke-width="2"/>
            <rect x="-24" y="-8" width="48" height="56" rx="7" fill="#ff8f3f"/>
            <rect x="-18" y="2" width="36" height="22" rx="3" fill="#f4f7fb"/>
            <g transform="translate(0 13) scale(.17)">${LOTUS}</g>
            <circle cx="-13" cy="-49" r="4" fill="#fff6c8"/><circle cx="13" cy="-49" r="4" fill="#fff6c8"/>
          </g>`;

const prop = (cls: string, p: Place, body = ''): string =>
  `
        <div class="desk__item ${cls}" data-loose aria-hidden="true" ${at(p)}>${body}</div>`;

/* --- the scene ----------------------------------------------------------------- */

interface Chapter {
  tag: string;
  title: string;
  text: string;
  links: [label: string, href: string][];
}

/*
  Whoever lands here has usually decided to advertise already; what is open is
  who to trust with it. So every stop answers one doubt a buyer brings, with
  something they can check for themselves on the page it links to. Nothing here
  may claim what the site cannot show: no reach figures, quotes or countdowns.
*/
const chapters: Chapter[] = [
  {
    tag: 'The photo',
    title: 'See the screen before you pay for it',
    text: `Ask any agency for a photo of the exact site. We have published ours for all ${billboards.length}.`,
    links: [['See all the photos', 'billboards.html']],
  },
  {
    tag: 'The place',
    title: 'You have been stuck here too',
    text: 'Mirpur 10. Bijoy Sarani. Karwan Bazar. You know these signals. So does everyone you want to reach.',
    links: [['See the Dhaka screens', 'billboards-dhaka.html']],
  },
  {
    tag: 'The reach',
    title: `One call. ${cityGroups.length} cities.`,
    text: 'Sylhet and Cox’s Bazar in the same week? One team plans it, books it and answers for it.',
    links: [['Find your city', 'digital-billboards.html']],
  },
  {
    tag: 'The spec',
    title: 'Nothing left to guess',
    text: '30 ft wide. 20 ft high. On from 9am to 11pm, facing Police Plaza. You know all of it before you call.',
    links: [['Check this screen', 'led-dhaka-gulshan-circle-1-upper.html']],
  },
  {
    tag: 'The proof',
    title: 'Did it really run? Look.',
    text: 'Aarong in Dinajpur. Haier in Gulshan. On a digital screen, you also get a log of when your ad played.',
    links: [['See the campaigns', 'work.html']],
  },
];

/** The last stop: the visitor puts their own name on a real screen. */
const finale = (waHref: string): string => `
        <li class="desk__chapter" data-chapter="6">
          <span class="desk__tag">6. Your turn</span>
          <h2>Now put your name up there</h2>
          <label class="desk__name">Your brand
            <input type="text" maxlength="22" placeholder="Type it and look up" autocomplete="organization" spellcheck="false" data-brand-input />
          </label>
          <p>Like it? Call with your dates. We pick your three best spots and send a free mockup of your ad there.</p>
          <div class="btn-wrapper">
            <a class="btn btn--primary addHover" href="tel:${esc(company.phoneHref)}"><span class="btn__label">Call ${esc(company.phone)}</span></a>
            <a class="btn addHover" href="${waHref}" data-brand-wa rel="noopener noreferrer" target="_blank"><span class="btn__label">WhatsApp</span></a>
          </div>
        </li>`;

export function buildDesk(waHref: string): string {
  const captions = chapters
    .map(
      (c, i) => `
        <li class="desk__chapter" data-chapter="${i + 1}">
          <span class="desk__tag">${i + 1}. ${esc(c.tag)}</span>
          <h2>${esc(c.title)}</h2>
          <p>${esc(c.text)}</p>
          <div class="btn-wrapper">${c.links
            .map(
              ([label, href], j) =>
                `<a class="btn ${j === 0 ? 'btn--primary ' : ''}addHover" href="${esc(href)}"><span class="btn__label">${esc(label)}</span></a>`,
            )
            .join('')}</div>
        </li>`,
    )
    .join('') + finale(waHref);

  const dots = ['Start', ...chapters.map((c) => c.tag), 'Your turn']
    .map((t, i) => `<li><button type="button" data-goto="${i}"${i === 0 ? ' aria-current="step"' : ''}><span>${esc(t)}</span></button></li>`)
    .join('');

  return `
  <section class="desk" id="main_header" data-hero data-desk style="--stops:${stops.length}" data-stops='${esc(JSON.stringify(stops))}'>
    <div class="desk__stage" data-stage>
      <div class="desk__world" data-world>
        <div class="desk__top" aria-hidden="true"></div>
        <svg class="desk__road" viewBox="0 0 4400 2800" aria-hidden="true">
          <path class="road__edge" d="${ROUTE}"/><path class="road__bed" d="${ROUTE}"/><path class="road__line" data-route d="${ROUTE}"/>
          ${CNG}
        </svg>
        ${metro()}

        ${prop('bloom', { x: 1610, y: 1250, w: 230, r: 10, z: 4 }, bloom(LOTUS))}
        ${prop('bloom', { x: 2800, y: 1640, w: 260, r: -14, z: 4 }, bloom(ASTER))}
        ${prop('bloom', { x: 460, y: 1220, w: 340, z: 2 }, bloom(ASTER))}
        ${prop('bloom', { x: 3640, y: 1440, w: 380, z: 2 }, bloom(LOTUS))}

        <div class="desk__item banner" ${at({ x: 2200, y: 1392, w: 1080, r: -1.2, z: 14 })}>
          <span class="eyebrow">Be seen where the country actually is</span>
          <h1>Billboard advertising in Bangladesh</h1>
        </div>
        <div class="desk__item ticket" ${at({ x: 2300, y: 1735, w: 860, r: 0.8, z: 20 })}>
          <p><b>Tell us your customers and dates. Get your three best spots, what’s free, and a free mockup.</b> 58 LED screens in 10 cities.</p>
          <div class="btn-wrapper">
            <a class="btn btn--primary" href="tel:${esc(company.phoneHref)}" draggable="false"><span class="btn__label">Call ${esc(company.phoneLocal)}</span></a>
            <a class="btn" href="billboards.html" draggable="false"><span class="btn__label">See all screens</span></a>
          </div>
        </div>
        ${prop('chai', { x: 1545, y: 1610, w: 170, z: 26 }, '<i></i>')}
        ${prop('note', { x: 2860, y: 1240, w: 210, r: 7, z: 12 }, 'scroll to drive. six stops, six straight answers')}

        ${sitePrint('dhaka-gulshan-circle-2-east-side-rob-super-market', 'Gulshan 2', { x: 690, y: 450, w: 440, r: -6, z: 10 })}
        ${sitePrint('coxs-bazar-dolphin-moor-coxs-bazar', 'Dolphin Moor, Cox’s Bazar', { x: 1130, y: 420, w: 400, r: 5, z: 12 })}
        ${sitePrint('dhaka-airport-entrance-banani-facing', 'Airport entrance', { x: 1160, y: 760, w: 390, r: -3, z: 14 })}
        ${sitePrint('bogura-police-plaza-bogura', 'Police Plaza, Bogura', { x: 700, y: 825, w: 400, r: 4, z: 16 })}
        ${prop('tape', { x: 690, y: 290, w: 130, r: -12, z: 18 })}
        ${prop('tape', { x: 1140, y: 275, w: 120, r: 9, z: 18 })}

        ${sitePrint('dhaka-mirpur-10-circle-4-screens', 'Mirpur 10', { x: 1690, y: 660, w: 380, r: -4, z: 10 })}
        ${sitePrint('dhaka-bijoy-saroni-mor', 'Bijoy Sarani', { x: 2240, y: 630, w: 400, r: 3, z: 12 })}
        ${sitePrint('dhaka-karwan-bazar', 'Karwan Bazar', { x: 2760, y: 670, w: 380, r: -2, z: 10 })}

        ${map()}

        ${drawing()}
        ${prop('ruler', { x: 3480, y: 2610, w: 1000, r: -2, z: 14 })}
        ${prop('pencil', { x: 4080, y: 2130, w: 480, r: 96, z: 16 })}

        ${print({ href: 'work-aarong-dinajpur-store-launch.html', src: 'work/aarong-dinajpur-led-truck.jpg', alt: 'LED truck carrying the Aarong launch film in Dinajpur', note: 'LED truck, Dinajpur' }, { x: 2150, y: 2350, w: 500, r: -2, z: 16 })}
        ${print({ href: 'work-gulshan-2-royal-enfield-haier.html', src: 'work/haier-gulshan-2.jpg', alt: 'Haier on an LED billboard in Gulshan 2, Dhaka', note: 'Haier, Gulshan 2' }, { x: 1680, y: 2310, w: 390, r: 5, z: 10 })}
        ${print({ href: 'work-gulshan-2-royal-enfield-haier.html', src: 'work/royal-enfield-gulshan-2.jpg', alt: 'Royal Enfield on an LED billboard in Gulshan 2, Dhaka', note: 'Royal Enfield, Gulshan 2' }, { x: 2630, y: 2330, w: 400, r: 4, z: 12 })}
        ${print({ href: 'work-aarong-noakhali-opening-day.html', src: 'work/aarong-noakhali-pavilion.jpg', alt: 'The Aarong opening-day pavilion in Noakhali', note: 'Opening day, Noakhali' }, { x: 1760, y: 2690, w: 330, r: -7, z: 18 })}

        <div class="desk__item print yours" ${at({ x: 650, y: 2110, w: 640, r: -3, z: 10 })}>
          <div class="yours__frame">
            <img src="/table/gulshan-1-screen.jpg" alt="" width="600" height="400" loading="lazy" decoding="async" draggable="false" />
            <span class="yours__screen" data-brand-screen aria-hidden="true"><b data-brand-name>Your brand here</b></span>
          </div>
          <span class="print__note">Gulshan 1, tomorrow?</span>
        </div>
        <div class="desk__item handset" ${at({ x: 1150, y: 2150, w: 260, r: 6, z: 22 })}>
          <span class="handset__name">${esc(company.wordmark)}</span>
          <b>${esc(company.phone)}</b>
          <a class="handset__call" href="tel:${esc(company.phoneHref)}" draggable="false">Call</a>
          <a class="handset__wa" href="${waHref}" rel="noopener noreferrer" target="_blank" draggable="false">WhatsApp</a>
          <small>${esc(company.whatsappRole)}<br />${esc(company.whatsappDisplay)}</small>
        </div>
        ${prop('chai', { x: 1010, y: 2560, w: 150, z: 24 }, '<i></i>')}
        ${prop('bloom', { x: 300, y: 2520, w: 260, r: 20, z: 4 }, bloom(LOTUS))}
      </div>
      <ol class="desk__chapters">${captions}
      </ol>
      <nav class="desk__dots" aria-label="Chapters"><ol>${dots}</ol></nav>
    </div>
  </section>`;
}
