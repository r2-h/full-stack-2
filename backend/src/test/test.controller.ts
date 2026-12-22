import { Body, Controller, Delete, HttpCode, HttpStatus, Param, Post } from "@nestjs/common";
import { createTestSchema, testIdSchema, type CreateTestDto, type TestId } from "./dto/dto.js";
import { TestService } from "./test.service.js";

@Controller("test")
export class TestController {
  constructor(private readonly testService: TestService) {}

  @Post()
  create(@Body({ schema: createTestSchema }) createTestDto: CreateTestDto) {
    return this.testService.create(createTestDto);
  }

  @Delete(":id")
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param("id", { schema: testIdSchema }) id: TestId): Promise<void> {
    await this.testService.remove(id);
  }
}
