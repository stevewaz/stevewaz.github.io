import type { AppFile } from '../config';

export default {
  order: 80,
  stage: 'unlisted',
  group: 'Work',
  name: 'Plow',
  short: 'A visit log for solo snow plow operators, with proof of service and simple invoices.',
  audience: 'For plow operators',
  accent: '#1F4F8F',
  ground: '#1F4F8F',
  runsOn: 'iPhone and iPad',
  appUrl: 'https://stevewaz.github.io/plow_blazor/',
  headline: 'Proof you plowed it, in one tap.',
  intro: 'Log each visit with the time, your location, photos, the salt you used and the weather, so you can show you serviced the lot. Then bill your customers from the same log.',
  features: [
    { title: 'One-tap service visit', text: 'Tap a lot and the visit is logged with the date and time, your GPS position and whether you were at the lot, and the weather: temperature, wind, sky and snowfall over the last day.' },
    { title: 'Plowed, salted, shoveled', text: 'Mark what you did, add the pounds of salt in a tap, and attach photos and notes.' },
    { title: 'Share a visit', text: 'Send a visit as a message, with the time, place, weather and what was done, when a customer or property manager asks. You can also text the customer straight from the visit or the invoice.' },
    { title: 'A proof report you can hand over', text: 'Per lot and month: every visit with its time, GPS position, distance from the lot, weather, notes and photos, ready to print or save as a PDF. Each report ends with a fingerprint code. If the records change later, a new report shows a different code, and a visit edited after it was logged is marked as edited.' },
    { title: 'Maps', text: 'See each visit and lot on a map, and open it in your phone\'s own maps app for directions.' },
    { title: 'Snow or lawn', text: 'Add a lawn price to a lot and log mowing, trimming or cleanup the same way. From May to September a lot with a lawn price starts as a mow.' },
    { title: 'Your lots, in route order', text: 'Keep each lot with its address and price per push, a shovel fee and notes, and move them up and down into the order you drive.' },
    { title: 'Simple invoices', text: 'Each month, per lot: the visits, the amounts and a total, ready to print or send. The price on each visit is saved when you log it, so changing your rates later does not change past invoices.' },
    { title: 'Getting paid', text: 'Add your Venmo, PayPal, Zelle, Square or Stripe details and they print on the invoice, with a Pay now link. Venmo and PayPal.Me links get the total filled in. Plow never handles the money.' },
    { title: 'Works offline, with backups', text: 'Your lots, visits and photos are saved on your device in a real database, so it works in a parking lot with no signal. Weather and map tiles need a connection. Save everything to a backup file from Settings and restore it on a new phone.' },
  ],
  good: ['iPhone and iPad, with a web version for testing', 'Works with no signal', 'Plow never touches your payments'],
  cost: 'Plow is in beta and runs on your own device. If pricing is introduced later, it will be announced well ahead of time.',
  notYet: 'Plow is new. Your data lives on your device, and there is no automatic sync between devices yet, so make a backup file from Settings now and then: a lost or reset phone means lost records since your last backup. A visit log is a record you keep, not legal advice, and it does not replace insurance.',
  /** Planned prices, for the Pricing page. */
  pricing: {
    sizedBy: 'One price for the whole season',
    plans: [
      {
        name: 'Season pass', price: '$25', per: '/season', best: true,
        blurb: 'For an owner-operator with their own truck.',
        features: ['One-tap visits with time, GPS, weather and photos', 'Proof report with a tamper-evident fingerprint', 'Snow or lawn pricing, invoices and texting', 'Works offline, with backups'],
      },
      {
        name: 'Crews', price: 'Later',
        blurb: 'A separate app for dispatchers and drivers.',
        features: ['Dispatch dashboard and live map', 'A driver app', 'A view for customers and property managers'],
        soon: true,
      },
    ],
  },
} satisfies AppFile;
