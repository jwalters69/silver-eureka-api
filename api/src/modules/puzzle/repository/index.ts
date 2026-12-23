import type { Sql } from "postgres";
import type { Filters } from "../../../schemas/filter";
interface Columns {
  puzzle_id: string;
  fen: string;
  moves: string;
  rating: number;
  rating_deviation: number;
  popularity: number;
  nb_plays: number;
  themes: string[];
  game_url: string;
  opening_tags: string[];
  daily_date?: string | null;
  rnd?: number | null;
}

// export const COLS = `puzzle_id, fen, moves, rating, rating_deviation,
//   popularity, nb_plays, themes, game_url, opening_tags`;

export interface Repository {
  getAllPuzzles: (queryParams: any) => Promise<{
    puzzles: Columns[];
    count: number;
    cursor: any;
    next: string | null;
  }>;
}

export type PuzzleRepository = ReturnType<typeof puzzleRepository>;

export const puzzleRepository = (sql: Sql) => {
  const buildWhereClause = (filters: Filters) => {
    const conditions = [sql`true`];
    if (filters.theme) {
      const themeList = Array.isArray(filters.theme)
        ? filters.theme
        : [filters.theme];
      conditions.push(sql`themes @> ${sql.array(themeList, 1009)}`);
    }
    if (filters.minRating !== undefined && !isNaN(Number(filters.minRating))) {
      conditions.push(sql`rating >= ${Number(filters.minRating)}`);
    }
    if (filters.maxRating !== undefined && !isNaN(Number(filters.maxRating))) {
      conditions.push(sql`rating <= ${Number(filters.maxRating)}`);
    }
    return conditions.reduce((a, b) => sql`${a} and ${b}`);
  };

  return {
    getAllPuzzles: async (queryParams: any) => {
      const pageSize = queryParams?.limit ? Number(queryParams.limit) : 20;
      const cursorCondition = queryParams?.after
        ? sql`and puzzle_id > ${queryParams.after}`
        : sql``;
      const puzzles = await sql<Columns[]>`
        select *
        from puzzles
        where ${buildWhereClause(queryParams)} ${cursorCondition}
        order by puzzle_id
        limit ${pageSize}
      `;
      const nextCursor = puzzles.length === pageSize ? puzzles[puzzles.length - 1].puzzle_id : null;
      return {
        puzzles: puzzles,
        count: puzzles.count,
        cursor: queryParams?.after ?? null,
        next: nextCursor
      };
    }

    // getRandomPuzzle: async (filters: Filters = {}) => {
    //   // uses buildWhereClause too — this is the second consumer
    // }
  };
};
