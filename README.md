# Tuf & Bean

A responsive landing page for a specialty coffee shop in Yerevan. **This is a concept project: the brand, address and menu are fictional.**

**Live site:** https://outlawcoding33.github.io/tuf-and-bean-landing/

![Tuf & Bean landing page on desktop](portfolio/01-desktop-hero.png)

## Features

- Menu with category filters. Each drink is drawn from its real layers.
- Demo pre-order: quantities, pickup time and live total. No payment, and no data is sent.
- English, Armenian and Russian
- Dark mode that also turns up the lamp in the hero window
- Language and theme are remembered between visits
- Responsive from 360 px, keyboard friendly, supports reduced motion

## Stack

React, Vite, Tailwind CSS. No other runtime libraries.

## Run it locally

```bash
npm install
npm run dev
```

`npm run build` creates the production site in `dist`. `npm run lint` checks the code.

## Structure

| Path | What it holds |
| --- | --- |
| `src/index.css` | Design tokens: every color and font |
| `src/components` | Page sections and small shared parts |
| `src/data/menu.js` | Menu items, prices and drink layers |
| `src/i18n` | One text file per language |
| `src/hooks` | Order logic and saved settings |

Every push to `main` is deployed to GitHub Pages by GitHub Actions.

Concept project by Val S. See [CREDITS.md](CREDITS.md) for fonts and illustrations.
