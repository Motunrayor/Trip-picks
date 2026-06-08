import type { Prisma } from "@prisma/client";
import { prisma } from "../utils/prisma.js";

type ActivityFilters = {
  q?: string;
  category?: string;
  area?: string;
};

export type { ActivityFilters };

export const getActivities = async (filters: ActivityFilters) => {
  const where: Prisma.ActivityWhereInput = {};

  if (filters.category) {
    where.category = { equals: filters.category, mode: "insensitive" };
  }

  if (filters.area) {
    where.area = { equals: filters.area, mode: "insensitive" };
  }

  if (filters.q) {
    const tagQuery = filters.q.toLowerCase();
    where.OR = [
      { title: { contains: filters.q, mode: "insensitive" } },
      { category: { contains: filters.q, mode: "insensitive" } },
      { area: { contains: filters.q, mode: "insensitive" } },
      { tags: { has: tagQuery } }
    ];
  }

  return prisma.activity.findMany({
    where,
    orderBy: [{ rating: "desc" }, { title: "asc" }]
  });
};

export const getActivityById = (id: string) => {
  return prisma.activity.findUnique({ where: { id } });
};

export const activitiesExist = async (activityIds: string[]) => {
  const uniqueIds = [...new Set(activityIds)];
  const count = await prisma.activity.count({
    where: { id: { in: uniqueIds } }
  });

  return count === uniqueIds.length;
};
