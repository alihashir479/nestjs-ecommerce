import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Req, UseGuards } from "@nestjs/common";
import { AddToCartDto } from "./dto/add-to-cart.dto";
import { type AuthRequest } from "@/auth/interface/request.interface";
import { CartService } from "./carts.service";
import { AuthGuard } from "@/cores/guards/auth.guards";

@Controller('carts')
export class CartController {
  constructor(private readonly cartService: CartService) {}
  @Post('add-to-cart')
  @UseGuards(AuthGuard)
  async addItemToCart(
    @Body() addToCartDto: AddToCartDto,
    @Req() req: AuthRequest
  ) {
    const userId = req.user?.id
    await this.cartService.addToCart(addToCartDto, userId!)
    return {
      message: 'Item added to cart',
      data: {}
    }
  }

  @UseGuards(AuthGuard)
  @Delete('delete-cart-item/:itemId')
  async deleteItemFromCart(
    @Param('itemId', ParseIntPipe) itemId: number,
    @Req() request: AuthRequest
  ) {
    await this.cartService.deleteItemFromCart(itemId, request.user?.id!)
    return {
      message: 'Item removed from cart!',
      data: {}
    }
  }

  @UseGuards(AuthGuard)
  @Get('')
  async getMyCart(
    @Req() authRequest: AuthRequest 
  ) {
    const userId = authRequest.user?.id!
    const cart = await this.cartService.getMyCart(userId)
    return {
      data: cart,
      message: 'success'
    }
  }
}