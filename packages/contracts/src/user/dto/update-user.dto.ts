import { StatusEnum } from "../../common/status.types";

export interface UpdateUserDto {
  password?: string;
  status?: StatusEnum;
  roleIds?: string[];
}
