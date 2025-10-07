import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { CreateRoleDto } from "./dto/create-role.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { Role } from "./entities/role.entity";
import { Repository } from "typeorm";

@Injectable()
export class RoleService {
  constructor(
    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>
  ) {}
  async createRole(createRoleDto: CreateRoleDto): Promise<Role> {
    const role = new Role()
    Object.assign(role, createRoleDto)
    await this.roleRepository.save(role)
    return role 
  }

  async getRole(name: string): Promise<Role | null>{
    const role = await this.roleRepository.findOne({ where: { name }, relations: ['user'] })
    return role
  }

  async deleteRole(name: string) {
    const role = await this.getRole(name)
    if(!role) {
      throw new HttpException('Role not found', HttpStatus.NOT_FOUND)
    }

    if(role.user.length > 0) {
      throw new HttpException(`Cannot delete the role: ${role.name}`, HttpStatus.BAD_REQUEST)
    }

    role.isActive = false
    await this.roleRepository.save(role)
  }
}