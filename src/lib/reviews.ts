import { prisma } from "@/lib/prisma";

export async function getReviews(limit: number) {
  return prisma.review.findMany({
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    take: limit,
  });
}
