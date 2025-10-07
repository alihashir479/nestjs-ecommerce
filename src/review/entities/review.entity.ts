import { UserEntity } from "../../user/entities/user.entity";
import { Product } from "../../product/entities/product.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: 'reviews' })
export class Review {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ type: 'text' })
  content: string

  @Column({ type: 'decimal', precision: 2, scale: 1})
  rating: number

  @ManyToOne(() => Product, (product) => product.review)
  product: Product

  @ManyToOne(() => UserEntity, (user) => user.review)
  user: UserEntity
}