import { StatusEnum } from "../../common/status.types";

export interface CreateMenuDto {
  id?: string;
  name: string;
  url?: string;
  component_path?: string;
  menu_type?: number;
  menu_sort?: number;
  description?: string;
  parent_id?: string;
  menu_icon?: string;
  menu_active?: string;
  menu_hover?: string;
  menu_color?: string;
  status?: StatusEnum;
}
