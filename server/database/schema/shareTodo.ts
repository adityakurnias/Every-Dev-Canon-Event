import { integer, pgEnum, pgTable, timestamp } from "drizzle-orm/pg-core";
import { tables } from "./todo";
import { users } from "./user";

export const shareRoleEnum = pgEnum("role", ['viewer', 'editor']);

export const shareTodo = pgTable("share_todos", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  todoId: integer().references(() => tables.id),
  userId: integer().references(() => users.id),
  role: shareRoleEnum().notNull().default('viewer'),
  created_at: timestamp({ withTimezone: true }).defaultNow().notNull(),
});
