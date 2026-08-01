import { ChromeIcon } from "@/components/custom/chrome-icon"

export function HeroSection() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col items-center px-4 pb-8 pt-10 text-center sm:px-6 sm:pb-10 sm:pt-14">
      <h1 className="flex flex-wrap items-center justify-center gap-2 text-4xl font-bold tracking-tight sm:text-5xl">
        <span className="bg-gradient-to-r from-violet-600 via-violet-500 to-blue-500 bg-clip-text text-transparent">
          Paraogle
        </span>
        <span className="rounded-md bg-gradient-to-r from-violet-500 to-blue-500 px-2 py-0.5 text-xs font-bold uppercase leading-none text-white sm:text-sm">
          PRO
        </span>
      </h1>
      <p className="mt-3 max-w-xl text-base text-zinc-500 sm:text-lg">
        Your personalised AI-powered chatbot
      </p>
      <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-zinc-200/90 bg-zinc-50/90 px-4 py-2.5 text-sm text-zinc-700 shadow-sm">
        <ChromeIcon className="size-5 shrink-0" />
        <span className="font-medium">Get Paraogle for Chrome</span>
        <span className="hidden h-4 w-px bg-zinc-300 sm:block" aria-hidden />
        <span className="text-zinc-500">47.81 M generations until now</span>
      </div>
    </div>
  )
}
