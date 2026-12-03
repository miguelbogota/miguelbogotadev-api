---
id: 'crypto-june'
startedAt: '2022-04-25'
endedAt: '2022-06-25'
isCurrent: false
isArchived: false
type: 'personal'
displayName: 'Crypto June'
summary: 'Crypto June is a cross-platform mobile application that enables users to monitor cryptocurrency prices and portfolio performance in real-time. Built entirely with React Native and Expo, the app delivers a native-quality experience on both iOS and Android, providing investors with instant access to their digital asset tracking.'
role: 'React Native Cross-Platform Developer'
companyName: 'Personal Project'
industry: 'Fintech & Cryptocurrency'
tags:
  - 'React Native'
  - 'Expo'
  - 'TypeScript'
  - 'Mobile Development'
  - 'RNUILib'
  - 'CoinGecko API'
  - 'Real-time Data'
  - 'Redux'
  - 'Redux Toolkit'
  - 'State Management'
  - 'SWR'
  - 'ESLint'
  - 'Prettier'
  - 'Babel'
  - 'Cross-platform Development'
  - 'iOS'
  - 'Android'
  - 'Remote State Management'
  - 'Client State Management'
  - 'Request Caching'
  - 'API Integration'
  - 'Portfolio Tracking'
  - 'Fintech'
  - 'Mobile UI'
  - 'Performance Optimization'
metadata:
  assistantContext: >-
    Crypto June is a cross-platform cryptocurrency tracker Miguel built with React Native, Expo, and TypeScript for iOS and Android. CoinGecko provides live market data, SWR handles remote-data caching, freshness, and request deduplication, and Redux Toolkit owns the user's portfolio and application decisions. Miguel deliberately separated frequently changing market responses from durable client state so price updates would not rewrite holdings or trigger unnecessary screen updates. The portfolio view combines locally managed positions with current valuations while remaining useful during temporary provider failures. RNUILib supplies mobile UI primitives within the shared codebase.
thumbnail:
  src: 'assets/project-images/crypto-june/thumbnail.jpg'
  alt: 'Crypto June project thumbnail'
artwork:
  src: 'assets/project-images/crypto-june/artwork.jpg'
  alt: 'Crypto June project artwork'
links:
  - label: 'GitHub repository'
    icon: 'bxl bx-github'
    url: 'https://github.com/miguelbogota/crypto-june'
---

## Market data changes faster than the interface should

Crypto June is a React Native exploration of real-time cryptocurrency tracking across iOS and Android. The central design problem was not fetching prices; it was preventing frequently changing remote data from turning the entire application into frequently changing local state.

The dashboard converts CoinGecko responses into a mobile-first market overview. SWR owns request deduplication, freshness, and cached remote data. Redux Toolkit owns the user's portfolio and application decisions. Keeping those two kinds of state separate made updates easier to reason about and avoided copying every API response into a global store.

![Crypto June - Cryptocurrency Price Dashboard](assets/project-images/crypto-june/01.png)

## Making “live” feel calm

Price movement needed to appear current without forcing the complete screen through unnecessary render cycles or continuously spending bandwidth. Focused subscriptions and cached requests keep updates close to the values that changed, while the rest of the interface remains stable.

![Crypto June - Real-time Price Updates Animation](assets/project-images/crypto-june/02.gif)

## Where personal and public data meet

The portfolio view combines normalized holdings from local application state with current valuations from the market cache. A holding does not become invalid because CoinGecko is temporarily unavailable, and a price refresh does not rewrite the user's portfolio.

![Crypto June - Portfolio Management Screen](assets/project-images/crypto-june/03.png)

## Why React Native was the right experiment

Expo and React Native gave me one TypeScript codebase while still requiring attention to mobile navigation, device constraints, and native-feeling feedback. RNUILib provided the visual primitives, but the important work was architectural: separating remote state, owned state, and presentation so the app could remain responsive while the market moved underneath it.
