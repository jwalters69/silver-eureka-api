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

export interface Repository {
  getAllPuzzles: () => Promise<Columns[]>;
}

// export const COLS = `puzzle_id, fen, moves, rating, rating_deviation,
//   popularity, nb_plays, themes, game_url, opening_tags`;
// if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set");
const puzzleRepository = (query: any) => ({
  getAllPuzzles: async () => {
    const res = await query("SELECT * FROM puzzles ORDER BY puzzle_id LIMIT 5");
    return res as Columns[];
  }
});

export default puzzleRepository;
