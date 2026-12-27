import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Using the global pipes for data validation for the entire application
  // This will check all the DTO's that are avaliable in the application and validates them accordingly
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, skipMissingProperties: false }))

  await app.listen(process.env.PORT ?? 3000);
}

void bootstrap();
