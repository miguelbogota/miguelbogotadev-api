import { readFile } from 'node:fs/promises';
import { relative } from 'node:path';
import matter from '@11ty/gray-matter';

import { ROOT_DIR } from './constants.ts';
import { rewriteUrl, rewriteMarkdownUrls } from './urls.ts';

/**
 * Reads a Markdown file and resolves its internal asset URLs.
 *
 * @param filePath - Path to the Markdown file.
 * @param baseUrl - API base URL.
 * @returns The extracted front matter and Markdown content.
 * @throws {Error} If the file cannot be read or parsed.
 */
export async function readMarkdown(
  filePath: string,
  baseUrl: string,
): Promise<Record<string, unknown> & { content: string }> {
  try {
    const source = await readFile(filePath, 'utf-8');
    const { data, content } = matter(source);

    for (const key of ['thumbnail', 'artwork']) {
      const media = data[key];

      if (media && typeof media.src === 'string') {
        media.src = rewriteUrl(media.src, baseUrl);
      }
    }

    if (Array.isArray(data.links)) {
      for (const link of data.links) {
        if (link && typeof link.url === 'string') {
          link.url = rewriteUrl(link.url, baseUrl);
        }
      }
    }

    return {
      ...data,
      content: rewriteMarkdownUrls(content.trim(), baseUrl),
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);

    throw new Error(`Failed to read ${relative(ROOT_DIR, filePath)}\n\n${message}`, {
      cause: error,
    });
  }
}
