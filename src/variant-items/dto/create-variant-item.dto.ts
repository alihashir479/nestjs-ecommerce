import { IsInt, IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreateVariantItem {
  @IsNotEmpty()
  @IsString()
  value: string

  @IsNotEmpty()
  @IsNumber()
  price: number

  @IsNotEmpty()
  @IsInt()
  variantId: number
}