import { ShippingAddress } from "../../shipping-address/entities/shpping-address.entity";
import { Role } from "../../role/entities/role.entity";
import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Order } from "../../order/entites/order.entity";
import { Review } from "../../review/entities/review.entity";

@Entity({ name: 'users '})
export class UserEntity {
  @PrimaryGeneratedColumn('increment')
  id: number

  @Column()
  username: string

  @Column()
  email: string

  @Column()
  password: string

  @Column({ default: false })
  isActive: boolean

  @ManyToOne(() => Role, (role) => role.name)
  role: Role

  @OneToMany(() => ShippingAddress, (shippingAddress) => shippingAddress.user)
  shippingAddresses: ShippingAddress[]

  @OneToMany(() => Order, (order) => order.user)
  orders: Order[]

  @OneToMany(() => Review, (review) => review.user)
  review: Review[]

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date
}