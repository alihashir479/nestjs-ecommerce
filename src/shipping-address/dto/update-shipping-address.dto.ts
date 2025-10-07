import { IsOptional, IsString, MaxLength } from "class-validator";

export class UpdateShippingAddressDto {
  @IsOptional()
  @IsString()
  address: string
  
  @IsOptional()
  @IsString()
  @MaxLength(12)
  phone: string
}