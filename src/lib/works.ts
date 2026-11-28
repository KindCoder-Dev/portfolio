import { Status } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";

export async function getWorks(status: Status, limit?: number) {
  return prisma.work.findMany({
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    where: { status },
    take: limit,
  });
}

export async function getWork(id: number, status: Status) {
  return prisma.work.findUnique({
    where: { id, status },
  });
}
