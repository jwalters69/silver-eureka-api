import Fastify from "fastify";
import type { TypeBoxTypeProvider } from "@fastify/type-provider-typebox";
import { puzzlesRoutes } from "./routes/puzzles/index";
import { healthRoutes } from "./routes/health/index";
import { themesRoutes } from "./routes/themes/themes";
import { sql } from "./plugins/helper";

const app = Fastify({ logger: true }).withTypeProvider<TypeBoxTypeProvider>();
await app.register(puzzlesRoutes);
await app.register(healthRoutes);
await app.register(themesRoutes);

await app.listen({ port: 3000, host: "0.0.0.0" });
app.addHook("onClose", async () => {
  await sql.end();
});
