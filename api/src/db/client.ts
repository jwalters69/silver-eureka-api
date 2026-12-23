import postgres from "postgres";
const {
  POSTGRES_USER,
  POSTGRES_PASSWORD,
  POSTGRES_DB,
  POSTGRES_PORT
} = process.env;

if (!POSTGRES_USER || !POSTGRES_PASSWORD || !POSTGRES_DB) {
  throw new Error("Missing POSTGRES_* env vars (did the root .env load?)");
}

const dbURL = "postgres://"
  + encodeURIComponent(POSTGRES_USER)
  + ":"
  + encodeURIComponent(POSTGRES_PASSWORD)
  + "@localhost:"
  + POSTGRES_PORT
  + "/"
  + POSTGRES_DB;

export const sql = postgres(
  process.env.DATABASE_URL ?? dbURL
  // { transform: postgres.camel }
);

// import pg from "pg";

// const { Pool } = pg;
// dotenv.config();

// interface DBConfig {
//   user: string | undefined;
//   host: string | undefined;
//   database: string | undefined;
//   password: string;
//   port: number;
// }

// const dbConfig: DBConfig = Object.freeze({
//   user: process.env.DB_USER,
//   host: process.env.DB_HOST,
//   database: process.env.DB_NAME,
//   password: String(process.env.DB_PASSWORD),
//   port: Number(process.env.DB_PORT) || 5432
// });

// const pool = new Pool(dbConfig);

// pool
//   .query("SELECT NOW()")
//   .then(() => console.log("Connected to Docker PostgreSQL successfully!"))
//   .catch((err) => console.error("Database connection error:", err.message));

// export default pool;
