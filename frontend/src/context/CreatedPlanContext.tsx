import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

type CreatedPlanContextValue = {
  createdPlanId: string | null;
  setCreatedPlanId: (planId: string) => void;
  clearCreatedPlanId: () => void;
};

const STORAGE_KEY = "trip-picks:created-plan-id";
const CreatedPlanContext = createContext<CreatedPlanContextValue | undefined>(undefined);

export const CreatedPlanProvider = ({ children }: { children: React.ReactNode }) => {
  const [createdPlanId, setCreatedPlanIdState] = useState<string | null>(() => {
    return window.localStorage.getItem(STORAGE_KEY);
  });

  useEffect(() => {
    if (createdPlanId) {
      window.localStorage.setItem(STORAGE_KEY, createdPlanId);
    } else {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, [createdPlanId]);

  const setCreatedPlanId = useCallback((planId: string) => {
    setCreatedPlanIdState(planId);
  }, []);

  const clearCreatedPlanId = useCallback(() => {
    setCreatedPlanIdState(null);
  }, []);

  const value = useMemo(
    () => ({ createdPlanId, setCreatedPlanId, clearCreatedPlanId }),
    [clearCreatedPlanId, createdPlanId, setCreatedPlanId]
  );

  return <CreatedPlanContext.Provider value={value}>{children}</CreatedPlanContext.Provider>;
};

export const useCreatedPlan = () => {
  const context = useContext(CreatedPlanContext);

  if (!context) {
    throw new Error("useCreatedPlan must be used within CreatedPlanProvider");
  }

  return context;
};
