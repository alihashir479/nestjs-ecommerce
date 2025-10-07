import { IsOptional, IsString, Min, MinLength } from "class-validator"

export class UpdateCategoryDto {
  @IsOptional()
  @IsString()
  @MinLength(1, { message: 'Name should be atleast 1'})
  name: string

  @IsOptional()
  @IsString()
  @MinLength(1, { message: 'Name should be atleast 1'})
  description: string
}