import { CreateRoleDto, UpdateRoleDto } from '@myorg/contracts';
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService, StatusData } from '@repo/prisma';
import { mapStatusEnumToData } from '@myorg/utils';

@Injectable()
export class RoleService {
  constructor(private prisma: PrismaService) {}

  async create(roleDTO: CreateRoleDto) {
    return this.prisma.sys_role.create({
      data: {
        ...roleDTO,
        status: mapStatusEnumToData(roleDTO.status) as StatusData,
      },
    });
  }

  async findAll() {
    return this.prisma.sys_role.findMany({
      orderBy: { created_at: 'desc' },
    });
  }

  async findOne(id: string) {
    const role = await this.prisma.sys_role.findUnique({
      where: { id },
    });

    if (!role) {
      throw new NotFoundException('Role Tidak di Temukan.');
    }
  }

  async update(id: string, data: UpdateRoleDto) {
    await this.findOne(id);

    return this.prisma.sys_role.update({
      where: { id },
      data: {
        ...data,
        status: mapStatusEnumToData(data.status) as StatusData,
      },
    });
  }

  async delete(id: string) {
    await this.findOne(id);

    return this.prisma.sys_role.update({
      where: { id },
      data: {
        status: StatusData.INACTIVE,
      },
    });
  }
}
