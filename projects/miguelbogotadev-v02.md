---
id: 'miguelbogotadev-v02'
startedAt: '2023-06-15'
endedAt: '2025-12-31'
isCurrent: false
isArchived: true
type: 'personal'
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
  - 'Firebase'
  - 'Google Cloud Platform (GCP)'
  - 'Full-Stack Development'
  - 'File-Based Routing'
  - 'SEO'
  - 'Social Sharing'
  - 'Server Rendering'
  - 'Content Architecture'
  - 'Static Content API'
  - 'Separation of Concerns'
metadata:
  assistantContext: >-
    Miguel Bogota Dev V2 moved Miguel's portfolio to Next.js and, more importantly, separated project content from the interface that rendered it. The independent Miguel Bogota Dev API became the source of truth, while Next.js owned routing, server rendering, SEO-friendly direct project pages, and page composition. TypeScript maintained explicit contracts between the content and presentation layers. Firebase Hosting and Cloud Functions supported deployment and required server behavior. The version proved that one content model could support a new product without duplication and exposed hosting constraints that later motivated another framework and platform migration.
thumbnail:
  src: 'assets/project-images/miguelbogotadev-v02/thumbnail.jpg'
  alt: 'Miguel Bogota Dev V2 project thumbnail'
artwork:
  src: 'assets/project-images/miguelbogotadev-v02/artwork.jpg'
  alt: 'Miguel Bogota Dev V2 project artwork'
links:
  - label: 'GitHub repository'
    icon: 'bxl bx-github'
    url: 'https://github.com/miguelbogota/miguelbogotadev-v2'
  - label: 'Website'
    icon: 'bx bx-arrow-out-up-right-square'
    url: 'https://miguelbogotadev-v2.web.app'
---

## The redesign was really a separation

V2 moved the portfolio to Next.js, but the durable change was not the framework. It was extracting project content from the interface that happened to render it.

The Miguel Bogota Dev API became the source of truth for work history and project details. Next.js owned routing, server rendering, and page composition. Firebase Hosting and Cloud Functions supported deployment where server behavior was needed. TypeScript connected the layers with explicit contracts.

## What server rendering changed

The first version depended on the browser before it could present the complete experience. V2 could resolve routes and meaningful content on the server, improving direct project links and giving search and social surfaces a useful document before hydration.

Data fetching became an application boundary rather than component-specific behavior. Pages asked for portfolio data; they did not know how that content was authored or published.

## A bridge, not a final architecture

V2 proved that the same content could support a different product without being copied into it. It also made deployment constraints more visible: a full-stack framework and Firebase's hosting model did not always align cleanly. That tension motivated the next experiment, but the content boundary survived. In that sense, V2 did exactly what a good intermediate architecture should do—it made the next change cheaper.
