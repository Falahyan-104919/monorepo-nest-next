import { EmployeeStatus, EmployeeStatusASN } from "../../common/status.types";

export interface EmployeeResponseDto {
  id: string;
  fullname: string | null;
  nip: string;
  status: EmployeeStatus;
  status_asn: EmployeeStatusASN;
}
