import { IsEnum, IsNotEmpty, IsString } from "class-validator"
import { HttpMethods } from "../entities/endpoint.entity"

export class CreateEndpointDto {
  @IsNotEmpty()
  @IsString()
  url: string

  @IsNotEmpty()
  @IsString()
  @IsEnum(HttpMethods, { message: `Value must be one of each ${Object.keys(HttpMethods).join(' | ')}` })
  method: string
}