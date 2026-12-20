import { Static, Type } from "typebox";

export const FilterSchema = Type.Object({
  theme: Type.Optional(Type.String()),
  minRating: Type.Optional(Type.Integer({ minimum: 0, maximum: 4000 })),
  maxRating: Type.Optional(Type.Integer({ minimum: 0, maximum: 4000 })),
});

export type Filters = Static<typeof FilterSchema>;
