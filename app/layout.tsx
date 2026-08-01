import type { Metadata } from "next"
import { Inter } from "next/font/google"

import "./globals.css"

import { DashboardShell } from "@/components/layout/dashboard-shell"
import { ThemeProvider } from "@/components/theme/theme-provider"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Paraogle — AI chatbot",
  description: "Your personalised AI-powered chatbot",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <DashboardShell>{children}</DashboardShell>
        </ThemeProvider>
      </body>
    </html>
  )
}
