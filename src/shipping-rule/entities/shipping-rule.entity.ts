import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

export enum ShippingType {
  URGENT = 'urgent',
  FAST = 'fast',
  NOTMAL = 'normal'
}

@Entity({ name: 'shipping-rules' })
export class ShippingRules {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ type: 'enum', enum: ShippingType })
  type: ShippingType

  @Column({ type: 'decimal', precision: 3, scale: 2 })
  cost: number

  @Column({ type: 'int' })
  estimatedDay: number

  @Column({ default: true })
  status: boolean
}