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

## The expensive part was opening the file

Freshprint explores a workflow where working files are created from templates that continue to evolve. The obvious way to review an update is to open every file, compare versions, and reconstruct what changed. That works until opening one engagement is already expensive and the reviewer has dozens of them waiting.

The better question was: **can the system explain the update before the user opens the file?**

## Build the explanation first

The Java layer walks the template history from the working file's current version to the newest version. Instead of returning a pile of unrelated diffs, it produces one accumulated review contract: the versions involved, the meaningful changes, and the information needed to apply or decline the update.

Angular receives that contract and focuses on the decision. It does not reproduce version traversal or infer backend rules. The interface can therefore remain small—read the summary, inspect the change, choose Apply or Decline—while the analysis evolves independently.

## A deliberately visible seam

The repository keeps the frontend and backend excerpts separate on the default branch and documents the metadata index that would connect them. An alternative branch explores the integrated flow. That separation is useful in a demo because it makes the most important architectural decision easy to inspect: version analysis is a backend responsibility; review is an interaction responsibility.

Freshprint is less about a diff screen than it is about moving expensive work out of the user's critical path.
