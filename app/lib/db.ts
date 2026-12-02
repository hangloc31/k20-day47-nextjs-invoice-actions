import "server-only";

import { neon } from "@neondatabase/serverless";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("Không tìm thấy DATABASE_URL trong .env.local");
}

export const sql = neon(databaseUrl);
