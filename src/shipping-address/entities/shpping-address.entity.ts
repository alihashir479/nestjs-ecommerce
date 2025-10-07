import { UserEntity } from "../../user/entities/user.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: 'shipping-addresses' })
export class ShippingAddress {
  @PrimaryGeneratedColumn()
  id: number
  
  @Column({ type: 'text' })
  address: string

  @Column({ type: 'varchar', length: 12 })
  phone: string

  @ManyToOne(() => UserEntity, (user) => user.shippingAddresses)
  user: UserEntity
}