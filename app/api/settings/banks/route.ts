import { getAuthenticatedUserId } from "@/lib/backend/common/auth";
import { registrationService } from "@/lib/backend/modules/registration/service";
import type { BankAccount } from "@/lib/backend/types";

export async function GET() {
  const userId = await getAuthenticatedUserId();
  if (!userId) return Response.json({}, { status: 401 });

  return Response.json(await registrationService.listBankAccounts({ userId }));
}

export async function POST(request: Request) {
  const userId = await getAuthenticatedUserId();
  if (!userId) return Response.json({}, { status: 401 });

  const payload = (await request.json()) as Partial<BankAccount>;
  if (!payload.bankName || !payload.accountNumber) {
    return Response.json({ message: "bankName and accountNumber are required" }, { status: 400 });
  }

  return Response.json(await registrationService.createBankAccount({ userId, payload }), { status: 201 });
}
