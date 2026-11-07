import { Status } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";

export async function getWorks(status: Status) {
  return prisma.work.findMany({
    where: { status },
  });
}
