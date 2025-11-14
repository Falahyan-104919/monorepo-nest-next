import { EmployeeStatus, EmployeeStatusASN } from "../common";

export interface Employee {
  id: string;
  fullname: string | null;
  nip: string;
  status: EmployeeStatus;
  status_asn: EmployeeStatusASN;
}
