---
id: 'clothing-park'
startedAt: '2020-10-21'
endedAt: '2021-01-25'
isCurrent: false
isArchived: true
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
thumbnail:
  src: 'https://miguelbogota.github.io/miguelbogotadev-api/assets/project-images/clothing-park/thumbnail.jpg'
  alt: 'Clothing Park project thumbnail'
artwork:
  src: 'https://miguelbogota.github.io/miguelbogotadev-api/assets/project-images/clothing-park/artwork.jpg'
  alt: 'Clothing Park project artwork'
links:
  - label: 'GitHub repository'
    icon: 'bxl bx-github'
    url: 'https://github.com/miguelbogota/clothing-park'
  - label: 'Website'
    icon: 'bx bx-arrow-out-up-right-square'
    url: 'https://clothing-park.web.app'
---

## Challenge

### Mastering advanced state management patterns while building a production-grade application without prior hands-on experience.

Learning React fundamentals was just the beginning. The real challenge emerged when tackling Redux architecture, Redux Sagas for side effects, and integrating third-party services like Stripe for payment processing. Managing complex application state across multiple components, handling asynchronous operations, and maintaining code quality standards felt overwhelming. I needed a practical project to bridge theory and implementation.

## Solution

### Building a complete e-commerce platform from concept to deployment, using it as a learning laboratory for advanced React patterns and full-stack development.

I created Clothing Park as a deliberate learning exercise. By implementing Redux for centralized state management and Redux Sagas for complex async workflows, I gained hands-on experience with industry-standard patterns. The full-stack development—React frontend, Node.js backend, PostgreSQL database, and Stripe integration—forced me to understand not just individual tools, but how they work together. Enforcing TypeScript, ESLint, and Prettier from the start ensured I built professional coding habits early. The result was a production-ready application that transformed theoretical knowledge into practical expertise.

The storefront established the first architectural boundary: product discovery remained a responsive React concern, while Redux owned the durable shopping state shared across routes.

![Clothing Park - Home Page](https://miguelbogota.github.io/miguelbogotadev-api/assets/project-images/clothing-park/01.png)

The catalog extended that model with filtering and selection flows without coupling presentation components to the asynchronous work behind them.

![Clothing Park - Shop Page](https://miguelbogota.github.io/miguelbogotadev-api/assets/project-images/clothing-park/02.png)

Checkout completed the vertical slice. Redux Sagas coordinated the payment workflow, the Node.js service protected the Stripe boundary, and PostgreSQL provided a reliable system of record beyond browser state.

![Clothing Park - Checkout Page](https://miguelbogota.github.io/miguelbogotadev-api/assets/project-images/clothing-park/03.png)
