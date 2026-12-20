import type { FastifyPluginAsync } from "fastify";
import { TypeBoxTypeProvider } from "@fastify/type-provider-typebox";
import { Type } from "typebox";
import { ThemeRowSchema } from "../../schemas/theme";
import type { ThemeRow } from "../../schemas/theme";
import { sql } from "../../plugins/helper";

export const themesRoutes: FastifyPluginAsync = async (fastify) => {
  const app = fastify.withTypeProvider<TypeBoxTypeProvider>();
  let themesCache: ThemeRow[] | null = null;
  app.route({
    method: "GET",
    url: "/themes",
    schema: {
      response: {
        200: Type.Array(ThemeRowSchema),
      },
    },
    handler: async () => {
      themesCache ??= await sql<ThemeRow[]>`select theme, count(*)::int as count
        from puzzles, unnest(themes) as theme
        group by theme order by theme`;
      return themesCache;
    },
  });
};
