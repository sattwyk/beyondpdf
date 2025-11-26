import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "./schema";

// Database connection configuration
export interface DatabaseConfig {
  url: string;
  maxConnections?: number;
}

// Get database URL from environment
const getDatabaseUrl = (): string => {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL environment variable is not set");
  }
  return url;
};

// Create postgres connection
const createConnection = (config?: DatabaseConfig) => {
  const url = config?.url ?? getDatabaseUrl();
  return postgres(url, {
    max: config?.maxConnections ?? 10,
  });
};

// Default connection (lazy initialization)
let defaultConnection: ReturnType<typeof postgres> | null = null;
let defaultDb: ReturnType<typeof drizzle<typeof schema>> | null = null;

const getConnection = (config?: DatabaseConfig) => {
  if (config) {
    return createConnection(config);
  }

  if (!defaultConnection) {
    defaultConnection = createConnection();
  }
  return defaultConnection;
};

// Create drizzle instance with schema
export const createDb = (config?: DatabaseConfig) => {
  const connection = getConnection(config);
  return drizzle(connection, { schema });
};

// Lazy default instance accessor
const getDefaultDb = () => {
  if (!defaultDb) {
    defaultDb = createDb();
  }
  return defaultDb;
};

export const db = new Proxy({} as Database, {
  get(_target, prop) {
    const instance = getDefaultDb();
    // @ts-expect-error Proxy access
    return instance[prop];
  },
});

// Export types
export type Database = ReturnType<typeof createDb>;

// Cleanup function for graceful shutdown
export const closeConnection = async () => {
  if (defaultConnection) {
    await defaultConnection.end();
    defaultConnection = null;
  }
  defaultDb = null;
};
