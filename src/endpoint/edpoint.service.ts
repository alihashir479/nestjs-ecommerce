import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Endpoint } from "./entities/endpoint.entity";
import { Repository } from "typeorm";
import { CreateEndpointDto } from "./dto/create-endpoint.dto";

@Injectable()
export class EndpointService {
  constructor(
    @InjectRepository(Endpoint)
    private readonly endpointRepository: Repository<Endpoint>
  ) {}

  async createEndpoint(createEndpointDto: CreateEndpointDto): Promise<Endpoint> {
    const endpoint = new Endpoint()
    Object.assign(endpoint, createEndpointDto)
    await this.endpointRepository.save(endpoint)
    return endpoint
  }
}