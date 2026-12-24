import type { FastifyInstance } from "fastify";
import { sql } from "../../db/client";
import { registerPuzzleHandlers } from "./handlers/puzzle.handler";
import { puzzleRepository } from "./repository";
import { puzzleService } from "./services/index";

const registerPuzzleModule = (fastify: FastifyInstance): void => {
  // Initialize the repository and service

  registerPuzzleHandlers(
    fastify,
    puzzleService(puzzleRepository(sql))
  );
};

export default registerPuzzleModule;
