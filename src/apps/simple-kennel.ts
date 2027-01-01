import type { AppFile } from '../config';

export default {
  order: 45,
  stage: 'beta',
  featured: true,
  group: 'Work',
  name: 'Simple Kennel',
  short: 'Boarding, schedule, vet records and invoices for a small kennel.',
  audience: 'For small boarding kennels',
  accent: '#7B5EA7',
  ground: '#4B3470',
  runsOn: 'iPhone, iPad and Mac',
  headline: 'Run your kennel from one simple board.',
  intro: 'Bookings, customers and pets, vaccination records, check-in and check-out, and invoices, all in one place on your iPhone, iPad or Mac. It keeps working when the internet drops.',
  features: [
    { title: 'A schedule board that catches conflicts', text: 'See every run at a glance, with morning and afternoon half-days. Double-bookings are caught for you, and a customer\'s own pets can share a run.' },
    { title: 'Customers and pets', text: 'Profiles with photos and notes, so anyone on your team can see who is who.' },
    { title: 'Vet documents and vaccine checks', text: 'Attach records to each pet and see at a glance whose rabies or other vaccines are missing or out of date. You choose whether Bordetella is checked too.' },
    { title: 'Check-in and check-out', text: 'Check a pet in and the invoice is made for you, with a check-in sheet to print. Take the payment when they go home.' },
    { title: 'Invoices and payments', text: 'Part payments, tax, an optional card surcharge, and a printable invoice. See payment reports by date and export them for QuickBooks as a CSV.' },
    { title: 'Rates that match how you charge', text: 'Price per pet per night, by how many pets share a run, with daycare rates and money off for each full week. Add discounts for seniors, military or your own custom one.' },
    { title: 'Your whole team', text: 'Invite staff by email or give them a join code, and everyone sees the same up-to-date schedule on their own device.' },
    { title: 'Works offline', text: 'Everything is saved on the device first and syncs when it can, so a bad connection never stops you.' },
  ],
  good: ['Syncs between your staff\'s devices', 'Keeps working when the internet drops', 'Locks with Face ID or Touch ID'],
  cost: 'Simple Kennel is in beta, for your whole team. A simple monthly price will be announced before launch, and you will get plenty of notice.',
  notYet: 'Beta: we are working with our first kennels. Tell us what you need.',
  account: 'Simple Kennel uses an account so your whole team shares one schedule. Sign in with a code sent to your email, or with a password. The owner signs up first, then invites staff by email or with a join code.',
  /** Planned prices, for the Pricing page. */
  pricing: {
    sizedBy: 'One price for your whole kennel',
    plans: [
      {
        name: 'Kennel', price: '$25', per: '/month', best: true,
        blurb: 'Everything in Simple Kennel, for you and your staff.',
        features: ['Schedule board that catches conflicts', 'Customers, pets and vaccine checks', 'Check-in, check-out and invoices', 'Your whole team on the same schedule', 'QuickBooks CSV export', 'Works offline'],
      },
    ],
  },
} satisfies AppFile;
