import { IsDecimal, IsInt, IsString } from 'class-validator';

export class CreateOrderDto {
  @IsDecimal()
  amount: string;

  @IsString()
  productId: string;

  @IsInt()
  quantity: number;

  @IsString()
  address: string;
}
