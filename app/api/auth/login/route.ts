import { findUser } from "@/lib/backend/store";
import { cookies } from "next/headers";

export async function POST(request: Request) {
  const { email, password } = await request.json();

  if (!email || !password) {
    return Response.json({ message: "Email and password are required." }, { status: 400 });
  }

  const user = await findUser(email);
  if (!user || user.password !== password) {
    return Response.json({ message: "Invalid email or password." }, { status: 401 });
  }

  const cookieStore = await cookies();
  cookieStore.set("user_id", user.id, { httpOnly: true, path: "/", sameSite: "lax" });

  return Response.json({ message: "Login successful." }, { status: 200 });
}
