/**
 * The longer reading on the pages people search for by service or by city.
 *
 * Each guide belongs to one page, named by its route. The builder in
 * src/build/guides.ts turns it into sections, and its questions also go into
 * the page's structured data, so the two can never say different things.
 *
 * In the texts, [words](page.html) is a link, {{slug}} is a link to a screen
 * and {{size:slug}} its size, both read from boards.json. No rates, no
 * traffic figures we cannot show, and no place without a real screen.
 */

export type GuideBlock =
  | { p: string }
  | { ul: string[] }
  | { ol: string[] }
  | { head: string[]; rows: string[][]; caption: string };

export interface GuideSection {
  eyebrow: string;
  title: string;
  blocks: GuideBlock[];
}

export interface Guide {
  sections: GuideSection[];
  faqTitle: string;
  faq: { q: string; a: string }[];
}

export const guides: Record<string, Guide> = {
  'outdoor-advertising-agency-bangladesh': {
    sections: [
      {
        eyebrow: 'What we do',
        title: 'What an outdoor advertising agency does for you',
        blocks: [
          {
            p: 'An outdoor advertising agency finds the right places for your message, books them, makes the artwork fit, puts it up and proves that it ran. In Bangladesh that usually means LED screens, printed billboards, vehicles, stations, malls and events.',
          },
          {
            p: 'You may also see it called OOH advertising, short for out of home. It is the same thing: every advert that people meet outside the house.',
          },
          {
            head: ['You need', 'What we book or build', 'Good for'],
            rows: [
              ['People to see you this week', '[Digital billboards](digital-billboards.html)', 'Launches, offers, dated messages'],
              ['One place that is only yours', '[Static billboards and unipoles](static-billboards.html)', 'Always-on presence'],
              ['A screen that goes to the crowd', '[LED truck advertising](work-aarong-dinajpur-store-launch.html)', 'Store openings, match days, small towns'],
              ['Commuters with time to read', '[Metro rail advertising](news-metro-rail-advertising-dhaka-bangladesh.html)', 'Banks, apps, education, daily goods'],
              ['A busy opening day', '[Store launch events](work-aarong-noakhali-opening-day.html)', 'New shops and showrooms'],
            ],
            caption: 'What to book for what you need',
          },
        ],
      },
      {
        eyebrow: 'Why AD PRO',
        title: 'We run our own screens',
        blocks: [
          {
            p: 'Many agencies resell space that belongs to someone else. AD PRO lists [58 LED sites of its own in ten cities](billboards.html), so the answer to “is it free on my dates?” comes from the people who run the screen.',
          },
          {
            ul: [
              '<strong>One team:</strong> planning, artwork, printing, mounting and reporting sit in the same company.',
              '<strong>Real photos:</strong> every site has its own page with a photo, the size, the direction it faces and its hours.',
              '<strong>Proof:</strong> a log of plays for LED screens, and dated photos for printed boards.',
              '<strong>A free mockup:</strong> see your ad on the spot before you book it.',
            ],
          },
          {
            p: 'AD PRO Communications Limited was founded in 2019, works from Niketon in Gulshan 1, Dhaka, and is a member of the Bangladesh Billboard Advertising Owners Association. [See who runs it](about.html).',
          },
        ],
      },
      {
        eyebrow: 'Choosing',
        title: 'Seven questions to ask any outdoor agency',
        blocks: [
          { p: 'Ask these before you sign with anyone, including us.' },
          {
            ol: [
              'Do you run this site, or are you booking it from someone else?',
              'Can I see a photo of the site from the road, taken recently?',
              'Which way does it face, and which traffic sees it?',
              'How many minutes a day do I get, and between which hours?',
              'What is included in the price: printing, mounting, artwork changes, VAT?',
              'Who holds the [permission for the site](faq-billboard-permission-and-licence-bangladesh.html), and what happens if it lapses?',
              'What proof do I get when the campaign ends?',
            ],
          },
          {
            p: 'Then compare the offers site by site. A lower total can simply mean fewer minutes, a smaller screen or a board that faces the wrong way. Our guide to [billboard advertising cost in Bangladesh](faq-billboard-advertising-cost-bangladesh.html) shows what moves the number.',
          },
        ],
      },
      {
        eyebrow: 'Where',
        title: 'Where we can put you',
        blocks: [
          {
            p: 'Dhaka has the most screens: start with [billboards in Dhaka](billboards-dhaka.html), or go straight to [Gulshan](billboards-dhaka-gulshan.html), [Banani](billboards-dhaka-banani.html), [Dhanmondi](billboards-dhaka-dhanmondi.html), [Mirpur](billboards-dhaka-mirpur.html), [Mohakhali](billboards-dhaka-mohakhali.html) or [Karwan Bazar and Farmgate](billboards-dhaka-karwan-farmgate.html).',
          },
          {
            p: 'Outside the capital we have screens in [Sylhet](billboards-sylhet.html), [Chattogram](billboards-chattogram.html), [Cox’s Bazar](billboards-coxs-bazar.html), [Rajshahi](billboards-rajshahi.html), [Cumilla](billboards-cumilla.html), [Rangpur](billboards-rangpur.html), [Bogura](billboards-bogura.html), [Narayanganj](billboards-narayanganj.html) and [Feni](billboards-feni.html).',
          },
        ],
      },
    ],
    faqTitle: 'Questions about hiring an outdoor agency',
    faq: [
      {
        q: 'What is an outdoor advertising agency?',
        a: 'It is a company that plans, books, produces and reports adverts people see outside the home: billboards, LED screens, vehicles, stations, malls and events. In Bangladesh some agencies own their sites and others book them from owners.',
      },
      {
        q: 'How much does an outdoor advertising agency charge in Bangladesh?',
        a: 'With AD PRO you pay for the site, the time and any production, in one written price. What moves it is the place, the size, the minutes per day, how long you run and the season. Send your cities and dates and you get a written plan within one working day.',
      },
      {
        q: 'Which is the best outdoor advertising agency in Dhaka?',
        a: 'The best one for you runs sites where your customers are, shows you real photos, and proves that your ad played. Ask two or three agencies the seven questions on this page and compare their answers for the same dates.',
      },
      {
        q: 'Can a small business use a billboard advertising agency?',
        a: 'Yes. A digital screen can be booked for a few days with a small number of minutes, so you can test one place near your shop before you spend more.',
      },
      {
        q: 'Do you make the artwork too?',
        a: 'Yes. Send a finished file and we fit it to the screen, or our designers make it. We also show you a free mockup of your ad on the spot before you book.',
      },
      {
        q: 'How fast can a campaign start?',
        a: 'A digital campaign can be live 24 to 48 hours after you approve the artwork, if the screen is free. A printed board takes about five to seven working days.',
      },
    ],
  },

  'digital-billboards': {
    sections: [
      {
        eyebrow: 'The basics',
        title: 'How a digital billboard works for your campaign',
        blocks: [
          {
            p: 'A digital billboard is a large outdoor LED screen that plays short films and pictures in a loop. You buy a number of minutes per day on that screen, and your ad comes round again and again between its opening and closing hours.',
          },
          {
            ul: [
              '<strong>Smallest booking:</strong> one day. Most of our screens start at 60 minutes per day, and a few at 30.',
              '<strong>Changing your ad:</strong> the same day, with nothing to print.',
              '<strong>Different ads by hour:</strong> one in the morning and another in the evening.',
              '<strong>Proof:</strong> a log that shows when your ad played.',
            ],
          },
          {
            p: 'New to screens? Read [how LED billboards work](faq-how-led-billboards-work.html) and [how many minutes a day to book](faq-how-many-minutes-per-day-billboard.html).',
          },
        ],
      },
      {
        eyebrow: 'Dhaka',
        title: 'Digital billboard rent in Dhaka: where to start',
        blocks: [
          { p: 'Pick the screen by who has to see it, not by the name of the road.' },
          {
            head: ['Who you want', 'Where to look', 'A screen to check first'],
            rows: [
              ['Offices and high incomes', '[Gulshan](billboards-dhaka-gulshan.html) and [Banani](billboards-dhaka-banani.html)', '{{dhaka-gulshan-circle-2-east-side-rob-super-market}}, {{size:dhaka-gulshan-circle-2-east-side-rob-super-market}}'],
              ['Students and families', '[Dhanmondi](billboards-dhaka-dhanmondi.html)', '{{dhaka-dhanmondi-27-opposite-of-rapa-plaza}}, {{size:dhaka-dhanmondi-27-opposite-of-rapa-plaza}}'],
              ['Drivers across the city', '[Mohakhali](billboards-dhaka-mohakhali.html)', '{{dhaka-sks-tower-flyover-view-mohakhali}}, {{size:dhaka-sks-tower-flyover-view-mohakhali}}'],
              ['Bus and metro commuters', '[Mirpur](billboards-dhaka-mirpur.html)', '{{dhaka-mirpur-10-circle-4-screens}}, {{size:dhaka-mirpur-10-circle-4-screens}} each'],
              ['Shoppers and office workers', '[Karwan Bazar and Farmgate](billboards-dhaka-karwan-farmgate.html)', '{{dhaka-karwan-bazar}}, {{size:dhaka-karwan-bazar}}'],
            ],
            caption: 'Digital billboards in Dhaka by audience',
          },
          {
            p: 'Outside Dhaka, look at our LED billboards in [Sylhet](billboards-sylhet.html), [Chattogram](billboards-chattogram.html), [Rajshahi](billboards-rajshahi.html) and [Cox’s Bazar](billboards-coxs-bazar.html).',
          },
        ],
      },
      {
        eyebrow: '3D',
        title: 'Can you run a 3D billboard in Bangladesh?',
        blocks: [
          {
            p: 'A 3D billboard is not a special screen. It is a film drawn for one viewing angle, so that a product seems to come out of the frame when you stand in the right place. A normal LED screen can play it.',
          },
          {
            p: 'It works best on a large face that most people see from the same side, such as a junction where traffic waits. Tell us your idea before you pay for the film: we will say which screen gives that angle and show you a free mockup.',
          },
        ],
      },
    ],
    faqTitle: 'Questions about digital billboards',
    faq: [
      {
        q: 'How much does it cost to rent a digital billboard in Dhaka?',
        a: 'You pay for minutes of screen time. The price depends on the place, the screen size, the minutes per day, how many days you run and the season. Send us your area and dates and you get a written price within one working day.',
      },
      {
        q: 'What is the shortest time I can book an LED billboard?',
        a: 'One day. Most of our screens start at 60 minutes a day, and a few at 30. A few days works for an opening or an offer, and two weeks or more helps people remember a new name.',
      },
      {
        q: 'What file do I need for a digital billboard?',
        a: 'An MP4 video. Most of our screens play 1920 by 1080, the same shape as a television. Some screens are tall, so ask us for the exact size before you design.',
      },
      {
        q: 'What is the biggest digital billboard you have?',
        a: 'The screen at SKS Tower in Mohakhali. It is 50 ft by 30 ft and people read it from the flyover.',
      },
      {
        q: 'Is a digital billboard better than a static one?',
        a: 'Digital suits launches, offers and anything with a date, because you can change it the same day. Static suits a brand that wants one place to itself for a month or more.',
      },
    ],
  },

  'static-billboards': {
    sections: [
      {
        eyebrow: 'The types',
        title: 'Unipole, gantry, wall or rooftop: which billboard to rent',
        blocks: [
          {
            p: 'A static billboard is a printed face that shows only your ad, day after day. The structure under it decides how far away people can read it.',
          },
          {
            head: ['Type', 'What it is', 'Choose it when'],
            rows: [
              ['Unipole billboard', 'A big board on one tall steel pole beside the road', 'You want drivers to see it from far away'],
              ['Gantry', 'A board on a frame that crosses over the road', 'Everyone on that road must pass under your name'],
              ['Building wrap', 'A printed skin on the side of a building', 'You want size, and the building faces the traffic'],
              ['Rooftop or wall board', 'A board fixed on top of a building or on its wall', 'You want one neighbourhood to see it every day'],
            ],
            caption: 'Types of static billboard in Bangladesh',
          },
        ],
      },
      {
        eyebrow: 'Renting',
        title: 'How billboard rent works in Dhaka and beyond',
        blocks: [
          {
            ol: [
              '<strong>Tell us the road:</strong> the city, the junction if you have one in mind, and how long you want to stay.',
              '<strong>We check it:</strong> you get photos, the size and the direction it faces, and a free mockup of your ad on it.',
              '<strong>You get one price:</strong> the space, printing and mounting, in writing.',
              '<strong>We print and mount it:</strong> about five to seven working days when the structure is already standing.',
              '<strong>You get proof:</strong> dated photos on the first day and during the run.',
            ],
          },
          {
            p: 'A new structure takes months, not days, because it needs a survey, permission and steel. If your date is close, take over a standing board or run on [a digital billboard](digital-billboards.html) first. Read more on [billboard permission in Bangladesh](faq-billboard-permission-and-licence-bangladesh.html).',
          },
        ],
      },
      {
        eyebrow: 'Price',
        title: 'What changes the rent of a billboard',
        blocks: [
          {
            ul: [
              '<strong>The road:</strong> a junction where traffic stops is worth more than a fast road.',
              '<strong>The size and the height:</strong> bigger faces cost more to print and mount.',
              '<strong>The time:</strong> ask for a better monthly rate when you book for longer.',
              '<strong>Light:</strong> a lit board works after dark too.',
              '<strong>The season:</strong> the weeks before Eid fill first.',
            ],
          },
          {
            p: 'For the full list, read our guide to [billboard price in Bangladesh](faq-billboard-advertising-cost-bangladesh.html). Planning for the festival? See [Eid billboard campaigns in 2027](news-ramadan-eid-outdoor-advertising-bangladesh.html).',
          },
        ],
      },
    ],
    faqTitle: 'Questions about billboard rent',
    faq: [
      {
        q: 'How much is billboard rent in Dhaka?',
        a: 'It depends on the road, the size, whether the board is lit, how long you stay and the season, so we quote each board. Call or send the road and your dates and you get a written price that includes printing and mounting.',
      },
      {
        q: 'What is a unipole billboard?',
        a: 'A unipole is a large board on a single steel pole, usually beside a main road. It stands high, so drivers see it from far away.',
      },
      {
        q: 'What is the shortest time I can rent a static billboard?',
        a: 'One month. If you need only days or two weeks, a digital billboard is the better choice because there is nothing to print.',
      },
      {
        q: 'Is printing included in the rent?',
        a: 'Our written price shows the space, the printing and the mounting together, so you can compare it with other offers.',
      },
      {
        q: 'Can you put a billboard where there is none today?',
        a: 'Sometimes. It needs a survey, permission from the authority and an agreement with the owner of the land or the building, so plan in months. Tell us the place and we will say what it involves.',
      },
    ],
  },

  'billboards-chattogram': {
    sections: [
      {
        eyebrow: 'The audience',
        title: 'Who sees a billboard in Chittagong',
        blocks: [
          {
            p: 'Chattogram, or Chittagong, is the port city and the second-largest city in Bangladesh. Our two screens reach two different groups of people.',
          },
          {
            ul: [
              '<strong>Patients, families and students:</strong> {{chattogram-golpahar-moor}}, {{size:chattogram-golpahar-moor}}, facing Probortok Circle and Chittagong Medical. It suits hospitals, clinics, medicine, schools and food.',
              '<strong>Office workers and businesses:</strong> {{chattogram-agrabad-circle-chittagong}}, {{size:chattogram-agrabad-circle-chittagong}}, at Agrabad Circle in the business district. It suits banks, shipping, property and offers for office workers. You can start with 30 minutes a day.',
            ],
          },
          {
            p: 'Want both? One film can run on the two screens, so you pay for the artwork once. Read [how to plan billboard advertising in Chittagong](faq-billboard-advertising-in-chattogram.html).',
          },
        ],
      },
    ],
    faqTitle: 'Questions about Chittagong',
    faq: [
      {
        q: 'How much does a billboard cost in Chittagong?',
        a: 'It depends on the screen, the minutes per day and how many days you run. Agrabad is the smaller screen and starts at 30 minutes a day, so it is the easier one to begin with. Send your dates for a written price.',
      },
      {
        q: 'Do you have a digital billboard in Agrabad?',
        a: 'Yes. It is a 12 ft by 8 ft LED screen at Agrabad Circle.',
      },
      {
        q: 'Are you an advertising agency in Chittagong?',
        a: 'Our office is in Dhaka and we run LED screens in Chattogram. We plan, book and report the campaign by phone and WhatsApp, so you do not need to travel.',
      },
      {
        q: 'Can I run the same ad in Chittagong and Dhaka?',
        a: 'Yes. Tell us both cities and your dates and you get one plan and one written price.',
      },
    ],
  },

  'billboards-sylhet': {
    sections: [
      {
        eyebrow: 'The audience',
        title: 'Which Sylhet billboard for which goal',
        blocks: [
          {
            p: 'All eight screens are the same size, 15 ft by 10 ft, so one film fits every one of them. Choose by the people who pass.',
          },
          {
            ul: [
              '<strong>Shoppers in the centre:</strong> {{sylhet-sylhet-bondor-bazar}}, at the main market, then {{sylhet-sylhet-jitu-miah-point}} and {{sylhet-sylhet-rikabi-bazar}}.',
              '<strong>Traffic coming into the city:</strong> {{sylhet-sylhet-surma-point}} and {{sylhet-sylhet-nairpul-point}}.',
              '<strong>Students:</strong> {{sylhet-sylhet-tilaghar-point}}.',
              '<strong>Families at home:</strong> {{sylhet-sylhet-uposohor}} and {{sylhet-sylhet-chowkideki-point}}.',
            ],
          },
          {
            p: 'Sylhet moves through a few central points, so three or four screens can meet the same person more than once in a day. Visitors from abroad come most in winter and around Eid, which matters for jewellery, property, travel and restaurants. Read [how to plan billboard advertising in Sylhet](faq-billboard-advertising-in-sylhet.html).',
          },
        ],
      },
    ],
    faqTitle: 'Questions about Sylhet',
    faq: [
      {
        q: 'How much does a billboard cost in Sylhet?',
        a: 'It depends on how many of the eight screens you take, the minutes per day and how many days you run. Send your dates and we price one screen and the full set, so you can compare.',
      },
      {
        q: 'Do you have a billboard in Zindabazar?',
        a: 'We do not list a screen in Zindabazar itself. The nearest one is at Bondor Bazar. Tell us if it has to be Zindabazar and we will say what can be done there.',
      },
      {
        q: 'Can I book all eight Sylhet screens together?',
        a: 'Yes, if they are free on your dates. They share one size, so the same file runs on all of them.',
      },
      {
        q: 'What hours do the Sylhet screens run?',
        a: 'From 10am to 10pm, with a break from 1pm to 2pm.',
      },
    ],
  },

  'billboards-rajshahi': {
    sections: [
      {
        eyebrow: 'The audience',
        title: 'Who sees a billboard in Rajshahi',
        blocks: [
          {
            p: 'Rajshahi is a university city with a young crowd, and Shaheb Bazar is its centre. Our screens stand where people shop and change direction.',
          },
          {
            ul: [
              '<strong>Everyone in the centre:</strong> {{rajshahi-rajshahi-shaheb-bazar-2-screens-both-side}} has two screens of {{size:rajshahi-rajshahi-shaheb-bazar-2-screens-both-side}}, one on each side, so traffic in both directions sees your ad.',
              '<strong>Shoppers on a small budget:</strong> {{rajshahi-rajshahi-new-market}} is {{size:rajshahi-rajshahi-new-market}} and faces Shaheb Bazar. It is close to the street, so use a few large words.',
            ],
          },
          {
            p: 'Coaching centres, universities, phone shops, food brands and clinics fit this city well. The start of a term is a good time to run. Selling across the north? Add [Rangpur](billboards-rangpur.html) and [Bogura](billboards-bogura.html).',
          },
        ],
      },
    ],
    faqTitle: 'Questions about Rajshahi',
    faq: [
      {
        q: 'How much does a billboard cost in Rajshahi?',
        a: 'It depends on the screen, the minutes per day and how many days you run. New Market is the smaller screen and the easier one to start with. Send your dates for a written price.',
      },
      {
        q: 'Where are your digital billboards in Rajshahi?',
        a: 'At Shaheb Bazar, with one screen on each side, and at Rajshahi New Market.',
      },
      {
        q: 'What hours do the Rajshahi screens run?',
        a: 'From 10am to 10pm, with a break from 1pm to 2pm.',
      },
      {
        q: 'Can I run a campaign in Rajshahi for only a few days?',
        a: 'Yes. LED screens are booked by the day, so an admission notice or a shop opening can run for just the days you need.',
      },
    ],
  },
};
