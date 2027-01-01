import type { AppFile } from '../config';

export default {
  order: 10,
  stage: 'beta',
  featured: true,
  group: 'Family',
  name: 'Heirloom',
  short: 'The family recipe book, with a meal plan, a shopping list and a kitchen you share.',
  audience: 'For home cooks and families',
  accent: '#D67F48',
  ground: '#7A3D1D',
  runsOn: 'iPhone, iPad, Mac and Android',
  android: true,
  joinScheme: 'heirloom',
  headline: 'The recipes that matter, kept together.',
  intro: 'Keep the recipes your family actually cooks. Scan a handwritten card or paste a link, plan the week, and share one kitchen with the people you cook with.',
  features: [
    { title: 'Scan a recipe card', text: 'Point your camera at a printed or handwritten card. The text is read on your device and sorted into title, ingredients and steps for you to check.' },
    { title: 'Bring one in from the web', text: 'Paste a link or the text of a recipe, or type one in yourself.' },
    { title: 'Share a family kitchen', text: 'Invite people with a short code. Recipes, changes and photos show up on everyone\'s devices.' },
    { title: 'Plan the week', text: 'Choose breakfast, lunch and dinner for each day and see the whole week in one view.' },
    { title: 'A shopping list that makes sense', text: 'Turn the week\'s meals into a list grouped by store section, so you walk the store once. Share it as a text, too.' },
    { title: 'Works offline', text: 'The whole book is saved on your device, so it opens in a kitchen with no signal.' },
  ],
  good: ['No sign-up', 'Works with no internet', 'Light and dark'],
  cost: 'Heirloom is free while it is in beta, including sharing a family kitchen.',
  /** Planned prices, for the Pricing page. */
  pricing: {
    sizedBy: 'One plan for the whole family',
    plans: [
      {
        name: 'Plus', price: '$1.99', per: '/month', best: true,
        blurb: 'Everything in Heirloom.',
        features: ['Unlimited recipes', 'Scan a recipe card with your camera', 'Share a kitchen with your family', 'Meal planning and a smart shopping list', 'Works offline'],
      },
    ],
  },
} satisfies AppFile;
