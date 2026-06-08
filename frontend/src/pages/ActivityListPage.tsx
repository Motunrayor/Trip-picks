import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getActivities } from "../api/tripPicksApi";
import { ActivityCard } from "../components/ActivityCard";
import { ActivityDetailModal } from "../components/ActivityDetailModal";
import { ActivityFilters } from "../components/ActivityFilters";
import { CreatePlanModal } from "../components/CreatePlanModal";
import { EmptyState, ErrorState, LoadingState } from "../components/shared/Feedback";
import { Pagination } from "../components/shared/Pagination";
import { useSavedActivities } from "../context/SavedActivitiesContext";
import { useToast } from "../context/ToastContext";
import { useAsyncData } from "../hooks/useAsyncData";
import type { Activity, ActivityFilters as Filters } from "../types";
import { clampPage, getPageItems, getTotalPages } from "../utils/pagination";

const PAGE_SIZE = 6;

const getFiltersFromParams = (params: URLSearchParams): Filters => ({
  q: params.get("q") ?? undefined,
  category: params.get("category") ?? undefined,
  area: params.get("area") ?? undefined
});

const getPageFromParams = (params: URLSearchParams) => {
  const page = Number(params.get("page") ?? "1");
  return Number.isInteger(page) && page > 0 ? page : 1;
};

export const ActivityListPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);
  const [createPlanOpen, setCreatePlanOpen] = useState(false);
  const { savedActivities } = useSavedActivities();
  const { showToast } = useToast();
  const filters = getFiltersFromParams(searchParams);
  const currentPage = getPageFromParams(searchParams);
  const { data: activities, error, loading } = useAsyncData(() => getActivities(filters), [searchParams.toString()]);
  const { data: allActivities } = useAsyncData(() => getActivities(), []);

  const categories = useMemo(
    () => [...new Set((allActivities ?? activities ?? []).map((activity) => activity.category))].sort(),
    [activities, allActivities]
  );
  const areas = useMemo(
    () => [...new Set((allActivities ?? activities ?? []).map((activity) => activity.area))].sort(),
    [activities, allActivities]
  );

  const totalPages = activities ? getTotalPages(activities.length, PAGE_SIZE) : 1;
  const displayPage = clampPage(currentPage, totalPages);

  const paginatedActivities = useMemo(() => {
    return activities ? getPageItems(activities, displayPage, PAGE_SIZE) : [];
  }, [activities, displayPage]);

  const updateParams = (nextFilters: Filters, page = 1) => {
    const params = new URLSearchParams();
    Object.entries(nextFilters).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    if (page > 1) params.set("page", String(page));
    setSearchParams(params);
  };

  const updateFilters = (nextFilters: Filters) => {
    updateParams(nextFilters, 1);
  };

  const updatePage = (page: number) => {
    updateParams(filters, page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCreatePlanClick = () => {
    if (savedActivities.length === 0) {
      showToast("Save at least one activity to create a plan.", "error");
      return;
    }

    setCreatePlanOpen(true);
  };

  const handlePlanCreated = () => {
    setCreatePlanOpen(false);
    showToast("Plan created successfully.", "success");
  };

  return (
    <div className="page-stack">
      <section className="page-heading">
        <div>
          <p className="eyebrow">Lagos guide</p>
          <h1>Recommended Activities</h1>
        </div>
      </section>
      <ActivityFilters filters={filters} categories={categories} areas={areas} onChange={updateFilters} />
      <section className="plan-cta">
        <div>
          <h2>Build a day plan from saved activities</h2>
          <p>Save activities you like, then turn them into a simple Lagos plan.</p>
        </div>
        <button
          className="button primary"
          type="button"
          title={savedActivities.length === 0 ? "Save at least one activity to create a plan." : "Create Plan"}
          onClick={handleCreatePlanClick}
        >
          Create Plan
        </button>
      </section>
      {loading ? <LoadingState /> : null}
      {error ? <ErrorState title="Could not load activities" message={error} /> : null}
      {!loading && !error && activities?.length === 0 ? (
        <EmptyState title="No activities found" message="Try a different search or clear the filters." />
      ) : null}
      {!loading && !error && activities && activities.length > 0 ? (
        <>
          <section className="activity-grid">
            {paginatedActivities.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} onOpen={setSelectedActivity} />
            ))}
          </section>
          <Pagination
            currentPage={displayPage}
            pageSize={PAGE_SIZE}
            totalItems={activities.length}
            label="Activity"
            onPageChange={updatePage}
          />
        </>
      ) : null}
      {selectedActivity ? <ActivityDetailModal activity={selectedActivity} onClose={() => setSelectedActivity(null)} /> : null}
      {createPlanOpen ? <CreatePlanModal onClose={() => setCreatePlanOpen(false)} onCreated={handlePlanCreated} /> : null}
    </div>
  );
};
