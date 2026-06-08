import { Link, NavLink, Outlet } from "react-router-dom";
import { useCreatedPlan } from "../context/CreatedPlanContext";
import { useSavedActivities } from "../context/SavedActivitiesContext";

export const AppLayout = () => {
  const { savedActivities } = useSavedActivities();
  const { createdPlanId } = useCreatedPlan();

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link to="/" className="brand">
          Trip Picks
        </Link>
        <nav className="nav">
          <NavLink to="/">Activities</NavLink>
          {createdPlanId ? (
            <NavLink to={`/plans/${createdPlanId}`}>View Plan</NavLink>
          ) : null}
          <span className="saved-count">
            <span className="saved-count-number">{savedActivities.length}</span>
            saved
          </span>
        </nav>
      </header>
      <main className="main">
        <Outlet />
      </main>
    </div>
  );
};
