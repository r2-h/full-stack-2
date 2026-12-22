import { boolean, pgTable, uuid, varchar } from "drizzle-orm/pg-core";

export const test = pgTable("test", {
  id: uuid().primaryKey().defaultRandom(),
  text: varchar().notNull(),
  isActive: boolean("is_active").notNull().default(false),
});

export type Test = typeof test.$inferSelect;
export type NewTest = typeof test.$inferInsert;
