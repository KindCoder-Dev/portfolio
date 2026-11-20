"use server";

import { auth } from "@/lib/auth";
import { APIError } from "better-auth";
import { redirect } from "next/navigation";
import z from "zod";

const loginSchema = z.object({
  email: z.email("Введите почту"),
  password: z.string().min(1, "Введите пароль"),
});

type LoginInput = z.infer<typeof loginSchema>;

export type LoginState = {
  fieldErrors?: Partial<Record<keyof LoginInput, string[]>>;
  error?: string;
  email?: LoginInput["email"];
};

export async function signIn(
  _prevState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const raw = {
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
  };

  const result = loginSchema.safeParse(raw);

  if (!result.success) {
    return {
      fieldErrors: z.flattenError(result.error).fieldErrors,
      email: raw.email,
    };
  }

  try {
    await auth.api.signInEmail({ body: result.data });
  } catch (error) {
    if (error instanceof APIError) {
      return { error: "Неверная почта или пароль", email: raw.email };
    }
    throw error;
  }
  redirect("/admin");
}
