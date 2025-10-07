import { UserEntity } from "../../user/entities/user.entity";
import { Column, Entity, JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { CartItem } from "./cart-item.entity";

@Entity({ name: 'carts' })
export class Cart {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  totalPrice: number

  @OneToOne(() => UserEntity)
  @JoinColumn()
  user: UserEntity

  @OneToMany(() => CartItem, (c) => c.cart)
  cartItem: CartItem[]
}