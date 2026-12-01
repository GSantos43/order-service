import { Order } from "../../generated/prisma/client.js";

export class OrderEntity implements Order{
    id: string;
    amount: string;
    productId: string;
    quantity: number;
    address: string;
}
