import type { TypeBoxTypeProvider } from "@fastify/type-provider-typebox";
import type { FastifyInstance } from "fastify";
import { ErrorSchema } from "../../../schemas/error";
import {
  PuzzleListQuerySchema,
  PuzzleParamsSchema,
  PuzzleSchema,
  PuzzlesResponseSchema
} from "../../../schemas/puzzle";
import type { PuzzleService } from "../services";

export const registerPuzzleHandlers = (
  fastify: FastifyInstance,
  service: PuzzleService
): void => {
  const app = fastify.withTypeProvider<TypeBoxTypeProvider>();
  app.get(
    "/api/puzzles",
    {
      schema: {
        querystring: PuzzleListQuerySchema,
        properties: PuzzleSchema,
        response: {
          200: PuzzlesResponseSchema,
          500: ErrorSchema
        }
      }
    },
    async (req, reply) => {
      try {
        const query = req.query;
        const puzzles = await service.getAllPuzzles(query);
        reply.status(200).send(puzzles);
      } catch (error: unknown) {
        req.log.error({ err: error }, "Failed to fetch puzzles");
        const message = error instanceof Error
          ? error.message
          : "An unexpected error occurred";
        reply
          .status(500)
          .send({ error: message });
      }
    }
  );
  app.get(
    "/api/puzzles/:id",
    {
      schema: {
        params: PuzzleParamsSchema,
        response: { 200: PuzzleSchema, 404: ErrorSchema }
      }
    },
    async (req: any, reply) => {
      try {
        const { id } = req.params;
        const puzzle = await service.getPuzzleByID(id);
        reply.status(200).send(puzzle);
      } catch (error) {
        const message = error instanceof Error ? error.message : "Puzzle not found";
        reply
          .status(404)
          .send({ error: message });
      }
    }
  );
};
