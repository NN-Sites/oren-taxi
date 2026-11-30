export default {
  lang: 'en',
  dir: 'ltr',
  locale: 'en_US',
  name: 'Oren Moldavsky',
  tagline: 'Oren Moldavsky Taxi',
  brand: 'Oren Moldavsky Taxi',

  seo: {
    title: 'Yavne Taxi to Ben Gurion Airport | OREN TAXI 050-533-9898',
    description: 'OREN TAXI: a taxi in Yavne and the surrounding area, and to Ben Gurion Airport (TLV). Book directly with the driver, Oren Moldavsky, by phone or WhatsApp.',
    ogAlt: 'OREN TAXI, Yavne taxi to Ben Gurion Airport. Bookings: 050-533-9898',
  },

  ui: {
    skip: 'Skip to main content',
    nav: 'Main navigation',
    menu: 'Menu',
    langLabel: 'Choose a language',
    home: 'Home',
    call: 'Call now',
    callShort: 'Call',
    wa: 'WhatsApp',
    waLong: 'Book on WhatsApp',
    waFloat: 'Send Oren a WhatsApp message',
    newTab: '(opens in a new tab)',
    toTop: 'Back to top',
    waHello: 'Hi Oren, I would like to book a taxi',
  },

  nav: [
    ['services', 'Services'],
    ['area', 'Areas'],
    ['booking', 'Book a ride'],
    ['how', 'How it works'],
    ['why', 'Why Oren'],
    ['faq', 'FAQ'],
  ],

  hero: {
    eyebrow: 'OREN TAXI · Yavne and nearby',
    h1a: 'Yavne taxi',
    h1b: 'to Ben Gurion',
    lead: 'Talk to Oren directly, with no dispatch center and no phone menus. Send where from, where to and when, and arrange your ride in one message.',
    ticks: ['Airport rides', 'Yavne and nearby', 'Book ahead'],
    meterLabel: 'BOOKINGS',
    meterStatus: 'Send a message',
    sceneAlt: 'Illustration of a yellow taxi driving through the city at night',
  },

  ticker: ['Yavne and nearby', 'Ben Gurion Airport', 'Intercity rides', 'Events and nights out', 'Medical appointments', 'Regular rides', 'Parcel delivery'],

  services: {
    kicker: 'Yavne taxi services',
    title: 'Where are you heading?',
    sub: 'Pick a type of ride and a ready-to-send WhatsApp message opens.',
    order: 'Book',
    items: [
      { icon: 'plane', title: 'To and from Ben Gurion Airport', text: 'Leave for your flight calmly, or get a ride home. Agree on a pickup time in advance and send your flight number and number of suitcases.', msg: 'Hi Oren, I would like to book a ride to / from Ben Gurion Airport' },
      { icon: 'road', title: 'Intercity rides', text: 'City to city, door to door, without changing buses and trains.', msg: 'Hi Oren, I would like to book an intercity ride' },
      { icon: 'glass', title: 'Events and nights out', text: 'A wedding, a restaurant or an evening out. Enjoy it and leave the driving to Oren.', msg: 'Hi Oren, I would like to book a taxi for an event' },
      { icon: 'medical', title: 'Medical appointments', text: 'A scheduled ride to a hospital, clinic or test center, and the way back too.', msg: 'Hi Oren, I would like to book a ride to a medical appointment' },
      { icon: 'repeat', title: 'Regular rides', text: 'Work, studies or classes: agree on days and times once.', msg: 'Hi Oren, I would like to arrange regular rides' },
      { icon: 'box', title: 'Parcels and deliveries', text: 'A forgotten document or a package that has to arrive today? Send it by taxi.', msg: 'Hi Oren, I would like to arrange a parcel delivery' },
    ],
  },

  area: {
    kicker: 'Service area',
    title: 'A taxi in Yavne, nearby and to the airport',
    sub: 'Pickups in Yavne and nearby towns, to the airport and to any destination you arrange.',
    from: 'Yavne',
    to: 'Airport',
    mapAlt: 'Illustrated route from Yavne to Ben Gurion Airport',
    listTitle: 'Pickup locations',
    missing: 'Your town is not listed? Send a message and ask.',
    airportLink: 'About the Yavne airport taxi',
  },

  airport: {
    nav: 'Airport taxi',
    title: 'Taxi from Yavne to Ben Gurion Airport (TLV) | OREN TAXI',
    description: 'Taxi from Yavne and nearby to Ben Gurion Airport and back home. Book directly with the driver by phone or WhatsApp. What to send before your flight.',
    kicker: 'Ben Gurion Airport (TLV)',
    h1a: 'Taxi from Yavne',
    h1b: 'to Ben Gurion',
    lead: 'Book ahead, know when you are leaving, and start your trip without looking for parking or hauling suitcases onto public transport.',
    msg: 'Hi Oren, I would like to book a taxi from Yavne to Ben Gurion Airport. Date and time:',
    blocks: [
      { icon: 'plane', title: 'Going to your flight', items: ['Pickup address in Yavne or nearby', 'Date and preferred pickup time', 'Number of passengers and suitcases', 'Oversized items: stroller or extra-large suitcase'] },
      { icon: 'home', title: 'Coming home', items: ['Flight number', 'Date and scheduled landing time', 'Terminal', 'Destination address and number of passengers'] },
    ],
    tipTitle: 'When should you leave?',
    tip: 'Travelers usually arrive about three hours before an international flight. Check your airline’s guidance, allow time for the drive and traffic, and set your pickup time accordingly.',
    faqTitle: 'Airport ride questions',
    faq: [
      ['How do I book a taxi from Yavne to Ben Gurion Airport?', 'Send a WhatsApp message or call 050-533-9898 with your pickup address, date, time and number of suitcases. The ride is confirmed once Oren gets back to you.'],
      ['Can I book a pickup from the airport to Yavne?', 'Yes. Send your flight number, scheduled landing time and terminal, and agree on a meeting point.'],
      ['How far in advance should I book?', 'As early as you can, especially around holidays, on weekends and for night flights.'],
      ['How much is a taxi from Yavne to Ben Gurion Airport?', 'The price depends on the address, the time and the details of the ride. You can ask in a message before booking.'],
    ],
  },

  booking: {
    kicker: 'Quick booking',
    title: 'Plan your ride in half a minute',
    sub: 'Fill in the details, the message writes itself, and you send it to Oren on WhatsApp.',
    from: 'Pickup address',
    fromPh: 'Street, number and city',
    to: 'Destination',
    toPh: 'Where to?',
    airport: 'Ben Gurion',
    airportValue: 'Ben Gurion Airport (TLV)',
    chips: 'Quick fill:',
    chipTo: 'To the airport',
    chipFrom: 'From the airport',
    date: 'Date',
    time: 'Time',
    pax: 'Passengers',
    paxMore: '5 or more',
    bags: 'Suitcases',
    bagsMore: '5 or more',
    name: 'Name',
    namePh: 'What is your name?',
    notes: 'Notes',
    notesPh: 'Flight number, child seat, a stop on the way…',
    optional: '(optional)',
    required: 'required field',
    errFrom: 'Please enter a pickup address',
    errTo: 'Please enter a destination',
    submit: 'Send on WhatsApp',
    hint: 'Nothing is sent automatically. WhatsApp opens, and you press “Send” there.',
    previewTitle: 'Your message',
    msg: {
      hello: 'Hi Oren, I would like to book a taxi:',
      from: 'Pickup',
      to: 'Destination',
      date: 'Date',
      time: 'Time',
      pax: 'Passengers',
      bags: 'Suitcases',
      name: 'Name',
      notes: 'Notes',
      thanks: 'Thank you!',
    },
  },

  how: {
    kicker: 'How it works',
    title: 'Three stops and you are on your way',
    steps: [
      { title: 'Send the details', text: 'By phone, WhatsApp or the form on this site: where from, where to and when.' },
      { title: 'Get a confirmation', text: 'Oren gets back to you, confirms the time and answers questions, including the price.' },
      { title: 'Hit the road', text: 'The taxi arrives at the agreed pickup point. All that is left is to get in.' },
    ],
  },

  why: {
    kicker: 'Why Oren',
    title: 'One driver, direct contact',
    sub: 'When you book with the driver, you know who you are talking to and who is coming.',
    items: [
      { icon: 'chat', title: 'Direct contact', text: 'Your message reaches the driver, with nobody in between.' },
      { icon: 'calendar', title: 'Planned ahead', text: 'Set a day and a time and take it off your mind.' },
      { icon: 'tag', title: 'Ask first', text: 'Check the price and details before you set off.' },
      { icon: 'globe', title: 'Three languages', text: 'Write in Hebrew, Russian or English.' },
    ],
    demoLabel: 'Example: what a booking looks like',
    demo: [
      ['out', 'Hi Oren, I need a taxi to the airport on Sunday at 05:00'],
      ['in', 'Sure. What is the address, and how many suitcases?'],
      ['out', '10 Herzl St., two suitcases'],
      ['in', 'Great, noted. See you on Sunday 🚕'],
    ],
  },

  faq: {
    kicker: 'FAQ',
    title: 'Everything you wanted to know',
    items: [
      ['How do I book a taxi in Yavne with Oren Moldavsky?', 'Call 050-533-9898 (+972-50-533-9898 from abroad), send a WhatsApp message to the same number, or fill in the booking form, which prepares the message for you.'],
      ['Which areas do you serve?', 'Yavne and the surrounding area, plus rides to and from Ben Gurion Airport. For other destinations, send a message and ask.'],
      ['Can I book a taxi in advance?', 'Yes. Booking ahead is recommended, especially for airport rides, appointments and events. A ride is confirmed only after Oren gets back to you.'],
      ['How much does a ride cost?', 'The price depends on the destination, the time and the details of the ride. Send your pickup and destination to check the price before you set off.'],
      ['What details should I send?', 'Pickup address, destination, date and time, number of passengers and suitcases. Add any special request too.'],
      ['What should I send for an airport pickup?', 'Your flight number, scheduled landing time, terminal, destination address and number of suitcases.'],
      ['Which language can I use?', 'You can write in Hebrew, Russian or English. The site is available in all three.'],
    ],
  },

  cta: {
    title: 'Need a taxi?',
    sub: 'One short message and you are set.',
    save: 'Save contact',
  },

  footer: {
    about: 'Oren Moldavsky Taxi: Yavne, the surrounding area and Ben Gurion Airport. Bookings by phone and WhatsApp in Hebrew, Russian and English.',
    links: 'Explore',
    contact: 'Contact',
    legal: 'Information',
    a11y: 'Accessibility statement',
    privacy: 'Privacy policy',
    rights: 'All rights reserved',
  },

  a11y: {
    open: 'Open the accessibility menu',
    title: 'Accessibility settings',
    close: 'Close the accessibility menu',
    size: 'Text size',
    smaller: 'Decrease text size',
    bigger: 'Increase text size',
    contrast: 'High contrast',
    gray: 'Grayscale',
    links: 'Highlight links',
    font: 'Readable font',
    motion: 'Stop animations',
    cursor: 'Large cursor',
    reset: 'Reset settings',
    statement: 'Read the full accessibility statement',
  },

  pages: {
    back: 'Back to the home page',
    accessibility: {
      title: 'Accessibility statement',
      description: 'Accessibility statement for the Oren Moldavsky Taxi website: the adjustments made and how to contact us.',
      body: (u) => `
<p>We want everyone, including people with disabilities, to be able to use this site comfortably and with dignity. The site was built with reference to Israeli Standard 5568, which is based on the WCAG 2.0 guidelines at level AA.</p>
<h2>What the site includes</h2>
<ul>
<li>Full keyboard navigation with a clearly visible focus indicator.</li>
<li>A “Skip to main content” link at the start of every page.</li>
<li>Semantic headings and regions, and descriptions of graphics for screen readers.</li>
<li>High color contrast between text and background.</li>
<li>Forms with labels and clear error messages.</li>
<li>Support for the operating system’s “reduce motion” setting.</li>
<li>An accessibility menu: text size, high contrast, grayscale, link highlighting, readable font, large cursor and stopping animations.</li>
<li>Layouts for phones, tablets and computers.</li>
</ul>
<h2>Known limitations</h2>
<p>External services such as WhatsApp are not under our control, and their accessibility is the responsibility of their operators. If you run into difficulty on this site, please tell us so we can fix it.</p>
<h2>Accessibility contact</h2>
<p>Contact person: Oren Moldavsky<br>Phone and WhatsApp: <a href="tel:${u.phoneIntl}"><bdi dir="ltr">${u.phoneDisplay}</bdi></a></p>
<p>Please mention the page, describe the problem, and include your device and browser.</p>
<p>This statement was updated on <time datetime="${u.updated}">${u.updated.split('-').reverse().join('.')}</time>.</p>`,
    },
    privacy: {
      title: 'Privacy policy',
      description: 'Privacy policy of the Oren Moldavsky Taxi website: the booking form, saved settings and external services.',
      body: (u) => `
<p>This site presents the service and lets you get in touch.</p>
<h2>Booking form</h2>
<p>The details you type into the form are not stored on the website’s server. They are used to prepare a message, which is sent only when you open WhatsApp and press “Send”. Your use of WhatsApp is subject to WhatsApp’s privacy policy.</p>
<h2>Storage on your device</h2>
<p>If you change settings in the accessibility menu, they are saved only in your browser so they apply on your next visit. The site does not use advertising cookies or tracking tools.</p>
<h2>External services</h2>
<p>Fonts are loaded from Google Fonts servers, so Google receives technical data such as your IP address. The hosting provider may keep technical access logs.</p>
<h2>Contact</h2>
<p>For questions, or to ask us to delete information you sent in a message: <a href="tel:${u.phoneIntl}"><bdi dir="ltr">${u.phoneDisplay}</bdi></a></p>
<p>Updated on <time datetime="${u.updated}">${u.updated.split('-').reverse().join('.')}</time>.</p>`,
    },
    notFound: { title: 'Page not found', text: 'Looks like we took a wrong turn. This gets you back on the road.' },
  },
};
