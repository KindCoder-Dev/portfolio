import { prisma } from "@/lib/prisma";


export async function createOrder(data: { name: string, email: string, message: string }) {
  return prisma.order.create({data});
}
