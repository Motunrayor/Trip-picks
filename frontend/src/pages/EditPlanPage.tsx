import { useNavigate, useParams } from "react-router-dom";
import { getActivities, getPlanById, updatePlan } from "../api/tripPicksApi";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "../components/shared/Feedback";
import { PlanForm } from "../components/PlanForm";
import { useToast } from "../context/ToastContext";
import { useAsyncData } from "../hooks/useAsyncData";
import type { PlanPayload } from "../types";

export const EditPlanPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const planState = useAsyncData(() => getPlanById(id!), [id]);
  const activityState = useAsyncData(() => getActivities(), []);

  const handleSubmit = async (payload: PlanPayload) => {
    try {
      const plan = await updatePlan(id!, payload);
      showToast("Plan updated successfully.", "success");
      navigate(`/plans/${plan.id}`);
    } catch (error) {
      showToast("Failed to update plan. Please try again.", "error");
      throw error;
    }
  };

  const loading = planState.loading || activityState.loading;
  const error = planState.error ?? activityState.error;

  return (
    <div className="page-stack narrow">
      <section className="page-heading">
        <div>
          <h1>Edit plan</h1>
        </div>
      </section>
      {loading ? <LoadingState /> : null}
      {error ? (
        <ErrorState title="Could not load editor" message={error} />
      ) : null}
      {!loading && !error && (!planState.data || !activityState.data) ? (
        <EmptyState title="Plan not found" />
      ) : null}
      {!loading && !error && planState.data && activityState.data ? (
        <PlanForm
          activities={activityState.data}
          initialPlan={planState.data}
          submitLabel="Save changes"
          onSubmit={handleSubmit}
        />
      ) : null}
    </div>
  );
};
