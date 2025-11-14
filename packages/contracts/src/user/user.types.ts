import { StatusData } from "../common";

export interface User {
  id: string;
  username: string;
  is_online: boolean;
  status: StatusData;
  last_online: string;
}

export interface UserWithEmployee extends User {
  fullname: string | null;
  nip: string;
}

export interface UserWithRoles extends User {
  roles: string[];
}
