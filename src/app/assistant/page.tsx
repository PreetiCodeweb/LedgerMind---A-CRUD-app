import { Suspense } from "react";
import { AssistantDesk } from "@/components/desk/assistant-desk";
import { bootDesk } from "@/lib/boot";

async function AssistantContent({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  await bootDesk();
  const incoming = (await searchParams).q ?? "";
  return <AssistantDesk key={incoming || "default"} incoming={incoming} />;
}

export default function AssistantPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  return (
    <Suspense fallback={<div className="desk-card p-8 text-sm text-[#6d6256]">Loading assistant…</div>}>
      <AssistantContent searchParams={searchParams} />
    </Suspense>
  );
}
