import dotenv from "dotenv";
import pg from "pg";

const { Pool } = pg;
dotenv.config();

interface DBConfig {
  user: string | undefined;
  host: string | undefined;
  database: string | undefined;
  password: string;
  port: number;
}

const dbConfig: DBConfig = Object.freeze({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: String(process.env.DB_PASSWORD),
  port: Number(process.env.DB_PORT) || 5432
});

const pool = new Pool(dbConfig);

pool
  .query("SELECT NOW()")
  .then(() => console.log("Connected to Docker PostgreSQL successfully!"))
  .catch((err) => console.error("Database connection error:", err.message));

export default pool;
