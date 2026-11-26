/** Canonical origin embedded in published project content. */
const PUBLISHED_API_URL = 'https://miguelbogota.github.io/miguelbogotadev-api';

/**
 * Rewrites canonical API URLs for the local development server.
 *
 * @param {string} content - Published JSON or Markdown content.
 * @param {string} localApiUrl - Local API origin used by the current server.
 * @returns {string} Content pointing at locally served assets and documents.
 */
export function rewritePublishedUrls(content, localApiUrl) {
  return content.replaceAll(PUBLISHED_API_URL, localApiUrl);
}
