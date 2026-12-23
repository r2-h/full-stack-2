import { Body, Controller, Delete, Param, Post } from "@nestjs/common";
import { ApiCreatedResponse, ApiOperation, ApiTags } from "@nestjs/swagger";

import { ApiErrorResponses } from "../common/error-response.dto.js";
import {
  createTestSchema,
  responseTestSchema,
  testIdSchema,
  type CreateTestDto,
  type TestId,
  type TestResponseDto,
} from "./dto/dto.js";
import { TestService } from "./test.service.js";

@ApiTags("test")
@Controller("test")
export class TestController {
  constructor(private readonly testService: TestService) {}

  @Post()
  @ApiOperation({ operationId: "createTest" })
  @ApiCreatedResponse({ description: "Тест создан", standardSchema: responseTestSchema })
  @ApiErrorResponses(400)
  create(
    @Body({ schema: createTestSchema }) createTestDto: CreateTestDto,
  ): Promise<TestResponseDto> {
    return this.testService.create(createTestDto);
  }

  @Delete(":id")
  @ApiOperation({ operationId: "removeTest" })
  @ApiErrorResponses(400, 404)
  async remove(@Param("id", { schema: testIdSchema }) id: TestId): Promise<void> {
    await this.testService.remove(id);
  }
}
