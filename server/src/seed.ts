import { connectDatabase, disconnectDatabase } from './config/db';
import { seedInitialData } from './services/seedService';

async function runSeed() {
  try {
    await connectDatabase();
    await seedInitialData();
    console.info('Corporate database seeded successfully.');
  } finally {
    await disconnectDatabase();
  }
}

runSeed().catch((err) => {
  console.error('Database seed failed:', err);
  process.exit(1);
});
