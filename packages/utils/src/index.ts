import { StatusEnum } from "@myorg/contracts";
import { StatusData } from "@repo/prisma";

export function mapStatusEnumToData(
  status: StatusEnum | undefined,
): StatusData {
  return status === StatusEnum.INACTIVE
    ? StatusData.INACTIVE
    : StatusData.ACTIVE;
}

export function asPrisma<T>(obj: unknown): T {
  return obj as T;
}
