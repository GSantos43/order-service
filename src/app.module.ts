import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { createObserveModule } from '@nestjs/observe';
import { OrderModule } from './order/order.module.js';
import { PrismaService } from './prisma/prisma.service.js';
import { OrderService } from './order/order.service.js';
import { orderRepository } from './order/repository/order.repository.js';
import { ConfigService } from '@nestjs/config';
import { OrderController } from './order/order.controller.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Global()
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY,
      appSecret: process.env.OBSERVE_APP_SECRET,
      serviceId: 'microservice-project',
    }),
    OrderModule,
  ],
  controllers: [AppController, OrderController],
  providers: [
    AppService,
    PrismaService,
    OrderService,
    orderRepository,
    ConfigService,
  ],
  exports: [ConfigService],
})
export class AppModule {}
