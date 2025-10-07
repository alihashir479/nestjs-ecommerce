import { CartItem } from "../../carts/entities/cart-item.entity";
import { Variant } from "../../variant/entities/variant.entity";
import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: 'variant_items' })
export class VariantItem {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ type: 'varchar', length: 20 })
  value: string

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number

  @ManyToOne(() => Variant, (variant) => variant.variantItem, { onDelete: 'CASCADE' })
  variant: Variant

  @OneToMany(() => CartItem, (c) => c.item)
  cartItem: CartItem[]
}