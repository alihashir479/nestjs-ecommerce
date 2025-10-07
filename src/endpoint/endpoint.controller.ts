import { Body, Controller, Post } from "@nestjs/common";
import { CreateEndpointDto } from "./dto/create-endpoint.dto";
import { EndpointService } from "./edpoint.service";

@Controller('endpoints')
export class EndpointController {
  constructor(private readonly endpointService: EndpointService) {}
  @Post('')
  async createEndpoint(@Body() createEndpointDto: CreateEndpointDto) {
    return await this.endpointService.createEndpoint(createEndpointDto)
  }
}