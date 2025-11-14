import {
  Body,
  Controller,
  Get,
  Post,
  Param,
  Put,
  Delete,
} from '@nestjs/common';
import { CreateRoleDto, CreateRoleDTOInterface } from '@myorg/contracts';
import { RoleService } from './role.service';
import { mapRoleToContract } from './role.mapper';

@Controller('settings')
export class RoleController {
  constructor(private readonly roleServices: RoleService) {}

  @Get('roles')
  async getAll() {
    return this.roleServices.findAll();
  }

  @Get('roles/:id')
  async getById(@Param('id') id: string) {
    return this.roleServices.findOne(id);
  }

  @Post('roles')
  async create(
    @Body() roleData: CreateRoleDto,
  ): Promise<CreateRoleDTOInterface> {
    const role = await this.roleServices.create(roleData);
    return mapRoleToContract(role);
  }

  @Put('roles/:id')
  async update(
    @Param('id') id: string,
    @Body() roleData: CreateRoleDto,
  ): Promise<CreateRoleDTOInterface> {
    const role = await this.roleServices.update(id, roleData);
    return mapRoleToContract(role);
  }

  @Delete('roles/:id')
  async delete(@Param('id') id: string) {
    await this.roleServices.delete(id);
    return { message: 'Role deleted successfully' };
  }
}
