import mongoose from 'mongoose';
import { env } from './env';

interface GlobalDbCache {
  memoryServer: { stop: () => Promise<boolean | void>; getUri: () => string } | null;
  connectPromise: Promise<typeof mongoose> | null;
  seedPromise: Promise<void> | null;
}

const globalForDb = globalThis as typeof globalThis & { __kelvyntDbCache?: GlobalDbCache };
const dbCache: GlobalDbCache =
  globalForDb.__kelvyntDbCache ??
  (globalForDb.__kelvyntDbCache = {
    memoryServer: null,
    connectPromise: null,
    seedPromise: null,
  });

export async function connectDatabase(explicitUri?: string): Promise<typeof mongoose> {
  if (mongoose.connection.readyState === 1) {
    return mongoose;
  }

  if (dbCache.connectPromise) {
    return dbCache.connectPromise;
  }

  dbCache.connectPromise = (async () => {
    let uri = explicitUri || process.env.MONGODB_URI || env.mongodbUri;

    if (!explicitUri && (process.env.USE_IN_MEMORY_DB === 'true' || env.useInMemoryDb)) {
      const moduleName = 'mongodb-memory-server';
      const { MongoMemoryServer } = (await import(
        /* webpackIgnore: true */ moduleName
      )) as typeof import('mongodb-memory-server');
      const created = await MongoMemoryServer.create({
        instance: { dbName: 'kelvynt_corporate' },
      });
      dbCache.memoryServer = created;
      uri = created.getUri();
    }

    mongoose.set('strictQuery', true);
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    return mongoose;
  })();

  try {
    return await dbCache.connectPromise;
  } catch (err) {
    dbCache.connectPromise = null;
    throw err;
  }
}

export async function ensureDatabaseConnectedAndSeeded(): Promise<typeof mongoose> {
  const conn = await connectDatabase();
  if (!dbCache.seedPromise) {
    const { seedInitialData } = await import('../services/seedService');
    dbCache.seedPromise = seedInitialData().catch((err) => {
      dbCache.seedPromise = null;
      throw err;
    });
  }
  await dbCache.seedPromise;
  return conn;
}

export async function disconnectDatabase(): Promise<void> {
  dbCache.connectPromise = null;
  dbCache.seedPromise = null;
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
  if (dbCache.memoryServer) {
    await dbCache.memoryServer.stop();
    dbCache.memoryServer = null;
  }
}
