import type { AppFile } from '../config';

export default {
  order: 70,
  stage: 'unlisted',
  group: 'Health and outdoors',
  name: 'Steady',
  short: 'Gentle, no-weights workouts, ready-made 100s, and a builder of your own.',
  audience: 'For people over 50',
  accent: '#0F6B5A',
  ground: '#0F6B5A',
  runsOn: 'iPhone, iPad and Android',
  android: true,
  appUrl: 'https://stevewaz.github.io/personal_train_blazor/',
  headline: 'Stay strong and steady, with nothing but your own body.',
  intro: 'Short workouts you can do at home with no weights and no gym, and ready-made workouts that take you to 100 push-ups, squats, planks and more, at your own pace. Everything stays on your device.',
  features: [
    { title: 'Workouts that fit your day', text: 'Pick how long you have and how you feel. Strength, balance, heart and energy, and stretching, with a warm-up and cool-down.' },
    { title: 'Easy on sensitive spots', text: 'Tell it about sore knees, back, shoulders or wrists, a wobbly balance, or not wanting to get down on the floor, and those moves are left out.' },
    { title: 'The 100s', text: '100 push-ups, squats, crunches, calf raises, glute bridges or hip hinges, or a 100-second plank, in sets of 25 with a rest between. They start with gentle versions, and anything that does not suit you is left out.' },
    { title: 'Ready-made workouts', text: 'A morning wake-up, chair strength, balance, light cardio and a wind-down stretch, each one tap to start, or copy one and change it.' },
    { title: 'Animated demonstrations', text: 'A moving figure shows each exercise, with a pause button, and it starts paused if you prefer less motion.' },
    { title: 'Build your own workout', text: 'Choose the exercises, the sets and the reps, up to 500, or start from one of the 100s, and save it to use again.' },
    { title: 'Spoken cues, large text', text: 'Optional voice prompts, bigger text sizes, light and dark, and colour themes.' },
    { title: 'Works offline', text: 'Your workouts and progress are saved on your device, so it works anywhere, even without a signal.' },
  ],
  good: ['iPhone, iPad and Android, with a web version for testing', 'No weights, no gym, no account', 'Works with no internet'],
  cost: 'Steady is in beta and runs on your own device, with no account and no card.',
  notYet: 'Steady is new and the exercises have not yet been reviewed by a physiotherapist. Check with your doctor before starting a new exercise programme, and stop if anything hurts.',
  /** Planned prices, for the Pricing page. */
  pricing: {
    sizedBy: 'One plan, just for you',
    plans: [
      {
        name: 'Plus', price: '$1.99', per: '/month', best: true,
        blurb: 'Everything in Steady.',
        features: ['Workouts that fit your day and how you feel', 'Easy on sensitive spots', 'The 100s and ready-made workouts', 'Animated demonstrations and spoken cues', 'No account needed'],
      },
    ],
  },
} satisfies AppFile;
