import { Injectable } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto.js';
import { UpdateOrderDto } from './dto/update-order.dto.js';
import { orderRepository } from './repository/order.repository.js';


@Injectable()
export class OrderService {
  constructor(private readonly orderRepository: orderRepository) {}

  create(data: CreateOrderDto) {
    return this.orderRepository.create(data);
  }

  find(id?: string) {
    return this.orderRepository.find(id);
  }
  findOne(id: string) {
    return this.orderRepository.findOne(id);
  }

  update(id: string, data: UpdateOrderDto) {
    return this.orderRepository.update(id, data);
  }

  remove(id: string) {
    return this.orderRepository.remove(id);
  }
}
