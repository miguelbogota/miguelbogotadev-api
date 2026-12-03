---
id: 'meow-clothing-studio'
startedAt: '2026-04-23'
endedAt: '2026-05-23'
isCurrent: false
isArchived: false
type: 'personal'
displayName: 'Meow Clothing Studio'
summary: 'A clothing storefront that separates product discovery and checkout into independent Next.js applications with shared UI and cart functionality.'
role: 'Frontend Developer'
companyName: 'Personal Project'
industry: 'E-commerce'
tags:
  - 'Next.js'
  - 'React'
  - 'TypeScript'
  - 'Tailwind CSS'
  - 'Turborepo'
  - 'Vercel Microfrontends'
  - 'Vitest'
  - 'Vercel'
  - 'Microfrontends'
  - 'Monorepo'
  - 'Shared UI Library'
  - 'Shared Packages'
  - 'Local Storage'
  - 'Browser Events'
  - 'Cross-Application State'
  - 'Shopping Cart'
  - 'E-commerce'
  - 'Independent Deployments'
metadata:
  assistantContext: >-
    Meow Clothing Studio is an e-commerce microfrontend experiment Miguel built as independent Next.js marketplace and checkout applications. A shared cart package defines item identity, quantity, persistence, and change events without owning pages or navigation. Local storage preserves the cart across application boundaries, storage events synchronize browser tabs, and custom events update the active document immediately. A shared UI package prevents visual drift while each application retains route and deployment ownership. Turborepo coordinates the workspace, Vitest protects shared behavior, and Vercel hosts the independently deployable applications.
thumbnail:
  src: 'assets/project-images/meow-clothing-studio/thumbnail.jpg'
  alt: 'Meow Clothing Studio project thumbnail'
artwork:
  src: 'assets/project-images/meow-clothing-studio/artwork.jpg'
  alt: 'Meow Clothing Studio project artwork'
links:
  - label: 'GitHub repository'
    icon: 'bxl bx-github'
    url: 'https://github.com/miguelbogota/meow-clothing-studio'
  - label: 'Website'
    icon: 'bx bx-arrow-out-up-right-square'
    url: 'https://meow-clothing-studio-marketplace.vercel.app'
---

## Two applications, one shopping session

Meow Clothing Studio separates marketplace discovery from checkout into independent Next.js applications. The split is visible in the repository and deployment model, but it should not be visible to someone adding a shirt and continuing to payment.

## The cart is the contract

The shared cart package defines item identity, quantities, persistence, and change events. It does not own pages or navigation. Marketplace can focus on filtering, product details, and selection; checkout can focus on review, validation, and completion.

Local storage gives both applications a durable handoff without adding a backend merely to demonstrate the boundary. Storage events synchronize changes across tabs, while custom events update the current document immediately. That combination avoids polling and keeps the cart indicator accurate wherever the change originated.

## Independence without visual drift

A shared UI package carries the small set of primitives that should remain consistent. Each application still owns its routes and product-specific composition. Turborepo coordinates the workspace and makes those package relationships explicit without requiring the applications to deploy together.

## What this project tests

Microfrontends are easy to describe as separate builds. The harder part is deciding what remains continuous. Meow Clothing Studio tests that decision with something users immediately understand: a cart should survive the boundary, the interface should acknowledge changes, and checkout should feel like the next step—not another website.
