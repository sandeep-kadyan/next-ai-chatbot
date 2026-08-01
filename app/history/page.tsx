import { SecondaryPageShell } from "@/components/custom/secondary-page-shell"
import { HistoryThreadList } from "@/components/custom/history-thread-list"

export default function HistoryPage() {
  return (
    <SecondaryPageShell
      title="History"
      description="Open any past conversation. Messages load in the main chat area."
    >
      <HistoryThreadList />
    </SecondaryPageShell>
  )
}
