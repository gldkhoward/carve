import { AppSidebar } from "@/components/sully/app-sidebar"
import { ChatHeader } from "@/components/sully/chat-header"
import { ChatInput } from "@/components/sully/chat-input"
import { MessageBubble } from "@/components/sully/chat-message"
import { ScrollArea } from "@/components/ui/scroll-area"
import { TooltipProvider } from "@/components/ui/tooltip"
import { sampleMessages } from "@/lib/sully-data"

export default function Home() {
  return (
    <TooltipProvider>
      <div className="flex h-screen w-full overflow-hidden bg-background">
        <AppSidebar />

        <main className="flex min-w-0 flex-1 flex-col">
          <ChatHeader />

          <ScrollArea className="flex-1">
            <div className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-6 py-10">
              <ConversationIntro />
              {sampleMessages.map((m) => (
                <MessageBubble key={m.id} message={m} />
              ))}
            </div>
          </ScrollArea>

          <ChatInput />
        </main>
      </div>
    </TooltipProvider>
  )
}

function ConversationIntro() {
  return (
    <div className="flex flex-col gap-2 border-b border-border/70 pb-8">
      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
        Today · 2:14 pm
      </span>
      <h2 className="font-serif text-[26px] font-medium leading-tight tracking-tight text-foreground sm:text-[30px] text-balance">
        Build a business that runs without you.
      </h2>
      <p className="max-w-xl text-[14px] leading-relaxed text-muted-foreground text-pretty">
        A private session with Stephen. More profit, more freedom — the Black
        Diamond way. Everything you save here flows into your Action Plan.
      </p>
    </div>
  )
}
