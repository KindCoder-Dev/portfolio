"use server";

import { createOrder } from "@/lib/orders";
import { redirect } from "next/navigation";
import z from "zod";

const orderSchema = z.object({
  name: z.string().trim().min(1, "Введите имя"),
  email: z.email("Введите корректный адрес: abc@de.com"),
  message: z.string().trim().min(4, "Минимум 4 символа"),
});

export type OrderState = {
  errors?: { name?: string[], email?: string[], message?: string[] };
}

export async function sendOrder(_prevState: OrderState, formData: FormData): Promise<OrderState> {
  const result = orderSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  });

  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors };
  }

  await createOrder(result.data);
  redirect("/order/thanks");
}
