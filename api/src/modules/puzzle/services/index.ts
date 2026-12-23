import type { PuzzleRepository } from "../repository";

export const puzzleService = (
  puzzleRepo: PuzzleRepository
) => ({
  getAllPuzzles: async (queryParams: any) => { // fix type for queryParams
    const puzzles = await puzzleRepo.getAllPuzzles(queryParams);
    if (!puzzles) throw new Error("No puzzles found");
    return puzzles;
  }
  // getPuzzleByID: async(id: string) => {
  //   const puzzle = await puzzleRepository(id).getPuzzleByID()
  // }
});

export type PuzzleService = ReturnType<typeof puzzleService>;
