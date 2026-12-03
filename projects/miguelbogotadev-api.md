---
id: 'miguelbogotadev-api'
startedAt: '2022-05-03'
endedAt: null
isCurrent: false
isArchived: false
type: 'personal'
displayName: 'Miguel Bogota Dev API'
summary: 'Miguel Bogota Dev API is a centralized data repository built with Next.js that serves as a single source of truth for portfolio, project, and experience data. The API provides structured endpoints for retrieving comprehensive information about professional work, enabling seamless integration across multiple portfolio frontends and applications.'
role: 'Next.js Full Stack Developer'
companyName: 'Personal Project'
industry: 'Developer Infrastructure'
tags:
  - 'TypeScript'
  - 'Node.js'
  - 'Markdown'
  - 'YAML Frontmatter'
  - 'Zod'
  - 'Vite'
  - 'GitHub Pages'
  - 'GitHub Actions'
  - 'Static API'
  - 'Static Site Generation'
  - 'Content Pipeline'
  - 'Schema Validation'
  - 'Build Automation'
  - 'Asset Management'
  - 'API Design'
  - 'Single Source of Truth'
  - 'Developer Infrastructure'
metadata:
  assistantContext: >-
    Miguel Bogota Dev API is the static content platform Miguel built as the source of truth for his portfolio projects and professional experience. Markdown files combine YAML metadata with long-form case studies, while TypeScript and Zod define and validate the published contract. A build pipeline compiles standalone projects and company experiences with initiatives into one projects.json document, resolves environment-specific asset URLs, and publishes the JSON and media through GitHub Pages. GitHub Actions handles deployment, Vite provides local previewing, and Git remains the editorial workflow. The architecture avoids a runtime CMS, database, credentials, and permanent application server.
thumbnail:
  src: 'assets/project-images/miguelbogotadev-api/thumbnail.jpg'
  alt: 'Miguel Bogota Dev API project thumbnail'
artwork:
  src: 'assets/project-images/miguelbogotadev-api/artwork.jpg'
  alt: 'Miguel Bogota Dev API project artwork'
links:
  - label: 'GitHub repository'
    icon: 'bxl bx-github'
    url: 'https://github.com/miguelbogota/miguelbogotadev-api'
  - label: 'Website'
    icon: 'bx bx-arrow-out-up-right-square'
    url: 'https://miguelbogota.github.io/miguelbogotadev-api'
---

## The portfolio needed a source of truth

After multiple portfolio versions, the expensive part was no longer building another interface. It was keeping the same work history, project descriptions, links, and assets synchronized across every interface that consumed them.

Miguel Bogota Dev API turns the content repository into the contract. Project metadata lives in YAML frontmatter, long-form stories remain readable Markdown, and media stays beside the project it documents. A build step validates the source and publishes a compact `index.json` for previews while leaving each Markdown document independently fetchable.

## A static API instead of a permanent server

There is no database or runtime CMS. Git is the editorial workflow. The build rejects invalid identifiers and incomplete metadata, groups company experiences with their initiatives, and derives how each document should be resolved. GitHub Pages then serves the generated index, Markdown, and assets from one predictable origin.

This changes the operating model: content updates are reviewed like code, public reads are cacheable static files, and portfolio clients do not need credentials or a backend connection pool.

![Miguel Bogota Dev API - Data Infrastructure](assets/project-images/miguelbogotadev-api/01.png)

## The contract evolved with the portfolio

Standalone projects publish one Markdown file. Professional experiences publish an `overview.md` plus optional initiative documents. The generated `contentLayout` field tells clients which structure to load without guessing from initiative count.

A local server mirrors the published layout and rewrites canonical asset origins for development. That makes the API useful as both a production content source and a realistic local dependency. The architecture is small, but it solves the durable problem: presentation can change without migrating the story again.
