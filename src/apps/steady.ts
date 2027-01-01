import type { AppFile } from '../config';

export default {
  order: 70,
  stage: 'unlisted',
  group: 'Health and outdoors',
  name: 'Steady',
  short: 'Gentle, no-weights workouts, a plan to reach 100, and a builder of your own.',
  audience: 'For people over 50',
  accent: '#0F6B5A',
  ground: '#0F6B5A',
  runsOn: 'iPhone, iPad and Mac',
  appUrl: 'https://stevewaz.github.io/personal_train_blazor/',
  headline: 'Stay strong and steady, with nothing but your own body.',
  intro: 'Short workouts you can do at home with no weights and no gym, and a plan that builds you up to 100 push-ups, squats and more, at your own pace. Everything stays on your device.',
  features: [
    { title: 'Workouts that fit your day', text: 'Pick how long you have and how you feel. Strength, balance, heart and energy, and stretching, with a warm-up and cool-down.' },
    { title: 'Easy on sensitive spots', text: 'Tell it about sore knees, back, shoulders or wrists, a wobbly balance, or not wanting to get down on the floor, and those moves are left out.' },
    { title: 'Road to 100', text: 'Build up to 100 push-ups, squats, crunches, calf raises, glute bridges or hip hinges in a row, or a 100-second plank. You pass 25, 50 and 75 on the way, and each session is sized from your best so far.' },
    { title: '112 exercises', text: 'Each has clear steps, an easier way and a harder way, including moves inspired by tai chi.' },
    { title: 'A fitness check', text: 'Test your chair stands, balance and marching now and then, and compare only with your own last result.' },
    { title: 'Ready-made workouts', text: 'A morning wake-up, chair strength, balance, light cardio and a wind-down stretch, each one tap to start, or copy one and change it.' },
    { title: 'Animated demonstrations', text: 'A moving figure shows you many of the exercises, with a pause button.' },
    { title: 'Build your own workout', text: 'Choose the exercises, the sets and the reps, up to 500, and save it to use again.' },
    { title: 'Spoken cues, large text', text: 'Optional voice prompts, bigger text sizes, light and dark, and colour themes.' },
    { title: 'Works offline', text: 'Your workouts and progress are saved on your device, so it works anywhere, even without a signal.' },
  ],
  good: ['iPhone, iPad and Mac, with a web version for testing', 'No weights, no gym, no account', 'Works with no internet'],
  cost: 'Steady is in beta and runs on your own device, with no account and no card.',
  notYet: 'Steady is new and the exercises have not yet been reviewed by a physiotherapist. Check with your doctor before starting a new exercise programme, and stop if anything hurts.',
  /** Planned prices, for the Pricing page. */
  pricing: {
    sizedBy: 'One plan, just for you',
    plans: [
      {
        name: 'Plus', price: '$1.99', per: '/month', best: true,
        blurb: 'Everything in Steady.',
        features: ['Workouts that fit your day and how you feel', 'Easy on sensitive spots', 'Road to 100 and ready-made workouts', 'Animated demonstrations and spoken cues', 'No account needed'],
      },
    ],
  },
} satisfies AppFile;
