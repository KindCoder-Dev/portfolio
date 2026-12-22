"use server";

import { createOrder } from "@/lib/orders";
import { redirect } from "next/navigation";
import z from "zod";

const orderSchema = z.object({
  name: z.string().trim().min(1, "Введите имя"),
  email: z.email("Введите почту, например name@example.com"),
  message: z.string().trim().min(4, "Минимум 4 символа"),
});

export type OrderState = {
  errors?: { name?: string[]; email?: string[]; message?: string[] };
  values?: { name: string; email: string; message: string };
  failed?: boolean;
};

export async function sendOrder(
  _prevState: OrderState,
  formData: FormData,
): Promise<OrderState> {
  const values = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  const result = orderSchema.safeParse(values);

  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors, values };
  }

  try {
    await createOrder(result.data);
  } catch (error) {
    console.error(error);
    return {
      failed: true,
      values,
    };
  }
  redirect("/order/thanks");
}
