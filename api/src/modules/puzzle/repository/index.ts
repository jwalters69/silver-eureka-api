import type { Sql } from "postgres";
import type { Puzzle, PuzzleListQuery, PuzzleRepository } from "../puzzle.types";
import { sqlWhere } from "./sqlWhere";
// type PuzzlesResponse = Static<typeof PuzzleSchema>;
// export type PuzzleRepository = ReturnType<typeof puzzleRepository>;

export const puzzleRepository = (sql: Sql): PuzzleRepository => {
  // where x = y, where x > y, etc.
  const buildWhereClause = sqlWhere(sql);

  return {
    getAllPuzzles: async (query: PuzzleListQuery) => {
      const pageSize: number = query?.limit ? Number(query.limit) : 20;
      const cursorCondition = query?.after
        ? sql`and puzzle_id > ${query.after}`
        : sql``;
      const puzzles = await sql<Puzzle[]>`
        select *
        from puzzles
        where ${buildWhereClause(query)} ${cursorCondition}
        order by puzzle_id
        limit ${pageSize}
      `;
      const count: number = puzzles.length ?? 0;
      const nextCursor = count === pageSize
        ? puzzles.at(-1)?.puzzleId ?? null
        : null;
      return {
        puzzles: puzzles,
        count: puzzles.length,
        cursor: query?.after ?? null,
        next: nextCursor
      };
    },
    getPuzzleByID: async (id: string) => {
      const [puzzle] = await sql<Puzzle[]>`select * from puzzles where puzzle_id = ${id}`;
      return puzzle;
    }
  };
};
