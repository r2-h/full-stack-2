import { applyDecorators } from "@nestjs/common";
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiUnauthorizedResponse,
  StandardSchemaObject,
  ApiNoContentResponse,
} from "@nestjs/swagger";
import { z } from "zod";

const statusCodeSchema = z.union([
  z.literal(400),
  z.literal(401),
  z.literal(403),
  z.literal(404),
  z.literal(500),
]);
type StatusCode = z.infer<typeof statusCodeSchema>;

const errorResponseSchema = (status: StatusCode) =>
  z
    .object({
      statusCode: z.literal(status),
      error: z.string(),
      message: z.union([z.string(), z.array(z.string())]),
    })
    .meta({ id: `ErrorResponse${status}` });
type ErrorResponseDto = z.infer<ReturnType<typeof errorResponseSchema>>;

export function ApiErrorResponse(...statuses: StatusCode[]) {
  return applyDecorators(
    ...statuses.map((status) => {
      switch (status) {
        case 400:
          return ApiBadRequestResponse({
            description: "Некорректный запрос",
            standardSchema: errorResponseSchema(400),
          });
        case 401:
          return ApiUnauthorizedResponse({
            description: "Неавторизованный запрос",
            standardSchema: errorResponseSchema(401),
          });
        case 403:
          return ApiForbiddenResponse({
            description: "Запрещенный запрос",
            standardSchema: errorResponseSchema(403),
          });
        case 404:
          return ApiNotFoundResponse({
            description: "Ресурс не найден",
            standardSchema: errorResponseSchema(404),
          });
        default:
          throw new Error(`Unsupported status code: ${status}`);
      }
    }),
  );
}

export function ApiSuccessResponse(
  operationId: string,
  status: 200 | 201 | 204,
  schema?: StandardSchemaObject,
) {
  const response = (() => {
    switch (status) {
      case 200:
        return ApiOkResponse({ standardSchema: schema });
      case 201:
        return ApiCreatedResponse({ standardSchema: schema });
      case 204:
        return ApiNoContentResponse();
      default:
        throw new Error(`Unsupported status code: ${status}`);
    }
  })();

  return applyDecorators(ApiOperation({ operationId }), response);
}
