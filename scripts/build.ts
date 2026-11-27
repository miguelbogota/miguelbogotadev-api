import { mkdir, rm, cp, readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';

import { ASSETS_DIR, DIST_DIR, README_PATH, DEVELOPMENT_URL, PRODUCTION_URL } from './constants.ts';
import { compileProjects } from './compiler.ts';

/**
 * Formats a file size into a human-readable value.
 *
 * @param bytes - File size in bytes.
 * @returns Formatted file size.
 */
function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(2)} KB`;

  return `${(bytes / 1024 ** 2).toFixed(2)} MB`;
}

/**
 * Converts the repository README into an HTML landing page.
 *
 * @returns The generated HTML document.
 * @throws {Error} If the README cannot be read or converted.
 */
async function createIndex(): Promise<string> {
  const readme = await readFile(README_PATH, 'utf-8');
  const content = await marked.parse(readme);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Portfolio API</title>
  <style>
    :root {
      color-scheme: light dark;
      font-family: system-ui, sans-serif;
      line-height: 1.6;
    }

    body {
      max-width: 860px;
      margin: 48px auto;
      padding: 0 24px;
    }

    pre {
      padding: 16px;
      background: rgba(128, 128, 128, 0.1);
      border-radius: 6px;
      overflow-x: auto;
    }

    code {
      font-family: monospace;
    }

    img {
      max-width: 100%;
    }

    table {
      border-collapse: collapse;
    }

    th, td {
      padding: 8px 12px;
      border: 1px solid rgba(128, 128, 128, 0.3);
    }
  </style>
</head>
<body>
  <main>${content}</main>
</body>
</html>`;
}

/**
 * Compiles projects and generates the static portfolio API.
 *
 * @param dev - Whether to build for local development.
 * @returns A promise that resolves when the build is complete.
 * @throws {Error} If compilation or file generation fails.
 * @throws {ZodError} If production project validation fails.
 */
export async function build(dev = false): Promise<void> {
  const start = performance.now();
  const baseUrl = dev ? DEVELOPMENT_URL : PRODUCTION_URL;

  const projects = await compileProjects(baseUrl, !dev);
  const json = JSON.stringify(projects, null, 2) + '\n';
  const index = await createIndex();

  await rm(DIST_DIR, { recursive: true, force: true });
  await mkdir(DIST_DIR, { recursive: true });

  await Promise.all([
    cp(ASSETS_DIR, join(DIST_DIR, 'assets'), { recursive: true }),
    writeFile(join(DIST_DIR, 'projects.json'), json),
    writeFile(join(DIST_DIR, 'index.html'), index),
    writeFile(join(DIST_DIR, '.nojekyll'), ''),
  ]);

  console.log('\nProjects compiled:\n');

  for (const project of projects) {
    console.log(`  \x1b[32m✔\x1b[0m ${project.displayName ?? project.id ?? 'Untitled'}`);
  }

  console.log('');
  console.log(`  Total projects:    ${projects.length}`);
  console.log(`  Size:              ${formatSize(Buffer.byteLength(json))}`);
  console.log(`  Validation:        ${dev ? 'Skipped' : 'Passed'}`);
  console.log(`  Build time:        ${Math.round(performance.now() - start)}ms`);
  console.log(`  Environment:       ${dev ? 'Development' : 'Production'}`);
  console.log('');
}

/** Indicates whether this script is being executed directly. */
const isDirectExecution =
  process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectExecution) {
  try {
    await build(process.argv.includes('--dev'));
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);

    if (message !== 'Project validation failed.') {
      console.error('\n\x1b[31m✖ Build failed\x1b[0m\n');
      console.error(`  ${message}\n`);
    }

    process.exitCode = 1;
  }
}
