import { ChatInputArea } from "@/components/custom/chat-input-area"
import { HeroSection } from "@/components/custom/hero-section"
import { PromptSuggestionGrid } from "@/components/custom/prompt-suggestion-grid"

export default function HomePage() {
  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col bg-white sm:min-h-[calc(100vh-4rem)]">
      <div className="flex flex-1 flex-col overflow-y-auto">
        <HeroSection />
        <PromptSuggestionGrid />
        <div className="flex-1" aria-hidden />
      </div>
      <ChatInputArea />
    </div>
  )
}
