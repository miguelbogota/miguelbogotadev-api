import { readdir } from 'node:fs/promises';
import { join } from 'node:path';

import { PROJECTS_DIR } from './constants.ts';
import { readMarkdown } from './markdown.ts';
import { projectsSchema } from '../types/project.validation.ts';
import { Project } from '../types/project.type.ts';

/**
 * Sorts current projects first, followed by the most recent projects.
 *
 * @param projects - Collection of compiled project data.
 * @returns A new collection of sorted projects.
 */
function sortProjects(projects: Project[]): Record<string, unknown>[] {
  return [...projects].sort((a, b) => {
    if (a.isCurrent !== b.isCurrent) {
      return a.isCurrent ? -1 : 1;
    }

    if ((a.endedAt === null) !== (b.endedAt === null)) {
      return a.endedAt === null ? -1 : 1;
    }

    return b.startedAt.localeCompare(a.startedAt);
  });
}

/**
 * Reads, sorts, and optionally validates all portfolio projects.
 *
 * @param baseUrl - API base URL.
 * @param validate - Whether to validate projects using Zod.
 * @returns The compiled collection of portfolio projects.
 * @throws {Error} If a Markdown file or directory cannot be read.
 * @throws {ZodError} If validation is enabled and project data is invalid.
 */
export async function compileProjects(
  baseUrl: string,
  validate = true,
): Promise<Record<string, unknown>[]> {
  const entries = await readdir(PROJECTS_DIR, {
    withFileTypes: true,
  });

  const projects: Project[] = [];

  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;

    const path = join(PROJECTS_DIR, entry.name);

    if (entry.isFile() && entry.name.endsWith('.md')) {
      projects.push({
        ...(await readMarkdown(path, baseUrl)),
        initiatives: [],
      } as unknown as Project);
    }

    if (entry.isDirectory()) {
      const files = await readdir(path);

      const initiatives = await Promise.all(
        files
          .filter((file) => /^\d{2}_.+\.md$/.test(file))
          .sort()
          .map((file) => readMarkdown(join(path, file), baseUrl)),
      );

      projects.push({
        ...(await readMarkdown(join(path, 'overview.md'), baseUrl)),
        initiatives,
      } as Project);
    }
  }
  const sorted = sortProjects(projects);

  if (!validate) return sorted;

  const result = projectsSchema.safeParse(sorted);

  if (!result.success) {
    const errors = new Map<number, string[]>();

    for (const issue of result.error.issues) {
      const [index, ...path] = issue.path;
      const projectIndex = Number(index);
      const messages = errors.get(projectIndex) ?? [];

      messages.push(`${path.join('.')} (${issue.message})`);
      errors.set(projectIndex, messages);
    }

    console.error('\n\x1b[31m✖ Project validation failed\x1b[0m\n');

    for (const [index, messages] of errors) {
      const project = sorted[index];
      const name = project?.displayName ?? project?.id ?? `Project #${index + 1}`;

      console.error(`  \x1b[31m✖\x1b[0m ${name}: ${messages.join(', ')}`);
    }

    console.error(`\n  Invalid projects: ${errors.size}`);
    console.error(`  Total errors:     ${result.error.issues.length}\n`);

    throw new Error('Project validation failed.');
  }

  return result.data;
}
