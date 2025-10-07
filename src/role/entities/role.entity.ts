import { Permission } from "../../permission/permission.entity";
import { UserEntity } from "../../user/entities/user.entity";
import { Column, Entity, OneToMany, PrimaryColumn } from "typeorm";

@Entity({ name: 'roles' })
export class Role {
  @PrimaryColumn()
  name: string

  @Column()
  description: string

  @Column({ default: true })
  isActive: boolean

  @OneToMany(() => UserEntity, (user) => user.role)
  user: UserEntity[]

  @OneToMany(() => Permission, (permission) => permission.role)
  permissions: Permission[]
}