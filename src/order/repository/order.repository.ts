import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { CreateOrderDto } from '../dto/create-order.dto.js';
import { OrderEntity } from '../entities/order.entity.js';
import { UpdateOrderDto } from '../dto/update-order.dto.js';
import { PrismaService } from '../../prisma/prisma.service.js';

@Injectable()
export class orderRepository {
  constructor(private readonly prisma: PrismaService) {}

  logger = new Logger(orderRepository.name);

  async create(data: CreateOrderDto): Promise<OrderEntity> {
    return await this.prisma.order.create({
      data,
    });
  }

  async find(id?: string): Promise<OrderEntity[]> {
    const orders = await this.prisma.order.findMany({
      where: id ? { id } : undefined,
    });
    if (!orders) {
      throw new NotFoundException('orders not found!');
    }

    this.logger.verbose(`Order: `, orders)

    return orders;
  }

  async findOne(id: string): Promise<OrderEntity> {
    const order = await this.prisma.order.findUnique({
      where: { id },
    });

    if (!order) {
      throw new NotFoundException('order not found!');
    }
    return order;
  }

  async update(id: string, data: UpdateOrderDto) {
    await this.findOne(id);

    return this.prisma.order.update({
      where: { id },
      data,
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.order.delete({
      where: { id },
    });
  }
}
