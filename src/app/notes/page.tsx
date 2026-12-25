import { Suspense } from "react";
import { NotesDesk, type Note } from "@/components/desk/notes-desk";
import { bootDesk } from "@/lib/boot";
import { listNotes } from "@/lib/stores";

async function NotesContent() {
  await bootDesk();
  const notes = await listNotes();
  return <NotesDesk initialNotes={notes as Note[]} />;
}

export default function NotesPage() {
  return (
    <Suspense fallback={<div className="desk-card p-8 text-sm text-[#6d6256]">Loading notes…</div>}>
      <NotesContent />
    </Suspense>
  );
}
