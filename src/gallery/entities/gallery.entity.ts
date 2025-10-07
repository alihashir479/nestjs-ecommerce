import { Product } from "../../product/entities/product.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: 'productGallery' })
export class ProductGallery {
  @PrimaryGeneratedColumn()
  id: number
  
  @Column({ type: 'varchar', length: 150 })
  imagePath: string

  @ManyToOne(() => Product, (product) => product.gallery)
  product: Product
}