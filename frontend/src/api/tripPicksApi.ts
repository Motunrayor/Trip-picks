import { apiRequest } from "./client";
import type { Activity, ActivityFilters, Plan, PlanPayload } from "../types";

const toQueryString = (filters: ActivityFilters) => {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value) params.set(key, value);
  });

  const query = params.toString();
  return query ? `?${query}` : "";
};

export const getActivities = (filters: ActivityFilters = {}) => {
  return apiRequest<Activity[]>(`/activities${toQueryString(filters)}`);
};

export const getActivityById = (id: string) => {
  return apiRequest<Activity>(`/activities/${id}`);
};

export const createPlan = (payload: PlanPayload) => {
  return apiRequest<Plan>("/plans", {
    method: "POST",
    data: payload
  });
};

export const getPlanById = (id: string) => {
  return apiRequest<Plan>(`/plans/${id}`);
};

export const updatePlan = (id: string, payload: Partial<PlanPayload>) => {
  return apiRequest<Plan>(`/plans/${id}`, {
    method: "PATCH",
    data: payload
  });
};
