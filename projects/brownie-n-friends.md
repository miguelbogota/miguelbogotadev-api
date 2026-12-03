---
id: 'brownie-n-friends'
startedAt: '2026-07-08'
endedAt: '2026-07-30'
isCurrent: false
isArchived: false
type: 'personal'
displayName: "Brownie N' Friends"
summary: 'A browser party game with swipeable cards, challenges, mini-games, rules, and secret missions for groups of friends.'
role: 'Frontend Developer'
companyName: 'Personal Project'
industry: 'Games / Entertainment'
tags:
  - 'React'
  - 'TypeScript'
  - 'Vite'
  - 'Sass'
  - 'Vitest'
  - 'Testing Library'
  - 'Firebase Hosting'
  - 'Google Cloud Platform (GCP)'
  - 'Local-First Architecture'
  - 'Browser Storage'
  - 'Game State Management'
  - 'Touch Gestures'
  - 'Accessible Interactions'
  - 'Responsive Design'
  - 'Frontend Architecture'
metadata:
  assistantContext: >-
    Brownie N' Friends is a local-first browser party game Miguel built with React, TypeScript, Vite, and Sass. He designed a shared card contract for challenges, mini-games, temporary rules, and secret missions, allowing content categories to grow without changing the interaction model. A small game controller manages turns while browser storage preserves player count and progress across refreshes. Swipe gestures provide playful feedback, but explicit controls keep the experience accessible. Vitest and Testing Library cover turn progression, persistence, and key UI states. The static application is deployed with Firebase Hosting and intentionally avoids accounts, databases, and server infrastructure.
thumbnail:
  src: 'assets/project-images/brownie-n-friends/thumbnail.jpg'
  alt: "Brownie N' Friends project thumbnail"
artwork:
  src: 'assets/project-images/brownie-n-friends/artwork.jpg'
  alt: "Brownie N' Friends project artwork"
links:
  - label: 'GitHub repository'
    icon: 'bxl bx-github'
    url: 'https://github.com/miguelbogota/brownie-n-friends'
  - label: 'Website'
    icon: 'bx bx-arrow-out-up-right-square'
    url: 'https://brownie-n-friends.web.app'
---

## A party game should disappear into the party

Brownie N' Friends started with a simple product rule: nobody should need to learn an interface before the game becomes fun. The screen only needs to identify the current player, present the next card, and make the next action obvious enough that the phone can be passed across the room.

The content is divided into challenges, mini-games, temporary rules, and secret missions. They all use the same card contract, which means adding a new category does not require rebuilding the interaction. The variation lives in the prompts; the mechanics stay predictable.

## Local-first by design

There is no account, lobby server, or database. React owns the interaction, a small game controller advances the turn, and browser storage remembers the player count and current position. If the page refreshes in the middle of a session, the group can continue instead of restarting.

That architecture is intentionally modest. A backend would create more setup, more failure modes, and no meaningful benefit for a game designed around one shared device.

## What made the implementation interesting

Swipe gestures had to feel playful without becoming the only way to operate the game. The same actions remain available through clear controls, while the card transition gives the experience its physical rhythm. Vitest and Testing Library protect turn progression, persistence, and the interface states that matter when the device changes hands quickly.

The result is a small product with a useful constraint: the engineering stays out of the way so the people in the room remain the interesting part.
