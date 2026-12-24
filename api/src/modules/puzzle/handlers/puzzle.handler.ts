import type { FastifyInstance } from "fastify";
import type { PuzzleService } from "../services";

export const registerPuzzleHandlers = (
  fastify: FastifyInstance,
  service: PuzzleService
): void => {
  fastify.get(
    service.getAllPuzzles.path,
    service.getAllPuzzles.options,
    async (req, reply) => {
      try {
        const query = req.query;
        const puzzles = await service.getAllPuzzles.handler(query);
        reply.status(200).send(puzzles);
      } catch (error) {
        reply
          .status(500)
          .send(error);
      }
    }
  );
  fastify.get(
    service.getPuzzleByID.path,
    service.getPuzzleByID.options,
    async (req: any, reply) => {
      try {
        const { id } = req.params;
        const puzzle = await service.getPuzzleByID.handler(id);
        reply.status(200).send(puzzle);
      } catch (error) {
        reply
          .status(500)
          .send(error);
      }
    }
  );
};
