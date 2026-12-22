import "dotenv/config";
import { Pool } from "pg";

const connectionString =
  process.env.DATABASE_URL || process.env.DATABASE_URL_POOLED;

if (!connectionString) {
  throw new Error("Database URL is missing");
}

export const pool = new Pool({
  connectionString,
});

export const connectDatabase = async () => {
  const result = await pool.query("SELECT NOW()");
  console.log("Database connected:", result.rows[0]);
};