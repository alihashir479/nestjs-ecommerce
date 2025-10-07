import { IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, Length } from "class-validator"

export class UpdateProductDto {
  @IsOptional()
  @IsString()
  @Length(1, 50)
  name: string
  
  @IsOptional()
  @IsString()
  @Length(1, 255)
  shortDescription: string

  @IsString()
  longDescription: string

  @IsOptional()
  @IsNumber()
  price: number
  
  @IsOptional()
  @IsNumber()
  offerPrice: number

  @IsOptional()
  @IsInt()
  quantity: number
  
  @IsOptional()
  @IsInt()
  categoryId: number
}