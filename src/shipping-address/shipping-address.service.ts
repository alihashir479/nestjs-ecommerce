import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { ShippingAddress } from "./entities/shpping-address.entity";
import { Repository } from "typeorm";
import { CreateShippingAddressDto } from "./dto/create-shipping-address.dto";
import { UserService } from "@/user/user.service";
import { ShippingAddressResponse } from "./dto/shippingAddressResponse.dto";
import { UpdateShippingAddressDto } from "./dto/update-shipping-address.dto";

@Injectable()
export class ShippingAddressService {
  constructor(
    @InjectRepository(ShippingAddress)
    private readonly shippingAddressRepository: Repository<ShippingAddress>,
    private readonly userService: UserService
  ) {}
  async createShippingAddress(createShippingAddressDto: CreateShippingAddressDto, userId: number) {
    const user = await this.userService.findById(userId)
    const { 
      address,
      phone
    } = createShippingAddressDto

    if(user) {
      const shippingAddress = new ShippingAddress()
      shippingAddress.address = address
      shippingAddress.phone = phone
      shippingAddress.user = user

      await this.shippingAddressRepository.save(shippingAddress)
      return {
        data: shippingAddress
      }
    }

    throw new HttpException('Something goes wrong', HttpStatus.NOT_FOUND)
  }

  async getShippingAddresses(userId: number) {
    const shippingAddresses = await this.shippingAddressRepository.find({
      where: {
        user: {
          id: userId
        }
      },
      relations: {
        user: true
      }
    })

    return shippingAddresses
  }

  async getShippingAddress(id: number) {
    const shippingAddress = await this.shippingAddressRepository.findOne({
      where: { id }
    })
    return shippingAddress
  }

  async updateShippingAddress(id: number, updateShippingAddressDto: UpdateShippingAddressDto) {
    const shippingAddress = await this.getShippingAddress(id)
    if(!shippingAddress) {
      throw new HttpException('Address not found', HttpStatus.NOT_FOUND)
    }

    Object.assign(shippingAddress, updateShippingAddressDto)

    await this.shippingAddressRepository.save(shippingAddress)
    return shippingAddress
  }

  async findOne(id: number): Promise<ShippingAddress | null> {
    const shippingAddress = await this.shippingAddressRepository.findOne({ where: { id }})
    return shippingAddress
  }
}