import { Suspense } from "react";
import { RiskDesk } from "@/components/desk/risk-desk";
import { bootDesk } from "@/lib/boot";
import { riskBoard } from "@/lib/desk";
import type { Client } from "@/lib/types";

async function RiskContent() {
  await bootDesk();
  const rows = (await riskBoard()) as (Client & { drivers: string[] })[];
  return <RiskDesk rows={rows} />;
}

export default function RiskPage() {
  return (
    <Suspense fallback={<div className="desk-card p-8 text-sm text-[#6d6256]">Loading risk monitor…</div>}>
      <RiskContent />
    </Suspense>
  );
}
