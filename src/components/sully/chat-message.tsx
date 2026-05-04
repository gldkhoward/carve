"use client"

import * as React from "react"
import {
  CheckCircle2,
  Copy,
  ThumbsDown,
  ThumbsUp,
  CheckCircle,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ResourceCard } from "@/components/sully/resource-card"
import type { ChatMessage, ResourceCardData } from "@/lib/sully-data"

export function MessageBubble({ message }: { message: ChatMessage }) {
  if (message.role === "user") {
    return <UserMessage content={message.content} />
  }
  return (
    <AssistantMessage
      content={message.content}
      streaming={message.streaming}
      resources={message.resources}
      saved={message.saved}
    />
  )
}

function UserMessage({ content }: { content: string }) {
  return (
    <div className="flex w-full justify-end">
      <div className="max-w-[78%] rounded-2xl rounded-tr-md border border-border bg-card px-4 py-3 text-[15px] leading-relaxed text-foreground shadow-xs">
        {content}
      </div>
    </div>
  )
}

function AssistantMessage({
  content,
  streaming,
  resources,
  saved,
}: {
  content: string
  streaming?: boolean
  resources?: ResourceCardData[]
  saved?: boolean
}) {
  const [isSaved, setIsSaved] = React.useState(Boolean(saved))
  const paragraphs = content.split("\n\n")

  return (
    <div className="flex w-full gap-4">
      <Avatar className="mt-1 size-9 shrink-0 ring-1 ring-border">
        <AvatarFallback className="bg-primary text-primary-foreground font-serif text-sm font-semibold">
          S
        </AvatarFallback>
      </Avatar>

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex items-baseline gap-2">
          <span className="text-sm font-semibold tracking-tight text-foreground">
            Stephen
          </span>
          <span className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            Coach
          </span>
        </div>

        <article className="sully-letter max-w-[68ch] text-[15.5px] text-foreground/90">
          {paragraphs.map((p, i) => {
            const isLast = i === paragraphs.length - 1
            return (
              <p
                key={i}
                className={cn(
                  "whitespace-pre-line",
                  i > 0 && "mt-4"
                )}
              >
                {p}
                {isLast && streaming && (
                  <span className="sully-streaming-cursor align-baseline" aria-hidden />
                )}
              </p>
            )
          })}
        </article>

        {resources && resources.length > 0 && (
          <div className="mt-1 grid gap-3 sm:grid-cols-2">
            {resources.map((r) => (
              <ResourceCard key={r.id} resource={r} />
            ))}
          </div>
        )}

        {!streaming && (
          <div className="mt-1 flex flex-wrap items-center gap-1.5">
            <Button
              size="sm"
              variant={isSaved ? "default" : "outline"}
              onClick={() => setIsSaved((v) => !v)}
              className={cn(
                "h-8 gap-1.5 text-[12.5px]",
                isSaved && "bg-primary text-primary-foreground"
              )}
            >
              {isSaved ? (
                <CheckCircle2 className="size-3.5" />
              ) : (
                <CheckCircle className="size-3.5" />
              )}
              {isSaved ? "Saved to Action Plan" : "Save as Action Plan"}
            </Button>
            <div className="ml-1 flex items-center">
              <IconAction label="Copy" icon={Copy} />
              <IconAction label="Helpful" icon={ThumbsUp} />
              <IconAction label="Not helpful" icon={ThumbsDown} />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function IconAction({
  label,
  icon: Icon,
}: {
  label: string
  icon: React.ComponentType<{ className?: string }>
}) {
  return (
    <button
      type="button"
      aria-label={label}
      className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
    >
      <Icon className="size-3.5" />
    </button>
  )
}
