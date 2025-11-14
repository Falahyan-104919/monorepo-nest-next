import { StatusEnum } from "../../common/status.types";

export interface RoleResponseDtoInterface {
  id: string;
  name: string;
  status: StatusEnum;
  menuIds: string[];
}
