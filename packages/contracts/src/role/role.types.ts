import { StatusData } from "../common";

export interface Role {
  id: string;
  name: string;
  status: StatusData;
  created_at: string;
  updated_at: string;
}
