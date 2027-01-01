import type { AppFile } from '../config';

export default {
  order: 30,
  stage: 'beta',
  featured: true,
  group: 'Family',
  name: 'Family Game Night',
  short: 'Eight word, dice, card and board games to play alone, together or turn by turn.',
  audience: 'For families',
  accent: '#2E7D32',
  ground: '#17552B',
  runsOn: 'iPhone, iPad and Mac',
  android: true,
  headline: 'Game night, whenever everyone is free.',
  intro: 'Eight word, dice, card and board games. Play on your own, pass the phone around, or play a family match turn by turn whenever each person is free.',
  features: [
    { title: 'Spades', text: 'You and a partner against two others, with seasons and stats. The computer fills any empty seats.' },
    { title: 'Chess', text: 'Against the computer at three levels, across the table on one screen, or a move at a time with family.' },
    { title: 'Checkers', text: 'The American game, where jumps must be taken and kings move both ways.' },
    { title: 'Mexican Train', text: 'Double-twelve dominoes for two to four players, with the computer or your family. Hold the phone sideways for more room.' },
    { title: 'Yacht Dice', text: 'Five dice, three rolls a turn and thirteen turns to fill your score card.' },
    { title: 'Roll or Bank', text: 'Roll six dice, keep what scores, then roll again or bank it before you bust.' },
    { title: 'Word Search', text: 'Find the hidden words against the clock, in three sizes, with hints if you are stuck.' },
    { title: 'Word Scramble', text: 'Unscramble the letters alone, or pass the phone between two to four players.' },
    { title: 'Play from anywhere', text: 'Invite your family with a QR code or a short code. Choose who plays, and everyone takes their turn on their own device. Most games take up to four or six people; chess and checkers are for two.' },
    { title: 'Know when it is your turn', text: 'Turn on notifications to hear when a game is waiting for you, someone starts one, or a game finishes.' },
  ],
  good: ['No sign-up needed to play', 'Join a family with a QR code', 'A leaderboard for the whole family'],
  cost: 'Every game is free while Family Game Night is in beta, including family matches.',
  /** Planned prices, for the Pricing page. */
  pricing: {
    sizedBy: 'One plan for the whole family',
    plans: [
      {
        name: 'Family', price: '$1.99', per: '/month', best: true,
        blurb: 'Every game, for everyone at home.',
        features: ['All eight games', 'Computer opponents and passing the phone around', 'Family matches, turn by turn', 'The family leaderboard'],
      },
    ],
  },
} satisfies AppFile;
