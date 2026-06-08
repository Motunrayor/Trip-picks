import { Prisma } from "@prisma/client";
import { prisma } from "../utils/prisma.js";
import { AppError } from "../utils/errors.js";
import { activitiesExist } from "./activityService.js";

type PlanInput = {
  name: string;
  date: string;
  notes?: string | null;
  activityIds: string[];
};

type PlanUpdateInput = Partial<PlanInput>;

const includeActivities = {
  planActivities: {
    include: {
      activity: true
    },
    orderBy: {
      createdAt: "asc"
    }
  }
} satisfies Prisma.PlanInclude;

const formatPlan = <T extends { planActivities?: { activity: unknown }[] }>(plan: T) => {
  const { planActivities, ...rest } = plan;
  return {
    ...rest,
    activities: planActivities?.map((item) => item.activity) ?? []
  };
};

const ensureActivitiesExist = async (activityIds: string[]) => {
  if (!(await activitiesExist(activityIds))) {
    throw new AppError("One or more activities do not exist", 400, [
      { field: "activityIds", message: "Activity IDs must reference existing activities" }
    ]);
  }
};

export const createPlan = async (input: PlanInput) => {
  await ensureActivitiesExist(input.activityIds);

  const plan = await prisma.plan.create({
    data: {
      name: input.name,
      date: new Date(input.date),
      notes: input.notes,
      planActivities: {
        create: [...new Set(input.activityIds)].map((activityId) => ({
          activity: { connect: { id: activityId } }
        }))
      }
    },
    include: includeActivities
  });

  return formatPlan(plan);
};

export const getPlanById = async (id: string) => {
  const plan = await prisma.plan.findUnique({
    where: { id },
    include: includeActivities
  });

  return plan ? formatPlan(plan) : null;
};

export const updatePlan = async (id: string, input: PlanUpdateInput) => {
  const existing = await prisma.plan.findUnique({ where: { id } });

  if (!existing) {
    return null;
  }

  if (input.activityIds !== undefined) {
    await ensureActivitiesExist(input.activityIds);
  }

  const plan = await prisma.$transaction(async (tx) => {
    if (input.activityIds !== undefined) {
      await tx.planActivity.deleteMany({ where: { planId: id } });

      const activityLinks = [...new Set(input.activityIds)].map((activityId) => ({
        planId: id,
        activityId
      }));

      if (activityLinks.length > 0) {
        await tx.planActivity.createMany({
          data: activityLinks,
          skipDuplicates: true
        });
      }
    }

    return tx.plan.update({
      where: { id },
      data: {
        ...(input.name !== undefined ? { name: input.name } : {}),
        ...(input.date !== undefined ? { date: new Date(input.date) } : {}),
        ...(input.notes !== undefined ? { notes: input.notes } : {})
      },
      include: includeActivities
    });
  });

  return formatPlan(plan);
};
