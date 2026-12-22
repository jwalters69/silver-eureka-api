import pool from "./pool";

export const query = async (sql: string, params?: unknown[]) =>
  pool
    .query(
      sql,
      params,
    )
    .then((
      res: { rows: unknown[] },
    ) => res.rows)
    .catch((
      err: Error,
    ) => {
      console.error(
        "Database query error:",
        err.stack,
      );
      throw err;
    });
