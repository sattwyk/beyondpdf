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

const getConnection = () => {
  if (!defaultConnection) {
    defaultConnection = createConnection();
  }
  return defaultConnection;
};

// Create drizzle instance with schema
export const createDb = (config?: DatabaseConfig) => {
  const connection = config ? createConnection(config) : getConnection();
  return drizzle(connection, { schema });
};

// Default database instance
export const db = createDb();

// Export types
export type Database = ReturnType<typeof createDb>;

// Cleanup function for graceful shutdown
export const closeConnection = async () => {
  if (defaultConnection) {
    await defaultConnection.end();
    defaultConnection = null;
  }
};
