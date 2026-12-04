import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { Transport, type MicroserviceOptions } from '@nestjs/microservices';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const rabbitMQurl = process.env.RABBITMQ_URL as string;

  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.RMQ,
      options: {
        urls: [rabbitMQurl],
        queue: 'order_queue',
        noAck: false,
        queueOptions: {
          durable: true,
        },
      },
    },
  );

  await app.listen()
}
await bootstrap();
