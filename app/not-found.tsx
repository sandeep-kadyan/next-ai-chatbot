import Link from "next/link"

export default function NotFound() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-2xl font-semibold text-zinc-900">Page not found</h1>
      <p className="max-w-md text-sm text-zinc-500">
        This chat or page does not exist. Start from home or pick a conversation from the sidebar.
      </p>
      <Link
        href="/"
        className="rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-violet-700"
      >
        Go home
      </Link>
    </div>
  )
}
