import { Status } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";

export async function getWorks(status: Status) {
  return prisma.work.findMany({
    where: { status },
  });
}

export async function getWork(id: number, status: Status) {
  return prisma.work.findUnique({
    where: { id, status },
  });
}
