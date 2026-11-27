import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Absolute path to the repository root. */
export const ROOT_DIR = fileURLToPath(new URL('../', import.meta.url));

/** Directory containing project Markdown files. */
export const PROJECTS_DIR = resolve(ROOT_DIR, 'projects');

/** Directory containing all public assets. */
export const ASSETS_DIR = resolve(ROOT_DIR, 'assets');

/** Directory containing the generated static API. */
export const DIST_DIR = resolve(ROOT_DIR, 'dist');

/** Absolute path to the repository README. */
export const README_PATH = resolve(ROOT_DIR, 'README.md');

/** Production API base URL. */
export const PRODUCTION_URL = 'https://miguelbogota.github.io/miguelbogotadev-api/';

/** Local development server port. */
export const DEV_PORT = 3500;

/** Development API base URL. */
export const DEVELOPMENT_URL = `http://localhost:${DEV_PORT}/`;
