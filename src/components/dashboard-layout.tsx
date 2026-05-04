import { VantageSidebar } from "@/components/vantage-sidebar";
import { StudioWorkspace } from "@/components/studio-workspace";
import { InsightRail } from "@/components/insight-rail";

/**
 * Carve.ai — Three-column dashboard.
 *
 * Left:    The "Vantage" Sidebar (Chat, Action Plans, Resource Vault, Profile)
 * Center:  The "Studio" Workspace (large curved canvas, chat with serif coach voice)
 * Right:   The "Insight Rail" (Current Play · Retrieved Resources · Sully's Tip)
 */
export function DashboardLayout() {
  return (
    <div className="flex h-dvh w-full bg-background">
      <VantageSidebar />
      <div className="flex flex-1 min-w-0 gap-4 py-6 pr-2 md:pr-4 xl:pr-0">
        <StudioWorkspace />
        <InsightRail />
      </div>
    </div>
  );
}
