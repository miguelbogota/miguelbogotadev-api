---
id: 'clothing-park'
startedAt: '2020-10-21'
endedAt: '2021-01-25'
isCurrent: false
isArchived: true
type: 'personal'
displayName: 'Clothing Park'
summary: 'Clothing park is a personal project which help me to improve technologies like React, Redux, Firebase and good practices. With an effort to keep my skill sharp I took the initiative to create something different and new while improving some of my low areas.'
role: 'React Full Stack Developer'
companyName: 'Personal Project'
industry: 'E-commerce'
tags:
  - 'React'
  - 'Node.js'
  - 'PostgreSQL'
  - 'Stripe'
  - 'Typescript'
  - 'Redux'
  - 'Redux Sagas'
  - 'ESLint'
  - 'Prettier'
  - 'Babel'
  - 'Sass'
  - 'Firebase Hosting'
  - 'Google Cloud Platform (GCP)'
  - 'Full-Stack Development'
  - 'E-commerce Architecture'
  - 'Payment Integration'
  - 'Shopping Cart'
  - 'Asynchronous Workflows'
  - 'Relational Database'
  - 'REST API'
  - 'State Management'
  - 'Code Quality'
metadata:
  assistantContext: >-
    Clothing Park is a full-stack e-commerce project Miguel built to connect React storefront behavior with real backend and payment boundaries. React and Redux manage catalog, navigation, and durable shopping-cart state, while Redux Sagas coordinate asynchronous requests and checkout workflows. A Node.js service protects Stripe secrets and payment operations, and PostgreSQL stores durable order data. The project taught Miguel how frontend state, network side effects, relational persistence, and external payment providers interact across one complete order flow. TypeScript, Sass, ESLint, Prettier, and Firebase Hosting support the development and delivery workflow.
thumbnail:
  src: 'assets/project-images/clothing-park/thumbnail.jpg'
  alt: 'Clothing Park project thumbnail'
artwork:
  src: 'assets/project-images/clothing-park/artwork.jpg'
  alt: 'Clothing Park project artwork'
links:
  - label: 'GitHub repository'
    icon: 'bxl bx-github'
    url: 'https://github.com/miguelbogota/clothing-park'
  - label: 'Website'
    icon: 'bx bx-arrow-out-up-right-square'
    url: 'https://clothing-park.web.app'
---

## The project where React stopped being theoretical

Clothing Park began as a deliberate attempt to move past isolated tutorials. I wanted one product where catalog browsing, authentication, cart state, asynchronous workflows, persistence, and payment processing had to work together instead of appearing in separate examples.

The storefront was the first boundary. React handled discovery and navigation, while Redux owned the shopping state that needed to survive route changes and remain consistent across the interface.

![Clothing Park - Home Page](assets/project-images/clothing-park/01.png)

## State that had somewhere to go

The catalog extended that model with filtering and selection without coupling presentational components to request timing. Actions described what happened; reducers kept transitions predictable; Redux Sagas coordinated the work that crossed network and payment boundaries.

![Clothing Park - Shop Page](assets/project-images/clothing-park/02.png)

## Following one order through the stack

Checkout completed the vertical slice. The browser never owned payment secrets. A Node.js service protected the Stripe boundary, PostgreSQL kept the durable order state, and the saga expressed the sequence from cart confirmation through payment response and final UI feedback.

![Clothing Park - Checkout Page](assets/project-images/clothing-park/03.png)

## What I took forward

The most valuable outcome was not another store demo. It was learning where state belongs, why side effects need an explicit boundary, and how frontend decisions change once a real backend and external payment provider are involved. TypeScript, ESLint, and Prettier were part of the project from the beginning, turning code quality from a cleanup step into a development habit.
