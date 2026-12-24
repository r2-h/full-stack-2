import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { DrizzleModule } from "@nestjs/drizzle";
import { drizzle } from "drizzle-orm/node-postgres";
import { AppController } from "./app.controller.js";
import { AppService } from "./app.service.js";
import { type Env, validateEnv } from "./config/env.validation.js";
import { TestModule } from "./test/test.module.js";

@Module({
  imports: [
    // The single .env lives in the repo root; in production the file is absent and env vars come from compose
    ConfigModule.forRoot({ isGlobal: true, envFilePath: "../.env", validate: validateEnv }),
    DrizzleModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService<Env, true>) => ({
        drizzle,
        connection: config.getOrThrow("DATABASE_URL", { infer: true }),
      }),
    }),
    TestModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
