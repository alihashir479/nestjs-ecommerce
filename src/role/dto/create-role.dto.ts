import { IsNotEmpty, IsString, MinLength } from "class-validator"

export class CreateRoleDto {
  @IsNotEmpty()
  @IsString()
  name: string

  @IsNotEmpty()
  @IsString()
  @MinLength(5)
  description: string
}