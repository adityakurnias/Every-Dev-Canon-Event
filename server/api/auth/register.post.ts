import { createInsertSchema } from "drizzle-zod";
import { users } from "../../database/schema";
import { db } from "../../database";
import { eq } from "drizzle-orm";
import bcrypt from "bcrypt";
import { z } from "zod";

const insertSchema = createInsertSchema(users, {
  name: z.string().min(1).max(255),
  email: z.email(),
  password: z.string().min(8),
}).pick({ name: true, email: true, password: true });

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    const parsed = insertSchema.parse(body);

    const existingUser = await db.query.users.findFirst({
      where: eq(users.email, parsed.email),
    });

    if (existingUser) {
      throw createError({
        statusCode: 400,
        statusMessage: "User with this email already exists.",
      });
    }

    const hashedPassword = await bcrypt.hash(parsed.password, 10);

    const [user] = await db
      .insert(users)
      .values({
        name: parsed.name,
        email: parsed.email,
        password: hashedPassword,
      })
      .returning({ id: users.id, name: users.name, email: users.email });

    return {
      success: true,
      user: user,
      message: "User created successfully.",
    };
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
