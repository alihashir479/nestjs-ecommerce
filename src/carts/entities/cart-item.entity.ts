import { VariantItem } from "../../variant-items/entities/variant-items.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Cart } from "./cart.entity";

@Entity({name: 'cart-items'})
export class CartItem {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ type: 'decimal', precision: 10, scale: 2})
  price: number

  @Column({ type: 'int' })
  quantity: number

  @ManyToOne(() => VariantItem, (v) => v.cartItem)
  item: VariantItem

  @ManyToOne(() => Cart, (c) => c.cartItem)
  cart: Cart
}