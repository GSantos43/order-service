import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });

  app.enableCors({
    origin: true,
    methods: 'GET, POST, PATCH, PUT ,DELETE',
    credentials: true,
  })

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      forbidNonWhitelisted: true,
      stopAtFirstError: true,
      whitelist: true
    })
  )

  await app.listen(process.env.PORT ?? 3000);
  const url = await app.getUrl();

  console.log(`\n Servidor rodando em `, url)
}
await bootstrap();
