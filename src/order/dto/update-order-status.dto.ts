import { IsIn, IsNotEmpty } from "class-validator";
import { OrderStatus } from "../entites/order.entity";

export class UpdateOrderStatusDto {
  @IsNotEmpty()
  @IsIn(Object.values(OrderStatus))
  status: OrderStatus
}