---
id: 'nvc-movies'
startedAt: '2020-09-12'
endedAt: '2020-09-29'
isCurrent: false
isArchived: true
displayName: 'NVC Movies'
summary: 'NVC Movies is a comprehensive movie discovery and curation platform that aggregates detailed film information and enables users to discover, explore, and rank movies based on personalized preferences. The platform combines rich data visualization with an intuitive rating system.'
role: 'Full Stack Developer'
companyName: 'Personal Project'
industry: 'Entertainment & Media'
tags:
  - 'Angular'
  - 'TypeScript'
  - 'Movie Database Integration'
  - 'Data Visualization'
  - 'Rating Systems'
  - 'ESLint'
  - 'Prettier'
  - 'Babel'
  - 'Web Performance'
thumbnail:
  src: 'https://miguelbogota.github.io/miguelbogotadev-api/assets/project-images/nvc-movies/thumbnail.jpg'
  alt: 'NVC Movies project thumbnail'
artwork:
  src: 'https://miguelbogota.github.io/miguelbogotadev-api/assets/project-images/nvc-movies/artwork.jpg'
  alt: 'NVC Movies project artwork'
links:
  - label: 'GitHub repository'
    icon: 'bxl bx-github'
    url: 'https://github.com/miguelbogota/nvc-movies'
  - label: 'Website'
    icon: 'bx bx-arrow-out-up-right-square'
    url: 'https://nvc-moviesm.web.app'
---

## A public catalog and a private opinion

NVC Movies combines two very different kinds of information. Movie details, artwork, and ratings come from an external catalog. Personal rankings belong to the user. Treating them as one dataset would either duplicate a large public catalog or make personal lists dependent on the availability of a third-party API.

Angular services normalize the external responses into a stable model for browsing, search, and filtering. Components consume that model without knowing the provider's response shape. Firebase stores only the smaller durable layer: the films a user selected and the order in which they ranked them.

## Discovery stays temporary

Catalog results can be refreshed, filtered, or discarded because the provider remains their source of truth. Loading and empty states are handled as part of discovery instead of being mixed into ranking logic.

## Rankings survive the catalog

The custom ranking flow turns browsing into an owned list. Firebase persistence means the user's ordering is available across sessions, while catalog metadata can continue to refresh around it. If a provider field changes, the personal decision does not disappear.

The project was an early full-stack exercise, but the boundary remains useful: cache and normalize what belongs to someone else; persist only what the product truly owns.
