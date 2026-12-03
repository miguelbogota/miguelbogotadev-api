---
id: 'line53-platform'
startedAt: '2026-08-18'
endedAt: '2026-11-01'
isCurrent: false
isArchived: false
type: 'personal'
displayName: 'LINE53 Platform'
summary: 'A backend platform for an alternative-fashion marketplace, organized into product, order, and payment service modules with shared authentication.'
role: 'Backend Developer'
companyName: 'Personal Project'
industry: 'E-commerce'
tags:
  - 'TypeScript'
  - 'Node.js'
  - 'Express'
  - 'Fastify'
  - 'Prisma'
  - 'PostgreSQL'
  - 'MongoDB'
  - 'Better Auth'
  - 'Turborepo'
  - 'Microservices'
  - 'Modular Monolith'
  - 'Domain-Driven Design'
  - 'Service Boundaries'
  - 'Authentication'
  - 'Authorization'
  - 'Role-Based Access Control'
  - 'Monorepo'
  - 'API Design'
  - 'E-commerce Architecture'
  - 'Payment Architecture'
  - 'Data Ownership'
metadata:
  assistantContext: >-
    LINE53 is a TypeScript and Node.js backend platform Miguel designed for an alternative-fashion marketplace. Product, order, and payment capabilities are separated by business ownership: the product service uses Express, Prisma, and PostgreSQL, while orders use Fastify and MongoDB to support an evolving purchase lifecycle. Better Auth provides shared identity contracts, but each service owns its authorization decisions. Turborepo coordinates the monorepo and a deliberately narrow set of shared packages for authentication, permissions, and tooling. The project focuses on domain boundaries, independent data ownership, and preventing shared libraries from becoming a hidden monolith.
thumbnail:
  src: 'assets/project-images/line53-platform/thumbnail.jpg'
  alt: 'LINE53 Platform project thumbnail'
artwork:
  src: 'assets/project-images/line53-platform/artwork.jpg'
  alt: 'LINE53 Platform project artwork'
links:
  - label: 'GitHub repository'
    icon: 'bxl bx-github'
    url: 'https://github.com/miguelbogota/line53-platform'
---

## A marketplace split by business responsibility

LINE53 is a backend platform for an alternative-fashion marketplace. I used it to explore a question that appears in much larger systems: what should services share, and what should remain independently owned?

The platform separates product, order, and payment capabilities instead of building one application around database tables. Product data has relational constraints and uses Express, Prisma, and PostgreSQL. Orders use Fastify and MongoDB so their document shape can evolve around the lifecycle of a purchase. Payment integration remains behind its own boundary rather than leaking provider behavior into the catalog or order model.

## What the monorepo actually shares

Turborepo coordinates builds and development, but the shared packages are intentionally narrow:

- authentication integration and session contracts;
- role and permission primitives;
- TypeScript and linting configuration;
- infrastructure used consistently by every service.

Business rules do not move into a generic shared package merely because two services can import it. Each domain remains responsible for its own decisions and can be deployed or replaced without untangling a central library.

## Consistent access without a central monolith

Better Auth provides one identity foundation, while services enforce permissions at their own boundaries. That distinction matters: authentication can be consistent without moving every authorization decision into one service.

LINE53 is intentionally a foundation rather than a finished storefront. Its value is in the seams—the places where data ownership, access control, and service evolution have been made explicit before product complexity arrives.
