import { createPlan } from "../api/tripPicksApi";
import { useCreatedPlan } from "../context/CreatedPlanContext";
import { useSavedActivities } from "../context/SavedActivitiesContext";
import { useToast } from "../context/ToastContext";
import type { PlanPayload } from "../types";
import { Modal } from "./shared/Modal";
import { PlanForm } from "./PlanForm";

type Props = {
  onClose: () => void;
  onCreated: (planId: string) => void;
};

export const CreatePlanModal = ({ onClose, onCreated }: Props) => {
  const { setCreatedPlanId } = useCreatedPlan();
  const { savedActivities } = useSavedActivities();
  const { showToast } = useToast();

  const handleSubmit = async (payload: PlanPayload) => {
    try {
      const plan = await createPlan(payload);
      setCreatedPlanId(plan.id);
      onCreated(plan.id);
    } catch (error) {
      showToast("Failed to create plan. Please try again.", "error");
      throw error;
    }
  };

  return (
    <Modal
      className="plan-modal"
      onClose={onClose}
      title="Create plan"
      titleId="create-plan-title"
    >
      <PlanForm
        activities={savedActivities}
        activityHelperText="Saved activities help you build a plan. Removing them will not change plans you have already created."
        defaultSelectedActivityIds={savedActivities.map(
          (activity) => activity.id,
        )}
        submitLabel="Create plan"
        onSubmit={handleSubmit}
      />
    </Modal>
  );
};
