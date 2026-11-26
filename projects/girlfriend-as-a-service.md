---
id: 'girlfriend-as-a-service'
startedAt: '2026-05-25'
endedAt: '2026-06-12'
isCurrent: false
isArchived: false
displayName: 'Girlfriend as a Service'
summary: 'A playful date-invitation app with personalized links, multilingual copy, GIF reactions, and a configurable WhatsApp contact.'
role: 'Frontend Developer'
companyName: 'Personal Project'
industry: 'Interactive Experiences'
tags:
  - 'React'
  - 'JavaScript'
  - 'Vite'
  - 'Firebase Hosting'
thumbnail:
  src: 'https://miguelbogota.github.io/miguelbogotadev-api/assets/project-images/girlfriend-as-a-service/thumbnail.jpg'
  alt: 'Girlfriend as a Service project thumbnail'
artwork:
  src: 'https://miguelbogota.github.io/miguelbogotadev-api/assets/project-images/girlfriend-as-a-service/artwork.jpg'
  alt: 'Girlfriend as a Service project artwork'
links:
  - label: 'GitHub repository'
    icon: 'bxl bx-github'
    url: 'https://github.com/miguelbogota/girlfriend-as-a-service'
  - label: 'Website'
    icon: 'bx bx-arrow-out-up-right-square'
    url: 'https://girlfriend-as-a-service.web.app'
---

## One deployment, many very specific invitations

Girlfriend as a Service is a playful date invitation disguised as a tiny configurable product. A shared link carries the recipient's name, preferred language, and WhatsApp destination, allowing the same static application to feel personal without creating a page or database record for every invitation.

## The URL is the configuration

React reads a small allowlisted set of query parameters and converts them into presentation state. Copy comes from a translation map covering English, Spanish, Italian, and French, with a predictable English fallback when a language is missing. The confirmation action opens the configured WhatsApp conversation; no contact details are stored by the application.

This makes the link portable and the hosting model extremely simple. Vite produces a static bundle and Firebase Hosting serves it. There is no administration surface, authentication flow, or backend to secure for a moment that should remain lightweight.

## A little resistance makes the joke work

The **Yes** path is direct. The **No** path responds with changing GIF reactions, turning rejection into part of the interaction instead of a dead end. The humor sits on top of a restrained implementation: explicit fallbacks, no persistent personal data, and a configuration model anyone can understand by reading the URL.

It is a small project, but it is a good example of choosing the least infrastructure that still delivers the intended experience.
