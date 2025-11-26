import { eq } from "drizzle-orm";
import { Elysia } from "elysia";

import { db, document, user, validation } from "@beyondpdf/db";

// User routes
const userRoutes = new Elysia({ prefix: "/users" })
  .post(
    "/",
    async ({ body, set }) => {
      // In production, hash password with salt before storing
      const salt = crypto.randomUUID();
      const newUser = await db
        .insert(user)
        .values({
          ...body,
          salt,
        })
        .returning();

      set.status = 201;
      return { user: newUser[0] };
    },
    {
      body: validation.createUser,
    },
  )
  .get("/", async () => {
    const users = await db
      .select({
        id: user.id,
        username: user.username,
        email: user.email,
        createdAt: user.createdAt,
      })
      .from(user);

    return { users };
  })
  .get(
    "/:id",
    async ({ params, set }) => {
      const result = await db
        .select({
          id: user.id,
          username: user.username,
          email: user.email,
          createdAt: user.createdAt,
        })
        .from(user)
        .where(eq(user.id, params.id));

      if (!result[0]) {
        set.status = 404;
        return { error: "User not found" };
      }

      return { user: result[0] };
    },
    {
      params: validation.idParam,
    },
  );

// Document routes
const documentRoutes = new Elysia({ prefix: "/documents" })
  .post(
    "/",
    async ({ body, set }) => {
      // TODO: Get userId from auth context
      const userId = "temp-user-id";

      const newDoc = await db
        .insert(document)
        .values({
          ...body,
          userId,
        })
        .returning();

      set.status = 201;
      return { document: newDoc[0] };
    },
    {
      body: validation.createDocument,
    },
  )
  .get("/", async () => {
    const docs = await db.select().from(document);
    return { documents: docs };
  })
  .get(
    "/:id",
    async ({ params, set }) => {
      const result = await db
        .select()
        .from(document)
        .where(eq(document.id, params.id));

      if (!result[0]) {
        set.status = 404;
        return { error: "Document not found" };
      }

      return { document: result[0] };
    },
    {
      params: validation.idParam,
    },
  )
  .patch(
    "/:id",
    async ({ params, body, set }) => {
      const result = await db
        .update(document)
        .set({
          ...body,
          updatedAt: new Date(),
        })
        .where(eq(document.id, params.id))
        .returning();

      if (!result[0]) {
        set.status = 404;
        return { error: "Document not found" };
      }

      return { document: result[0] };
    },
    {
      params: validation.idParam,
      body: validation.updateDocument,
    },
  )
  .delete(
    "/:id",
    async ({ params, set }) => {
      const result = await db
        .delete(document)
        .where(eq(document.id, params.id))
        .returning();

      if (!result[0]) {
        set.status = 404;
        return { error: "Document not found" };
      }

      set.status = 204;
    },
    {
      params: validation.idParam,
    },
  );

// Main app
const app = new Elysia()
  .get("/", () => "Hello from BeyondPDF API!")
  .get("/health", () => ({ status: "ok", timestamp: new Date().toISOString() }))
  .use(userRoutes)
  .use(documentRoutes);

export type App = typeof app;

export default app;

// Start the server when running directly
if (import.meta.main) {
  app.listen(3000);
  // eslint-disable-next-line no-console
  console.log(
    `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
  );
}
