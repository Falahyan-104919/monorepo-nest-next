import { StatusEnum } from "../../common/status.types";

export interface PermissionResponseDto {
  id: string;
  role_id: string;
  menu_id: string;

  can_read: StatusEnum;
  can_create: StatusEnum;
  can_update: StatusEnum;
  can_delete: StatusEnum;
  can_approve: StatusEnum;
  can_print: StatusEnum;

  resource_key?: string | null;
}
