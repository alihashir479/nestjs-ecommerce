import { Body, Controller, Delete, Post, Req } from "@nestjs/common";
import { CreateRoleDto } from "./dto/create-role.dto";
import { RoleService } from "./role.service";
import { type AuthRequest } from "@/auth/interface/request.interface";

@Controller('roles')
export class RoleController {
  constructor(private readonly roleService: RoleService) {}
  @Post('')
  async createRole(@Body() createRoleDto: CreateRoleDto) {
    return this.roleService.createRole(createRoleDto)
  }

  @Delete('/:name')
  async deleteRole(@Req() req: AuthRequest) {
    await this.roleService.deleteRole(req.params.name)
    return { message: 'Role has been deleted!' }
  }
}