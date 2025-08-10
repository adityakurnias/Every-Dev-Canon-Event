import { createInsertSchema } from "drizzle-zod";
import { users } from "~~/server/database/schema";
import { db } from "~~/server/database";
import { eq } from "drizzle-orm";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import z from "zod";

const insertSchema = createInsertSchema(users, {
  email: z.email(),
  password: z.string().min(8),
}).pick({ email: true, password: true });

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    const parsed = insertSchema.parse(body);

    const user = await db
      .select()
      .from(users)
      .where(eq(users.email, parsed.email))
      .limit(1);
    if (user.length === 0) {
      throw createError({
        statusCode: 400,
        statusMessage: "Email or password is incorrect.",
      });
    }

    const checkPassword = await bcrypt.compare(
      parsed.password,
      user[0].password
    );
    if (!checkPassword) {
      throw createError({
        statusCode: 400,
        statusMessage: "Email or password is incorrect.",
      });
    }

    const token = jwt.sign(
      {
        id: user[0].id,
        email: user[0].email,
        name: user[0].name,
      },
      process.env.JWT_SECRET as string,
      { expiresIn: "7d" }
    );

    return {
      message: "Login successful.",
      token,
      user: {
        id: user[0].id,
        name: user[0].name,
        email: user[0].email,
      },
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
