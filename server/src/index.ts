import { createExpressApp } from './app';
import { connectDatabase } from './config/db';
import { assertProductionSecrets, env } from './config/env';
import { seedInitialData } from './services/seedService';

async function bootstrap() {
  assertProductionSecrets();
  await connectDatabase();
  await seedInitialData();

  const app = createExpressApp();
  app.listen(env.apiPort, env.apiHost, () => {
    console.info(
      `[KELVYNT Express API] Listening on http://${env.apiHost}:${env.apiPort} (${env.useInMemoryDb ? 'MongoDB Memory Server' : 'Configured MongoDB'})`
    );
  });
}

bootstrap().catch((err) => {
  console.error('Failed to start Express API server:', err);
  process.exit(1);
});
