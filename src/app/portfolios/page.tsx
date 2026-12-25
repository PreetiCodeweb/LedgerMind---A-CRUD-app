import { Suspense } from "react";
import { PortfoliosDesk } from "@/components/desk/portfolios-desk";
import { bootDesk } from "@/lib/boot";
import { listPortfolios } from "@/lib/desk";

async function PortfoliosContent() {
  await bootDesk();
  const rows = await listPortfolios();
  return <PortfoliosDesk initialRows={rows} />;
}

export default function PortfoliosPage() {
  return (
    <Suspense fallback={<div className="desk-card p-8 text-sm text-[#6d6256]">Loading portfolios…</div>}>
      <PortfoliosContent />
    </Suspense>
  );
}
