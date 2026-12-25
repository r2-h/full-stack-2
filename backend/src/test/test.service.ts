import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectDrizzle } from "@nestjs/drizzle";
import { eq } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { test } from "../db/schema.js";
import type { CreateTestDto, TestId, TestResponseDto, UpdateTestDto } from "./dto/dto.js";

@Injectable()
export class TestService {
  constructor(
    @InjectDrizzle()
    private readonly db: NodePgDatabase,
  ) {}

  async getAll(): Promise<TestResponseDto[]> {
    return this.db.select().from(test);
  }

  async create(input: CreateTestDto): Promise<TestResponseDto> {
    const [created] = await this.db.insert(test).values(input).returning();
    return created;
  }

  async update(id: TestId, input: UpdateTestDto): Promise<TestResponseDto> {
    if (Object.keys(input).length === 0)
      throw new BadRequestException("At least one field must be provided");

    const [updated] = await this.db.update(test).set(input).where(eq(test.id, id)).returning();

    if (!updated) throw new NotFoundException(`Test with id ${id} not found`);

    return updated;
  }

  async remove(id: TestId) {
    const [deleted] = await this.db.delete(test).where(eq(test.id, id)).returning({ id: test.id });

    if (!deleted) throw new NotFoundException(`Test with id ${id} not found`);
  }
}
