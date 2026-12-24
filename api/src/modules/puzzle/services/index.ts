import type { PuzzleRepository } from "../repository";

export const puzzleService = (puzzleRepo: PuzzleRepository) => ({
  getAllPuzzles: {
    path: puzzleRepo.getAllPuzzles.path,
    options: puzzleRepo.getAllPuzzles.options,
    handler: async (query: any) => {
      const puzzles = await puzzleRepo.getAllPuzzles.handler(query);
      if (!puzzles) throw new Error("No puzzles found");
      return puzzles;
    }
  },
  getPuzzleByID: {
    path: puzzleRepo.getPuzzleByID.path,
    options: puzzleRepo.getPuzzleByID.options,
    handler: async (id: string) => {
      const puzzle = await puzzleRepo.getPuzzleByID.handler(id);
      if (puzzle.length === 0) {
        throw new Error("No puzzles found");
      }
      return puzzle[0];
    }
  }
});

export type PuzzleService = ReturnType<typeof puzzleService>;
