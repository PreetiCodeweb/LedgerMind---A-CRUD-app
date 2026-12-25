import { Suspense } from "react";
import Link from "next/link";
import { PageState } from "@/components/desk/page-state";
import { bootDesk } from "@/lib/boot";
import { searchDesk } from "@/lib/desk";

async function SearchContent({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  await bootDesk();
  const q = (await searchParams).q ?? "";
  const data = await searchDesk(q);
  const empty = data.clients.length + data.portfolios.length + data.notes.length + data.tickets.length === 0;

  return (
    <>
      <h1 className="font-heading text-3xl">Search</h1>
      <p className="mb-4 text-[#6d6256]">{q ? `Results for “${q}”` : "Enter a client, portfolio, note, or ticket."}</p>
      <PageState empty={empty}>
        <div className="grid gap-4 md:grid-cols-2">
          <ResultCard title="Clients" empty="No matching clients.">
            {data.clients.map((client) => (
              <Link key={client.id} href={`/clients/${client.id}`} className="block rounded-lg px-2 py-1.5 hover:bg-[#f7f2ea]">
                <div className="font-medium">{client.name}</div>
                <div className="text-xs text-[#6d6256]">{client.id} · {client.email}</div>
              </Link>
            ))}
          </ResultCard>
          <ResultCard title="Portfolios" empty="No matching portfolios.">
            {data.portfolios.map((portfolio) => (
              <Link key={portfolio.id} href={`/portfolios/${portfolio.id}`} className="block rounded-lg px-2 py-1.5 hover:bg-[#f7f2ea]">
                <div className="font-medium">{portfolio.name}</div>
                <div className="text-xs text-[#6d6256]">{portfolio.id} · {portfolio.client_name}</div>
              </Link>
            ))}
          </ResultCard>
          <ResultCard title="Notes" empty="No matching notes.">
            {data.notes.map((note) => (
              <Link key={note.id} href="/notes" className="block rounded-lg px-2 py-1.5 hover:bg-[#f7f2ea]">
                <div className="font-medium">{note.title}</div>
                <div className="text-xs text-[#6d6256]">{note.id}</div>
              </Link>
            ))}
          </ResultCard>
          <ResultCard title="Tickets" empty="No matching tickets.">
            {data.tickets.map((ticket) => (
              <Link key={ticket.id} href="/tickets" className="block rounded-lg px-2 py-1.5 hover:bg-[#f7f2ea]">
                <div className="font-medium">{ticket.title}</div>
                <div className="text-xs text-[#6d6256]">{ticket.id} · {ticket.client_name}</div>
              </Link>
            ))}
          </ResultCard>
        </div>
      </PageState>
    </>
  );
}

export default function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  return (
    <Suspense fallback={<div className="desk-card p-8 text-sm text-[#6d6256]">Searching…</div>}>
      <SearchContent searchParams={searchParams} />
    </Suspense>
  );
}

function ResultCard({ title, empty, children }: { title: string; empty: string; children: React.ReactNode }) {
  const items = Array.isArray(children) ? children : [children];
  const hasItems = items.filter(Boolean).length > 0;
  return (
    <section className="desk-card p-4">
      <h2 className="mb-2 font-heading text-xl">{title}</h2>
      {hasItems ? <div className="space-y-1">{children}</div> : <p className="text-sm text-[#6d6256]">{empty}</p>}
    </section>
  );
}
