import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

type User = typeof auth.$Infer.Session.user;

export async function getAdmin(): Promise<User | null> {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session || session.user.role !== "admin") {
    return null;
  }

  return session.user;
}

export async function requireAdmin(): Promise<User> {
  const admin = await getAdmin();

  if (!admin) {
    redirect("/login");
  }

  return admin;
}
