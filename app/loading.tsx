export default function Loading() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 bg-white">
      <div
        className="size-8 animate-spin rounded-full border-2 border-violet-600 border-t-transparent"
        aria-hidden
      />
      <p className="text-sm text-zinc-500">Loading…</p>
    </div>
  )
}
