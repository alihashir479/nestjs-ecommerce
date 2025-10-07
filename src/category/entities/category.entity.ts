import { Product } from "../../product/entities/product.entity";
import { BeforeInsert, BeforeUpdate, Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: 'categories' })
export class Category {
  @PrimaryGeneratedColumn()
  id: number

  @Column()
  name: string

  @Column()
  description: string

  @Column()
  slug: string

  @Column({ default: true })
  isActive: boolean

  @ManyToOne(() => Category, (c) => c.children)
  parent?: Category

  @OneToMany(() => Category, (c) => c.parent)
  children: Category[]

  @OneToMany(() => Product, (product) => product.category)
  product: Product[]

  @BeforeInsert()
  @BeforeUpdate()
  updateSlug(){
    if(this.name) {
      this.slug = this.name.trim().toLowerCase().split(/\s+/).join('-')
    }
  }
}