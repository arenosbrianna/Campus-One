import type { BackendRecord } from "@/lib/backend/types";
import type { CreateResourceDto, DeleteResourceDto, ListResourceDto, UpdateResourceDto } from "./dto";

export interface ResourceServiceContract {
  list(dto: ListResourceDto): Promise<BackendRecord[]>;
  create(dto: CreateResourceDto): Promise<BackendRecord>;
  update(dto: UpdateResourceDto): Promise<BackendRecord | null>;
  delete(dto: DeleteResourceDto): Promise<boolean>;
}
