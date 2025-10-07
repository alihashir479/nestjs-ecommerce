import { IsNotEmpty, IsNumber } from "class-validator";

export class AddToCartDto {
  @IsNotEmpty()
  @IsNumber()
  quantity: number

  @IsNotEmpty()
  @IsNumber()
  variantItemId: number
}