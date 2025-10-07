import { AuthGuard } from "@/cores/guards/auth.guards";
import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from "@nestjs/common";
import { ProcessOrderDto } from "./dto/process-order.dto";
import { type AuthRequest } from "@/auth/interface/request.interface";
import { OrderService } from "./order.service";
import { UpdateOrderStatusDto } from "./dto/update-order-status.dto";

@Controller('orders')
@UseGuards(AuthGuard)
export class OrderController {
  constructor(private readonly orderService: OrderService) {}
  @Post()
  async processOrder(
    @Body() processOrderDto: ProcessOrderDto,
    @Req() authRequest: AuthRequest
  ) {
    const userId = authRequest.user?.id!
    await this.orderService.ProcessOrderDto(userId, processOrderDto)
    return {
      data: {},
      message: 'Order is processing!'
    }
  }

  @Patch('/:orderId/status')
  async updateOrderStatus(
    @Param('orderId', ParseIntPipe) orderId: number,
    @Body() updateOrderStatusDto: UpdateOrderStatusDto
  ) {
    const { status } = updateOrderStatusDto
    const order = await this.orderService.updateOrderStatus(orderId, status)
    return {
      message: 'Order has been updated!',
      data: order
    }
  }

  @Get('me')
  async findMyOrders(
    @Req() authRequest: AuthRequest
  ) {
    const userId = authRequest.user?.id!
    const orders = await this.orderService.findMyOrders(userId)
    return {
      data: orders
    }
  }
}