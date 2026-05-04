"use client"

import * as React from "react"
import {
  ArrowUp,
  CheckCircle2,
  Copy,
  Database,
  Menu,
  PanelRightOpen,
  Paperclip,
  Sparkles,
  StickyNote,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { SAMPLE_MESSAGES, type ChatMessage } from "@/lib/chat-data"

interface ChatStudioProps {
  onOpenSidebar?: () => void
  onOpenInsightRail?: () => void
}

export function ChatStudio({
  onOpenSidebar,
  onOpenInsightRail,
}: ChatStudioProps) {
  const [messages, setMessages] = React.useState<ChatMessage[]>(SAMPLE_MESSAGES)
  const [draft, setDraft] = React.useState("")
  const [streaming, setStreaming] = React.useState(false)
  const [streamedText, setStreamedText] = React.useState("")
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const formRef = React.useRef<HTMLFormElement>(null)

  React.useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    })
  }, [messages.length, streamedText])

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault()
    const text = draft.trim()
    if (!text || streaming) return
    const userMsg: ChatMessage = {
      id: `m-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: nowTime(),
    }
    setMessages((prev) => [...prev, userMsg])
    setDraft("")
    runStream(text)
  }

  const runStream = (prompt: string) => {
    setStreaming(true)
    setStreamedText("")
    const reply = composeStephenReply(prompt)
    let i = 0
    const interval = setInterval(() => {
      i += Math.max(2, Math.floor(reply.length / 80))
      setStreamedText(reply.slice(0, i))
      if (i >= reply.length) {
        clearInterval(interval)
        const stephenMsg: ChatMessage = {
          id: `m-${Date.now()}`,
          role: "stephen",
          content: reply,
          timestamp: nowTime(),
        }
        setMessages((prev) => [...prev, stephenMsg])
        setStreaming(false)
        setStreamedText("")
      }
    }, 28)
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      formRef.current?.requestSubmit()
    }
  }

  const updateFeedback = (id: string, feedback: "up" | "down") => {
    setMessages((prev) =>
      prev.map((m) =>
        m.id === id
          ? { ...m, feedback: m.feedback === feedback ? null : feedback }
          : m
      )
    )
  }

  const toggleSaved = (id: string) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, saved: !m.saved } : m))
    )
  }

  return (
    <section className="relative flex h-full min-h-0 flex-1 flex-col bg-background">
      {/* Top bar */}
      <header className="flex items-center gap-2 border-b border-border/60 px-4 py-3 sm:px-6">
        <Button
          variant="ghost"
          size="icon-sm"
          className="lg:hidden"
          aria-label="Open conversations"
          onClick={onOpenSidebar}
        >
          <Menu className="h-4 w-4" />
        </Button>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h1 className="truncate text-sm font-semibold text-foreground">
              Q4 hiring plan for engineering
            </h1>
            <Badge tone="primary">
              <Sparkles className="h-3 w-3" />
              Stephen
            </Badge>
          </div>
          <p className="truncate text-xs text-muted-foreground">
            Strategic counsel · Memory: Northwind operating context
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon-sm"
          className="xl:hidden"
          aria-label="Open insight rail"
          onClick={onOpenInsightRail}
        >
          <PanelRightOpen className="h-4 w-4" />
        </Button>
      </header>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto"
        aria-live="polite"
      >
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-5 py-10 sm:px-8">
          <DateDivider label="Today · 10:24" />
          {messages.map((m) => (
            <MessageBlock
              key={m.id}
              message={m}
              onFeedback={updateFeedback}
              onSave={toggleSaved}
            />
          ))}
          {streaming && <StreamingMessage text={streamedText} />}
        </div>
      </div>

      {/* Composer */}
      <div className="border-t border-border/60 bg-background px-4 pb-5 pt-4 sm:px-6">
        <form
          ref={formRef}
          onSubmit={submit}
          className="mx-auto w-full max-w-3xl"
        >
          <div className="rounded-[2rem] border border-border bg-card p-2 shadow-sm focus-within:ring-2 focus-within:ring-ring/30 focus-within:border-ring/40 transition-all">
            <Textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Ask Stephen anything about the business…"
              rows={2}
              className="min-h-[64px] resize-none border-0 bg-transparent px-4 py-3 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
            />
            <div className="flex items-center justify-between gap-2 px-2 pb-1.5 pt-1">
              <div className="flex items-center gap-1">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Attach file"
                >
                  <Paperclip className="h-4 w-4" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="gap-1.5 text-muted-foreground"
                >
                  <Database className="h-3.5 w-3.5" />
                  <span className="text-xs font-medium">3 sources</span>
                </Button>
              </div>
              <Button
                type="submit"
                variant="primary"
                size="md"
                disabled={!draft.trim() || streaming}
                aria-label="Send message"
                className="gap-1.5 px-4"
              >
                <span className="text-xs font-semibold tracking-wide">
                  Send
                </span>
                <ArrowUp className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <p className="mt-2.5 text-center text-[11px] text-muted-foreground">
            Stephen draws on your private memory, Drive, and saved Action Plans.
            Conversations stay in your workspace.
          </p>
        </form>
      </div>
    </section>
  )
}

function MessageBlock({
  message,
  onFeedback,
  onSave,
}: {
  message: ChatMessage
  onFeedback: (id: string, feedback: "up" | "down") => void
  onSave: (id: string) => void
}) {
  if (message.role === "user") {
    return (
      <div className="flex justify-end carve-fade-up">
        <div className="max-w-[88%] rounded-[1.75rem] rounded-tr-md bg-surface px-5 py-3.5">
          <p className="text-sm leading-relaxed text-foreground">
            {message.content}
          </p>
          <p className="mt-1 text-right text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
            You · {message.timestamp}
          </p>
        </div>
      </div>
    )
  }

  return (
    <article className="carve-fade-up">
      <header className="mb-3 flex items-center gap-2.5">
        <span
          aria-hidden
          className="grid h-7 w-7 place-items-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground"
        >
          S
        </span>
        <span className="text-xs font-semibold text-foreground">Stephen</span>
        <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
          {message.timestamp}
        </span>
      </header>

      <div className="font-serif text-[1.0625rem] leading-[1.7] text-foreground">
        {message.content.split("\n\n").map((p, i) => (
          <p key={i} className={cn(i > 0 && "mt-4")}>
            {p.startsWith("•") ? (
              <span className="not-italic block whitespace-pre-line font-sans text-[0.9375rem] leading-7">
                {p}
              </span>
            ) : (
              p
            )}
          </p>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-1">
        <Button
          variant={message.saved ? "soft" : "ghost"}
          size="sm"
          onClick={() => onSave(message.id)}
          className="gap-1.5"
          aria-pressed={message.saved}
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
          {message.saved ? "Saved as Action Plan" : "Save as Action Plan"}
        </Button>
        <span className="mx-1 h-4 w-px bg-border" aria-hidden />
        <Button
          variant={message.feedback === "up" ? "soft" : "ghost"}
          size="icon-sm"
          aria-label="Helpful"
          aria-pressed={message.feedback === "up"}
          onClick={() => onFeedback(message.id, "up")}
        >
          <ThumbsUp className="h-3.5 w-3.5" />
        </Button>
        <Button
          variant={message.feedback === "down" ? "soft" : "ghost"}
          size="icon-sm"
          aria-label="Not helpful"
          aria-pressed={message.feedback === "down"}
          onClick={() => onFeedback(message.id, "down")}
        >
          <ThumbsDown className="h-3.5 w-3.5" />
        </Button>
        <Button variant="ghost" size="icon-sm" aria-label="Add a note">
          <StickyNote className="h-3.5 w-3.5" />
        </Button>
        <Button variant="ghost" size="icon-sm" aria-label="Copy response">
          <Copy className="h-3.5 w-3.5" />
        </Button>
      </div>
    </article>
  )
}

function StreamingMessage({ text }: { text: string }) {
  return (
    <article className="carve-fade-up">
      <header className="mb-3 flex items-center gap-2.5">
        <span
          aria-hidden
          className="grid h-7 w-7 place-items-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground"
        >
          S
        </span>
        <span className="text-xs font-semibold text-foreground">Stephen</span>
        <span className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-muted-foreground">
          <span className="flex gap-0.5" aria-hidden>
            <span className="carve-pulse-dot inline-block h-1 w-1 rounded-full bg-primary" />
            <span
              className="carve-pulse-dot inline-block h-1 w-1 rounded-full bg-primary"
              style={{ animationDelay: "150ms" }}
            />
            <span
              className="carve-pulse-dot inline-block h-1 w-1 rounded-full bg-primary"
              style={{ animationDelay: "300ms" }}
            />
          </span>
          Thinking
        </span>
      </header>
      <div className="font-serif text-[1.0625rem] leading-[1.7] text-foreground">
        {text}
        <span
          aria-hidden
          className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-primary"
        />
      </div>
    </article>
  )
}

function DateDivider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px flex-1 bg-border" />
      <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <span className="h-px flex-1 bg-border" />
    </div>
  )
}

function nowTime() {
  const d = new Date()
  return `${String(d.getHours()).padStart(2, "0")}:${String(
    d.getMinutes()
  ).padStart(2, "0")}`
}

function composeStephenReply(_prompt: string) {
  return (
    "A clear question, so let me give you an equally clear answer.\n\n" +
    "Treat this decision the way you would treat any allocation of capital — define the outcome you want, the constraint you cannot break, and the smallest set of moves that get you there. Most teams skip the second step and end up with plans that look bold but quietly violate the constraints that matter most: cash, focus, or trust.\n\n" +
    "Here is how I would sequence it. First, write the outcome in a single sentence; if you cannot, the goal is not yet ready. Second, name the one constraint you will not trade. Third, pick the two moves that compound — the rest are noise. I will help you pressure-test each one, and we will save the result as an Action Plan."
  )
}
