import { defineConfig, server } from 'e2e';
import { web } from '@e2e-dev/web';

export default defineConfig({
  services: {
    app: server({ executable: 'node', args: ['server.mjs'], env: ({ port }) => ({ PORT: String(port) }) }),
  },
  targets: [{ engine: web({ app: { service: 'app' } }) }],
});
