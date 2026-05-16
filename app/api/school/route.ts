import { getAuthenticatedUserId } from "@/lib/backend/common/auth";
import { schoolService } from "@/lib/backend/modules/school/service";

export async function GET() {
  const userId = await getAuthenticatedUserId();
  if (!userId) return Response.json({}, { status: 401 });

  const school = await schoolService.getProfile({ userId });
  return Response.json(school);
}

export async function PATCH(request: Request) {
  const userId = await getAuthenticatedUserId();
  if (!userId) return Response.json({}, { status: 401 });

  const payload = await request.json();
  const school = await schoolService.updateProfile({ userId, payload });
  return Response.json(school);
}
