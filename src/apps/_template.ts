// A new app: copy this file to src/apps/<address>.ts (trail-mix.ts becomes /trail-mix/), fill it in, and add a 256 by 256 icon at
// public/img/<address>.png. What each line means is in AppFile in src/config.ts. Files starting with _ aren't shown.
import type { AppFile } from '../config';

export default {
  order: 50,
  stage: 'soon',          // soon, beta, live or unlisted
  featured: false,        // true: a full-width section on the home page
  group: 'Family',
  name: '',
  short: '',
  audience: '',
  accent: '#2AA9E0',
  ground: '#0B4468',      // dark: white text sits on it
  runsOn: 'iPhone and iPad',
  headline: '',
  intro: '',
  features: [
    { title: '', text: '' },
  ],
  good: ['', '', ''],
  cost: '',
} satisfies AppFile;
