import { ProductGallery } from "../../gallery/entities/gallery.entity";
import { Category } from "../../category/entities/category.entity";
import { BeforeInsert, BeforeUpdate, Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Variant } from "../../variant/entities/variant.entity";
import { Review } from "../../review/entities/review.entity";

@Entity({ name: 'products' })
export class Product {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ type: 'varchar', length: 50 })
  name: string

  @Column({ type: 'varchar', length: 255 })
  shortDescription: string

  @Column({ type: 'text', nullable: true })
  longDescription: string

  @Column(
    { type: 'numeric', precision: 10, scale: 2, 
      transformer: {
        to: (v: number) => v,
        from: (v: string): number => parseFloat(v)
      }
    }
  )
  price: number

  @Column(
    { type: 'numeric', precision: 10, scale: 2, nullable: true,
      transformer: {
        to: (v: number) => v,
        from: (v: string): number => parseFloat(v)
      }
    }
  )
  offerPrice: number

  @Column({ type: 'smallint' })
  quantity: number

  @Column({ type: 'varchar', length: 50 })
  slug: string

  @Column({ default: true })
  isActive: boolean

  @Column({ type: "varchar", length: 150, nullable: true })
  imagePath1: string

  @ManyToOne(() => Category, (category) => category.product)
  category: Category

  @OneToMany(() => ProductGallery, (gallery) => gallery.product)
  gallery: ProductGallery[]

  @OneToMany(() => Variant, (variant) => variant.product)
  variants: Variant[]

  @OneToMany(() => Review, (review) => review.product)
  review: Product[]

  @BeforeInsert()
  @BeforeUpdate()
  handleSlug() {
    if(this.name) {
      this.slug = this.name.trim().toLowerCase().split(/\s+/).join('-')
    }
  }
}