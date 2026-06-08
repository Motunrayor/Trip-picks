import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useCreatedPlan } from "./CreatedPlanContext";
import { useToast } from "./ToastContext";
import type { Activity } from "../types";

type SavedActivitiesContextValue = {
  savedActivities: Activity[];
  saveActivity: (activity: Activity) => void;
  unsaveActivity: (activityId: string) => void;
  isSaved: (activityId: string) => boolean;
  clearSavedActivities: () => void;
};

const STORAGE_KEY = "trip-picks:saved-activities";
const SavedActivitiesContext = createContext<SavedActivitiesContextValue | undefined>(undefined);

export const SavedActivitiesProvider = ({ children }: { children: React.ReactNode }) => {
  const { createdPlanId } = useCreatedPlan();
  const { showToast } = useToast();
  const [savedActivities, setSavedActivities] = useState<Activity[]>(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as Activity[]) : [];
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedActivities));
  }, [savedActivities]);

  const saveActivity = useCallback((activity: Activity) => {
    setSavedActivities((current) =>
      current.some((item) => item.id === activity.id) ? current : [...current, activity]
    );
  }, []);

  const unsaveActivity = useCallback(
    (activityId: string) => {
      const activityIsSaved = savedActivities.some((activity) => activity.id === activityId);
      setSavedActivities((current) => current.filter((activity) => activity.id !== activityId));

      if (activityIsSaved) {
        showToast(
          createdPlanId ? "Removed from saved. Existing plans are not affected." : "Removed from saved.",
          "success"
        );
      }
    },
    [createdPlanId, savedActivities, showToast]
  );

  const isSaved = useCallback(
    (activityId: string) => savedActivities.some((activity) => activity.id === activityId),
    [savedActivities]
  );

  const clearSavedActivities = useCallback(() => {
    const hasSavedActivities = savedActivities.length > 0;
    setSavedActivities([]);

    if (hasSavedActivities) {
      showToast("Saved activities cleared. Existing plans are still available from View Plan.", "success");
    }
  }, [savedActivities, showToast]);

  const value = useMemo(
    () => ({ savedActivities, saveActivity, unsaveActivity, isSaved, clearSavedActivities }),
    [clearSavedActivities, isSaved, saveActivity, savedActivities, unsaveActivity]
  );

  return <SavedActivitiesContext.Provider value={value}>{children}</SavedActivitiesContext.Provider>;
};

export const useSavedActivities = () => {
  const context = useContext(SavedActivitiesContext);

  if (!context) {
    throw new Error("useSavedActivities must be used within SavedActivitiesProvider");
  }

  return context;
};
