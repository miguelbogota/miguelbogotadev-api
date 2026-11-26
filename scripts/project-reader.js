import fs from 'node:fs';
import path from 'node:path';
import matter from '@11ty/gray-matter';

/**
 * Reads one Markdown project and separates its frontmatter from its content.
 * Validation is intentionally handled by validateProjects so reading and
 * validation remain explicit steps in the build process.
 *
 * @param {string} filePath - Path to a project Markdown file.
 * @param {string} [projectsDirectory] - Root used to preserve the published relative path.
 * @returns {{ filename: string, metadata: unknown, content: string }} Parsed project source.
 * @throws {Error} When the file or its YAML frontmatter cannot be parsed.
 */
export function readProject(filePath, projectsDirectory = path.dirname(filePath)) {
  const filename = path.relative(projectsDirectory, filePath);

  try {
    const parsed = matter(fs.readFileSync(filePath, 'utf8'));

    return {
      filename,
      metadata: parsed.data,
      content: parsed.content.trim(),
    };
  } catch (error) {
    throw new Error(`${filename}: could not read frontmatter`);
  }
}

/**
 * Reads standalone projects and folder-based experiences from a directory.
 *
 * @param {string} directory - Directory containing project Markdown files.
 * @returns {Array<{
 *   filename: string,
 *   metadata: unknown,
 *   content: string,
 *   contentLayout: 'standalone' | 'overview',
 *   initiatives: Array<{ filename: string, metadata: unknown, content: string }>
 * }>} Parsed project and experience sources.
 * @throws {Error} When the directory is missing, empty, or a file cannot be read.
 */
export function readProjects(directory) {
  if (!fs.existsSync(directory)) {
    throw new Error(`Projects directory not found: ${directory}`);
  }

  const entries = fs
    .readdirSync(directory, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name));
  const projects = [];

  for (const entry of entries) {
    const entryPath = path.join(directory, entry.name);

    if (entry.isFile() && entry.name.endsWith('.md')) {
      projects.push({
        ...readProject(entryPath, directory),
        contentLayout: 'standalone',
        initiatives: [],
      });
      continue;
    }

    if (!entry.isDirectory()) {
      continue;
    }

    const overviewPath = path.join(entryPath, 'overview.md');
    if (!fs.existsSync(overviewPath)) {
      throw new Error(`${entry.name}: missing overview.md`);
    }

    const initiativeFiles = fs
      .readdirSync(entryPath)
      .filter((filename) => filename.endsWith('.md') && filename !== 'overview.md')
      .sort();
    const initiatives = initiativeFiles.map((filename) =>
      readProject(path.join(entryPath, filename), directory),
    );

    projects.push({
      ...readProject(overviewPath, directory),
      contentLayout: 'overview',
      initiatives,
    });
  }

  if (projects.length === 0) {
    throw new Error(`No Markdown project files found in ${directory}`);
  }

  return projects;
}
