import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";

export async function createOrder(
  data: Pick<Prisma.OrderCreateInput, "name" | "email" | "message">,
) {
  return prisma.order.create({ data });
}
