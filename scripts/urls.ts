/**
 * Resolves relative asset URLs against the API base URL.
 *
 * @param value - Relative asset path or external URL.
 * @param baseUrl - API base URL.
 * @returns The resolved URL or the original value.
 * @throws {TypeError} If the base URL is invalid.
 */
export function rewriteUrl(value: string, baseUrl: string): string {
  return value.replace(/^(?:\.\/|\/)?assets\//, new URL('assets/', baseUrl).href);
}

/**
 * Resolves relative asset references within Markdown content.
 *
 * @param content - Original Markdown content.
 * @param baseUrl - API base URL.
 * @returns Markdown content with absolute asset URLs.
 * @throws {TypeError} If the base URL is invalid.
 */
export function rewriteMarkdownUrls(content: string, baseUrl: string): string {
  return content.replace(
    /(\]\(\s*<?)(?:\.\/|\/)?assets\//g,
    `$1${new URL('assets/', baseUrl).href}`,
  );
}
