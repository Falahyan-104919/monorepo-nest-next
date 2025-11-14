import { StatusData } from "../common";

export interface Menu {
  id: string;
  name: string;
  url?: string | null;
  component_path: string;
  menu_type: number;
  menu_sort: number;
  description?: string;
  parent_id?: string | null;
  menu_icon?: string | null;
  menu_active?: string | null;
  menu_hover?: string | null;
  menu_color?: string | null;
  status: StatusData;
  created_at: string;
  updated_at: string;
}

export interface MenuTree extends Menu {
  children?: MenuTree[];
}
