---
id: 'miguelbogotadev-v02'
startedAt: '2023-06-15'
endedAt: '2025-12-31'
isCurrent: false
isArchived: true
displayName: 'Miguel Bogota Dev V2'
summary: 'Miguel Bogota Dev V2 is the second iteration of the personal portfolio, built with Next.js for improved performance and server-side rendering capabilities. The portfolio integrates with the Miguel Bogota Dev API to fetch project and experience data, creating a dynamic, data-driven experience with modern fullstack architecture.'
role: 'Full Stack Developer'
companyName: 'Personal Project'
industry: 'Portfolio'
tags:
  - 'Next.js'
  - 'React'
  - 'TypeScript'
  - 'Firebase Hosting'
  - 'Cloud Functions'
  - 'Server-side Rendering'
  - 'API Integration'
  - 'Performance Optimization'
  - 'Data-driven Content'
  - 'Modern Portfolio'
thumbnail:
  src: 'https://miguelbogota.github.io/miguelbogotadev-api/assets/project-images/miguelbogotadev-v02/thumbnail.jpg'
  alt: 'Miguel Bogota Dev V2 project thumbnail'
artwork:
  src: 'https://miguelbogota.github.io/miguelbogotadev-api/assets/project-images/miguelbogotadev-v02/artwork.jpg'
  alt: 'Miguel Bogota Dev V2 project artwork'
links:
  - label: 'GitHub repository'
    icon: 'bxl bx-github'
    url: 'https://github.com/miguelbogota/miguelbogotadev-v2'
  - label: 'Website'
    icon: 'bx bx-arrow-out-up-right-square'
    url: 'https://miguelbogotadev-v2.web.app'
---

## Challenge

### Modernizing the portfolio architecture with server-side rendering while establishing a clean separation between data management and presentation layers.

Version 1 worked well, but modern web standards demanded better performance, SEO, and scalability. The challenge was migrating from a purely client-side Angular app to a Next.js fullstack architecture that leveraged server-side rendering for superior performance. Additionally, integrating with the newly created Miguel Bogota Dev API meant establishing reliable client-server communication patterns and handling data fetching efficiently.

## Solution

### Building a modernized portfolio with Next.js, Firebase Cloud Functions, and API integration for superior performance and data management.

I rebuilt the portfolio with Next.js to unlock server-side rendering benefits and improved performance metrics. The application consumes data from the Miguel Bogota Dev API, creating a clean separation between content management and presentation. Firebase Hosting provides the frontend infrastructure, while Cloud Functions handle serverless backend operations. This architecture enables dynamic content updates without redeploying the entire application. TypeScript enforces type safety throughout the stack. The experience demonstrated the power of modern fullstack frameworks and the importance of scalable data architectures. V2 served as a bridge between v1's foundation and the modern frameworks that would follow.

The most durable decision was moving portfolio content out of the presentation repository. Next.js owned routing, rendering, and page composition; the API owned project data. That boundary made a visual redesign possible without another content migration and established the publishing model later portfolio versions continued to use.
