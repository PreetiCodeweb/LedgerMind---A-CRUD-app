import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PortfolioDetail } from "@/components/desk/portfolio-detail";
import { bootDesk } from "@/lib/boot";
import { getPortfolio } from "@/lib/desk";

async function PortfolioDetailContent({ params }: { params: Promise<{ id: string }> }) {
  await bootDesk();
  const { id } = await params;
  const book = await getPortfolio(id);
  if (!book) notFound();
  return <PortfolioDetail initial={book} />;
}

export default function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<div className="desk-card p-8 text-sm text-[#6d6256]">Loading portfolio…</div>}>
      <PortfolioDetailContent params={params} />
    </Suspense>
  );
}
