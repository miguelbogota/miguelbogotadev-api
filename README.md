# Portfolio API

A static API for managing portfolio projects and professional experiences using Markdown, TypeScript, and GitHub Pages.

Projects are compiled into JSON, validated with Zod during production builds, and published alongside their static assets.

## API

| Environment | Base URL                                              |
| ----------- | ----------------------------------------------------- |
| Development | `http://localhost:3500/`                              |
| Production  | `https://miguelbogota.github.io/miguelbogotadev-api/` |

| Endpoint         | Description                         |
| ---------------- | ----------------------------------- |
| `/projects.json` | All projects and their initiatives. |
| `/assets/*`      | Public static assets.               |
| `/`              | API documentation.                  |

## Getting started

Requires Node.js 22 or later.

```bash
npm install
npm run dev
```

### Scripts

| Command             | Description                                              |
| ------------------- | -------------------------------------------------------- |
| `npm run dev`       | Starts the development server with automatic rebuilding. |
| `npm run build`     | Validates and builds the production API.                 |
| `npm run typecheck` | Checks TypeScript for errors.                            |

Schema validation is disabled during development.

## Folder structure

```text
.
├── .github/
│   └── workflows/
├── assets/
│   └── project-images/
├── projects/
│   ├── standalone-project.md
│   └── complex-project/
│       ├── overview.md
│       ├── 01_initiative.md
│       └── 02_initiative.md
├── scripts/
├── types/
├── dist/
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Projects

Projects are written in Markdown with YAML front matter.

- **Standalone projects:** A single Markdown file inside `projects/`.
- **Projects with initiatives:** A dedicated directory containing an `overview.md` file and individual initiative files.

Use existing projects as a reference when creating new ones. The schemas in `types/project.validation.ts` define the required properties and supported values.

### Conventions

- Use lowercase kebab-case for identifiers and filenames.
- Supported project types are `personal`, `professional`, and `open-source`.
- Use quoted dates in `YYYY-MM-DD` format.
- Use `null` as the end date for ongoing projects.
- Current projects appear first, followed by the most recent projects.
- Initiative filenames follow the `01_initiative-name.md` format, where the numeric prefix defines their order.
- The `content` and `initiatives` properties are generated automatically.
- `metadata.assistantContext` is a concise, factual retrieval summary covering the problem, Miguel's ownership, architecture, and strongest outcomes.
- Tags should be broad enough for discovery but remain supported by the project source; name cloud providers only when the project identifies them.

## Images

Every project or experience owns a folder at `assets/project-images/<project-id>/`. The folder name must match the standalone project ID or experience folder name.

All initiatives share their parent project's image folder. Use descriptive filenames such as `reputation-01.png` to avoid collisions.

### Dimensions

Every project or experience must have exactly one thumbnail and one artwork.

- **Thumbnail (`thumbnail.jpg`):** 1200 × 800 px (3:2). Used for project cards and previews.
- **Artwork (`artwork.jpg`):** 1200 × 630 px. Used for social previews and project banners.
- **Markdown images and GIFs:** 1200 px wide, with any height. Preserve their natural composition.

### Asset references

Always use relative paths when referencing internal assets in front matter or Markdown content.

```text
assets/project-images/<project-id>/<file>
```

Asset URLs are automatically resolved against the corresponding environment during compilation.

Published assets use this URL shape:

```text
https://miguelbogota.github.io/miguelbogotadev-api/assets/project-images/<project-id>/<file>
```

## Building

```bash
npm run build
```

The build validates projects, resolves asset URLs, preserves Markdown content, and generates the static API.

```text
dist/
├── assets/
├── projects.json
├── index.html
└── .nojekyll
```

The `dist/` directory is generated automatically and should not be committed or modified manually.

## Deployment

GitHub Actions automatically builds and deploys the API to GitHub Pages when changes are pushed to `main`.

The deployment source must be set to **GitHub Actions** in the repository's Pages settings. Failed builds prevent deployment.

This README is automatically converted into the published `index.html`.
