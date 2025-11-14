import { StatusData } from "../../common/status.types";

export interface CreateRoleDTOInterface {
  id?: string;
  name: string;
  status?: StatusData;
  menuIds?: string[];
}
