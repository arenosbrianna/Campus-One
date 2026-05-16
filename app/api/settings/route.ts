import { getAuthenticatedUserId } from "@/lib/backend/common/auth";
import { registrationService } from "@/lib/backend/modules/registration/service";
import type { RegistrationSettings } from "@/lib/backend/types";

export async function GET() {
  const userId = await getAuthenticatedUserId();
  if (!userId) return Response.json({}, { status: 401 });

  return Response.json(await registrationService.getSettings({ userId }));
}

export async function PATCH(request: Request) {
  const userId = await getAuthenticatedUserId();
  if (!userId) return Response.json({}, { status: 401 });

  const payload = (await request.json()) as Partial<RegistrationSettings>;
  return Response.json(await registrationService.updateSettings({ userId, payload }));
}
