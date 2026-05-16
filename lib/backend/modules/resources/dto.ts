import type { BackendRecord, ResourceName } from "@/lib/backend/types";

export interface ListResourceDto {
  resource: ResourceName;
  search?: string;
}

export interface CreateResourceDto {
  resource: ResourceName;
  payload: BackendRecord;
}

export interface UpdateResourceDto {
  resource: ResourceName;
  recordId: string;
  payload: BackendRecord;
}

export interface DeleteResourceDto {
  resource: ResourceName;
  recordId: string;
}
