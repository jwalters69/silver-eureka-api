import "dotenv/config";
import type { TypeBoxTypeProvider } from "@fastify/type-provider-typebox";
import Fastify from "fastify";
import registerPuzzleModule from "./modules/puzzle";

const app = Fastify({ logger: true }).withTypeProvider<TypeBoxTypeProvider>();

const startApp = async () => {
  try {
    // modules.puzzle
    registerPuzzleModule(app);
    // modules.user
    // TODO
    // modules.shared
    // TODO

    const address = await app.listen({ port: 3000 });

    app.log.info(`Server listening at ${address}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

startApp();
