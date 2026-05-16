import { createUser, findUser } from "@/lib/backend/store";
import { cookies } from "next/headers";

export async function POST(request: Request) {
  const { email, password } = await request.json();

  if (!email || !password) {
    return Response.json({ message: "Email and password are required." }, { status: 400 });
  }

  const existing = await findUser(email);
  if (existing) {
    return Response.json({ message: "An account with this email already exists." }, { status: 409 });
  }

  const user = await createUser(email, password);

  const cookieStore = await cookies();
  cookieStore.set("user_id", user.id, { httpOnly: true, path: "/", sameSite: "lax" });

  return Response.json({ message: "Account created successfully." }, { status: 201 });
}
