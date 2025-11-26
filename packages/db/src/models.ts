/**
 * Database models for use with Elysia validation
 * Uses drizzle-typebox to convert Drizzle schema to TypeBox
 */

import { createInsertSchema, createSelectSchema } from "drizzle-typebox";
import { t } from "elysia";

import { tables } from "./schema";

// Create insert schemas with refinements
export const userInsertSchema = createInsertSchema(tables.user, {
  email: t.String({ format: "email" }),
  username: t.String({ minLength: 3, maxLength: 50 }),
  password: t.String({ minLength: 8 }),
});

export const documentInsertSchema = createInsertSchema(tables.document, {
  title: t.String({ minLength: 1, maxLength: 255 }),
});

// Create select schemas with refinements
export const userSelectSchema = createSelectSchema(tables.user, {
  email: t.String({ format: "email" }),
});

export const documentSelectSchema = createSelectSchema(tables.document);

// Pre-built common validation schemas for Elysia
export const validation = {
  // User schemas
  createUser: t.Object({
    username: t.String({ minLength: 3, maxLength: 50 }),
    email: t.String({ format: "email" }),
    password: t.String({ minLength: 8 }),
  }),

  loginUser: t.Object({
    email: t.String({ format: "email" }),
    password: t.String({ minLength: 1 }),
  }),

  // Document schemas
  createDocument: t.Object({
    title: t.String({ minLength: 1, maxLength: 255 }),
    description: t.Optional(t.String()),
    filePath: t.String(),
    fileSize: t.Optional(t.String()),
    mimeType: t.Optional(t.String()),
    userId: t.String({ minLength: 1 }),
  }),

  updateDocument: t.Object({
    title: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    description: t.Optional(t.String()),
  }),

  // Common param schemas
  idParam: t.Object({
    id: t.String(),
  }),
} as const;
