import { cookies } from "next/headers";
import { getSchoolForUser, updateSchoolForUser } from "@/lib/backend/store";

export async function GET() {
  const cookieStore = await cookies();
  const userId = cookieStore.get("user_id")?.value;
  if (!userId) return Response.json({}, { status: 401 });

  const school = await getSchoolForUser(userId);
  return Response.json(school);
}

export async function PATCH(request: Request) {
  const cookieStore = await cookies();
  const userId = cookieStore.get("user_id")?.value;
  if (!userId) return Response.json({}, { status: 401 });

  const payload = await request.json();
  const school = await updateSchoolForUser(userId, payload);
  return Response.json(school);
}
