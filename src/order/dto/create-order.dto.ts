import { IsInt, IsString } from 'class-validator';

export class CreateOrderDto {
  amount: string;

  @IsString()
  productId: string;

  @IsInt()
  quantity: number;
  
  @IsString()
  address: string;
}
