import Link from "next/link"
import type { ReactNode } from "react"

type SecondaryPageShellProps = {
  eyebrow?: string
  title: string
  description?: string
  children: ReactNode
}

export function SecondaryPageShell({
  eyebrow = "Paraogle",
  title,
  description,
  children,
}: SecondaryPageShellProps) {
  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col bg-white sm:min-h-[calc(100vh-4rem)]">
      <div className="border-b border-zinc-100 bg-gradient-to-b from-zinc-50/80 to-white px-4 py-10 sm:px-8">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-violet-600">
            {eyebrow}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            {title}
          </h1>
          {description ? (
            <p className="mt-3 max-w-2xl text-base text-zinc-500 sm:text-lg">
              {description}
            </p>
          ) : null}
          <div className="mt-6">
            <Link
              href="/"
              className="inline-flex h-10 items-center justify-center rounded-xl border border-violet-200 bg-white px-4 text-sm font-medium text-violet-800 shadow-sm transition-colors hover:bg-violet-50"
            >
              Back to home
            </Link>
          </div>
        </div>
      </div>
      <div className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-8">{children}</div>
    </div>
  )
}
