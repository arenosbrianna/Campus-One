import { createResource, deleteResource, listResource, updateResource } from "@/lib/backend/store";
import type { ResourceServiceContract } from "./interfaces";

export const resourceService: ResourceServiceContract = {
  list({ resource, search }) {
    return listResource(resource, search);
  },

  create({ resource, payload }) {
    return createResource(resource, payload);
  },

  update({ resource, recordId, payload }) {
    return updateResource(resource, recordId, payload);
  },

  delete({ resource, recordId }) {
    return deleteResource(resource, recordId);
  },
};
