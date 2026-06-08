export type Activity = {
  id: string;
  title: string;
  category: string;
  area: string;
  durationMinutes: number;
  priceLevel: number;
  rating: number;
  imageUrl: string;
  description: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
};

export type Plan = {
  id: string;
  name: string;
  date: string;
  notes?: string | null;
  activities: Activity[];
  createdAt: string;
  updatedAt: string;
};

export type PlanPayload = {
  name: string;
  date: string;
  notes?: string;
  activityIds: string[];
};

export type ActivityFilters = {
  q?: string;
  category?: string;
  area?: string;
};

export type ApiError = {
  success: false;
  message: string;
  errors?: { field: string; message: string }[];
};
