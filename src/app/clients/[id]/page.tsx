import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ClientDetail } from "@/components/desk/client-detail";
import { bootDesk } from "@/lib/boot";
import { clientPortfolio, getClient, listTickets } from "@/lib/desk";
import { listNotes } from "@/lib/stores";

async function ClientDetailContent({ params }: { params: Promise<{ id: string }> }) {
  await bootDesk();
  const { id } = await params;
  const client = await getClient(id);
  if (!client) notFound();
  const [book, notes, tickets] = await Promise.all([
    clientPortfolio(id),
    listNotes(undefined, id),
    listTickets(),
  ]);
  return (
    <ClientDetail
      initial={{
        client,
        book,
        notes,
        tickets: tickets.filter((ticket) => ticket.client_id === id),
      }}
    />
  );
}

export default function ClientDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<div className="desk-card p-8 text-sm text-[#6d6256]">Loading client…</div>}>
      <ClientDetailContent params={params} />
    </Suspense>
  );
}
