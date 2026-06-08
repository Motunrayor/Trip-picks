import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { CreatedPlanProvider } from "./context/CreatedPlanContext";
import { SavedActivitiesProvider } from "./context/SavedActivitiesContext";
import { ToastProvider } from "./context/ToastContext";
import { AppRoutes } from "./routes/AppRoutes";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <ToastProvider>
        <CreatedPlanProvider>
          <SavedActivitiesProvider>
            <AppRoutes />
          </SavedActivitiesProvider>
        </CreatedPlanProvider>
      </ToastProvider>
    </BrowserRouter>
  </React.StrictMode>
);
