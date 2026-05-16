import { getActiveChild } from "@/components/dashboard/data";
import { ResourceManager } from "@/components/dashboard/ResourceManager";
import { resourceConfigs } from "@/components/dashboard/resourceConfig";
import { AppLayout } from "@/components/layout/AppLayout";
import { SectionHeader } from "@/components/ui/SectionHeader";

type PageProps = {
  searchParams: Promise<{ tab?: string | string[] }>;
};

export default async function ClassesPage({ searchParams }: PageProps) {
  const { tab } = await searchParams;
  const activeSubtab = getActiveChild("/classes", tab);
  const activeTitle = activeSubtab?.label ?? "All Classes";

  return (
    <AppLayout>
      <div className="space-y-8">
        <SectionHeader
          title={activeSubtab ? `Classes / ${activeTitle}` : "Classes"}
          description=""
          action="Add Class"
          actionHref="/classes?tab=new-class"
        />
        <ResourceManager config={resourceConfigs.classes} activeSubtab={activeTitle} />
      </div>
    </AppLayout>
  );
}
