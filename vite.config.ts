import { defineConfig } from 'vite';

import { build } from './scripts/build.ts';
import { DIST_DIR, PROJECTS_DIR, ASSETS_DIR, README_PATH, DEV_PORT } from './scripts/constants.ts';

export default defineConfig({
  root: DIST_DIR,
  publicDir: false,

  server: {
    port: DEV_PORT,
    strictPort: true,
    cors: true,
  },

  plugins: [
    {
      name: 'portfolio-api',
      apply: 'serve',

      configureServer(server): void {
        server.watcher.add([PROJECTS_DIR, ASSETS_DIR, README_PATH]);

        /** Pending rebuild timer used to debounce file changes. */
        let timer: ReturnType<typeof setTimeout>;

        server.watcher.on('all', (event, path): void => {
          if (!['add', 'change', 'unlink'].includes(event)) return;

          if (
            !path.startsWith(`${PROJECTS_DIR}/`) &&
            !path.startsWith(`${ASSETS_DIR}/`) &&
            path !== README_PATH
          ) {
            return;
          }

          clearTimeout(timer);

          timer = setTimeout(() => {
            void build(true)
              .then(() => {
                server.ws.send({ type: 'full-reload' });
              })
              .catch((error: unknown): void => {
                server.config.logger.error(error instanceof Error ? error.message : String(error), {
                  timestamp: true,
                });
              });
          }, 150);
        });
      },
    },
  ],
});
