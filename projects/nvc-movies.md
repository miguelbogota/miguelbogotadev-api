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

## Challenge

### Building a scalable movie discovery platform that aggregates diverse data sources while providing an engaging user experience for browsing and ranking films.

Creating a movie application meant interfacing with external APIs, handling large datasets efficiently, and designing an interface that makes sense of hundreds of films. The challenge involved architecting a frontend that could gracefully handle data loading, searching, filtering, and maintaining user rankings without becoming cluttered or overwhelming. This was an opportunity to strengthen full-stack fundamentals while exploring Angular's capabilities for complex data manipulation.

## Solution

### Developing a full-stack movie platform with Angular for dynamic front-end interactivity and Firebase for serverless backend support.

NVC Movies was architected with Angular to leverage its powerful data binding and component architecture for creating responsive interfaces. I integrated movie database APIs to populate rich film information—titles, descriptions, ratings, and imagery. The application features a custom ranking system that allows users to create personalized movie lists, with all data persisting through Firebase. Code quality was maintained throughout with ESLint and Prettier enforcing consistent standards. The result is a polished application that demonstrates end-to-end full-stack development capabilities, from API integration to user interface design.

The application separates the external movie catalog from user-owned rankings. Angular services normalize provider responses for browsing and search, while Firebase stores the smaller, durable set of decisions a user makes. That boundary avoids copying an entire public catalog into application storage and keeps personalized state independent from upstream refreshes.
