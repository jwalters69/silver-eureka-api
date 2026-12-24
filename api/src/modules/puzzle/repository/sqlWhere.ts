import type { Sql } from "postgres";
import type { Filters } from "../../../schemas/filter";

export const sqlWhere = (sql: Sql) => (filters: Filters) => {
  const conditions = [];
  if (filters.theme) {
    const themeList = Array.isArray(filters.theme)
      ? filters.theme
      : [filters.theme];
    conditions.push(sql`themes @> ${sql.array(themeList, 1009)}`);
  }

  if (
    filters.minRating !== undefined
    && !Number.isNaN(Number(filters.minRating))
  ) {
    conditions.push(sql`rating >= ${Number(filters.minRating)}`);
  }
  if (
    filters.maxRating !== undefined
    && !Number.isNaN(Number(filters.maxRating))
  ) {
    conditions.push(sql`rating <= ${Number(filters.maxRating)}`);
  }

  return conditions.reduce(
    (a, b) => sql`${a} and ${b}`,
    sql`true`
  );
};
