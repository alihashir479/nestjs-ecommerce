import { Permission } from "../../permission/permission.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

export enum HttpMethods {
  POST = 'POST',
  GET = 'GET',
  PATCH = 'PATCH',
  DELETE = 'DELETE'
}

@Entity({ name : 'endpoints' })
export class Endpoint {
  @PrimaryGeneratedColumn()
  id: number

  @Column()
  url: string

  @Column({ type: 'enum', enum: HttpMethods })
  method: HttpMethods

  @OneToMany(() => Permission, (permission) => permission.role)
  permissions: Permission[]
}