import { dashboardSummary } from "@/lib/backend/store";
import type { DashboardServiceContract } from "./interfaces";

export const dashboardService: DashboardServiceContract = {
  getSummary() {
    return dashboardSummary();
  },
};
