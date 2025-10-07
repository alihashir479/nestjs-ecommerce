import { ShippingAddress } from "../entities/shpping-address.entity";

export class ShippingAddressResponse {
  private readonly id: number
  private readonly address: string
  private readonly phone: string
  private readonly userId: number
  constructor(shippingAddress: ShippingAddress) {
    this.id = shippingAddress.id
    this.address = shippingAddress.address
    this.phone = shippingAddress.phone
    this.userId = shippingAddress.user.id
  }
}