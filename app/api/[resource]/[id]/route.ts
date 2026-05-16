import { resourceService } from "@/lib/backend/modules/resources/service";
import { isResourceName } from "@/lib/backend/store";

export async function PATCH(request: Request, context: RouteContext<"/api/[resource]/[id]">) {
  const { resource, id } = await context.params;

  if (!isResourceName(resource)) {
    return Response.json({ message: "Unknown resource" }, { status: 404 });
  }

  const payload = await request.json();
  const updated = await resourceService.update({ resource, recordId: id, payload });

  if (!updated) {
    return Response.json({ message: "Record not found" }, { status: 404 });
  }

  return Response.json(updated);
}

export async function DELETE(_request: Request, context: RouteContext<"/api/[resource]/[id]">) {
  const { resource, id } = await context.params;

  if (!isResourceName(resource)) {
    return Response.json({ message: "Unknown resource" }, { status: 404 });
  }

  const deleted = await resourceService.delete({ resource, recordId: id });

  if (!deleted) {
    return Response.json({ message: "Record not found" }, { status: 404 });
  }

  return Response.json({ id, deleted: true });
}
