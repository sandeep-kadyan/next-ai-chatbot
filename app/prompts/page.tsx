import { SecondaryPageShell } from "@/components/custom/secondary-page-shell"
import { PromptLibrary } from "@/components/custom/prompt-library"

export default function PromptsPage() {
  return (
    <SecondaryPageShell
      title="Prompts library"
      description="Reusable starters that match your workspace — filter by category and search in real-time."
      eyebrow="Paraogle"
    >
      <PromptLibrary />
    </SecondaryPageShell>
  )
}
