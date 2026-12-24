import { Static, Type } from "typebox";
import { FilterSchema } from "./filter";

export const PuzzleSchema = Type.Object({
  puzzleId: Type.String(),
  fen: Type.String(),
  moves: Type.Array(Type.String()),
  rating: Type.Number(),
  ratingDeviation: Type.Number(),
  popularity: Type.Number(),
  nbPlays: Type.Number(),
  themes: Type.Array(Type.String()),
  gameUrl: Type.String(),
  openingTags: Type.Array(Type.String())
});

export const PuzzleParamsSchema = Type.Object({
  id: Type.String()
});

export const PuzzleListQuerySchema = Type.Object({
  ...FilterSchema.properties,
  limit: Type.Optional(Type.Integer({ minimum: 1, maximum: 100, default: 20 })),
  after: Type.Optional(Type.String())
});

export const PuzzlesResponseSchema = Type.Object({
  puzzles: Type.Array(PuzzleSchema),
  count: Type.Integer(),
  cursor: Type.Union([Type.String(), Type.Null()]),
  next: Type.Union([Type.String(), Type.Null()])
});

export type Puzzle = Static<typeof PuzzleSchema>;
