import { Static } from "@fastify/type-provider-typebox";
import type { Sql } from "postgres";
import { ErrorSchema } from "../../../schemas/error";
import { PuzzleListQuerySchema, PuzzleSchema, PuzzlesResponseSchema } from "../../../schemas/puzzle";
import { sqlWhere } from "./sqlWhere";

type PuzzlesResponse = Static<typeof PuzzleSchema>;
export type PuzzleRepository = ReturnType<typeof puzzleRepository>;

export const puzzleRepository = (sql: Sql) => {
  // where x = y, where x > y, etc.
  const buildWhereClause = sqlWhere(sql);

  return {
    getAllPuzzles: {
      path: "/api/puzzles",
      options: {
        schema: {
          querystring: PuzzleListQuerySchema,
          properties: PuzzleSchema,
          response: {
            200: PuzzlesResponseSchema,
            500: ErrorSchema
          }
        }
      },
      handler: async (query: any) => {
        const pageSize: number = query?.limit ? Number(query.limit) : 20;
        const cursorCondition = query?.after
          ? sql`and puzzle_id > ${query.after}`
          : sql``;
        const puzzles: PuzzlesResponse[] = await sql`
        select *
        from puzzles
        where ${buildWhereClause(query)} ${cursorCondition}
        order by puzzle_id
        limit ${pageSize}
      `;
        const count: number = puzzles.length ?? 0;
        const nextCursor = count === pageSize
          ? puzzles.at(-1)?.puzzleId
          : "";
        // TODO: Delete console.log
        // console.log(puzzles.at(-1));
        return {
          puzzles: puzzles,
          count: puzzles.length,
          cursor: query?.after ?? null,
          next: nextCursor
        };
      }
    },
    getPuzzleByID: {
      path: "/api/puzzles/:id",
      options: {
        schema: {
          querystring: PuzzleListQuerySchema,
          properties: PuzzleSchema
        }
      },
      handler: async (id: string) => {
        const puzzle = await sql`select * from puzzles where puzzle_id = ${id}`;
        return puzzle;
      }
    }
  };
};
