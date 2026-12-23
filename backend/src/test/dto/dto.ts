import { createInsertSchema, createSelectSchema, createUpdateSchema } from "drizzle-orm/zod";
import { z } from "zod";
import { test } from "../../db/schema.js";

const textSchema = (schema: z.ZodString) =>
  schema
    .trim()
    .min(2, "Текст не может быть короче 2 символов")
    .max(4, "Текст не должен превышать 4 символа");

export const responseTestSchema = createSelectSchema(test, { text: textSchema }).meta({
  id: "TestResponse",
});
export const responseTestsSchema = z.array(responseTestSchema);
export type TestResponseDto = z.infer<typeof responseTestSchema>;

export const createTestSchema = createInsertSchema(test, { text: textSchema })
  .strict()
  .meta({ id: "CreateTest" });
export type CreateTestDto = z.infer<typeof createTestSchema>;

export const updateTestSchema = createUpdateSchema(test, { text: textSchema })
  .strict()
  .meta({ id: "UpdateTest" });
export type UpdateTestDto = z.infer<typeof updateTestSchema>;

export const testIdSchema = responseTestSchema.shape.id.meta({ id: "TestId" });
export type TestId = z.infer<typeof testIdSchema>;
