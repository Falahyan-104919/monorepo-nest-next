import { StatusData } from "../common";

export interface Permission {
  id: string;
  role_id: string;
  menu_id: string;
  can_read: StatusData;
  can_create: StatusData;
  can_update: StatusData;
  can_delete: StatusData;
  can_approve: StatusData;
  can_print: StatusData;
}
