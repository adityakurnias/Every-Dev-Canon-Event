import {
  index,
  integer,
  pgEnum,
  pgTable,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { tables } from "./todo";
import { users } from "./user";

export const shareRoleEnum = pgEnum("role", ["viewer", "editor"]);

export const shareTodo = pgTable(
  "share_todos",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    todoId: integer().references(() => tables.id, { onDelete: "cascade" }),
    userId: integer().references(() => users.id, { onDelete: "cascade" }),
    role: shareRoleEnum().notNull().default("viewer"),
    created_at: timestamp({ withTimezone: true }).defaultNow().notNull(),
    updated_at: timestamp({ withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("share_todo_user_unique").on(table.todoId, table.userId),
    index("share_todos_todo_idx").on(table.todoId),
    index("share_todos_user_idx").on(table.userId),
  ]
);
