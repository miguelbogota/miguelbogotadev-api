---
id: 'brownie-n-friends'
startedAt: '2026-07-08'
endedAt: '2026-07-30'
isCurrent: false
isArchived: false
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
thumbnail:
  src: 'https://miguelbogota.github.io/miguelbogotadev-api/assets/project-images/brownie-n-friends/thumbnail.jpg'
  alt: 'Brownie N'' Friends project thumbnail'
artwork:
  src: 'https://miguelbogota.github.io/miguelbogotadev-api/assets/project-images/brownie-n-friends/artwork.jpg'
  alt: 'Brownie N'' Friends project artwork'
links:
  - label: 'GitHub repository'
    icon: 'bxl bx-github'
    url: 'https://github.com/miguelbogota/brownie-n-friends'
  - label: 'Website'
    icon: 'bx bx-arrow-out-up-right-square'
    url: 'https://brownie-n-friends.web.app'
---

## Challenge

### Keeping a group party game easy to follow between turns.

The game needs to present varied prompts without a complicated setup or interrupting the group. Tracking players and recovering the current turn after a refresh are part of keeping the experience simple.

## Solution

### Creating a card-driven React experience with persistent game progress.

I built a React and TypeScript interface around reusable cards and swipe interactions, with separate prompt collections for challenges, games, rules, and secret missions. Local storage saves the player count and current player so a session can resume, while colocated Vitest and Testing Library tests cover interface behavior.

The architecture stays intentionally local-first. Prompt collections are static domain data, the game controller owns turn progression, and persistence is a small adapter around browser storage. That separation keeps the playful interface easy to extend without turning a party game into an unnecessary backend project.
