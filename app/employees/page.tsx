import { getActiveChild } from "@/components/dashboard/data";
import { ResourceManager } from "@/components/dashboard/ResourceManager";
import { resourceConfigs } from "@/components/dashboard/resourceConfig";
import { AppLayout } from "@/components/layout/AppLayout";
import { SectionHeader } from "@/components/ui/SectionHeader";

type PageProps = {
  searchParams: Promise<{ tab?: string | string[] }>;
};

export default async function EmployeesPage({ searchParams }: PageProps) {
  const { tab } = await searchParams;
  const activeSubtab = getActiveChild("/employees", tab);
  const activeTitle = activeSubtab?.label ?? "All Employees";

  return (
    <AppLayout>
      <div className="space-y-8">
        <SectionHeader
          title={activeSubtab ? `Employees / ${activeTitle}` : "Employees"}
          description=""
          action="Add Employee"
          actionHref="/employees?tab=add-new"
        />
        <ResourceManager config={resourceConfigs.employees} activeSubtab={activeTitle} />
      </div>
    </AppLayout>
  );
}
