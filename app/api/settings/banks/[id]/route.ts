import { getAuthenticatedUserId } from "@/lib/backend/common/auth";
import { registrationService } from "@/lib/backend/modules/registration/service";
import type { BankAccount } from "@/lib/backend/types";

export async function PATCH(request: Request, context: RouteContext<"/api/settings/banks/[id]">) {
  const userId = await getAuthenticatedUserId();
  if (!userId) return Response.json({}, { status: 401 });

  const { id } = await context.params;
  const payload = (await request.json()) as Partial<BankAccount>;
  return Response.json(await registrationService.updateBankAccount({ userId, bankAccountId: id, payload }));
}

export async function DELETE(_request: Request, context: RouteContext<"/api/settings/banks/[id]">) {
  const userId = await getAuthenticatedUserId();
  if (!userId) return Response.json({}, { status: 401 });

  const { id } = await context.params;
  const deleted = await registrationService.deleteBankAccount({ userId, bankAccountId: id });

  if (!deleted) {
    return Response.json({ message: "Bank account not found" }, { status: 404 });
  }

  return Response.json({ id, deleted: true });
}
