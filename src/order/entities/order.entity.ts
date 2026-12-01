import { Prisma, type Order } from '../../generated/prisma/client.js';

export class OrderEntity implements Order {
  id: string;
  amount: Prisma.Decimal;
  productId: string;
  quantity: number;
  address: string;
}
