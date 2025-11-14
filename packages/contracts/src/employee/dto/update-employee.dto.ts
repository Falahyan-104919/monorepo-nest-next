import { EmployeeStatusASNEnum, EmployeeStatusEnum } from "../../common/status.types";

export interface UpdateEmployeeDto {
  fullname?: string;
  status?: EmployeeStatusEnum;
  status_asn?: EmployeeStatusASNEnum;
}
