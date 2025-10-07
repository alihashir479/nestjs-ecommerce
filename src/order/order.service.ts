import { BadRequestException, HttpException, HttpStatus, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Order, OrderStatus } from "./entites/order.entity";
import { Repository } from "typeorm";
import { OrderDetail } from "./entites/order-detail.entity";
import { CartService } from "@/carts/carts.service";
import { ProcessOrderDto } from "./dto/process-order.dto";
import { ShippingAddressService } from "@/shipping-address/shipping-address.service";
import { datasource } from "@/ormconfig";
import { ShippingRuleService } from "@/shipping-rule/shipping-rule.service";
import { UserService } from "@/user/user.service";
import { CartItem } from "@/carts/entities/cart-item.entity";

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
    @InjectRepository(OrderDetail)
    private readonly orderDetailRepository: Repository<OrderDetail>,
    private readonly cartService: CartService,
    private readonly shippingAddressService: ShippingAddressService,
    private readonly shippingRuleService: ShippingRuleService,
    private readonly userService: UserService
  ) {}
  async ProcessOrderDto(userId: number, processOrderDto:ProcessOrderDto) {
    const queryRunner = datasource.createQueryRunner()
    await queryRunner.connect()
    await queryRunner.startTransaction()

    try {
      const cart = await this.cartService.findCartByUserId(userId, true)
      if(!cart) {
        throw new BadRequestException('Cart not found')
      }

      const shippingAddress = await this.shippingAddressService.findOne(processOrderDto.shippingAddressId)
      if(!shippingAddress) {
        throw new BadRequestException('Please provide valid shipping address')
      }

      const shippingRule = await this.shippingRuleService.findById(processOrderDto.shippingRuleId)
      if(!shippingRule) {
        throw new BadRequestException('Please provide valid shipping rule!')
      }

      const user = await this.userService.findById(userId)
      if(!user) {
        throw new HttpException('Something goes wrong', HttpStatus.INTERNAL_SERVER_ERROR)
      }

      const order = new Order()
      order.shippingAddress = shippingAddress.address
      order.shippingMethod = JSON.stringify({type: shippingRule.type, price: shippingRule.cost})
      order.user = user
      await queryRunner.manager.save(order)

      let orderTotal = 0

      for(const cartItem of cart.cartItem) {
        const orderDetail = new OrderDetail()
        orderDetail.product = cartItem.item.variant.product
        orderDetail.productName = cartItem.item.variant.product.name
        orderDetail.productPrice = cartItem.item.variant.product.price
        orderDetail.variant = cartItem.item.value
        orderDetail.variantPrice = cartItem.item.price
        orderDetail.quantity = cartItem.quantity
        orderDetail.order = order
        orderDetail.totalPrice = Number(cartItem.price) * cartItem.quantity
        orderTotal += orderDetail.totalPrice
        await queryRunner.manager.save(orderDetail)
      }

      order.totalPrice = orderTotal + Number(shippingRule.cost)
      await queryRunner.manager.save(order)

      //delete cart items and cart
      await queryRunner.manager.delete(CartItem, { cart: { id: cart.id }})
      cart.totalPrice = 0
      await queryRunner.manager.save(cart)
      await queryRunner.commitTransaction()
    } catch(err) {
      console.log(err)
      await queryRunner.rollbackTransaction()
      throw new HttpException('Internal server error', HttpStatus.INTERNAL_SERVER_ERROR)
    } 
    finally {
      await queryRunner.release()
    }
  }

  async findOrder(id: number):Promise<Order | null> {
    const order = await this.orderRepository.findOne({ where: { id }})
    return order
  }

  async updateOrderStatus(orderId: number, status: OrderStatus) {
    const order = await this.findOrder(orderId)
    if(!order) {
      throw new NotFoundException('Order not found')
    }
    order.status = status
    await this.orderRepository.save(order)
    return order
  }

  async findMyOrders(userId: number) {
    const orders = await this.orderRepository.find({ where: { user: { id: userId }}})
    return orders
  }
}