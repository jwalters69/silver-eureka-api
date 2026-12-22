import type repository from "../repository";

type PuzzleServiceDependencies = {
  puzzleRepository: ReturnType<typeof repository>;
};

const puzzleService = ({ puzzleRepository }: PuzzleServiceDependencies) => ({
  getAllPuzzles: async () => {
    const puzzles = await puzzleRepository.getAllPuzzles();
    if (!puzzles) throw new Error("No puzzles found");
    return puzzles;
  }
});

export default puzzleService;
