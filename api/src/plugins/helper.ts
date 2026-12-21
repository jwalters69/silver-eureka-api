import postgres from "postgres";
import type { Filters } from "../schemas/filter";
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set");
export const sql = postgres(process.env.DATABASE_URL!, {
  transform: postgres.camel,
});
export const COLS = sql`puzzle_id, fen, moves, rating, rating_deviation,
  popularity, nb_plays, themes, game_url, opening_tags`;

export function where(q: Filters) {
  const conds = [sql`true`];
  if (q.theme) conds.push(sql`themes @> ${sql.array([q.theme], 1009)}`);
  if (q.minRating !== undefined) conds.push(sql`rating >= ${q.minRating}`);
  if (q.maxRating !== undefined) conds.push(sql`rating <= ${q.maxRating}`);
  return conds.reduce((a, b) => sql`${a} and ${b}`);
}
