import { StatusEnum } from "../../common/status.types";

export interface CreateUserDto {
  username: string;
  password: string;
  status?: StatusEnum;
  roleIds: string[];
}
