import type { Repository } from "../repository";

type PuzzleServiceDependencies = {
  puzzleRepository: Partial<Repository>;
};
// TODO fix puzzleRepository type
const puzzleService = (puzzleRepository: any) => ({
  getAllPuzzles: async () => {
    const puzzles = await puzzleRepository.getAllPuzzles();
    if (!puzzles) throw new Error("No puzzles found");
    return puzzles;
  }
});

export default puzzleService;
