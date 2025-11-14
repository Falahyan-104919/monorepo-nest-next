import { StatusEnum } from "../../common/status.types";

export interface UserResponseDto {
  id: string;
  username: string;
  status: StatusEnum;
  isOnline: boolean;
  lastOnline: Date;
  employeeId: string;
  roleIds: string[];
}
