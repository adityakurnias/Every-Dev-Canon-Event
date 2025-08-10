import {
  boolean,
  index,
  integer,
  pgTable,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";
import { users } from "./user";

export const tables = pgTable(
  "todos",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    owner_id: integer()
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    title: varchar({ length: 300 }).notNull(),
    description: text(),
    completed: boolean().default(false),
    dueDate: timestamp({ withTimezone: true }),
    createdAt: timestamp({ withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp({ withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("todos_owner_idx").on(table.owner_id)]
);
