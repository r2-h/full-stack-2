import type { INestApplication } from "@nestjs/common";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";

export function setupSwagger(app: INestApplication): void {
  if (process.env.NODE_ENV === "production") return;

  const config = new DocumentBuilder()
    .setTitle("Full-stack API")
    .setDescription("API для фронтенда")
    .setVersion("1.0")
    .build();

  SwaggerModule.setup("api/docs", app, () => SwaggerModule.createDocument(app, config));
}
