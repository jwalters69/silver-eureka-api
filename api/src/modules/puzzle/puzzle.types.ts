import type { Static } from "typebox";
import type { PuzzleListQuerySchema, PuzzleSchema, PuzzlesResponseSchema } from "../../schemas/puzzle";

export type Puzzle = Static<typeof PuzzleSchema>;
export type PuzzleListQuery = Static<typeof PuzzleListQuerySchema>;
export type PuzzlesResponse = Static<typeof PuzzlesResponseSchema>;

export interface PuzzleRepository {
  getAllPuzzles(query: PuzzleListQuery): Promise<PuzzlesResponse>;
  getPuzzleByID(id: string): Promise<Puzzle | undefined>;
}
