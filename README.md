# KLARVIA

A German-language front-end concept for a fictional cleaning service in Zwickau. Visitors can compare cleaning results, estimate a price and review a sample inquiry.

![KLARVIA homepage on desktop and mobile](docs/preview.jpg)

## Try the quote flow

1. Open the home cleaning calculator. At 80 m², a one-time apartment cleaning starts at €120.
2. Select windows and oven to see the estimate change to €175.
3. Open the inquiry preview to check how the estimate carries over.
4. Visit **Glasreinigung** for a separate calculator based on window types and extras.

Prices are illustrative. The form and WhatsApp previews stay in the browser. The demo has no booking backend.

## Run locally

From the repository root, start a local server with Python 3.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000). No build or package installation is required.

## Implementation

- HTML, CSS and vanilla JavaScript across the homepage and three service pages
- Responsive WebP images and a before/after slider
- Session storage for transferring a window cleaning estimate across pages
- Local Manrope and Cormorant Garamond fonts with SIL Open Font License files in `fonts/`

## Tests

Run `node tests/calculators.cjs` from the repository root with Node.js 20 or newer. The tests use simulated browser events to check calculations, estimate transfer, removal and message previews.

This repository is for local portfolio review. The information pages describe the demo only. The cover shows the original design, so font weights may vary slightly in this build.
