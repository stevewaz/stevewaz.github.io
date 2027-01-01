import type { AppFile } from '../config';

export default {
  order: 20,
  stage: 'beta',
  featured: true,
  group: 'Work',
  name: 'Coach Board',
  short: 'Design plays, keep the roster and schedule, and chat with your team.',
  audience: 'For coaches and teams',
  accent: '#2AA9E0',
  ground: '#0B4468',
  runsOn: 'iPhone, iPad, Mac and Android',
  android: true,
  headline: 'Draw the play. Then watch it run.',
  intro: 'A play designer that actually moves, plus your roster, schedule and team chat. Built for youth and school coaches.',
  features: [
    { title: 'A play designer', text: 'Draw runs, passes and shots with your finger, place your players and the other team, or start from a ready-made formation for your sport. Flip a play left to right with one tap.' },
    { title: 'Plays that move', text: 'Press play and each player slides along their line, in the order you set. Lines with the same step move together, passes send the ball, and you can slow it down to half speed.' },
    { title: 'Share or print a play', text: 'Send a picture or an animated GIF of the play to your players, or print it.' },
    { title: 'Roster and numbers', text: 'Your players, numbers and positions, and the numbers carry onto the field when you place them.' },
    { title: 'Schedule and reminders', text: 'Games and practices in one list, with a reminder from 15 minutes to a day before each one.' },
    { title: 'Team chat', text: 'One chat for the team that works when you are offline and sends when you are back.' },
    { title: 'Join with a code', text: 'The coach starts the team, and players join with a short code or by tapping an invite link. Players can watch the plays; only the coach can change them.' },
    { title: 'Nine sports', text: 'Girls\' lacrosse, boys\' lacrosse, basketball, volleyball, field hockey, ice hockey, soccer, football and flag football.' },
  ],
  good: ['Everyone on the team stays in step', 'Draw with your finger on iPad', 'Works offline'],
  cost: 'Coach Board is in beta for coaches. Pricing for teams will be announced before launch.',
  account: 'Coaches and players each sign in with an email address. The coach starts the team, and players join it with a short code.',
  /** Planned prices, for the Pricing page. */
  pricing: {
    sizedBy: 'One price for you and your teams',
    plans: [
      {
        name: 'Coach', price: '$10', per: '/month', best: true,
        blurb: 'Everything in Coach Board.',
        features: ['Nine sports', 'Play designer and animated plays', 'Roster, schedule and reminders', 'Team chat', 'Players join with a code and never pay'],
      },
    ],
  },
} satisfies AppFile;
