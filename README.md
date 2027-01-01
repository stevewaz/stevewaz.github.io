# The apps site

The WazWare company site (Astro). It introduces the apps in beta on TestFlight, one section each, and holds the support,
terms, privacy and refund pages. It is the page Stripe and customers will look at.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # writes dist/
```

## Change these first (`src/config.ts`)

| Setting | What it is |
| --- | --- |
| `site.name` | The brand name. It is "WazWare"; changing it changes the header, footer and page titles |
| `site.contactEmail` | Where feedback and questions go. It appears on Support, Terms, Privacy and Refunds |
| `site.legalReviewed` | Leave `false` until a lawyer has looked at the legal pages. While it is `false` they show a "draft" notice |
| `site.headline`, `site.lead` | The opening words on the home page |

## Adding an app

1. Copy `src/apps/_template.ts` to `src/apps/<address>.ts` and fill it in. `trail-mix.ts` becomes `/trail-mix/`.
2. Add a 256 by 256 icon at `public/img/<address>.png`.
3. Run `npm run build`. If something is missing or misspelled, the build stops and says what to fix.

The menu, footer, home page, Pricing page and the app's own pages pick it up. `stage` decides what people see:

| `stage` | What it does |
| --- | --- |
| `soon` | Listed as coming soon, with a button to ask about it |
| `beta` | A TestFlight button: `testflightUrl` if there is one, otherwise an email asking to join |
| `live` | A button to the store listing in `stores` |
| `unlisted` | Keeps its own page but isn't listed anywhere |

`featured: true` gives an app a full-width section on the home page. The rest go in a "More apps" list. A drawing in
`src/components/Scene.astro` is optional: without one, the section shows the app's icon. Add the app to `src/pages/privacy.astro` too.

Don't turn on GitHub Pages in a repository with the same name as an app's address (a repository called `heirloom` takes over
`/heirloom/`).

## Publishing

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main` (Settings → Pages → Source =
"GitHub Actions"). For a user site (`<user>.github.io`) the site lives at the root. For a custom domain, add the domain in
the repo's Pages settings and set `SITE_URL` to it. All links are relative to the site's base, so nothing else changes. If the
site ever lives under a sub-path, build with `SITE_BASE=/that-path`.

## To do before launch

* Pick the name and buy the domain; update `site.name`, `SITE_URL` and each app's `appUrl` (point them at the domain).
* Real contact email; have the legal pages reviewed, then set `legalReviewed: true`.
* Screenshots of each app on its page.
* Pricing, once decided, in each app's `pricing` text.
