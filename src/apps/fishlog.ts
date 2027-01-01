import type { AppFile } from '../config';

export default {
  order: 60,
  stage: 'unlisted',
  group: 'Health and outdoors',
  name: 'FishLog',
  short: 'A fishing journal with a catch log, trips, insights and a map.',
  audience: 'For anglers',
  accent: '#12525A',
  ground: '#12525A',
  runsOn: 'iPhone, iPad, Mac and Android',
  android: true,
  appUrl: 'https://stevewaz.github.io/fishlog_blazor/',
  headline: 'Every catch, every trip, in one simple log.',
  intro: 'Log your catches in seconds, group them into trips, and see what your fishing looks like over time. Works at the lake, even with no signal.',
  features: [
    { title: 'Log a catch', text: 'Pick or type the species, then add the length, weight, notes and the spot. One tap fills in where you are, and the weather there is saved with the catch.' },
    { title: 'Photos of your catch', text: 'Take a photo or choose one from your gallery, and keep it with the catch.' },
    { title: 'Trips', text: 'Group your catches into a trip and see how many fish and species you landed, and the biggest one.' },
    { title: 'Insights', text: 'Your longest and heaviest catches, your top species, a species goal for the year, and catches by moon phase and by weather.' },
    { title: 'Conditions, tides and moon', text: 'Current weather where you are and tide times near the coast, plus the moon phase and solunar windows. The moon times are folklore, not a forecast.' },
    { title: 'A map for the water', text: 'Satellite, topo and USGS views, with rivers and lakes, NOAA charts, boat ramps and fishing access. Lake depth maps cover Minnesota, North Dakota, Illinois and West Virginia.' },
    { title: 'Saved spots', text: 'Save your favorite spots on the map and measure distances. Your spots are private and stay on your device.' },
    { title: 'Measure from a photo', text: 'Lay the fish next to a dollar bill or a card, and FishLog estimates its length from the photo.' },
    { title: 'Your own rules notes', text: 'Keep size limits, bag limits, seasons and license needs for the waters you fish, with a link to the official page.' },
    { title: 'Sync across your devices', text: 'Sign in and your catches and trips are backed up and shared between your phone and tablet. Full-size photos stay on the device that took them. It is optional.' },
    { title: 'Works offline, light and dark', text: 'Your log, trips and insights work with no connection. Weather, tides and the map layers need one.' },
  ],
  good: ['Your log works with no signal', 'Your saved spots stay private', 'An account is optional'],
  cost: 'FishLog is in beta. If pricing is introduced later, it will be announced well ahead of time.',
  account: 'An account backs up your catches and trips and syncs them between your devices. Your log also works on this device without one.',
  /** Planned prices, for the Pricing page. */
  pricing: {
    sizedBy: 'One plan, just for you',
    plans: [
      {
        name: 'Plus', price: '$1.99', per: '/month', best: true,
        blurb: 'Everything in FishLog.',
        features: ['Unlimited catches and trips', 'Photos, insights, conditions and moon', 'A map for the water with saved spots', 'Sync across your devices'],
      },
    ],
  },
} satisfies AppFile;
