import { StatusEnum } from "../../common/status.types";

export interface UpdateRoleDtoInterface {
  name?: string;
  status?: StatusEnum;
  menuIds?: string[];
}
