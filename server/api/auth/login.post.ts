import { createInsertSchema } from "drizzle-zod";
import { users } from "~~/server/database/schema";
import z from "zod";

const insertSchema = createInsertSchema(users, {
  email: z.email(),
  password: z.string().min(8),
}).pick({ email: true, password: true });

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    const parsed = insertSchema.parse(body);


  } catch (error) {
    if (error instanceof z.ZodError) {
      throw createError({
        statusCode: 400,
        message: error.issues.map((e) => e.message).join(". "),
      });
    }
    throw error;
  }
});
