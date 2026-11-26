import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';

import { readProjects } from './project-reader.js';
import { validateProjects } from './project-validator.js';

/** Minimal valid frontmatter used to exercise project source discovery. */
const projectFrontmatter = `---
id: 'example'
---

# Example`;

test('should identify overview-only folders as experiences', () => {
  const projectsDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'project-reader-'));
  const experienceDirectory = path.join(projectsDirectory, 'example');

  fs.mkdirSync(experienceDirectory);
  fs.writeFileSync(path.join(experienceDirectory, 'overview.md'), projectFrontmatter);

  try {
    assert.deepEqual(readProjects(projectsDirectory), [
      {
        filename: path.join('example', 'overview.md'),
        metadata: { id: 'example' },
        content: '# Example',
        contentLayout: 'overview',
        initiatives: [],
      },
    ]);
  } finally {
    fs.rmSync(projectsDirectory, { recursive: true, force: true });
  }
});

test('should publish the experience shape independently from initiatives', () => {
  const projects = validateProjects(readProjects(path.resolve('projects')));
  const experience = projects.find((project) => project.metadata.id === 'on-watch-us');

  assert.equal(experience?.metadata.contentLayout, 'overview');
  assert.deepEqual(experience?.metadata.initiatives, []);
});
