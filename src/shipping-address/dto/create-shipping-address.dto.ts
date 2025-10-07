import { IsNotEmpty, IsString, MaxLength } from "class-validator"

export class CreateShippingAddressDto {
  @IsNotEmpty()
  @IsString()
  address: string

  @IsNotEmpty()
  @IsString()
  @MaxLength(12)
  phone: string
}