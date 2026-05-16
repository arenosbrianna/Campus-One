export interface DashboardTotals {
  classes: number;
  subjects: number;
  students: number;
  employees: number;
  accounts: number;
  fees: number;
  salary: number;
  attendance: number;
}

export interface DashboardSummaryResponse {
  totals: DashboardTotals;
  activities: string[];
  actionLogs: Array<{
    id: string;
    label: string;
    module: string;
    createdAt: string;
  }>;
}

export interface DashboardServiceContract {
  getSummary(): Promise<DashboardSummaryResponse>;
}
