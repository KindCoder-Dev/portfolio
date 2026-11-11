"use server";

import { createOrder } from "@/lib/orders";
import { redirect } from "next/navigation";
import z from "zod";

const orderSchema = z.object({
  name: z.string().trim().min(1),
  email: z.email(),
  message: z.string().trim().min(4),
});

export async function sendOrder(formData: FormData) {
  const result = orderSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  });

  if (!result.success) {
    console.log("не прошло", result.error.issues);
    return;
  }

  await createOrder(result.data);
  console.log("прошло", result.data);
  redirect("/order/thanks");
}
