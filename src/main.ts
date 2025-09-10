import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
import 'dotenv/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const PORT = process.env.PORT
  const ADDRESS = process.env.ADDRESS
  const URL_HOST = process.env.URL_HOST
  app.enableCors({
    origin: '*',
    methods: 'GET, HEAD, PUT, PATCH, POST, DELETE',
    preflightContinue: false,
    optionsSuccessStatus: 204,
    credentials: true,
  })
  await app.listen(PORT, ADDRESS, async () => Logger.log(`Server running on \x1b[31m[http://${URL_HOST}:${PORT}]`))
}
bootstrap();
