/**
 * The Dhaka area pages: which screens belong to each area, and the words.
 *
 * Sizes, facings and hours are never typed here. The page reads them from
 * boards.json, and the texts name a screen by its slug in double braces:
 * {{dhaka-karwan-bazar}} becomes a link with the screen's own name, and
 * {{size:dhaka-karwan-bazar}} its size. Titles and descriptions live in
 * seo-pages.json with those of every other page.
 */

export interface Area {
  slug: string;
  /** The name in links and headings: "Gulshan". */
  name: string;
  /** Filled into the enquiry form. */
  formArea: string;
  h1: string;
  lede: string;
  boards: string[];
  /** Screens of other areas that also suit this one. */
  also: string[];
  alsoText: string;
  whoTitle: string;
  who: string[];
  picksTitle: string;
  picks: { goal: string; text: string }[];
  faq: { q: string; a: string }[];
}

export const areas: Area[] = [
  {
    slug: 'dhaka-gulshan',
    name: 'Gulshan',
    formArea: 'Gulshan, Dhaka',
    h1: 'Billboards in Gulshan, Dhaka',
    lede: 'Our LED screens at Gulshan Circle 1, Gulshan Circle 2 and Police Plaza, on one page. See the photo, the size and the facing of each one, then ask us what is free on your dates.',
    boards: [
      'dhaka-gulshan-circle-2-east-side-rob-super-market',
      'dhaka-gulshan-circle-1-upper',
      'dhaka-gulshan-circle-2-west-side-barun-bhaban',
      'dhaka-gulshan-circle-2-east-side-amanullah-trade-center',
      'dhaka-gulshan-circle-2-north-side-lower-screen',
      'dhaka-police-plaza-gulshan-1-facing',
      'dhaka-police-plaza-south-side',
      'dhaka-gulshan-circle-1-mid-island',
      'dhaka-gulshan-circle-1-mid-island-2',
      'dhaka-police-plaza-front-side',
      'dhaka-police-plaza-front-side-2',
      'dhaka-akij-house-gmg-circle-gulshan-tejgaon-road-dhaka',
      'dhaka-police-plaza-entry-gate-south-side',
      'dhaka-police-plaza-entry-gate-north-side',
    ],
    also: ['dhaka-banani-chairmanbari-u-loop', 'dhaka-mohakhali-rail-crossing'],
    alsoText: 'Next to Gulshan, look at',
    whoTitle: 'Who sees a billboard in Gulshan',
    who: [
      'Gulshan is the corporate and diplomatic side of Dhaka, with the highest incomes in the city. It suits banks, property, cars, travel, private hospitals and any brand that sells to offices.',
      'The two circles do different jobs. At Gulshan 1 the screens face Police Plaza, Gulshan 2 and Mohakhali. At Gulshan 2 they face Baridhara, Notun Bazar, Banani and the road back to Gulshan 1. Police Plaza adds shoppers, because some of its screens stand right at the doors.',
    ],
    picksTitle: 'Which Gulshan screen for which goal',
    picks: [
      {
        goal: 'A launch that has to look big',
        text: '{{dhaka-gulshan-circle-2-east-side-rob-super-market}}. At {{size:dhaka-gulshan-circle-2-east-side-rob-super-market}} it is the largest face in Gulshan, and it looks towards Gulshan 1 and Banani.',
      },
      {
        goal: 'Drivers between Gulshan 1 and Mohakhali',
        text: '{{dhaka-gulshan-circle-1-upper}}, {{size:dhaka-gulshan-circle-1-upper}}, facing Police Plaza and Mohakhali.',
      },
      {
        goal: 'People coming from Baridhara and Notun Bazar',
        text: '{{dhaka-gulshan-circle-2-west-side-barun-bhaban}}, {{size:dhaka-gulshan-circle-2-west-side-barun-bhaban}}, on the west side of Gulshan 2.',
      },
      {
        goal: 'A tall product picture or a phone-shaped video',
        text: '{{dhaka-police-plaza-gulshan-1-facing}} and {{dhaka-police-plaza-south-side}}. Both are {{size:dhaka-police-plaza-south-side}} and upright.',
      },
      {
        goal: 'Shoppers on their way into a mall',
        text: 'the screens at the {{dhaka-police-plaza-entry-gate-south-side}} and the {{dhaka-police-plaza-entry-gate-north-side}}, close enough to read an offer.',
      },
    ],
    faq: [
      {
        q: 'How much does a billboard in Gulshan cost?',
        a: 'There is no single Gulshan price. It depends on the screen, how many minutes a day you take, how long you run and the season. Send us your dates and we will give you a written price for each screen you are considering.',
      },
      {
        q: 'What is the biggest billboard you have in Gulshan?',
        a: 'The LED screen on Rob Super Market at Gulshan Circle 2. It is 40 ft wide and 20 ft high, and it faces Gulshan 1 and Banani.',
      },
      {
        q: 'Can I book Gulshan 1 and Gulshan 2 together?',
        a: 'Yes. Each screen is booked on its own, so you can take one at each circle for the same dates. The circle screens are wide and the Police Plaza screens are tall, so a plan that uses both needs two versions of your artwork.',
      },
      {
        q: 'Is Police Plaza in Gulshan?',
        a: 'Police Plaza stands on the Gulshan 1 side, between the circle and Hatirjheel. We have six screens there: two large ones outside, two at street level in front, and one at each entry gate.',
      },
    ],
  },
  {
    slug: 'dhaka-banani',
    name: 'Banani',
    formArea: 'Banani and Airport Road, Dhaka',
    h1: 'Billboards in Banani and on Airport Road',
    lede: 'Three LED screens on the road between Banani and the airport: the Chairmanbari U-loop, the airport entrance and Hotel Radisson Blu. Compare them here and ask what is free.',
    boards: [
      'dhaka-banani-chairmanbari-u-loop',
      'dhaka-airport-entrance-banani-facing',
      'dhaka-hotel-radisson-blu',
    ],
    also: [
      'dhaka-gulshan-circle-2-east-side-amanullah-trade-center',
      'dhaka-gulshan-circle-2-east-side-rob-super-market',
      'dhaka-airport-railway-station-entry-gate',
    ],
    alsoText: 'Two Gulshan 2 screens also face Banani, and one more stands at the airport rail station:',
    whoTitle: 'Who sees a billboard in Banani',
    who: [
      'This is the road that arrivals, office workers and hotel guests share. Travel, telecom, banking, hotels and events do well here, because the same person passes on the way in and again on the way out.',
      'All three screens are wide, so one landscape video works on each of them. That makes the road easy to buy as a set.',
    ],
    picksTitle: 'Which Banani screen for which goal',
    picks: [
      {
        goal: 'People who live or work in Banani',
        text: '{{dhaka-banani-chairmanbari-u-loop}}, {{size:dhaka-banani-chairmanbari-u-loop}}, facing Banani and the airport side.',
      },
      {
        goal: 'Travellers on the way to the airport',
        text: '{{dhaka-airport-entrance-banani-facing}}. It faces Banani, and at {{size:dhaka-airport-entrance-banani-facing}} it is the largest of the three.',
      },
      {
        goal: 'Hotel guests and event visitors',
        text: '{{dhaka-hotel-radisson-blu}}, {{size:dhaka-hotel-radisson-blu}}, beside the hotel on Airport Road.',
      },
    ],
    faq: [
      {
        q: 'How much does a Banani billboard cost?',
        a: 'We quote each screen by the minutes per day, the number of days and the season. Taking all three on this road is one plan with one written price. Tell us your dates and we will send it.',
      },
      {
        q: 'Do you have a billboard on Airport Road?',
        a: 'Yes, two. One is at the airport entrance, 25 ft by 12.5 ft, facing Banani. The other is beside Hotel Radisson Blu, 22 ft by 12 ft.',
      },
      {
        q: 'Which screens face Banani from Gulshan?',
        a: 'Two at Gulshan Circle 2: the screen on Amanullah Trade Center faces Banani, and the one on Rob Super Market faces Gulshan 1 and Banani.',
      },
      {
        q: 'Can I advertise inside the airport too?',
        a: 'We also plan airport and transit advertising. Ask for it together with the road screens, and we will tell you what is possible on your dates.',
      },
    ],
  },
  {
    slug: 'dhaka-dhanmondi',
    name: 'Dhanmondi',
    formArea: 'Dhanmondi, Dhaka',
    h1: 'Billboards in Dhanmondi, Dhaka',
    lede: 'Our LED screens from Dhanmondi 27 down to Science Lab, with Zigatola, Shimanto Square and Green Road. Find the one your customers pass, then ask what is free on your dates.',
    boards: [
      'dhaka-dhanmondi-27-opposite-of-rapa-plaza',
      'dhaka-dhanmondi-27-mid-island-opposite-of-rapa-plaza',
      'dhaka-science-lab-circle',
      'dhaka-dhanmondi-2',
      'dhaka-dahnmondi-02-no-road-zigatola',
      'dhaka-green-road-crossing-u-turn',
      'dhaka-shimanto-square-6-led-screens',
    ],
    also: ['dhaka-manik-mia-avenue-aarong-signal', 'dhaka-bashundhara-city-indoor'],
    alsoText: 'Close to Dhanmondi, look at',
    whoTitle: 'Who sees a billboard in Dhanmondi',
    who: [
      'Dhanmondi is homes, schools and family shopping. Universities, coaching centres, clinics, restaurants, fashion and food brands fit it well.',
      'It is also an area where a small business can start small. A clinic or a shop here does not need the whole city. One screen on the road its customers use is enough.',
    ],
    picksTitle: 'Which Dhanmondi screen for which goal',
    picks: [
      {
        goal: 'Both directions at Road 27',
        text: '{{dhaka-dhanmondi-27-opposite-of-rapa-plaza}} faces Rapa Plaza, and {{dhaka-dhanmondi-27-mid-island-opposite-of-rapa-plaza}} faces Asad Gate. Together they cover two ways into the junction.',
      },
      {
        goal: 'Students',
        text: '{{dhaka-science-lab-circle}}, {{size:dhaka-science-lab-circle}}, facing Dhanmondi and City College.',
      },
      {
        goal: 'Traffic from New Market',
        text: '{{dhaka-dhanmondi-2}} and {{dhaka-green-road-crossing-u-turn}}. Both face New Market.',
      },
      {
        goal: 'Shoppers, on a smaller budget',
        text: '{{dhaka-shimanto-square-6-led-screens}}. Six tall screens outside the shopping centre, booked as one site.',
      },
    ],
    faq: [
      {
        q: 'How much does a billboard in Dhanmondi cost?',
        a: 'It depends on the screen, the minutes per day and the dates. A set of small screens at Shimanto Square and a large face at Dhanmondi 27 are very different bookings. Give us your budget and dates and we will tell you which ones fit.',
      },
      {
        q: 'Where are your screens in Dhanmondi?',
        a: 'Two at Dhanmondi 27 near Rapa Plaza, one on Road 2 beside the Aarong outlet, one at Zigatola, one at Science Lab, one at the Green Road crossing and six small ones at Shimanto Square.',
      },
      {
        q: 'Which Dhanmondi billboard is best for a school or a coaching centre?',
        a: 'Science Lab is the first one to look at. It faces Dhanmondi and City College, at a circle with a footbridge and buses. Dhanmondi 27 is a good second screen.',
      },
      {
        q: 'Can I book one screen for a few days only?',
        a: 'Yes. Screen time is sold by the minute per day, and you choose the days. Artwork can change the same day, so an admission deadline or a weekend offer can have its own message.',
      },
    ],
  },
  {
    slug: 'dhaka-mirpur',
    name: 'Mirpur',
    formArea: 'Mirpur, Dhaka',
    h1: 'Billboard in Mirpur: four screens at Mirpur 10',
    lede: 'Four LED screens stand at Mirpur 10 circle, facing Mirpur 1, Mirpur 12, Mirpur 14 and Rokeya Sarani. You book them as one site, so one booking covers every road into the circle.',
    boards: ['dhaka-mirpur-10-circle-4-screens'],
    also: ['dhaka-bijoy-saroni-mor', 'dhaka-khamar-bari-moor'],
    alsoText: 'Add these to reach people closer to the centre of the city:',
    whoTitle: 'Who sees a billboard in Mirpur',
    who: [
      'Mirpur is one of the most densely lived-in parts of Dhaka, and Mirpur 10 is where its roads meet. It suits everyday brands: food, mobile, clinics, schools, shops, delivery apps and flats for sale.',
      'The metro station at Mirpur 10 is one of the busiest on the line, so many people pass the circle on foot as well as by bus. If you want the platform too, read our guide to <a class="text-link" href="news-metro-rail-advertising-dhaka-bangladesh.html">metro rail advertising in Dhaka</a>.',
    ],
    picksTitle: 'How to use the four screens',
    picks: [
      {
        goal: 'One message, four roads',
        text: 'run the same video on all four, so people see it whichever way they come in. The full details are on the page of the {{dhaka-mirpur-10-circle-4-screens}} screens.',
      },
      {
        goal: 'Keep it short',
        text: 'each screen is {{size:dhaka-mirpur-10-circle-4-screens}}. A name, one offer and a phone number read well. A long sentence does not.',
      },
      {
        goal: 'A shop or clinic nearby',
        text: 'say which way to go and how far, for example "Mirpur 11, 5 minutes". People at the circle are already close.',
      },
    ],
    faq: [
      {
        q: 'How much does a billboard in Mirpur cost?',
        a: 'The four Mirpur 10 screens are quoted together, by the minutes per day and the number of days. Send us your dates on WhatsApp and we will reply with a written price.',
      },
      {
        q: 'What size are the Mirpur 10 screens?',
        a: 'Each one is 8 ft wide and 6 ft high. There are four, one towards each road at the circle.',
      },
      {
        q: 'Do you have billboards in Mirpur 1, 11 or 12?',
        a: 'Our LED screens in Mirpur are at Mirpur 10 circle. They face the roads to Mirpur 1, 12 and 14. If you need a printed board on another road, ask us and we will check what is open.',
      },
      {
        q: 'How soon can my ad start in Mirpur?',
        a: 'A digital ad can usually start 24 to 48 hours after you approve the artwork, if the dates are free. There is nothing to print.',
      },
    ],
  },
  {
    slug: 'dhaka-mohakhali',
    name: 'Mohakhali',
    formArea: 'Mohakhali, Dhaka',
    h1: 'Billboards in Mohakhali, Dhaka',
    lede: 'Four LED screens in Mohakhali: three on SKS Tower, including our largest face, and one at the rail crossing. Compare them here and ask what is free on your dates.',
    boards: [
      'dhaka-sks-tower-flyover-view-mohakhali',
      'dhaka-sks-tower-exit-gate-mohakhali',
      'dhaka-sks-tower-entrance-mohakhali',
      'dhaka-mohakhali-rail-crossing',
    ],
    also: ['dhaka-banani-chairmanbari-u-loop', 'dhaka-gulshan-circle-1-upper'],
    alsoText: 'On the roads out of Mohakhali, look at',
    whoTitle: 'Who sees a billboard in Mohakhali',
    who: [
      'Mohakhali carries flyover traffic, office workers and people going to the hospitals. Health care, medicine, banks, telecom and transport brands fit it well.',
      'You can reach the same traffic at two heights. The flyover screen is level with the drivers above. The SKS Tower gates and the rail crossing meet the traffic below, where cars stop.',
    ],
    picksTitle: 'Which Mohakhali screen for which goal',
    picks: [
      {
        goal: 'The biggest picture we can give you',
        text: '{{dhaka-sks-tower-flyover-view-mohakhali}}. At {{size:dhaka-sks-tower-flyover-view-mohakhali}} it is the largest screen we run anywhere.',
      },
      {
        goal: 'People who have to stop',
        text: '{{dhaka-mohakhali-rail-crossing}}, {{size:dhaka-mohakhali-rail-crossing}}, where the road waits for every train.',
      },
      {
        goal: 'Traffic from Jahangir Gate and VIP Road',
        text: '{{dhaka-sks-tower-entrance-mohakhali}}, {{size:dhaka-sks-tower-entrance-mohakhali}}, upright and close to the road.',
      },
      {
        goal: 'Traffic from the Rawa Club side',
        text: '{{dhaka-sks-tower-exit-gate-mohakhali}}, {{size:dhaka-sks-tower-exit-gate-mohakhali}}, under the flyover.',
      },
    ],
    faq: [
      {
        q: 'How much does the Mohakhali flyover billboard cost?',
        a: 'It is priced by the minutes per day, the number of days and the season, like every screen we run. It is our largest face, so ask us for a price next to a smaller Mohakhali screen and compare the two.',
      },
      {
        q: 'How big is the billboard at the Mohakhali flyover?',
        a: 'It is 50 ft wide and 30 ft high, on SKS Tower, facing the flyover.',
      },
      {
        q: 'Do I need different artwork for each Mohakhali screen?',
        a: 'Two versions are enough to start, one wide and one tall. The flyover and rail crossing screens are wide. The two SKS Tower gate screens are tall. We will send you the exact sizes with your quote.',
      },
      {
        q: 'Can I take all four Mohakhali screens?',
        a: 'Yes, if they are free on your dates. Together they reach drivers on the flyover, the queue at the rail crossing and people at both SKS Tower gates.',
      },
    ],
  },
  {
    slug: 'dhaka-karwan-farmgate',
    name: 'Karwan Bazar and Farmgate',
    formArea: 'Karwan Bazar and Farmgate, Dhaka',
    h1: 'Billboards in Karwan Bazar and Farmgate',
    lede: 'Five LED screens in the middle of Dhaka: Karwan Bazar, Khamar Bari, Bijoy Sarani, Manik Mia Avenue and the hall of Bashundhara City. See each one, then ask what is free.',
    boards: [
      'dhaka-karwan-bazar',
      'dhaka-khamar-bari-moor',
      'dhaka-bijoy-saroni-mor',
      'dhaka-manik-mia-avenue-aarong-signal',
      'dhaka-bashundhara-city-indoor',
    ],
    also: ['dhaka-green-road-crossing-u-turn', 'dhaka-dhanmondi-27-opposite-of-rapa-plaza'],
    alsoText: 'Close by, look at',
    whoTitle: 'Who sees a billboard here',
    who: [
      'Heavy traffic runs through the middle of the city here, past offices, media houses and the wholesale market. It suits brands that want numbers more than one kind of customer, such as mobile, food, banking and job sites.',
      'The five screens split into two kinds. Four stand at road junctions and catch people on the move. The one inside Bashundhara City hangs over the central hall, where shoppers look up while they ride the escalators.',
    ],
    picksTitle: 'Which screen for which goal',
    picks: [
      {
        goal: 'Traffic coming from Farmgate',
        text: '{{dhaka-karwan-bazar}}, {{size:dhaka-karwan-bazar}}, facing Farmgate.',
      },
      {
        goal: 'The Farmgate side itself',
        text: '{{dhaka-khamar-bari-moor}}, {{size:dhaka-khamar-bari-moor}}, at Khamar Bari Mor. A small face, so keep the message short.',
      },
      {
        goal: 'A large picture on a wide road',
        text: '{{dhaka-manik-mia-avenue-aarong-signal}}. At {{size:dhaka-manik-mia-avenue-aarong-signal}} it is the largest of the five.',
      },
      {
        goal: 'Drivers waiting at a signal',
        text: '{{dhaka-bijoy-saroni-mor}}, {{size:dhaka-bijoy-saroni-mor}}, facing the circle.',
      },
      {
        goal: 'Shoppers, whatever the weather',
        text: '{{dhaka-bashundhara-city-indoor}}, {{size:dhaka-bashundhara-city-indoor}}, indoors and facing Gate 1.',
      },
    ],
    faq: [
      {
        q: 'How much does a billboard in Karwan Bazar or Farmgate cost?',
        a: 'Each screen has its own price, set by its size, the minutes per day, the number of days and the season. Tell us which road matters most to you and we will quote that one first.',
      },
      {
        q: 'Can I advertise inside Bashundhara City?',
        a: 'Yes. We run a 19 ft by 16 ft LED screen over the central hall, facing Gate 1. It is on air from 10am to 10pm.',
      },
      {
        q: 'Which screen is closest to Farmgate?',
        a: 'The one at Khamar Bari Mor. It is 13 ft by 8 ft and faces the circle and the Farmgate side. The Karwan Bazar screen faces Farmgate from further down the road.',
      },
      {
        q: 'Do you have a billboard at Bijoy Sarani?',
        a: 'Yes, a 22 ft by 11.5 ft LED screen at the signal, facing the circle.',
      },
    ],
  },
];

export const areaPath = (slug: string): string => `billboards-${slug}.html`;
export const areaBySlug = (slug: string): Area | undefined => areas.find((a) => a.slug === slug);
/** The area page a screen is on, if it is on one. */
export const areaOfBoard = (board: string): Area | undefined =>
  areas.find((a) => a.boards.includes(board));
