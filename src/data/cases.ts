/**
 * Case studies: campaigns, shown through their own site photographs.
 *
 * The rule for this file is that every statement has to be readable off the
 * artwork, the photograph or src/data/boards.json. No reach figures, no sales
 * uplift, no client quotes and no rates — if a client supplies a result in
 * writing, add it then.
 */

import type { FaqBlock } from './faq';

export interface CasePhoto {
  /** File in public/work/. */
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export type CaseBlock = FaqBlock | ({ kind: 'work' } & CasePhoto);

export interface CaseStudy {
  slug: string;
  /** H1 and <title>. */
  title: string;
  shortTitle: string;
  client: string;
  place: string;
  /** When the campaign ran, only as precisely as the material shows. */
  when?: string;
  formats: string[];
  standfirst: string;
  metaDescription: string;
  /** ISO date this page was published. */
  published: string;
  keywords: string[];
  cover: CasePhoto;
  body: CaseBlock[];
  /** FAQ slugs that go deeper. */
  answers: string[];
}

export const cases: CaseStudy[] = [
  {
    slug: 'aarong-dinajpur-store-launch',
    title: 'Aarong in Dinajpur: An LED Truck and a Billboard',
    shortTitle: 'Aarong arrives in Dinajpur',
    client: 'Aarong',
    place: 'Dinajpur',
    when: 'February 2026',
    formats: ['LED truck', 'Static billboard'],
    standfirst:
      'One line, “Now in Dinajpur”, and one address. A billboard held the message in place while an LED truck drove it through the town.',
    metaDescription:
      'How Aarong announced its Dinajpur store outdoors: a branded LED truck on the town’s streets and a static billboard, both carrying one line and one address.',
    published: '2026-12-27',
    keywords: ['LED truck advertising Bangladesh', 'Dinajpur billboard', 'store launch advertising'],
    cover: {
      src: 'aarong-dinajpur-led-truck.jpg',
      width: 1395,
      height: 930,
      alt: 'Red Aarong LED truck on a shopping street in Dinajpur, with a video playing on its side screen',
      caption: 'The truck in a Dinajpur shopping street. The panel reads “Aarong, now in Dinajpur”.',
    },
    body: [
      { kind: 'h2', text: 'The job' },
      {
        kind: 'p',
        text: 'A store opening has a simple brief. People in one town need to learn two things: the shop is here, and this is where to find it. Everything in this campaign carries those two facts — <strong>Now in Dinajpur</strong>, and 182/1 Iqbal School Mor, Dinajpur Sadar.',
      },
      { kind: 'h2', text: 'The truck went to the audience' },
      {
        kind: 'p',
        text: 'The truck was wrapped in Aarong red, with a video screen on its side. The film changed; the store name and address below it did not. Anyone who caught only two seconds of it still got the part that mattered.',
      },
      {
        kind: 'work',
        src: 'aarong-dinajpur-circuit-house-road.jpg',
        width: 960,
        height: 640,
        alt: 'The Aarong LED truck turning at a roundabout on Circuit House Road, Dinajpur',
        caption: 'The same truck on Circuit House Road.',
      },
      { kind: 'h2', text: 'The billboard stayed put' },
      {
        kind: 'p',
        text: 'The billboard says the same thing in English, on a third of the panel, in white on red. The family photograph does the brand work and the red block does the directions.',
      },
      {
        kind: 'work',
        src: 'aarong-dinajpur-billboard.jpg',
        width: 790,
        height: 415,
        alt: 'Aarong billboard reading Now in Dinajpur, with the store address',
        caption: 'The static board: one line, one address.',
      },
      { kind: 'h2', text: 'What to borrow for your own launch' },
      {
        kind: 'ul',
        items: [
          '<strong>Say one thing.</strong> A town name and an address will do more for an opening than a list of offers.',
          '<strong>Pair a moving format with a fixed one.</strong> The truck finds people; the board reminds them on the next trip.',
          '<strong>Keep the address on the frame, not in the film.</strong> It stays readable whatever the video is showing.',
        ],
      },
    ],
    answers: [
      'how-to-design-a-billboard-that-works',
      'how-quickly-can-a-billboard-go-live',
      'digital-vs-static-billboards',
    ],
  },
  {
    slug: 'aarong-noakhali-opening-day',
    title: 'Aarong in Noakhali: Opening Day at the Shop Door',
    shortTitle: 'Aarong opens in Noakhali',
    client: 'Aarong',
    place: 'Maijdee, Noakhali',
    when: '22 February 2025',
    formats: ['Brand activation', 'Leaflets'],
    standfirst:
      'A block-print pavilion outside the store, a two-minute virtual tour of the craft behind the clothes, and a leaflet with one date on it.',
    metaDescription:
      'Aarong’s store opening in Maijdee, Noakhali on 22 February 2025: a block-print pavilion, a two-minute VR tour and a leaflet carrying one address and one date.',
    published: '2026-12-27',
    keywords: ['brand activation Bangladesh', 'store opening event', 'Noakhali advertising'],
    cover: {
      src: 'aarong-noakhali-pavilion.jpg',
      width: 700,
      height: 640,
      alt: 'Red and white block-print pavilion with an Aarong sign outside the new store in Noakhali',
      caption: 'The pavilion in front of the new store on opening day.',
    },
    body: [
      { kind: 'h2', text: 'The job' },
      {
        kind: 'p',
        text: 'Aarong opened at 826 Napiter Pul, Main Road, Maijdee on 22 February 2025. The opening needed a reason for people to stop at the door rather than walk past a new sign.',
      },
      { kind: 'h2', text: 'The invitation' },
      {
        kind: 'p',
        text: 'The leaflet is one colour and four facts: who, where, which address, which day.',
      },
      {
        kind: 'work',
        src: 'aarong-noakhali-leaflet.jpg',
        width: 900,
        height: 1100,
        alt: 'Orange Aarong leaflet in Bangla announcing the Noakhali store, with the address and the date 22 February 2025',
        caption: '“Aarong, now in Noakhali”, with the address and the opening date.',
      },
      { kind: 'h2', text: 'Something to do at the door' },
      {
        kind: 'p',
        text: 'The pavilion was dressed in the kind of print the store sells. Inside it was a virtual-reality tour of the Aarong production centre: hand embroidery, block carving and printing, screen printing and dyeing. The sign promised two minutes, with places for two people at a time.',
      },
      { kind: 'h2', text: 'What to borrow for your own opening' },
      {
        kind: 'ul',
        items: [
          '<strong>Print the date large.</strong> An opening is news for one day, and the leaflet should say which.',
          '<strong>Make the structure look like the product.</strong> The cloth told people what was inside before they read the sign.',
          '<strong>Keep the experience short and say so.</strong> People will wait for two minutes when they know it is two minutes.',
        ],
      },
    ],
    answers: [
      'can-small-businesses-use-billboards',
      'how-to-measure-billboard-results',
      'how-to-book-a-billboard-in-bangladesh',
    ],
  },
  {
    slug: 'gulshan-2-royal-enfield-haier',
    title: 'One Gulshan 2 Screen: Royal Enfield and Haier',
    shortTitle: 'Two brands, one Gulshan 2 screen',
    client: 'Royal Enfield and Haier',
    place: 'Gulshan Circle 2, Dhaka',
    formats: ['Digital LED billboard'],
    standfirst:
      'A motorcycle on black and a football stadium in blue. The same LED screen at Barun Bhaban, doing two very different jobs.',
    metaDescription:
      'Royal Enfield and Haier on the same LED billboard at Gulshan Circle 2, Dhaka. What each creative does well, and the size and hours of the screen itself.',
    published: '2026-12-27',
    keywords: ['Gulshan 2 billboard', 'LED billboard Dhaka', 'digital billboard creative'],
    cover: {
      src: 'royal-enfield-gulshan-2.jpg',
      width: 1400,
      height: 809,
      alt: 'Royal Enfield Bullet 350 advertisement on the LED screen at Barun Bhaban, Gulshan Circle 2',
      caption: 'Royal Enfield’s Bullet 350 on the Barun Bhaban screen.',
    },
    body: [
      { kind: 'h2', text: 'The screen' },
      {
        kind: 'p',
        text: 'The board is on the west side of Gulshan Circle 2, facing Baridhara and Notun Bazar.',
      },
      {
        kind: 'table',
        caption: 'Gulshan Circle-2 (West Side), Barun Bhaban',
        head: ['Detail', 'This screen'],
        rows: [
          ['Size', '30ft wide × 15ft high'],
          ['Artwork', '1920 × 1080 pixels, MP4'],
          ['On air', '9am–11pm (break 1–2pm)'],
          ['Minimum', '60 minutes a day'],
        ],
      },
      { kind: 'h2', text: 'Royal Enfield: one object' },
      {
        kind: 'p',
        text: 'The motorcycle takes up most of the frame. The rest is a model name, a starting price and a number to call. On a dark background the machine is the brightest thing on the building.',
      },
      { kind: 'h2', text: 'Haier: one idea' },
      {
        kind: 'p',
        text: 'Haier used the same space for its partnership with Paris Saint-Germain. Players and appliances share a pitch under the line “Play with the number ones”. The logo and the line sit on clear blue at the top, away from the detail below.',
      },
      {
        kind: 'work',
        src: 'haier-gulshan-2.jpg',
        width: 670,
        height: 450,
        alt: 'Haier and Paris Saint-Germain advertisement on the same LED screen at Gulshan Circle 2',
        caption: 'The same screen, with Haier’s creative running.',
      },
      { kind: 'h2', text: 'What to borrow for your own creative' },
      {
        kind: 'ul',
        items: [
          '<strong>Give the eye one place to land.</strong> A single product or a single line, not both competing.',
          '<strong>Use contrast.</strong> Both designs keep their words on a plain area of colour.',
          '<strong>Build to the screen.</strong> This one takes a 1920 × 1080 video, so supply it at that shape.',
        ],
      },
      {
        kind: 'photo',
        board: 'dhaka-gulshan-circle-2-west-side-barun-bhaban',
        caption: 'This screen is on our network.',
      },
    ],
    answers: [
      'billboard-artwork-size-and-format',
      'best-billboard-locations-in-dhaka',
      'how-led-billboards-work',
    ],
  },
];

export const caseBySlug = (slug: string): CaseStudy | undefined =>
  cases.find((c) => c.slug === slug);
