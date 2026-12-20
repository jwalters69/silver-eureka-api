import { Static, Type } from "typebox";

export const ThemeRowSchema = Type.Object({
  theme: Type.String(),
  count: Type.Integer(),
});

export type ThemeRow = Static<typeof ThemeRowSchema>;
