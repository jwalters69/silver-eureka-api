import type { FastifyInstance } from "fastify";
import type { PuzzleService } from "../services";

export const registerPuzzleHandlers = (
  fastify: FastifyInstance,
  service: PuzzleService
): void => {
  fastify.get(
    "/api/puzzles",
    async (req, reply) => {
      try {
        const queryParams = req.query;
        const puzzles = await service.getAllPuzzles(queryParams);
        reply.status(200).send(puzzles);
      } catch (error) {
        reply
          .status(500)
          .send(error);
      }
    }
  );
};
