import { VariantItem } from "../../variant-items/entities/variant-items.entity";
import { Product } from "../../product/entities/product.entity";
import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: 'variants' })
export class Variant {
  @PrimaryGeneratedColumn()
  id: number

  @Column()
  name: string

  @ManyToOne(() => Product, (product) => product.variants)
  product: Product

  @OneToMany(() => VariantItem, (variantItem) => variantItem.variant)
  variantItem: VariantItem[]
}