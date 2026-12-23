import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectDrizzle } from "@nestjs/drizzle";
import { eq } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { test } from "../db/schema.js";
import type { CreateTestDto, TestId } from "./dto/dto.js";

@Injectable()
export class TestService {
  constructor(
    @InjectDrizzle()
    private readonly db: NodePgDatabase,
  ) {}

  async getAll() {
    return this.db.select().from(test);
  }

  async create(input: CreateTestDto) {
    const [created] = await this.db.insert(test).values(input).returning();
    return created;
  }

  async remove(id: TestId) {
    const [deleted] = await this.db.delete(test).where(eq(test.id, id)).returning({ id: test.id });

    if (!deleted) throw new NotFoundException(`Test with id ${id} not found`);
  }
}


