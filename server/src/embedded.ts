import http from 'http';
import type { AddressInfo } from 'net';
import { createExpressApp } from './app';

interface EmbeddedServerCache {
  baseUrlPromise: Promise<string> | null;
  server: http.Server | null;
}

const globalForEmbedded = globalThis as typeof globalThis & {
  __kelvyntEmbeddedServer?: EmbeddedServerCache;
};

const embeddedCache: EmbeddedServerCache =
  globalForEmbedded.__kelvyntEmbeddedServer ??
  (globalForEmbedded.__kelvyntEmbeddedServer = {
    baseUrlPromise: null,
    server: null,
  });

/**
 * Lazily starts an in-process loopback Express listener so Next.js serverless
 * functions (e.g., on Netlify) can handle `/api/v1/*` without a separate server.
 */
export async function getEmbeddedExpressUrl(): Promise<string> {
  if (embeddedCache.baseUrlPromise) {
    return embeddedCache.baseUrlPromise;
  }

  embeddedCache.baseUrlPromise = new Promise<string>((resolve, reject) => {
    const app = createExpressApp();
    const server = http.createServer(app);
    server.on('error', (err) => {
      embeddedCache.baseUrlPromise = null;
      embeddedCache.server = null;
      reject(err);
    });
    server.listen(0, '127.0.0.1', () => {
      server.unref();
      const addr = server.address() as AddressInfo | null;
      if (!addr) {
        embeddedCache.baseUrlPromise = null;
        reject(new Error('Failed to bind embedded Express server port.'));
        return;
      }
      embeddedCache.server = server;
      resolve(`http://127.0.0.1:${addr.port}`);
    });
  });

  return embeddedCache.baseUrlPromise;
}
