import { IsIn, IsInt, IsNotEmpty, IsNumber } from "class-validator";
import { ShippingType } from "../entities/shipping-rule.entity";

export class CreateShippingRuleDto {
  @IsNotEmpty()
  @IsIn(Object.values(ShippingType))
  type: ShippingType
  @IsNotEmpty()
  @IsNumber()
  cost: number
  @IsNotEmpty()
  @IsInt()
  estimatedDay: number
}