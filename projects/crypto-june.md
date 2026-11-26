---
id: 'crypto-june'
startedAt: '2022-04-25'
endedAt: '2022-06-25'
isCurrent: false
isArchived: false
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
thumbnail:
  src: 'https://miguelbogota.github.io/miguelbogotadev-api/assets/project-images/crypto-june/thumbnail.jpg'
  alt: 'Crypto June project thumbnail'
artwork:
  src: 'https://miguelbogota.github.io/miguelbogotadev-api/assets/project-images/crypto-june/artwork.jpg'
  alt: 'Crypto June project artwork'
links:
  - label: 'GitHub repository'
    icon: 'bxl bx-github'
    url: 'https://github.com/miguelbogota/crypto-june'
---

## Challenge

### Engineering a performant cryptocurrency tracking app that delivers real-time price updates across iOS and Android while maintaining smooth UI performance.

Building a cryptocurrency price tracker required solving multiple technical challenges simultaneously. The app needed to fetch real-time data from external APIs, display updates instantly without draining battery or bandwidth, and maintain a smooth, responsive interface across different device capabilities. As the sole developer, I also needed to master both iOS and Android deployment while ensuring the codebase remained maintainable for future enhancements.

## Solution

### Architecting a cross-platform mobile app using React Native and Expo to deliver native performance with shared code across iOS and Android platforms.

I built Crypto June as a complete learning project in mobile development, leveraging React Native and Expo to maximize code reuse while delivering native performance on both iOS and Android. The app integrates with the CoinGecko API for real-time cryptocurrency data, using SWR for intelligent caching and efficient data fetching. Redux and Redux Toolkit manage complex application state around user portfolios and price alerts. The UI layer uses RNUILib for a polished, native-feeling experience with smooth animations. By enforcing code quality with TypeScript, ESLint, and Prettier throughout development, I ensured the codebase remained professional and maintainable. The result demonstrates the feasibility of building production-quality fintech applications with React Native.

The dashboard turns CoinGecko responses into a mobile-first market overview. SWR owns remote-data freshness and request deduplication, keeping API state separate from the portfolio state managed by Redux Toolkit.

![Crypto June - Cryptocurrency Price Dashboard](https://miguelbogota.github.io/miguelbogotadev-api/assets/project-images/crypto-june/01.png)

Price movement needed to feel live without forcing the entire screen through unnecessary render cycles. Focused subscriptions and cached requests keep updates localized to the data that changed.

![Crypto June - Real-time Price Updates Animation](https://miguelbogota.github.io/miguelbogotadev-api/assets/project-images/crypto-june/02.gif)

The portfolio view brings those layers together: normalized holdings remain predictable locally while current valuations come from the remote market cache.

![Crypto June - Portfolio Management Screen](https://miguelbogota.github.io/miguelbogotadev-api/assets/project-images/crypto-june/03.png)
