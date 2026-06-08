import { Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "../layouts/AppLayout";
import { ActivityListPage } from "../pages/ActivityListPage";
import { EditPlanPage } from "../pages/EditPlanPage";
import { PlanDetailPage } from "../pages/PlanDetailPage";

export const AppRoutes = () => (
  <Routes>
    <Route element={<AppLayout />}>
      <Route path="/" element={<ActivityListPage />} />
      <Route path="/activities" element={<ActivityListPage />} />
      <Route path="/plans/:id" element={<PlanDetailPage />} />
      <Route path="/plans/:id/edit" element={<EditPlanPage />} />
      <Route path="*" element={<Navigate to="/activities" replace />} />
    </Route>
  </Routes>
);
