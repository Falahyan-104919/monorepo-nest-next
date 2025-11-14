import { CreateRoleDTOInterface, StatusData } from '@myorg/contracts';
import { sys_role } from '@repo/prisma';

export function mapRoleToContract(role: sys_role): CreateRoleDTOInterface {
  return {
    id: role.id,
    name: role.name,
    status: role.status as StatusData,
  };
}
