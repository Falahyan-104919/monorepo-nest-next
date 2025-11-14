import { EmployeeStatusASNEnum, EmployeeStatusEnum } from "../../common/status.types";

export interface CreateEmployeeDto {
  id?: string; // optional (UUID generated)
  fullname?: string;
  nip: string;
  status?: EmployeeStatusEnum;
  status_asn?: EmployeeStatusASNEnum;
}
