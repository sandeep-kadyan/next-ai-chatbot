import { SecondaryPageShell } from "@/components/custom/secondary-page-shell"
import { SettingsWorkspaceForm } from "@/components/custom/settings-workspace-form"
import { ThemeModeSelector } from "@/components/custom/theme-mode-selector"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function SettingsPage() {
  return (
    <SecondaryPageShell
      title="Settings"
      description="Account and workspace preferences in the same visual language as the product home."
    >
      <div className="space-y-6">
        <Card className="rounded-2xl border-zinc-200/90 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Appearance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-medium text-zinc-900">Theme</p>
                <p className="mt-1 text-xs text-zinc-500">
                  Minimal palette selector (Natural / Zinc).
                </p>
              </div>
              <ThemeModeSelector />
            </div>
          </CardContent>
        </Card>

        <SettingsWorkspaceForm />
        <Card className="rounded-2xl border-zinc-200/90 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Billing</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-zinc-600">
              You are on <span className="font-semibold text-zinc-900">Paraogle PRO</span>.
              Word usage and plan changes can be wired to your backend here.
            </p>
          </CardContent>
        </Card>
      </div>
    </SecondaryPageShell>
  )
}
