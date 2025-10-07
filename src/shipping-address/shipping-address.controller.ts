import { AuthGuard } from "@/cores/guards/auth.guards";
import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from "@nestjs/common";
import { CreateShippingAddressDto } from "./dto/create-shipping-address.dto";
import { ShippingAddressService } from "./shipping-address.service";
import { type AuthRequest } from "@/auth/interface/request.interface";
import { UpdateShippingAddressDto } from "./dto/update-shipping-address.dto";

@Controller('shipping-addresses')
@UseGuards(AuthGuard)
export class ShippingAddressController {
  constructor(
    private readonly shippingAddressService: ShippingAddressService
  ) {}
  @Post('')
  async createShippingAddress(
    @Body() createShippingAddressDto: CreateShippingAddressDto,
    @Req() authRequest: AuthRequest
  ) {
    const userId = authRequest.user?.id!
    const shippingAddress = await this.shippingAddressService.createShippingAddress(createShippingAddressDto, userId)
    return {
      data: shippingAddress,
      message: 'successfully created shipping address'
    }
  }

  @Get('')
  async getShippingAddresses(
    @Req() authRequest: AuthRequest
  ) {
    const userId = authRequest.user?.id!
    const shippingAddresses = await this.shippingAddressService.getShippingAddresses(userId)
    return {
      data: shippingAddresses
    }
  }

  @Get('/:id')
  async getShippingAddress(
    @Param('id', ParseIntPipe) id: number
  ) {
    const shippingAddress = await this.shippingAddressService.getShippingAddress(id)
    return {
      data: shippingAddress
    }
  }

  @Patch('/:id')
  async updateShippingAddress(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateShippingAddressDto: UpdateShippingAddressDto
  ) {
    const shippingAddress = await this.shippingAddressService.updateShippingAddress(id, updateShippingAddressDto)
    return {
      data: shippingAddress
    }
  }

}