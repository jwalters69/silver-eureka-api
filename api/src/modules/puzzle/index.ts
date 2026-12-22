import type { FastifyInstance } from "fastify";
import { query } from "../../db/dbOperation";
import { registerPuzzleHandlers } from "./handlers/puzzle.handler";
import repository from "./repository/index";
import puzzleService from "./services/index";

const registerPuzzleModule = (fastify: FastifyInstance): void => {
  // Initialize the repository and service
  const puzzleRepository = repository(query);
  const puzzleSrvc = puzzleService({
    puzzleRepository
  });

  registerPuzzleHandlers(
    fastify,
    puzzleSrvc
  );
};

export default registerPuzzleModule;
