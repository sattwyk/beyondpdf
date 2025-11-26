/**
 * Drizzle-Typebox utility functions
 * @see https://elysiajs.com/integrations/drizzle.html#utility
 */

import type { Table } from "drizzle-orm";
import { createInsertSchema, createSelectSchema } from "drizzle-typebox";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnySchema = { properties: Record<string, any> };

/**
 * Spread a Drizzle schema or TypeBox object into a plain object of properties
 */
export const spread = (
  schema: Table | AnySchema,
  mode?: "select" | "insert",
): Record<string, unknown> => {
  const newSchema: Record<string, unknown> = {};
  let table: AnySchema;

  if ("properties" in schema) {
    // Already a TypeBox schema
    table = schema;
  } else if (mode === "insert") {
    table = createInsertSchema(schema) as AnySchema;
  } else if (mode === "select") {
    table = createSelectSchema(schema) as AnySchema;
  } else {
    throw new Error("Mode is required for Drizzle tables");
  }

  for (const key of Object.keys(table.properties)) {
    newSchema[key] = table.properties[key];
  }

  return newSchema;
};

/**
 * Spread multiple Drizzle Tables into plain objects
 */
export const spreads = (
  models: Record<string, Table | AnySchema>,
  mode?: "select" | "insert",
): Record<string, Record<string, unknown>> => {
  const newSchema: Record<string, Record<string, unknown>> = {};

  for (const key of Object.keys(models)) {
    newSchema[key] = spread(models[key]!, mode);
  }

  return newSchema;
};
