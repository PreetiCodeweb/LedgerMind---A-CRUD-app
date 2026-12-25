import { Suspense } from "react";
import { OverviewView, type OverviewData } from "@/components/desk/overview-view";
import { bootDesk } from "@/lib/boot";
import { getOverview } from "@/lib/desk";
import { getSessionUser } from "@/lib/session";

async function OverviewContent() {
  await bootDesk();
  const [overview, user] = await Promise.all([getOverview(), getSessionUser()]);
  return <OverviewView data={overview as OverviewData} analyst={user.name.split(" ")[0] || "Alex"} />;
}

export default function OverviewPage() {
  return (
    <Suspense fallback={<div className="desk-card p-8 text-sm text-[#6d6256]">Loading the desk…</div>}>
      <OverviewContent />
    </Suspense>
  );
}
