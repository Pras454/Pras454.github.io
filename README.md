# PiPocket

PiPocket is a mobile-first Pi Network utility app built for the Pi Next Hackathon. It helps Pi users convert Pi amounts, connect a Pi account inside Pi Browser, and track one savings goal.

## Features

- Pi converter for Pi, USD, and IDR.
- Live Pi price loading from a public price API, with manual-rate fallback when the price service is unavailable.
- Pi Auth connection through the official Pi SDK (`Pi.init` and `Pi.authenticate`) with graceful fallback outside Pi Browser.
- Savings goal tracker with target, deposit log, saved/remaining totals, and progress bar.
- Local-only goal storage using browser `localStorage`.
- Privacy policy page for Pi app listing review.

## Files

- `index.html` — the complete single-page app.
- `privacy.html` — privacy policy page.
- `logo.png` — app logo.

## Run locally

Open `index.html` in a browser, or serve the folder with any static file server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

Pi Auth requires Pi Browser and a registered Pi app configuration. Outside Pi Browser, the converter and savings goal tracker still work, and the account section shows a fallback message.

## Proposed Pi listing text

App name: `PiPocket`

Description (≤200 characters):

```text
Convert Pi to USD and IDR, connect your Pi account, and track a savings goal with deposits and progress — all in one simple pocket utility.
```

## Privacy

PiPocket does not operate a user-data server. Savings goal data and manual rates stay in the user's browser local storage. See `privacy.html` for details.
