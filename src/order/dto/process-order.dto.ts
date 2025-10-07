import { IsInt, IsNotEmpty } from "class-validator";

export class ProcessOrderDto {
  @IsNotEmpty()
  @IsInt()
  shippingAddressId: number

  @IsNotEmpty()
  @IsInt()
  shippingRuleId: number
}