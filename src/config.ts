// The company's name and contact details, and the rules for how apps appear. Each app's own text is in src/apps/<address>.ts.
import { existsSync } from 'node:fs';

const contactEmail = 'stevewasielewski@gmail.com';
const contactSubject = '[WazWare] Feedback';

export const site = {
  /** The company name. Change it here and it changes everywhere. */
  name: 'WazWare',
  /** The big line at the top of the home page. */
  headline: 'Simple apps for everyday life.',
  lead: 'WazWare makes apps for iPhone, iPad and Android. They are in beta testing on iPhone and iPad now, and Android versions of some are on the way.',
  tagline: 'Simple apps for everyday life, on iPhone, iPad and Android. Now in beta testing on iPhone and iPad, with Android on the way.',
  /** Where feedback and questions go (it appears on the Support, Terms, Privacy and Refunds pages). */
  contactEmail,
  /** Every email link on the site pre-fills this subject, so a Gmail filter can match it ("subject:[WazWare]"). */
  contactSubject,
  /** The mailto: link used for every contact and feedback link. */
  contactHref: `mailto:${contactEmail}?subject=${encodeURIComponent(contactSubject)}`,
  /** Show a "draft" notice on the legal pages until they have been reviewed. */
  legalReviewed: false,
};

/** The headings the Apps menu, the footer and the Pricing page list apps under, in order. Add one here when an app doesn't fit. */
export const appGroups = ['Work', 'Family', 'Health and outdoors'] as const;
export type AppGroup = (typeof appGroups)[number];

/**
 * How far along an app is:
 *   soon      listed as "Coming soon", with a button to ask about it
 *   beta      on TestFlight, with a button to join
 *   live      in a store (fill in `stores`), with buttons to get it
 *   unlisted  has its own page, but isn't on the home page, in the menu or on the Pricing page
 */
export const stages = ['soon', 'beta', 'live', 'unlisted'] as const;
export type Stage = (typeof stages)[number];

export interface Plan {
  name: string;
  /** "$19", or a word such as "Later" when there is no price yet. */
  price: string;
  /** "/month", "/year"... Left out when there is no price. */
  per?: string;
  blurb: string;
  features: string[];
  /** The plan most people should start with. */
  best?: boolean;
  /** Not built yet: shown dimmed, with a "Coming later" label instead of a button. */
  soon?: boolean;
}

/** What an app's file holds. Its address and icon come from the file's name: heirloom.ts is /heirloom/ and public/img/heirloom.png. */
export interface AppFile {
  /** Apps are listed from the lowest number to the highest. */
  order: number;
  stage: Stage;
  /** Give it a full-width section on the home page. Other listed apps go in the "More apps" list below those. */
  featured?: boolean;
  group: AppGroup;
  name: string;
  short: string;
  audience: string;
  /** Bright colour for small details. */
  accent: string;
  /** The dark colour its section and page sit on. White text has to be readable on it. */
  ground: string;
  /** What it runs on, in words. */
  runsOn: string;
  /** An Android version is on the way: the site says so, and shows the Google Play badge. Leave Android out of `runsOn`. */
  android?: boolean;
  /** The app's public TestFlight link (App Store Connect > TestFlight > a group > Public Link). Until it is set, the button sends an email asking to join. */
  testflightUrl?: string;
  /** The app's store listings. Leave a store out until it is live: its badge then reads "Coming soon". */
  stores?: { apple?: string; google?: string };
  /** A web version that is live, for testing only. Leave it out when there isn't one. */
  appUrl?: string;
  /** Set when the app sends https invite links (/join/<address>/#kind.SECRET): the address scheme that opens the app. Gives it a join page. */
  joinScheme?: string;
  headline: string;
  intro: string;
  features: { title: string; text: string }[];
  /** Three short facts for its section. */
  good: string[];
  /** What it costs today, in a sentence. */
  cost: string;
  /** Honest notes about what isn't ready yet. */
  notYet?: string;
  /** Set when the app asks people to sign up: who signs up and why. */
  account?: string;
  /** Planned prices. Leave it out until there are some, and the app stays off the Pricing page. Nothing is charged today, so keep that page honest. */
  pricing?: { sizedBy: string; plans: Plan[]; note?: string };
}

