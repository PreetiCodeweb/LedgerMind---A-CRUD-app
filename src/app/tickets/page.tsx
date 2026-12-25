import { Suspense } from "react";
import { TicketsDesk } from "@/components/desk/tickets-desk";
import { bootDesk } from "@/lib/boot";
import { listTickets } from "@/lib/desk";

async function TicketsContent() {
  await bootDesk();
  const tickets = await listTickets();
  return <TicketsDesk initialTickets={tickets} />;
}

export default function TicketsPage() {
  return (
    <Suspense fallback={<div className="desk-card p-8 text-sm text-[#6d6256]">Loading tickets…</div>}>
      <TicketsContent />
    </Suspense>
  );
}
