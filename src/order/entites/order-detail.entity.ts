import { Product } from "../../product/entities/product.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Order } from "./order.entity";

@Entity({ name: 'order_details' })
export class OrderDetail {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ type: 'varchar', length: 100 })
  productName: string

  @Column({ type: 'decimal', precision: 5, scale: 2 })
  productPrice: number

  @Column()
  variant: string

  @Column({ type: 'decimal', precision: 5, scale: 2 })
  variantPrice: number

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  totalPrice: number

  @Column({ type: 'int' })
  quantity: number

  @ManyToOne(() => Product)
  product: Product

  @ManyToOne(() => Order, (order) => order.orderDetails)
  order: Order
}