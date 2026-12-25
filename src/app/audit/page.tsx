import { Suspense } from "react";
import { PageState } from "@/components/desk/page-state";
import { bootDesk } from "@/lib/boot";
import { listAudit } from "@/lib/desk";
import { canSeeAudit, getSessionUser } from "@/lib/session";

async function AuditContent() {
  await bootDesk();
  const user = await getSessionUser();
  if (!canSeeAudit(user.role)) {
    return (
      <div className="desk-card p-8 text-sm text-[#b42318]">
        Audit logs are limited to leads and admins. Switch to Ops lead or Admin to view.
      </div>
    );
  }
  const rows = await listAudit();
  return (
    <>
      <h1 className="font-heading text-3xl">Audit Logs</h1>
      <p className="mb-4 text-[#6d6256]">Who changed what, including confirmed agent writes. Switch to Ops lead or Admin to view.</p>
      <PageState empty={rows.length === 0}>
        <div className="desk-card overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-[#6d6256]">
              <tr><th className="p-3">When</th><th className="p-3">Actor</th><th className="p-3">Action</th><th className="p-3">Source</th><th className="p-3">Detail</th></tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="border-t border-[#efe6d8]">
                  <td className="p-3">{new Date(row.created_at).toLocaleString()}</td>
                  <td className="p-3">{row.actor} · {row.role}</td>
                  <td className="p-3">{row.action} {row.entity} {row.entity_id}</td>
                  <td className="p-3">{row.source}{row.source === "agent" ? " · confirmed" : ""}</td>
                  <td className="p-3">{row.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageState>
    </>
  );
}

export default function AuditPage() {
  return (
    <Suspense fallback={<div className="desk-card p-8 text-sm text-[#6d6256]">Loading audit logs…</div>}>
      <AuditContent />
    </Suspense>
  );
}
