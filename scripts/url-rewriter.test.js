import assert from 'node:assert/strict';
import test from 'node:test';

import { rewritePublishedUrls } from './url-rewriter.js';

test('should rewrite published image URLs for the local content server', () => {
  const markdown =
    '![Dashboard](https://miguelbogota.github.io/miguelbogotadev-api/assets/project-images/mercadolibre/summary-01.png)';

  assert.equal(
    rewritePublishedUrls(markdown, 'http://127.0.0.1:4173'),
    '![Dashboard](http://127.0.0.1:4173/assets/project-images/mercadolibre/summary-01.png)',
  );
});