export interface App extends AppFile {
  slug: string;
  icon: string;
}

/** Every file in src/apps/ (a name starting with _ is skipped), checked so a mistake stops the build instead of reaching the site. */
export const apps: App[] = Object.entries(import.meta.glob<AppFile>(['./apps/*.ts', '!./apps/_*.ts'], { eager: true, import: 'default' }))
  .map(([path, file]) => {
    const slug = path.slice('./apps/'.length, -'.ts'.length);
    const icon = `img/${slug}.png`;
    const problems = [
      !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) && 'name the file in lower case with dashes, like trail-mix.ts',
      ['pricing', 'support', 'privacy', 'terms', 'refunds', 'build-an-app', 'join', '404'].includes(slug) && 'the site already has a page at that address',
      !existsSync(`public/${icon}`) && `add its icon at public/${icon} (256 by 256)`,
      !stages.includes(file.stage) && `"stage" has to be one of: ${stages.join(', ')}`,
      !appGroups.includes(file.group) && `"group" has to be one of: ${appGroups.join(', ')} (or add it to appGroups in src/config.ts)`,
      file.stage === 'live' && !file.stores?.apple && !file.stores?.google && 'a live app needs a link in "stores"',
      ...(['name', 'short', 'audience', 'accent', 'ground', 'runsOn', 'headline', 'intro', 'features', 'good', 'cost'] as const).map((k) => (!file[k]?.length || /""/.test(JSON.stringify(file[k]))) && `fill in "${k}"`),
    ].filter(Boolean);
    if (problems.length) throw new Error(`src/apps/${slug}.ts: ${problems.join('; ')}`);
    return { ...file, slug, icon };
  })
  .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));

/** The apps the site introduces. */
export const listedApps = apps.filter((a) => a.stage !== 'unlisted');

/** A link inside the site that works under any base path (a sub-path or the root of a domain). */
export const href = (path = ''): string => import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, '');

const mail = (subject: string, body = '') =>
  `mailto:${contactEmail}?subject=${encodeURIComponent(`[WazWare] ${subject}`)}${body && `&body=${encodeURIComponent(body)}`}`;

/** The main button for an app: get it, test it or ask about it, whichever fits its stage. */
export function mainAction(app: App): { label: string; href: string } {
  if (app.stage === 'live') return app.stores?.apple
    ? { label: `Get ${app.name} on the App Store`, href: app.stores.apple }
    : { label: `Get ${app.name} on Google Play`, href: app.stores!.google! };
  if (app.stage === 'beta') return app.testflightUrl
    ? { label: `Get ${app.name} on TestFlight`, href: app.testflightUrl }
    : { label: `Ask to test ${app.name}`, href: mail(`Test ${app.name}`, `I'd like to test ${app.name}.\n\nThe Apple Account email I use for TestFlight: `) };
  return { label: `Ask about ${app.name}`, href: app.stage === 'soon' ? mail(`About ${app.name}`) : href('support/') };
}

/** What an app runs on, in a sentence or two. */
export const platforms = (app: App): string =>
  app.stores?.google ? `${app.runsOn}, plus Android.` : `${app.runsOn}.${app.android ? ' Android is on the way.' : ''}`;

/** An email asking to hear when an app's Android version can be tested. */
export const androidAsk = (app?: App): string =>
  mail(`${app?.name ?? 'Apps'} on Android`, `Please let me know when I can test ${app?.name ?? 'your apps'} on Android.`);

/** An app's stage, in a few words. */
export const stageLabel: Record<Stage, string> = { soon: 'Coming soon', beta: 'In beta on TestFlight', live: 'Available now', unlisted: 'In beta' };

/** Shown on every paid plan. */
export const pricingTrial = 'Every paid plan will start with a free 14-day trial. Cancel anytime.';
