import { boolean, integer, pgTable, varchar } from "drizzle-orm/pg-core";

export const test = pgTable("test", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  text: varchar().notNull(),
  isActive: boolean("is_active").notNull().default(false),
});

export type Test = typeof test.$inferSelect;
export type NewTest = typeof test.$inferInsert;
