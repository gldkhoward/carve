"use client"

import * as React from "react"
import { Calendar, ExternalLink, MessageSquare } from "lucide-react"

import { cn } from "@/lib/utils"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import type { ActionPlan } from "@/lib/action-plans-data"

const statusConfig: Record<
  ActionPlan["status"],
  { label: string; variant: "soft" | "fire" | "outline" | "secondary" }
> = {
  "due-soon": { label: "Due soon", variant: "soft" },
  overdue: { label: "Overdue", variant: "fire" },
  scheduled: { label: "Scheduled", variant: "outline" },
  today: { label: "Today", variant: "fire" },
}

export function ActionPlanList({ items }: { items: ActionPlan[] }) {
  const [completed, setCompleted] = React.useState<Record<string, boolean>>(
    () =>
      items.reduce(
        (acc, item) => ({ ...acc, [item.id]: item.completed }),
        {} as Record<string, boolean>
      )
  )

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-card/50 px-6 py-16 text-center">
        <MessageSquare className="size-6 text-muted-foreground" />
        <h3 className="text-[14px] font-semibold text-foreground">
          No actions in this view
        </h3>
        <p className="max-w-sm text-[13px] text-muted-foreground">
          When you save a coaching note as an Action Plan, it lands here.
        </p>
      </div>
    )
  }

  return (
    <ol className="flex flex-col gap-2">
      {items.map((item) => {
        const isDone = completed[item.id] ?? item.completed
        const status = statusConfig[item.status]

        return (
          <li
            key={item.id}
            className={cn(
              "group flex items-start gap-4 rounded-lg border border-border bg-card px-4 py-4 transition-colors hover:border-primary/30",
              isDone && "opacity-60"
            )}
          >
            <Checkbox
              checked={isDone}
              onCheckedChange={(v) =>
                setCompleted((c) => ({ ...c, [item.id]: Boolean(v) }))
              }
              className="mt-1"
              aria-label={`Mark "${item.title}" complete`}
            />

            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" className="font-normal text-[10.5px] uppercase tracking-wider">
                  {item.category}
                </Badge>
                {!isDone && (
                  <Badge variant={status.variant} className="font-medium">
                    {status.label}
                  </Badge>
                )}
                {isDone && (
                  <Badge variant="outline" className="font-medium text-muted-foreground">
                    Completed
                  </Badge>
                )}
              </div>

              <h3
                className={cn(
                  "text-[14.5px] font-semibold leading-snug text-foreground",
                  isDone && "line-through decoration-muted-foreground/60"
                )}
              >
                {item.title}
              </h3>

              <p className="text-[13px] leading-relaxed text-muted-foreground">
                {item.description}
              </p>

              <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="size-3.5" />
                  Due {item.due}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MessageSquare className="size-3.5" />
                  {item.source}
                </span>
              </div>
            </div>

            <button
              type="button"
              aria-label="Open conversation"
              className="mt-1 inline-flex size-7 items-center justify-center rounded-md text-muted-foreground opacity-0 transition-all hover:bg-accent hover:text-foreground group-hover:opacity-100"
            >
              <ExternalLink className="size-3.5" />
            </button>
          </li>
        )
      })}
    </ol>
  )
}
