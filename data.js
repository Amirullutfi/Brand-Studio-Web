/* CARVALHO & REYES — content model. Classic script: exposes window.STUDIO_DATA */
(function () {
  var DISCIPLINES = ['Strategy', 'Campaign', 'Identity', 'Digital'];

  var PROJECTS = [
    {
      slug: 'fennimore-hotel', client: 'The Fennimore', title: 'A Hotel That Remembers Your Name',
      year: 2025, city: 'New York', disciplines: ['Strategy', 'Identity'], deep: true,
      dek: 'Repositioning a 1920s Gramercy hotel as the city\u2019s most discreet living room, from naming architecture to the brass on the key fob.',
      meta: { Role: 'Brand strategy, identity, signage', Markets: 'New York', Duration: '14 months', Team: '9 people across both studios' },
      chapters: [
        { label: 'The brief', title: 'A grand old room had lost its voice.', body: [
          'The Fennimore had changed hands three times in a decade. Each owner added a logo, a lounge, a cocktail programme. Guests loved the building but could not say what the hotel stood for.',
          'Our task was not to make it louder. It was to give 140 rooms, two restaurants, and a staff of 210 a single point of view they could repeat at the front desk without a script.'
        ] },
        { label: 'The idea', title: 'Hospitality as a form of memory.', body: [
          'We interviewed forty long-standing guests and twelve doormen. The pattern was unmistakable: people did not return for the suites. They returned because someone remembered how they took their coffee.',
          'The platform became \u201cRemembered here.\u201d Every brand decision, from the ledger-style menus to the monogrammed brass tokens left on pillows, was built to make recognition feel tangible.'
        ] },
        { label: 'The making', title: 'An identity drawn from the lobby floor.', body: [
          'The wordmark borrows its proportions from the original 1924 terrazzo inlay, redrawn with a gentler contrast for screens. A secondary system of numbered plates turns every room, corridor, and menu into a quiet index.',
          'Lisbon handled the material language. Oxblood leather, plaster, and aged brass were sampled, photographed, and specified into a forty-page craft book the operations team actually uses.'
        ], threeCol: [
          'Every brass room plate was sand-cast in Newark from the same master pattern, left unlacquered so housekeeping hands and corridor air darken the edges over time.',
          'In the dining rooms, leather-bound check presenters and heavy cotton menu sheets share a single typographic grid, printed weekly in-house on a small tabletop press.',
          'Wayfinding avoids arrows wherever architecture can answer the question instead, placing low numerals at eye level beside elevator doors and stairwell landings.'
        ], twoCol: [
          'Digital touchpoints followed the same quiet discipline. Confirmation emails read like brief notes from the concierge desk, stripped of upsell banners and timed to arrive forty-eight hours before check-in.',
          'Before reopening, we spent three days walking every floor with department heads so the craft book lived in real routines rather than on an office shelf.'
        ] },
        { label: 'The result', title: 'Fewer words, more returns.', body: [
          'Within two seasons, repeat stays rose sharply and the hotel retired three of its four discount channels. The front desk now greets returning guests by the last thing they ordered.'
        ] }
      ],
      quote: { text: 'They gave us a sentence our doormen could say with a straight face.', by: 'General Manager, The Fennimore' },
      outcomes: [{ n: 38, unit: '%', label: 'More repeat stays' }, { n: 3, unit: '', label: 'Discount channels retired' }, { n: 140, unit: '', label: 'Rooms re-signed' }],
      credits: ['Strategy \u2014 New York', 'Identity \u2014 New York', 'Material language \u2014 Lisbon', 'Wayfinding \u2014 with Atelier Ruão']
    },
    {
      slug: 'orla-swim', client: 'Orla', title: 'Saltwater, Slowly',
      year: 2025, city: 'Lisbon', disciplines: ['Campaign', 'Digital'], deep: true,
      dek: 'A season-long campaign for a Comporta swimwear label that refused to shout, filmed entirely between six and eight in the morning.',
      meta: { Role: 'Campaign, film, e-commerce', Markets: 'Portugal, UK, US', Duration: '7 months', Team: '11 people, Lisbon-led' },
      chapters: [
        { label: 'The brief', title: 'Launch in America without becoming American.', body: [
          'Orla sells eleven pieces, cut and sewn twenty minutes from the beach where they are worn. The founders wanted US growth but feared the glossy summer playbook would flatten everything that made the brand feel local.',
          'We were asked for a campaign that could travel without losing its accent.'
        ] },
        { label: 'The idea', title: 'Sell the hour, not the swimsuit.', body: [
          'Comporta is most itself before the day-trippers arrive. We built the season around that first hour: low sun, cold water, empty dunes. The tagline was simply the time stamp of each shot.',
          'Every asset carries a timestamp and a water temperature instead of a call to action. The product appears as a matter of fact, never as a pose.'
        ] },
        { label: 'The making', title: 'Twelve mornings, one lens.', body: [
          'We shot on a single 50mm across twelve consecutive dawns, allowing weather to decide the edit. The e-commerce site was rebuilt to match: product pages open on a full-height still with the tide table for that day.',
          'Paid social ran as a slow serial. One frame per morning, posted at the minute it was taken.'
        ], threeCol: [
          'Each morning\u2019s footage was processed in Lisbon the same afternoon, graded against salt-bleached linen swatches rather than standard commercial beach profiles.',
          'Garment hangtags carry the seamstress\u2019s initials, the cut date, and the coordinates of the Comporta stretch where the piece was first tested in cold surf.',
          'On the storefront, size guidance pairs flat-lay measurements with plain notes on how each fabric loosens after its first hour in saltwater.'
        ], twoCol: [
          'Working across two time zones let Lisbon edit dawn selects while New York built the storefront components, keeping motion and photography tied to a single pacing standard.',
          'Print mailers went out to early stockists as unbound folded broadsheets on uncoated newsprint, printed in a single muted slate ink.'
        ] },
        { label: 'The result', title: 'A quieter way to sell out.', body: [
          'The core collection sold through in nine weeks. US revenue overtook Portugal for the first time, with the highest average order value in the brand\u2019s history.'
        ] }
      ],
      quote: { text: 'It is the first campaign we have run that our grandmothers liked.', by: 'Co-founder, Orla' },
      outcomes: [{ n: 9, unit: 'wk', label: 'To sell-through' }, { n: 61, unit: '%', label: 'US share of revenue' }, { n: 12, unit: '', label: 'Dawns on film' }],
      credits: ['Campaign \u2014 Lisbon', 'Film \u2014 Lisbon', 'E-commerce \u2014 New York', 'Grade \u2014 Atelier Corvo']
    },
    {
      slug: 'halden-ceramics', client: 'Halden', title: 'A Kiln, a Ledger, a New Name',
      year: 2024, city: 'Hudson Valley', disciplines: ['Identity', 'Digital'], deep: true,
      dek: 'Renaming and rebuilding a sixty-year-old pottery so that every plate carries the date it was fired and the hands that made it.',
      meta: { Role: 'Naming, identity, commerce', Markets: 'North America', Duration: '10 months', Team: '7 people, New York-led' },
      chapters: [
        { label: 'The brief', title: 'The pots were perfect. The name was not.', body: [
          'For decades the workshop traded under its founder\u2019s initials, which customers misspelled and search engines ignored. The second generation wanted to grow wholesale without losing the hand-made credibility.',
          'They asked for a new name, a new mark, and a store that could explain why a bowl takes eleven days.'
        ] },
        { label: 'The idea', title: 'Make the process the provenance.', body: [
          'Every Halden piece now leaves the studio with a firing number, a glaze batch, and the initials of the thrower. The identity is built as a ledger rather than a logo: a system of stamps, dates, and marks that can be pressed into clay.',
          'The name itself comes from the valley ridge visible from the kiln yard.'
        ] },
        { label: 'The making', title: 'A store that slows you down.', body: [
          'Online, each product page opens with the firing record before the price. A live kiln calendar shows what is drying, glazing, and cooling, so wholesale buyers can reserve work before it exists.',
          'Packaging is plain kraft with a single blind-embossed stamp, set by hand in the studio.'
        ], threeCol: [
          'We worked alongside the master potter to cut brass date stamps deep enough to read cleanly through thick iron-rich glazes without catching the sponge.',
          'A custom ledger template translates kiln-log handwriting directly into the web catalogue, linking each batch number to its clay body and firing curve.',
          'Shipping cartons were engineered without foam inserts, relying on scored corrugated cradles that fold flat and double as studio storage trays.'
        ], twoCol: [
          'Restaurant buyers received a linen-bound sample box holding six unglazed clay shards and twelve glaze tiles, letting chefs test plating under dining-room light before ordering.',
          'The studio\u2019s own photographers took over after launch using a one-page lighting diagram taped beside the drying racks, keeping every new firing visually consistent.'
        ] },
        { label: 'The result', title: 'Booked out by the season.', body: [
          'Wholesale orders now book a full season ahead, and direct customers wait willingly for reserved firings. Returns fell to almost nothing.'
        ] }
      ],
      quote: { text: 'Our potters sign the work now. That changed how they hold it.', by: 'Studio Director, Halden' },
      outcomes: [{ n: 4, unit: 'mo', label: 'Wholesale booked ahead' }, { n: 72, unit: '%', label: 'Direct revenue growth' }, { n: 11, unit: 'd', label: 'Per bowl, now explained' }],
      credits: ['Naming \u2014 New York', 'Identity \u2014 New York', 'Commerce build \u2014 Lisbon', 'Photography \u2014 in-house']
    },
    {
      slug: 'atlas-rye', client: 'Atlas Rye', title: 'Patience, Bottled at Proof',
      year: 2024, city: 'Kentucky', disciplines: ['Campaign', 'Strategy'], deep: true,
      dek: 'A brand platform and launch campaign for a small-batch rye that spent eight years in the barrel before anyone was allowed to taste it.',
      meta: { Role: 'Platform, campaign, packaging', Markets: 'US, UK, Japan', Duration: '12 months', Team: '10 people across both studios' },
      chapters: [
        { label: 'The brief', title: 'Eight years of silence, one launch.', body: [
          'Atlas laid down its first barrels in 2016 and sold nothing while the whiskey aged. By launch, the category was crowded with celebrity labels and borrowed heritage.',
          'They had no history to lean on, only time. We needed to make that feel like the point.'
        ] },
        { label: 'The idea', title: 'Waiting is the craft.', body: [
          'The platform reframes patience as the only honest marketing claim in spirits. Each release is named for the number of days it spent in wood, printed large across a label otherwise left almost blank.',
          'The campaign ran on deliberate delays: posters that revealed their copy over weeks, and a tasting list that opened two years in advance.'
        ] },
        { label: 'The making', title: 'A label you can read across a bar.', body: [
          'The bottle uses heavy flint glass with a single paper band. Typography is set in one size. Colour comes only from the liquid.',
          'In Tokyo and London we built slow-pour bars where the bartender is not allowed to rush the serve.'
        ], threeCol: [
          'Custom bottle moulds took four glassworks trials to achieve the thick punt and slight shoulder irregularity that catches amber light across a dim backbar.',
          'Labels are letterpress-printed on wet-strength cotton stock so ice buckets soften the paper fibers without lifting the batch count or proof line.',
          'Wooden stoppers are turned from retired barrel staves from the same rickhouse, charred lightly on the underside and sealed with natural beeswax.'
        ], twoCol: [
          'For the Tokyo and London launch bars, we designed coasters, tasting cards, and hand-numbered ledger sheets that bartenders fill in with the exact pour date.',
          'Every shipping case opens like a cellar crate rather than a retail carton, printed in one pass of soot-black ink that ages gracefully in warehouse stacks.'
        ] },
        { label: 'The result', title: 'Allocated before it was poured.', body: [
          'The first release was fully allocated before bottling, and the waiting list for the second release opened with more names than bottles.'
        ] }
      ],
      quote: { text: 'Carvalho & Reyes made us proud of the thing we were most nervous about \u2014 that we were new.', by: 'Master Distiller, Atlas Rye' },
      outcomes: [{ n: 2922, unit: 'd', label: 'In the barrel' }, { n: 100, unit: '%', label: 'Allocated pre-bottling' }, { n: 3, unit: '', label: 'Launch markets' }],
      credits: ['Platform \u2014 New York', 'Campaign \u2014 New York & Lisbon', 'Packaging \u2014 Lisbon', 'Slow-pour bars \u2014 with local partners']
    },
    {
      slug: 'mira-optics', client: 'Mira', title: 'Fitting Rooms Without Mirrors',
      year: 2023, city: 'Brooklyn', disciplines: ['Digital'], deep: false,
      dek: 'A virtual try-on for an independent eyewear maker that measures your face in two photographs and never shows you a filter.',
      meta: { Role: 'Product design, build', Markets: 'US', Duration: '6 months', Team: '5 people' },
      summary: 'We replaced the novelty try-on with a calm measuring tool that recommends three frames and explains why. Conversion rose and returns fell by more than a third.',
      outcomes: [{ n: 34, unit: '%', label: 'Fewer returns' }]
    },
    {
      slug: 'cote-pao', client: 'C\u00f4t\u00e9 P\u00e3o', title: 'The Neighbourhood Oven',
      year: 2023, city: 'Lisbon', disciplines: ['Identity', 'Strategy'], deep: false,
      dek: 'An identity for a family bakery growing from one shop in Campo de Ourique to nine, without becoming a chain.',
      meta: { Role: 'Identity, interiors brief', Markets: 'Portugal', Duration: '8 months', Team: '6 people, Lisbon-led' },
      summary: 'Each shop takes its colour from the tiles of its street, so no two branches look alike but every one is recognisable. Openings now feel like arrivals, not expansions.',
      outcomes: [{ n: 9, unit: '', label: 'Shops, none identical' }]
    },
    {
      slug: 'northbound-press', client: 'Northbound Press', title: 'Books for the Long Way Round',
      year: 2022, city: 'New York', disciplines: ['Identity', 'Campaign'], deep: false,
      dek: 'A cover system and launch programme for an independent publisher of travel writing and essays.',
      meta: { Role: 'Cover system, launch campaign', Markets: 'US, UK', Duration: '5 months', Team: '4 people' },
      summary: 'A single grid governs every cover, letting forty titles a year share one shelf presence while each author keeps a distinct plate. The backlist was reissued in the new system.',
      outcomes: [{ n: 40, unit: '', label: 'Titles a year, one grid' }]
    },
    {
      slug: 'vessel-health', client: 'Vessel', title: 'A Clinic That Talks Like a Friend',
      year: 2022, city: 'Lisbon', disciplines: ['Digital', 'Strategy'], deep: false,
      dek: 'Voice, product language, and booking flow for a women\u2019s health clinic opening across Iberia.',
      meta: { Role: 'Voice, UX writing, booking', Markets: 'Portugal, Spain', Duration: '6 months', Team: '5 people' },
      summary: 'We rewrote every screen of the booking journey in plain Portuguese and Spanish, cutting the path to an appointment from nine steps to four.',
      outcomes: [{ n: 4, unit: '', label: 'Steps to book, from nine' }]
    }
  ];

  var METHOD = [
    { n: 'I', name: 'Listen', media: 'm-listen', body: 'We start with the people who already love the brand: the regulars, the doormen, the night shift. Three weeks of interviews before a single slide.' },
    { n: 'II', name: 'Frame', media: 'm-frame', body: 'One sentence the whole organisation can repeat. If it cannot be said at the front desk, it is not finished.' },
    { n: 'III', name: 'Make', media: 'm-make', body: 'Identity, campaign, and product built side by side by the same small team, so nothing is lost between departments.' },
    { n: 'IV', name: 'Tend', media: 'm-tend', body: 'We stay on retainer for a year after launch, quietly, to keep the idea sharp while it meets the real world.' }
  ];

  var PEOPLE = [
    { name: 'In\u00eas Carvalho', role: 'Founding Partner, Strategy', city: 'Lisbon' },
    { name: 'Daniel Okonkwo-Reyes', role: 'Founding Partner, Creative', city: 'New York' },
    { name: 'Margot Lindqvist', role: 'Design Director', city: 'New York' },
    { name: 'Tom\u00e1s Ferreira', role: 'Head of Film', city: 'Lisbon' },
    { name: 'Priya Natarajan', role: 'Strategy Director', city: 'New York' },
    { name: 'Lu\u00edsa Amaral', role: 'Senior Designer, Material', city: 'Lisbon' },
    { name: 'Eli Brandt', role: 'Technology Lead', city: 'New York' },
    { name: 'Joana Pires', role: 'Producer', city: 'Lisbon' },
    { name: 'Wren Castellano', role: 'Copy Director', city: 'New York' },
    { name: 'Rui Matos', role: 'Developer', city: 'Lisbon' }
  ];

  var PRINCIPLES = [
    { n: '01', text: 'Say less, then mean all of it.' },
    { n: '02', text: 'A brand is a habit before it is a logo.' },
    { n: '03', text: 'The front desk is the first reader of every strategy.' },
    { n: '04', text: 'Make things that age the way good leather does.' },
    { n: '05', text: 'Two cities, one table, nobody in between.' }
  ];

  var CLIENTS = ['The Fennimore', 'Orla', 'Halden', 'Atlas Rye', 'Mira', 'C\u00f4t\u00e9 P\u00e3o', 'Northbound Press', 'Vessel', 'Casa Lume', 'Pell & Hart', 'Marisol Wines', 'Ostra Lisboa', 'Gather Table', 'Arden Linen', 'Daybook Coffee', 'Quinta do Vale'];

  var FAQ = [
    { q: 'What size of project do you take on?', a: 'Most of our engagements run between four and fourteen months, starting around $60k. We take on about eight new clients a year so that a partner can stay close to each one.' },
    { q: 'Do you work with early-stage companies?', a: 'Yes, when the founders are ready to commit to a point of view. We often begin with a four-week strategy sprint before deciding together on anything bigger.' },
    { q: 'Which studio will I work with?', a: 'Both. Strategy and creative leadership sit in New York and Lisbon, and every team mixes the two. The five-hour gap means work moves while you sleep.' },
    { q: 'Do you pitch?', a: 'We do not take part in unpaid creative pitches. We are glad to meet, share relevant work, and propose a paid discovery phase.' },
    { q: 'Are you hiring?', a: 'Occasionally. Send a short note and three pieces of work to the address below. We read everything, slowly.' }
  ];

  var NOW = ['A hotel group in Porto', 'A ceramics fair identity', 'A rye whiskey second release', 'A children\u2019s publisher in Brooklyn', 'A natural wine importer', 'A linen mill in Guimar\u00e3es'];

  var JOURNAL = [
    {
      slug: 'front-desk-strategy',
      n: '01',
      title: 'Why the front desk is the first reader of every strategy',
      topic: 'Strategy',
      city: 'New York',
      date: 'November 2025',
      readMin: 4,
      author: 'In\u00eas Carvalho',
      media: 'fennimore-hotel-banner',
      dek: 'If a brand platform needs a forty-slide deck to explain itself, it will never survive a busy Tuesday evening in a hotel lobby.',
      pullQuote: 'A good positioning line is not written for the boardroom; it is tested by whether a doorman can say it without smiling apologetically.',
      body: [
        'Most brand strategy documents fail for a simple reason: they are written to win approval in a quiet conference room, then handed to people who work on their feet. During our fourteen months with The Fennimore, we spent the first three weeks sitting in the service corridor listening to how housekeeping, porters, and night managers actually spoke to guests.',
        'Every time a consultancy invents a five-pillar purpose framework, the staff quietly invents a simpler sentence of their own. Our job is to find that sentence first, strip away the ornament, and let every physical touchpoint \u2014 from the brass key tag to the pre-arrival email \u2014 reinforce the same quiet habit.',
        'Before any identity leaves our Crosby Street table, we read it aloud to someone outside the project. If they cannot repeat the gist back after a single hearing, we cross out half the words and start again.'
      ]
    },
    {
      slug: 'twelve-dawns-one-lens',
      n: '02',
      title: 'Shooting twelve dawns on a single 50mm',
      topic: 'Photography',
      city: 'Lisbon',
      date: 'September 2025',
      readMin: 5,
      author: 'Tom\u00e1s Ferreira',
      media: 'orla-swim-banner',
      dek: 'What happens to a commercial campaign when you leave the lighting truck behind and let coastal weather decide the edit.',
      pullQuote: 'Constraint is not an aesthetic posture; it is the fastest way to make twelve mornings feel like one continuous breath.',
      body: [
        'For Orla\u2019s US launch, the temptation was obvious: high-noon sun, drone sweeps, saturated resort colour. Instead, we committed to a two-hour window between six and eight in the morning on an empty stretch of Comporta, carrying one camera body and one 50mm prime.',
        'When you remove artificial lighting and multiple focal lengths, every frame inherits the same quiet optical perspective. Salt mist, damp linen, and low-angle shadow do the art direction for you \u2014 and the garment appears as a natural part of the morning rather than a billboard.',
        'Back in Bairro Alto each afternoon, we graded the selects against physical swatches of sun-bleached cotton. The result was a visual language that felt unmistakably Portuguese even when it landed on screens in New York.'
      ]
    },
    {
      slug: 'labels-that-survive-ice',
      n: '03',
      title: 'Designing labels that survive an ice bucket',
      topic: 'Material',
      city: 'Lisbon',
      date: 'July 2025',
      readMin: 3,
      author: 'Lu\u00edsa Amaral',
      media: 'atlas-rye-c',
      dek: 'Paper behaves differently once it leaves the studio mock-up. Notes from four glassworks trials and a week of wet-strength stock testing.',
      pullQuote: 'A label should look better at the end of a long dinner than it did when the bottle was first uncorked.',
      body: [
        'Screen mock-ups flatter every packaging decision because nothing ever gets wet, scuffed, or carried up three flights of stairs. On Atlas Rye, we submerged twelve candidate cotton stocks in ice water for six hours before approving a single typeface size.',
        'Wet-strength uncoated paper softens at the edges without peeling or turning translucent, letting the letterpress impression stay legible across a dim backbar. Paired with a stopper turned from retired rickhouse staves, the bottle carries the texture of the warehouse it aged in.',
        'Material honesty is rarely more expensive than gloss varnish \u2014 it simply requires testing objects in the conditions where people actually live with them.'
      ]
    },
    {
      slug: 'making-by-hand-at-scale',
      n: '04',
      title: 'The craft book as a living studio tool',
      topic: 'Craft',
      city: 'New York',
      date: 'May 2025',
      readMin: 4,
      author: 'Margot Lindqvist',
      media: 'fennimore-hotel-c',
      dek: 'Why we still bind physical material and typography specifications for clients whose work lives mostly on screens.',
      pullQuote: 'People care for a brand differently when they can hold its paper weight and brass finish in one hand.',
      body: [
        'Digital brand portals are indispensable for distribution, yet almost nobody reads them with affection. For every identity engagement, we assemble a modest linen-bound craft book containing actual paper proofs, textile cuttings, glaze tiles, and printed typographic grids.',
        'When Halden\u2019s potters opened their sample box alongside the new online kiln ledger, the connection between clay and code became immediate. Photographers taped the one-page lighting diagram right beside the drying racks.',
        'A craft book is never meant to sit behind glass. The best compliment a client can pay us is returning a copy a year later with coffee rings and margin notes on half the pages.'
      ]
    },
    {
      slug: 'two-tables-five-hours',
      n: '05',
      title: 'Two tables, five hours apart',
      topic: 'Strategy',
      city: 'Lisbon',
      date: 'March 2025',
      readMin: 3,
      author: 'Daniel Okonkwo-Reyes',
      media: 's-room',
      dek: 'How a five-hour gap between Crosby Street and Bairro Alto shapes our pacing, our critiques, and the way we hand work off.',
      pullQuote: 'Distance forces clarity: when your partner wakes up five hours later, vague feedback has nowhere to hide.',
      body: [
        'When we opened the Lisbon table alongside New York, we worried the Atlantic gap would slow critiques down. The opposite happened. Lisbon opens the morning in quiet focus, setting typography, testing paper stocks, and editing film before New York finishes its first coffee.',
        'At one o\u2019clock Lisbon time \u2014 eight in New York \u2014 both studios overlap for four unhurried hours. Because we cannot tap someone on the shoulder every ten minutes, every handoff note has to be written with care.',
        'Good studios are built as much by their daily rhythm as by their portfolio. Five hours of daylight between two tables has become our quietest competitive advantage.'
      ]
    }
  ];

  window.STUDIO_DATA = {
    DISCIPLINES: DISCIPLINES,
    PROJECTS: PROJECTS,
    METHOD: METHOD,
    PEOPLE: PEOPLE,
    PRINCIPLES: PRINCIPLES,
    CLIENTS: CLIENTS,
    FAQ: FAQ,
    NOW: NOW,
    JOURNAL: JOURNAL,
    STUDIOS: [
      { city: 'New York', short: 'NY', tz: 'America/New_York', addr: ['41 Crosby Street, 4th floor', 'New York, NY 10012'], phone: '+1 212 555 0148', lat: 40.7 },
      { city: 'Lisbon', short: 'LIS', tz: 'Europe/Lisbon', addr: ['Rua da Rosa 212, 2\u00ba', '1200-389 Lisboa'], phone: '+351 21 555 0190', lat: 38.7 }
    ],
    EMAIL: 'hello@carvalho-reyes.example'
  };
})();
