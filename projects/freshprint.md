---
id: 'freshprint'
startedAt: '2026-09-15'
endedAt: '2026-09-25'
isCurrent: false
isArchived: false
displayName: 'Freshprint'
summary: 'A template-update review demo that identifies outdated working files and presents readable change summaries with Apply or Decline decisions.'
role: 'Java / Angular Developer'
companyName: 'Personal Project'
industry: 'Developer Tools'
tags:
  - 'Java'
  - 'Angular'
  - 'TypeScript'
  - 'Maven'
thumbnail:
  src: 'https://miguelbogota.github.io/miguelbogotadev-api/assets/project-images/freshprint/thumbnail.jpg'
  alt: 'Freshprint project thumbnail'
artwork:
  src: 'https://miguelbogota.github.io/miguelbogotadev-api/assets/project-images/freshprint/artwork.jpg'
  alt: 'Freshprint project artwork'
links:
  - label: 'GitHub repository'
    icon: 'bxl bx-github'
    url: 'https://github.com/miguelbogota/freshprint'
---

## Challenge

### Helping users understand template changes without opening every working file.

Reviewing template updates can be slow when each engagement takes significant time to open. The exercise explores how to identify pending versions and explain changes before asking a user to make a decision.

## Solution

### Separating version analysis from a focused review interface.

I built Java logic for accumulated version checks and readable diff summaries alongside an Angular review screen with fixture data and Apply/Decline interactions. The default branch contains separate frontend and backend excerpts; the architecture documents a proposed metadata index, while an alternative branch explores an integrated implementation.

The key design decision was to calculate the complete upgrade path before presenting a decision. The Java layer compares the working file's version with the template history and produces one consolidated change summary; Angular then renders that stable review contract instead of reproducing version logic in the browser. This keeps a potentially expensive analysis concern away from the interaction layer.
