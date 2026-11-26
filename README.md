# Miguel Bogota Dev API

A Markdown content repository that publishes the project and professional-experience data used by my portfolio. Frontmatter is validated at build time and written to a lightweight `index.json`; long-form Markdown remains independently fetchable from GitHub Pages.

## Content model

The API supports two authoring shapes.

### Standalone project

A standalone project uses one Markdown file:

```text
projects/
└── example-project.md
```

Its frontmatter supplies the complete project preview. Its Markdown body supplies the long-form detail content.

### Experience with initiatives

A professional experience uses a folder:

```text
projects/
└── example-company/
    ├── overview.md
    ├── first-initiative.md
    └── second-initiative.md
```

`overview.md` is the main project source. Its filename is intentionally descriptive: it contains the experience-level story rather than acting as a technical index. Its `id` must match the directory name.

Every sibling Markdown file is an initiative. The filename must match the initiative `id`. The build embeds initiative frontmatter in the parent project's `initiatives` array while leaving each Markdown body at its own published path.

The portfolio presents the content in this order:

1. Project or experience metadata and artwork.
2. The main Markdown body from `overview.md`.
3. A “selected initiatives” heading owned by the portfolio UI.
4. Initiative previews and their independently loaded Markdown bodies.

Initiatives deliberately have no dates. Project-level dates control portfolio sorting, while overlapping bodies of work remain independent of the project ordering.

## Project frontmatter

```md
---
id: 'example-project'
startedAt: '2026-01-01'
endedAt: null
isCurrent: true
isArchived: false
displayName: 'Example Project'
summary: 'A short description used by project cards and previews.'
role: 'Senior Software Engineer'
companyName: 'Personal Project'
industry: 'Software Development'
tags:
  - 'React'
  - 'TypeScript'
thumbnail:
  src: 'https://miguelbogota.github.io/miguelbogotadev-api/assets/project-images/example-project/thumbnail.jpg'
  alt: 'Example Project card preview'
artwork:
  src: 'https://miguelbogota.github.io/miguelbogotadev-api/assets/project-images/example-project/artwork.jpg'
  alt: 'Example Project social artwork'
links: []
---

## Challenge

Explain the problem and its constraints.

![Relevant interface](https://miguelbogota.github.io/miguelbogotadev-api/assets/project-images/example-project/01.png)
```

Required project fields:

- `id`: lowercase letters, numbers, and hyphens; matches the filename or experience directory.
- `startedAt` and `endedAt`: experience or project dates in `YYYY-MM-DD` format.
- `isCurrent`: whether this is the current professional experience.
- `isArchived`: whether the entry should be treated as archived.
- `displayName`, `summary`, `role`, `companyName`, and `industry`: project-level presentation data.
- `tags`: non-empty project-level keywords.
- `thumbnail`: required 1200×800 project-card image.
- `artwork`: required 1200×630 social and detail-banner image.
- `links`: external project resources, or an empty array.

Images that support the case study belong in the Markdown body at the point where they add evidence. They are not duplicated in frontmatter or `index.json`. Published image URLs use:

```text
https://miguelbogota.github.io/miguelbogotadev-api/assets/project-images/<project-id>/<file>
```

## Initiative frontmatter

```md
---
id: 'platform-redesign'
displayName: 'Platform Redesign'
summary: 'A short preview shown before the initiative is expanded.'
role: 'Senior Software Engineer'
industry: 'Developer Infrastructure'
tags:
  - 'System Architecture'
  - 'React'
links: []
---

## Challenge

Explain this initiative independently.
```

Initiatives keep `role` because a person's position can change during one company experience. They omit company, employment dates, current/archive state, thumbnail, and artwork because those belong to the parent experience.

## Build and validation

Install dependencies and run the checks:

```bash
npm install
npm test
npm run build
```

The build:

1. Reads standalone Markdown files and folder-based experiences.
2. Requires `overview.md` in every project directory.
3. Validates project and initiative frontmatter with Zod.
4. Rejects IDs that do not match their filename or parent directory.
5. Embeds initiative previews in the parent project metadata.
6. Sorts projects by current status, ongoing status, and start date.
7. Writes metadata only to `index.json`.

The Husky pre-commit hook builds an isolated snapshot of staged source files and stages the resulting `index.json`. It refuses to overwrite unstaged changes to the generated index.

## Local portfolio preview

Start the API before the portfolio:

```bash
npm run dev
```

The development server rebuilds the index and serves it from `http://127.0.0.1:4173`. It exposes only `index.json`, `projects`, and `assets`, and rewrites published asset origins in `index.json` to the local server.

Published content is available through GitHub Pages:

```text
https://miguelbogota.github.io/miguelbogotadev-api/index.json
https://miguelbogota.github.io/miguelbogotadev-api/projects/example-project.md
https://miguelbogota.github.io/miguelbogotadev-api/projects/example-company/overview.md
https://miguelbogota.github.io/miguelbogotadev-api/projects/example-company/first-initiative.md
```

## Repository map

```text
.
├── projects/
│   ├── <standalone-project>.md
│   └── <experience>/
│       ├── overview.md
│       └── <initiative>.md
├── assets/project-images/
│   └── <project-id>/
├── scripts/
│   ├── build.js
│   ├── project-reader.js
│   ├── project-validator.js
│   ├── projects.test.js
│   └── server.js
├── types/
│   ├── project.d.ts
│   └── project.js
└── index.json
```

Publishing continues through the repository's existing GitHub Pages workflow.
