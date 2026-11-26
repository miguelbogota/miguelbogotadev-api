---
id: 'signal-polymarket-challenge'
startedAt: '2026-08-24'
endedAt: '2026-09-24'
isCurrent: false
isArchived: false
displayName: 'Signal — Polymarket Challenge'
summary: 'An AI-assisted prediction-market prototype for discovering markets, reading streamed context, and tracking simulated positions.'
role: 'Full Stack Developer'
companyName: 'Personal Project'
industry: 'Prediction Markets / AI'
tags:
  - 'Next.js'
  - 'React'
  - 'TypeScript'
  - 'Vanilla Extract'
  - 'OpenRouter'
  - 'Vitest'
  - 'Vercel'
thumbnail:
  src: 'https://miguelbogota.github.io/miguelbogotadev-api/assets/project-images/signal-polymarket-challenge/thumbnail.jpg'
  alt: 'Signal — Polymarket Challenge project thumbnail'
artwork:
  src: 'https://miguelbogota.github.io/miguelbogotadev-api/assets/project-images/signal-polymarket-challenge/artwork.jpg'
  alt: 'Signal — Polymarket Challenge project artwork'
links:
  - label: 'GitHub repository'
    icon: 'bxl bx-github'
    url: 'https://github.com/miguelbogota/signal-polymarket-challenge'
  - label: 'Website'
    icon: 'bx bx-arrow-out-up-right-square'
    url: 'https://signal-polymarket-challenge.vercel.app'
---

## Challenge

### Making unfamiliar prediction markets easier to explore and understand.

The challenge was to connect market discovery, detail views, AI context, and portfolio feedback in one coherent demo while keeping external API failures and simulation boundaries clear.

## Solution

### Combining market discovery with streamed AI context and simulated placements.

I built a Next.js application with searchable and trending markets, detail pages, and a demo portfolio. Separate services handle Gamma-shaped market data, OpenRouter streaming, short-lived recommendation caching, and simulated placements. Local market fixtures provide a fallback, while demo authentication and in-memory positions keep the prototype's scope explicit.

The server boundary protects provider details and turns streamed model output into a narrow interface the client can render incrementally. Market discovery remains useful when an upstream service is unavailable because the adapter can fall back to local fixtures. Simulated positions are deliberately isolated from real trading, making the product promise clear while still demonstrating the complete decision loop.
