import type { PuzzleListQuery, PuzzleRepository } from "../puzzle.types";

export const puzzleService = (puzzleRepo: PuzzleRepository) => ({
  getAllPuzzles: async (query: PuzzleListQuery) => {
    const puzzles = await puzzleRepo.getAllPuzzles(query);
    if (!puzzles) throw new Error("No puzzles found");
    return puzzles;
  },
  getPuzzleByID: async (id: string) => {
    const puzzle = await puzzleRepo.getPuzzleByID(id);
    if (!puzzle) {
      throw new Error("No puzzles found");
    }
    return puzzle;
  }
});

export type PuzzleService = ReturnType<typeof puzzleService>;
