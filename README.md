# black-friday-deal-finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/shiyichen413-ops/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/shiyichen413-ops/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

DealCheck — a hand-checked finder for Black Friday and Cyber Monday 2026. Thirty real deals at Amazon, Best Buy, Walmart, Target and Costco, each found on the web and read at its store or in a named deals source on Friday, November 27, 2026: product, store, store link, sale price, usual price, discount and check time on every card, plus an honest verdict — new low, strong deal, good price, routine sale, or full price — with the evidence for it in one line. Search and filters by category, store and discount all work, on a desktop and on a phone, from static files with no network request.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

That copies the site into `out/` and writes `out/dossier.json`. To browse it locally: `node serve.ts`, then open http://localhost:8080/.

## How the deals were checked

Each price was read on the web on Black Friday, Nov 27, 2026, in the store's own listing or in a deals source that names the store: The Shortcut's store-by-store Black Friday list, Best Buy's Black Friday release (via BeeBulletin), 9to5Toys, 9to5Google and Benzinga. The deals live in `app/data.js`, one entry per deal, with the source named on each. Nothing is listed that no store or deals source showed at check time.

---

<sub>Entered on [make.fun](https://make.fun/?ref=&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
