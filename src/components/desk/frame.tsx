import { bootDesk } from "@/lib/boot";
import { listTickets } from "@/lib/desk";
import { getSessionUser } from "@/lib/session";
import { storeStatus } from "@/lib/stores";
import { DeskShell } from "@/components/desk/shell";

export async function DeskFrame({ children }: { children: React.ReactNode }) {
  await bootDesk();
  const [user, stores, tickets] = await Promise.all([
    getSessionUser(),
    storeStatus(),
    listTickets(undefined, "High"),
  ]);
  const alerts = tickets
    .filter((row) => row.status === "Open")
    .slice(0, 6)
    .map((row) => ({ id: row.id, title: row.title, client_name: row.client_name }));

  return (
    <DeskShell session={{ user, stores }} alerts={alerts}>
      {children}
    </DeskShell>
  );
}
