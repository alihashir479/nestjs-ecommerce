import { IsArray, IsEmail, IsOptional, IsString } from "class-validator"

export class SendMailDto {
  @IsArray()
  @IsEmail({}, { each: true })
  receipents: string[]

  @IsString()
  subject: string

  @IsString()
  html: string

  @IsOptional()
  text?: string
}