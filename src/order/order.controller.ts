import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Logger,
} from '@nestjs/common';
import { OrderService } from './order.service.js';
import { CreateOrderDto } from './dto/create-order.dto.js';
import { UpdateOrderDto } from './dto/update-order.dto.js';
import {
  Ctx,
  MessagePattern,
  Payload,
  RmqContext,
} from '@nestjs/microservices';

@Controller('order')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  logger = new Logger(OrderController.name);

  @Post()
  create(@Body() createOrderDto: CreateOrderDto) {
    return this.orderService.create(createOrderDto);
  }

  @MessagePattern('order.create')
  async createFromGateway(
    @Payload() createOrderDto: CreateOrderDto,
    @Ctx() context: RmqContext,
  ) {
    const channel = context.getChannelRef();
    const originalMsg = context.getMessage();

    // console.log('mensagem recebida', createOrderDto);
    this.logger.log('Order Created: ', createOrderDto);

    await channel.ack(originalMsg);
    await this.orderService.create(createOrderDto);
  }

  @MessagePattern('order.get')
  getFromGateway(@Payload() payload: { id?: string }) {
    this.logger.verbose(`Order(s) searching: `, payload?.id);
    const order = this.orderService.find(payload?.id);
    return order;
  }

  @Get()
  findAll() {
    return this.orderService.find();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.orderService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateOrderDto: UpdateOrderDto) {
    return this.orderService.update(id, updateOrderDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.orderService.remove(id);
  }
}
