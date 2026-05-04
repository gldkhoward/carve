"use client"

import * as React from "react"
import { ArrowUp, Paperclip, Mic, Sparkles } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const suggestions = [
  "Draft a 90-day exit-from-ops plan",
  "Run a pricing audit",
  "Coach me through a hard conversation",
]

export function ChatInput() {
  const [value, setValue] = React.useState("")
  const canSend = value.trim().length > 0

  return (
    <div className="mx-auto w-full max-w-3xl px-6 pb-6">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
          <Sparkles className="size-3" />
          Try
        </span>
        {suggestions.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setValue(s)}
            className="rounded-full border border-border bg-card px-3 py-1 text-[12px] font-medium text-foreground/80 transition-colors hover:border-primary/40 hover:bg-accent hover:text-foreground"
          >
            {s}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (!canSend) return
          setValue("")
        }}
        className={cn(
          "relative flex flex-col gap-2 rounded-2xl border border-border bg-card p-2.5 shadow-xs transition-colors",
          "focus-within:border-primary/40 focus-within:ring-2 focus-within:ring-primary/15"
        )}
      >
        <Textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Ask Stephen anything — pricing, hiring, cash flow, leadership…"
          rows={1}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault()
              if (canSend) setValue("")
            }
          }}
          className="min-h-[44px] max-h-48 resize-none border-0 bg-transparent px-2.5 py-2 text-[15px] leading-relaxed shadow-none focus-visible:ring-0"
        />

        <div className="flex items-center gap-1 px-1 pb-0.5">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                className="size-8 text-muted-foreground hover:text-foreground"
                aria-label="Attach file"
              >
                <Paperclip className="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Attach file</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                className="size-8 text-muted-foreground hover:text-foreground"
                aria-label="Voice note"
              >
                <Mic className="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Voice note</TooltipContent>
          </Tooltip>

          <span className="ml-2 text-[11px] text-muted-foreground">
            Stephen is in private coach mode
          </span>

          <div className="ml-auto flex items-center gap-2">
            <span className="hidden text-[11px] text-muted-foreground sm:inline">
              <kbd className="rounded border border-border bg-secondary px-1 py-0.5 font-mono text-[10px]">
                Enter
              </kbd>{" "}
              to send
            </span>
            <Button
              type="submit"
              size="icon"
              disabled={!canSend}
              aria-label="Send message"
              className="size-9 rounded-lg"
            >
              <ArrowUp className="size-4" />
            </Button>
          </div>
        </div>
      </form>

      <p className="mt-3 text-center text-[11px] text-muted-foreground">
        Sully is private to you. Conversations are not used to train models.
      </p>
    </div>
  )
}
