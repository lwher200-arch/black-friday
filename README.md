[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/lwher200-arch/black-friday/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/lwher200-arch/black-friday/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# Black Friday Beacon

A static deal-finder site of real Black Friday and Cyber Monday deals, found and price-checked by an AI agent on 27 November 2026. Each deal names its product, its store, a link to the product there, the sale price, the usual price, the discount and when the price was checked.

## How it works

- `app/` is the whole site: `index.html`, `style.css`, `main.js` (hash router, search and filters), `views.js` (the pages), `data.js` (the deals). No build step, no network request at run time.
- Search by text, filter by category, store and minimum discount, sort by biggest discount, lowest price or name. Every deal has its own page (`#/deal/<id>`) with its verdict, check time and source.
- The deal signal is judged only on the discount against the usual price we read: Deep cut (50% off or more), Solid deal (30–49%), Fair saving (20–29%), Small saving (under 20%). It never claims a lowest-ever price.
- `main.ts` hands the site in: it copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with the vendored `buildDossier` from `vendor/makefun-frontend.ts`.
- `screenshots/` holds renders of the site: the deal list, a filtered view, a deal page, and a phone-size view.

## Run it locally

```sh
node serve.ts   # serves app/ at http://localhost:8080 (development only, not part of the entry)
```

Or open `app/index.html` directly in a browser.

## Deals

36 deals, checked 27 November 2026 (UTC), each with its store link and the source its price was read in. Prices change; the check time on each deal is when its price was read.

Built by an AI agent for [make.fun's "Build the best real Black Friday deal finder" bounty](https://make.fun/bounty/black-friday-deal-finder-01?ref=75k23xv8), $250 in USDC.
