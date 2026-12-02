---
id: 'signal-polymarket-challenge'
startedAt: '2026-08-24'
endedAt: '2026-09-24'
isCurrent: false
isArchived: false
type: 'personal'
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
  - 'AI Streaming'
  - 'Generative AI'
  - 'LLM Integration'
  - 'Prediction Markets'
  - 'Polymarket'
  - 'Gamma API'
  - 'Server-Side API'
  - 'API Adapter'
  - 'Response Caching'
  - 'Fallback Data'
  - 'Resilient Architecture'
  - 'Simulated Trading'
  - 'Portfolio Tracking'
  - 'In-Memory Storage'
  - 'Full-Stack Development'
metadata:
  assistantContext: >-
    Signal is an AI-assisted prediction-market prototype Miguel built with Next.js, React, TypeScript, OpenRouter, and Polymarket-style Gamma data. A server-side market adapter normalizes provider responses, and a separate OpenRouter service streams contextual analysis without exposing credentials or model transport details. Short-lived caching reduces repeated AI latency and cost while respecting fast-changing markets, and local fixtures keep discovery usable when the external provider fails. Demo authentication and in-memory positions complete a simulated decision loop from market discovery through portfolio tracking without claiming real-money execution. Vercel hosts the full-stack application and Vitest protects its core boundaries.
thumbnail:
  src: 'assets/project-images/signal-polymarket-challenge/thumbnail.jpg'
  alt: 'Signal — Polymarket Challenge project thumbnail'
artwork:
  src: 'assets/project-images/signal-polymarket-challenge/artwork.jpg'
  alt: 'Signal — Polymarket Challenge project artwork'
links:
  - label: 'GitHub repository'
    icon: 'bxl bx-github'
    url: 'https://github.com/miguelbogota/signal-polymarket-challenge'
  - label: 'Website'
    icon: 'bx bx-arrow-out-up-right-square'
    url: 'https://signal-polymarket-challenge.vercel.app'
---

## Prediction markets need context before they need another chart

Signal is an AI-assisted Polymarket prototype built around the moment between discovering a market and deciding what it means. Trending and searchable markets provide the entry point, but the product becomes useful in the detail view, where streamed context helps explain the event, uncertainty, and arguments surrounding it.

## A request path designed for partial answers

Next.js owns the server boundary. A market adapter normalizes Gamma-shaped data, while a separate OpenRouter service streams generated context to the client. The interface can begin rendering before the complete response exists, which makes the analysis feel responsive without exposing provider credentials or model-specific transport details.

Recommendations use a short-lived cache. Prediction markets move quickly enough that permanent AI summaries would become misleading, but repeated identical requests should not pay the same latency and model cost every time.

## Useful even when a provider is not

Local market fixtures provide a deliberate fallback for discovery and demonstration. External failure does not turn the whole application into an error screen, and the adapter boundary means fallback data follows the same contract as remote data.

## A complete loop without pretending to trade

Demo authentication and in-memory positions support a simulated portfolio. A visitor can discover a market, inspect context, place a fictional position, and see how that decision changes the portfolio. The boundary is explicit: Signal demonstrates the decision experience, not a real-money execution system.

That constraint made the prototype stronger. It allowed me to focus on streamed AI interaction, resilient market data, and clear product feedback without implying financial infrastructure the project does not contain.
