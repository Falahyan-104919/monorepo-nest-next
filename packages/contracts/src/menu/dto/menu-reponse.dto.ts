import { StatusEnum } from "../../common/status.types";

export interface MenuResponseDto {
  id: string;
  name: string;
  url: string | null;
  parent_id: string | null;
  status: StatusEnum;
}
