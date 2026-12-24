import { Logger, StandardSchemaValidationPipe } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module.js";
import { type Env } from "./config/env.validation.js";
import { setupSwagger } from "./config/swagger.config.js";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService<Env, true>);

  const port = config.getOrThrow("PORT", { infer: true });
  const CORS = config.getOrThrow("CORS", { infer: true });

  app.enableCors({ origin: [CORS] });


  app.setGlobalPrefix("api");

  app.useGlobalPipes(new StandardSchemaValidationPipe());
  setupSwagger(app);

  await app.listen(port);

  const logger = new Logger("Bootstrap");
  logger.log(`Backend is running on http://localhost:${port}/api`);
  logger.log(`swagger is running on http://localhost:${port}/api/docs`);
}
await bootstrap();
