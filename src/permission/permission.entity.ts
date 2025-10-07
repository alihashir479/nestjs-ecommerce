import { Endpoint } from "../endpoint/entities/endpoint.entity";
import { Role } from "../role/entities/role.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn } from "typeorm";

@Entity({ name: 'permissions' })
export class Permission {

  @PrimaryColumn()
  roleName: string

  @PrimaryColumn()
  endpointId: number
  
  @ManyToOne(() => Role, (role) => role.permissions)
  @JoinColumn({ name: 'roleName' })
  role: Role

  @ManyToOne(() => Endpoint, (endpoint) => endpoint.permissions)
  @JoinColumn({ name: 'endpointId' })
  endpoint: Endpoint

  @Column()
  isAllow: boolean
}