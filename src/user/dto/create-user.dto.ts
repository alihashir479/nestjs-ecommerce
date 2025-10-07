import { IsEmail, IsNotEmpty, IsString } from "@nestjs/class-validator";

export class CreateUserDto {
  @IsNotEmpty()
  @IsString()
  username: string

  @IsNotEmpty()
  @IsEmail()
  email: string

  @IsNotEmpty()
  @IsString()
  role: string

  @IsNotEmpty()
  @IsString()
  password: string
}