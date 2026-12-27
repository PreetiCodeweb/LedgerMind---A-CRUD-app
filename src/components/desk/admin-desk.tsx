import { PageState } from "@/components/desk/page-state";
import { PriorityBadge } from "@/components/desk/charts";
import type { Ticket } from "@/lib/types";

type ScheduledTicket = Ticket & { client_name: string };

function isTomorrow(iso: string) {
  const when = new Date(iso);
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return (
    when.getFullYear() === tomorrow.getFullYear() &&
    when.getMonth() === tomorrow.getMonth() &&
    when.getDate() === tomorrow.getDate()
  );
}

function formatWhen(iso: string | null | undefined) {
  if (!iso) return "Unscheduled";
  return new Date(iso).toLocaleString();
}

function TicketTable({ rows }: { rows: ScheduledTicket[] }) {
  return (
    <div className="desk-card overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="text-left text-[#6d6256]">
          <tr>
            <th className="p-3">Ticket</th>
            <th className="p-3">Client</th>
            <th className="p-3">Assignee</th>
            <th className="p-3">Scheduled</th>
            <th className="p-3">Status</th>
            <th className="p-3">Priority</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((ticket) => (
            <tr key={ticket.id} className="border-t border-[#efe6d8]">
              <td className="p-3">
                <div className="font-medium">{ticket.title}</div>
                <div className="text-xs text-[#6d6256]">{ticket.id}</div>
              </td>
              <td className="p-3">{ticket.client_name}</td>
              <td className="p-3">{ticket.assignee || "Unassigned"}</td>
              <td className="p-3">{formatWhen(ticket.scheduled_at)}</td>
              <td className="p-3">{ticket.status}</td>
              <td className="p-3"><PriorityBadge value={ticket.priority} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function AdminDesk({ tickets }: { tickets: ScheduledTicket[] }) {
  const tomorrow = tickets.filter((ticket) => ticket.scheduled_at && isTomorrow(ticket.scheduled_at));
  const upcoming = tickets.filter((ticket) => !ticket.scheduled_at || !isTomorrow(ticket.scheduled_at));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl">Admin</h1>
        <p className="text-[#6d6256]">Tomorrow’s ticket queue first, then other upcoming open work.</p>
      </div>
      <section className="space-y-3">
        <h2 className="font-heading text-xl">Tomorrow</h2>
        <PageState empty={tomorrow.length === 0}>
          <TicketTable rows={tomorrow} />
        </PageState>
      </section>
      <section className="space-y-3">
        <h2 className="font-heading text-xl">Upcoming</h2>
        <PageState empty={upcoming.length === 0}>
          <TicketTable rows={upcoming} />
        </PageState>
      </section>
    </div>
  );
}
