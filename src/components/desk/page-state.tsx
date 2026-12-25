export function PageState({
  loading,
  error,
  empty,
  children,
}: {
  loading?: boolean;
  error?: string | null;
  empty?: boolean;
  children: React.ReactNode;
}) {
  if (loading) {
    return <div className="desk-card p-8 text-sm text-[#6d6256]">Loading the desk…</div>;
  }
  if (error) {
    return <div className="desk-card p-8 text-sm text-[#b42318]">{error}</div>;
  }
  if (empty) {
    return <div className="desk-card p-8 text-sm text-[#6d6256]">Nothing to show yet.</div>;
  }
  return <>{children}</>;
}
