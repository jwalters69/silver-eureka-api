import type { FastifyPluginAsync } from "fastify";
import { TypeBoxTypeProvider } from "@fastify/type-provider-typebox";
import { Type } from "typebox";
import { sql } from "../../plugins/helper";
import { HealthSchema } from "../../schemas/health";

export const healthRoutes: FastifyPluginAsync = async (fastify) => {
  const app = fastify.withTypeProvider<TypeBoxTypeProvider>();
  app.route({
    method: "GET",
    url: "/health",
    schema: {
      response: {
        200: HealthSchema,
      },
    },
    handler: async () => {
      await sql`select 1`;
      return { ok: true };
    },
  });
};
