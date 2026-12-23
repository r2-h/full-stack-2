import { Body, Controller, Delete, Get, Param, Post } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";

import { ApiErrorResponse, ApiSuccessResponse } from "../decorators/api-response.decorator.js";
import {
  createTestSchema,
  responseTestSchema,
  responseTestsSchema,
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

  @Get()
  @ApiSuccessResponse("getAll", 200, responseTestsSchema)
  @ApiErrorResponse(400)
  getAll(): Promise<TestResponseDto[]> {
    return this.testService.getAll();
  }

  @Post()
  @ApiSuccessResponse("createTest", 201, responseTestSchema)
  @ApiErrorResponse(400)
  create(
    @Body({ schema: createTestSchema }) createTestDto: CreateTestDto,
  ): Promise<TestResponseDto> {
    return this.testService.create(createTestDto);
  }

  @Delete(":id")
  @ApiSuccessResponse("removeTest", 204)
  @ApiErrorResponse(400, 404)
  async remove(@Param("id", { schema: testIdSchema }) id: TestId): Promise<void> {
    await this.testService.remove(id);
  }
}
