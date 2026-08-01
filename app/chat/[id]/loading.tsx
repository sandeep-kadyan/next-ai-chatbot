export default function ChatLoading() {
  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col bg-white sm:min-h-[calc(100vh-4rem)]">
      <div className="border-b border-zinc-100 bg-zinc-50/50 px-4 py-3 sm:px-6">
        <div className="h-3 w-16 animate-pulse rounded bg-zinc-200" />
        <div className="mt-2 h-6 w-48 max-w-full animate-pulse rounded bg-zinc-200" />
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-3 px-4 py-16">
        <div
          className="size-8 animate-spin rounded-full border-2 border-violet-600 border-t-transparent"
          aria-hidden
        />
        <p className="text-sm text-zinc-500">Opening chat…</p>
      </div>
    </div>
  )
}
