import { Suspense } from "react";
import { AdminDesk } from "@/components/desk/admin-desk";
import { bootDesk } from "@/lib/boot";
import { listScheduledTickets } from "@/lib/desk";
import { canSeeAdmin, getSessionUser } from "@/lib/session";

async function AdminContent() {
  await bootDesk();
  const user = await getSessionUser();
  if (!canSeeAdmin(user.role)) {
    return (
      <div className="desk-card p-8 text-sm text-[#b42318]">
        The admin dashboard is limited to admins. Switch to Admin to view.
      </div>
    );
  }
  const tickets = await listScheduledTickets();
  return <AdminDesk tickets={tickets} />;
}

export default function AdminPage() {
  return (
    <Suspense fallback={<div className="desk-card p-8 text-sm text-[#6d6256]">Loading the admin dashboard…</div>}>
      <AdminContent />
    </Suspense>
  );
}
