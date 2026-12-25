import { Suspense } from "react";
import { ClientsDesk } from "@/components/desk/clients-desk";
import { bootDesk } from "@/lib/boot";
import { listClients } from "@/lib/desk";

async function ClientsContent({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  await bootDesk();
  const params = await searchParams;
  const query = params.q ?? "";
  const clients = await listClients(query || undefined, undefined, "risk");
  return <ClientsDesk initialClients={clients} initialQuery={query} />;
}

export default function ClientsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  return (
    <Suspense fallback={<div className="desk-card p-8 text-sm text-[#6d6256]">Loading clients…</div>}>
      <ClientsContent searchParams={searchParams} />
    </Suspense>
  );
}
