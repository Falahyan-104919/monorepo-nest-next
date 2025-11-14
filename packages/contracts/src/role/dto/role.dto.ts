import { StatusEnum } from "../../common/status.types";
import { IsNotEmpty, IsOptional, IsString, IsEnum } from "class-validator";

export class CreateRoleDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsEnum(StatusEnum)
  @IsOptional()
  status: StatusEnum = StatusEnum.ACTIVE;
}

export class UpdateRoleDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsEnum(StatusEnum)
  @IsOptional()
  status?: StatusEnum;
}
