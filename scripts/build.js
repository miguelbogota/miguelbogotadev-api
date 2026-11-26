/**
 * Project Builder Script
 *
 * Consolidates project Markdown frontmatter into a single metadata index.
 *
 * Process:
 * 1. Reads and validates every .md file in ./projects.
 * 2. Extracts YAML frontmatter and excludes the Markdown body.
 * 3. Sorts metadata by current status and start date.
 * 4. Writes the aggregated metadata to ./index.json.
 *
 * Output Format:
 * The resulting index.json is an array of project objects in portfolio display
 * order. General site wording in content/v03.json is served separately and is not
 * included in this output:
 * [
 *   { id: "project-1", name: "Project 1", ... },
 *   { id: "project-2", name: "Project 2", ... },
 *   ...
 * ]
 *
 * Usage:
 * Run this script from the repository root to regenerate the aggregated index:
 *   node scripts/build.js
 *
 * The script should be run whenever project Markdown files are changed.
 */

import fs from 'node:fs';
import { PROJECT_INDEX_FILE, PROJECTS_DIRECTORY } from './constants.js';
import { readProjects } from './project-reader.js';
import { validateProjects } from './project-validator.js';

try {
  const projectSources = readProjects(PROJECTS_DIRECTORY);
  const projectFiles = validateProjects(projectSources);
  const projects = projectFiles.map(({ metadata }) => metadata);

  console.log(
    `Found ${projects.length} Markdown project(s) in ${PROJECTS_DIRECTORY}`,
  );

  const sortedProjects = sortProjects(projects);

  sortedProjects.forEach((project) =>
    console.log(`✓ Aggregated: ${project.id}`),
  );

  // Write aggregated data to index.json
  const output = JSON.stringify(sortedProjects, null, 2);
  fs.writeFileSync(PROJECT_INDEX_FILE, output, 'utf8');

  console.log(
    `\n✓ Successfully aggregated ${sortedProjects.length} project(s)`,
  );
  console.log(`✓ Index file created: ${PROJECT_INDEX_FILE}`);
  console.log(`  Size: ${Math.round(output.length / 1024)} KB`);
} catch (error) {
  console.error('✗ Aggregation failed:', error.message);
  process.exit(1);
}

/**
 * Sorts projects by current status and dates.
 *
 * Sorting priority:
 * 1. Current experiences come first.
 * 2. Ongoing projects come next.
 * 3. Remaining projects are sorted by start date, newest first.
 * The original array is not modified.
 *
 * @param {import('../types/project.js').ProjectMetadata[]} projects
 *   Validated project metadata. The input array is not modified.
 * @returns {import('../types/project.js').ProjectMetadata[]}
 *   Projects in portfolio display order.
 */
function sortProjects(projects) {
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
