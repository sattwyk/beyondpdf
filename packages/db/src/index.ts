// Database package entry point

// Client exports
export { closeConnection, createDb, db } from "./client";
export type { Database, DatabaseConfig } from "./client";

// Schema exports
export { document, tables, user } from "./schema";
export type { Document, NewDocument, NewUser, Tables, User } from "./schema";

// Model exports for Elysia validation
export {
  documentInsertSchema,
  documentSelectSchema,
  userInsertSchema,
  userSelectSchema,
  validation,
} from "./models";

// Utility exports
export { spread, spreads } from "./utils";
