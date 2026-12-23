import type { FastifyInstance } from "fastify";
import { sql } from "../../db/client";
import { registerPuzzleHandlers } from "./handlers/puzzle.handler";
import { puzzleRepository } from "./repository";
import { puzzleService } from "./services/index";

const registerPuzzleModule = (fastify: FastifyInstance): void => {
  // Initialize the repository and service
  const puzzleRepo = puzzleRepository(sql);
  const puzzleSrvc = puzzleService(
    puzzleRepo
  );

  registerPuzzleHandlers(
    fastify,
    puzzleSrvc
  );
};

export default registerPuzzleModule;
