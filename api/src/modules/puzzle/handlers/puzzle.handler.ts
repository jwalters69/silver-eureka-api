import type { FastifyInstance } from "fastify";
import type puzzleService from "../services";

export const registerPuzzleHandlers = (
  fastify: FastifyInstance,
  service: ReturnType<typeof puzzleService>
): void => {
  fastify.get(
    "/api/puzzles",
    async (req, reply) => {
      try {
        const puzzles = await service.getAllPuzzles();
        reply.status(200).send(puzzles);
      } catch (error) {
        reply
          .status(500)
          .send(error);
      }
    }
  );
};

// app.route({
//   method: "GET",
//   url: "/puzzles",
//   schema: {
//     querystring: PuzzleListQuerySchema,
//     response: {
//       200: Type.Object({
//         puzzles: Type.Array(PuzzleSchema),
//         next: Type.Union([Type.String(), Type.Null()]),
//       }),
//     },
//   },
//   handler: async (req) => {
//     const q = req.query;
//     const limit = q.limit ?? 20;
//     const cursor = q.after ? sql`and puzzle_id > ${q.after}` : sql``;
//     const rows = await sql<Puzzle[]>`select ${COLS} from puzzles
//       where ${where(q)} ${cursor}
//       order by puzzle_id limit ${limit}`;
//     const next =
//       rows.length === limit ? rows[rows.length - 1].puzzleId : null;
//     return { puzzles: rows, next };
//   },
// });
// // Random puzzle endpoint
// app.route({
//   method: "GET",
//   url: "/puzzles/random",
//   schema: {
//     querystring: FilterSchema,
//     response: {
//       200: PuzzleSchema,
//       404: ErrorSchema,
//     },
//   },
//   handler: async (req, reply) => {
//     const q = req.query;
//     const w = where(q);
//     const r = Math.random();
//     let rows = await sql<Puzzle[]>`select ${COLS} from puzzles
//       where ${w} and rnd >= ${r} order by rnd limit 1`;
//     if (rows.length === 0) {
//       rows = await sql<Puzzle[]>`select ${COLS} from puzzles
//         where ${w} and rnd < ${r} order by rnd desc limit 1`;
//     }
//     if (rows.length === 0) {
//       return reply.code(404).send({ error: "No puzzle matches" });
//     }
//     return rows[0];
//   },
// });
// // Puzzle by ID endpoint
// app.route({
//   method: "GET",
//   url: "/puzzles/:id",
//   schema: {
//     params: PuzzleParamsSchema,
//     response: {
//       200: PuzzleSchema,
//       404: ErrorSchema,
//     },
//   },
//   handler: async (req, reply) => {
//     const { id } = req.params;
//     const rows = await sql<
//       Puzzle[]
//     >`select ${COLS} from puzzles where puzzle_id = ${id}`;
//     if (rows.length === 0)
//       return reply.code(404).send({ error: "Not found" });
//     return rows[0];
// },
//  });
