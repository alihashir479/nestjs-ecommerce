import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Cart } from "./entities/cart.entity";
import { CartItem } from "./entities/cart-item.entity";
import { Repository } from "typeorm";
import { VariantItemService } from "@/variant-items/variant-item.service";
import { UserEntity } from "@/user/entities/user.entity";
import { AddToCartDto } from "./dto/add-to-cart.dto";
import { UserService } from "@/user/user.service";
import { VariantItem } from "@/variant-items/entities/variant-items.entity";

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(Cart)
    private readonly cartRepository: Repository<Cart>,
    @InjectRepository(CartItem)
    private readonly cartItemRepository: Repository<CartItem>,
    private readonly variantItemService: VariantItemService,
    private readonly userService: UserService
  ) {}

  async createCart(user: UserEntity) {
    const cart = new Cart()
    cart.user = user
    cart.totalPrice = 0
    await this.cartRepository.save(cart)
    return cart
  }

  async findCartByUserId(userId: number, attachCartItems = false):Promise<Cart | null> {
    const cart = await this.cartRepository.findOne(
      { 
        where: { 
          user: { id: userId }
        }, 
        relations: {
          cartItem: attachCartItems 
          ? {
            item : {
              variant: {
                product: true
              }
            }
          } : undefined
        }
      }
    )
    return cart
  }

  async findCartItem(item: VariantItem, cart: Cart) {
    const cartItem = await this.cartItemRepository.findOne({
      where: {
        item,
        cart
      }
    })
    return cartItem
  }

  async addToCart(addToCartDto: AddToCartDto, userId: number) {
    let cart:Cart | null = null 
    cart = await this.findCartByUserId(userId)
    if(!cart) {
      const user = await this.userService.findById(userId)
      if(user) cart = await this.createCart(user)
    }

    if(!cart) {
      throw new HttpException('Cart not found', HttpStatus.NOT_FOUND)
    }

    const { quantity, variantItemId } = addToCartDto
    const variantItem = await this.variantItemService.findVariantItem(variantItemId)

    if(!variantItem) {
      throw new HttpException('Variant item not found', HttpStatus.NOT_FOUND)
    }

    const product = variantItem.variant.product
    const basePrice = Number(product.price)
    const variantPrice = Number(variantItem.price ?? 0)

    const cartItemExist = await this.findCartItem(variantItem, cart)

    if(cartItemExist) {
      const oldPriceForCartItem = Number(cartItemExist.price) * cartItemExist.quantity
      cartItemExist.quantity = quantity
      cartItemExist.price = basePrice + variantPrice
      cart.totalPrice = (Number(cart.totalPrice) - oldPriceForCartItem) + (basePrice * quantity) + (variantPrice * quantity)

      await this.cartItemRepository.save(cartItemExist)
      await this.cartRepository.save(cart)

      return cartItemExist
    }

    const cartItem = new CartItem()
    cartItem.quantity = quantity
    cartItem.cart = cart
    cartItem.price = basePrice + variantPrice

    cartItem.item = variantItem
    await this.cartItemRepository.save(cartItem)

    cart.totalPrice = Number(cart.totalPrice) + ((quantity * basePrice) + (quantity * variantPrice))
    await this.cartRepository.save(cart)

    return cartItem
  }

  async findCartItemById(id: number) {
    const cartItem = await this.cartItemRepository.findOne({
      where: {
        id: id
      }
    })

    return cartItem
  }

  async deleteItemFromCart(itemId: number, userId: number) {
    const cart = await this.findCartByUserId(userId)
    if(!cart) {
      throw new HttpException('Cart not found', HttpStatus.NOT_FOUND)
    }

    const cartItem = await this.findCartItemById(itemId)
    if(!cartItem) {
      throw new HttpException('Cart Item not found', HttpStatus.NOT_FOUND)
    }

    const totalItemPrice = Number(cartItem.price) * cartItem.quantity
    cart.totalPrice = Math.max(0, Number(cart.totalPrice) - totalItemPrice)
    await this.cartRepository.save(cart)
    await this.cartItemRepository.remove(cartItem)

    return true
  }

  async getMyCart(userId: number) {
    const cart = await this.findCartByUserId(userId, true)
    if(!cart) {
      throw new HttpException('No cart exist', HttpStatus.NOT_FOUND)
    }
    return cart
  }

  async clearCartAndCartItems(cart: Cart) {
    await this.cartItemRepository.delete({ cart: { id: cart.id }})
  }
}