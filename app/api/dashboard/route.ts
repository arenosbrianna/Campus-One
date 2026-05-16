import { dashboardService } from "@/lib/backend/modules/dashboard/service";

export async function GET() {
  return Response.json(await dashboardService.getSummary());
}
