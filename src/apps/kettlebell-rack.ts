import type { AppFile } from '../config';

export default {
  order: 40,
  stage: 'beta',
  featured: true,
  group: 'Health and outdoors',
  name: 'Kettlebell Rack',
  short: 'Build kettlebell workouts from 121 moves, each shown by a moving figure.',
  audience: 'For anyone with a kettlebell',
  accent: '#B5441C',
  ground: '#A33A15',
  runsOn: 'iPhone, iPad and Mac',
  headline: 'Pick a bell. Pick your moves. Start.',
  intro: 'Take a kettlebell from the rack, tap the moves you want, and go. All 121 moves are shown by a moving figure, for beginners through to advanced lifters.',
  features: [
    { title: '121 moves', text: 'Beginner, intermediate and advanced, each with a moving figure to follow.' },
    { title: 'Workouts for 16 sports', text: 'Running, golf, climbing, hockey and more, with moves chosen for what each sport asks of you.' },
    { title: 'Ready-made workouts', text: 'Start with a first kettlebell day, a whole-body mix or a set every minute, or tap Surprise me. Or build your own on the rack and save it.' },
    { title: 'Weights that suit you', text: 'Tell it which bells you own and it suggests one for each move.' },
    { title: 'Easy to see mid-set', text: 'Turn your phone sideways during a workout for one huge number. Voice and beeps keep you on track.' },
    { title: 'Everything stays with you', text: 'Your workouts are saved on your device. There is no account and no server.' },
  ],
  good: ['No account', 'Works with no internet', 'Beginner to advanced'],
  cost: 'Kettlebell Rack is free while it is in beta. If pricing is introduced later, it will be announced well ahead of time.',
  notYet: 'The moves and suggested weights have not yet been reviewed by a qualified coach. Start light, check with your doctor before starting a new exercise programme, and stop if anything hurts.',
} satisfies AppFile;
