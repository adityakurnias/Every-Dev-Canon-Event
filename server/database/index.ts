import { drizzle, NodePgDatabase } from "drizzle-orm/node-postgres";
import * as schema from "~~/server/database/schema";
import pg from "pg";

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const db: NodePgDatabase<typeof schema> = drizzle(pool, { schema });
