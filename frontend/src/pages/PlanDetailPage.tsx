import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getPlanById } from "../api/tripPicksApi";
import { EmptyState, ErrorState, LoadingState } from "../components/shared/Feedback";
import { Pagination } from "../components/shared/Pagination";
import { useCreatedPlan } from "../context/CreatedPlanContext";
import { useAsyncData } from "../hooks/useAsyncData";
import { formatDate, formatDuration } from "../utils/format";
import { clampPage, getPageItems, getTotalPages } from "../utils/pagination";

const PLAN_ACTIVITY_PAGE_SIZE = 3;

export const PlanDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { clearCreatedPlanId, createdPlanId } = useCreatedPlan();
  const { data: plan, error, loading } = useAsyncData(() => getPlanById(id!), [id]);
  const [activityPage, setActivityPage] = useState(1);
  const planNotFound = error === "Plan not found";

  const totalActivityPages = plan ? getTotalPages(plan.activities.length, PLAN_ACTIVITY_PAGE_SIZE) : 1;
  const displayActivityPage = clampPage(activityPage, totalActivityPages);
  const visibleActivities = useMemo(() => {
    return plan ? getPageItems(plan.activities, displayActivityPage, PLAN_ACTIVITY_PAGE_SIZE) : [];
  }, [displayActivityPage, plan]);

  useEffect(() => {
    if (planNotFound && id === createdPlanId) {
      clearCreatedPlanId();
    }
  }, [clearCreatedPlanId, createdPlanId, id, planNotFound]);

  useEffect(() => {
    setActivityPage(1);
  }, [id]);

  const updateActivityPage = (page: number) => {
    setActivityPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="page-stack">
      {loading ? <LoadingState /> : null}
      {planNotFound ? <EmptyState title="Plan not found" message="Create a new plan from the activities page when you are ready." /> : null}
      {error && !planNotFound ? <ErrorState title="Could not load plan" message={error} /> : null}
      {!loading && !error && !plan ? <EmptyState title="Plan not found" /> : null}
      {plan ? (
        <>
          <section className="page-heading">
            <div>
              <p className="eyebrow">{formatDate(plan.date)}</p>
              <h1>{plan.name}</h1>
              {plan.notes ? <p className="lead">{plan.notes}</p> : null}
            </div>
            <Link className="button secondary" to={`/plans/${plan.id}/edit`}>
              Edit plan
            </Link>
          </section>
          <section className="activity-grid">
            {visibleActivities.map((activity) => (
              <article className="activity-card" key={activity.id}>
                <img src={activity.imageUrl} alt={activity.title} />
                <div className="card-body">
                  <p className="eyebrow">{activity.category}</p>
                  <h2>{activity.title}</h2>
                  <p className="muted">{activity.area}</p>
                  <div className="meta-row">
                    <span>{activity.rating.toFixed(1)} rating</span>
                    <span>{formatDuration(activity.durationMinutes)}</span>
                  </div>
                </div>
              </article>
            ))}
          </section>
          <Pagination
            currentPage={displayActivityPage}
            pageSize={PLAN_ACTIVITY_PAGE_SIZE}
            totalItems={plan.activities.length}
            label="Plan activity"
            onPageChange={updateActivityPage}
          />
        </>
      ) : null}
    </div>
  );
};
