import { getAuthenticatedUserId } from "@/lib/backend/common/auth";
import { schoolService } from "@/lib/backend/modules/school/service";

export async function POST(request: Request) {
  const userId = await getAuthenticatedUserId();
  if (!userId) return Response.json({}, { status: 401 });

  const payload = await request.json();
  return Response.json(await schoolService.submitRegistration({ userId, payload }));
}
