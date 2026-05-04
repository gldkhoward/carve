"use client"

import * as React from "react"
import {
  Activity,
  ArrowUpRight,
  BellRing,
  Brain,
  CheckCircle2,
  Cloud,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  Sparkles,
} from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface InsightRailProps {
  className?: string
}

interface DriveDoc {
  id: string
  title: string
  type: "doc" | "sheet" | "slide"
  source: string
  excerpt: string
  href: string
}

const DRIVE_DOCS: DriveDoc[] = [
  {
    id: "d1",
    type: "doc",
    title: "Q4 Operating Plan — Engineering",
    source: "Drive · /Carve/Plans",
    excerpt:
      "Headcount target: +6 senior engineers. Budgeted ramp 9 weeks. Two roles ring-fenced for platform.",
    href: "#",
  },
  {
    id: "d2",
    type: "sheet",
    title: "Pipeline Coverage — Live",
    source: "Drive · /Sales/Forecast",
    excerpt:
      "Coverage 2.4x against 3x target. Two segments below threshold. Mid-market over-indexed.",
    href: "#",
  },
  {
    id: "d3",
    type: "doc",
    title: "Org design principles (BGB v3)",
    source: "Drive · /Operating",
    excerpt:
      "Spans of control, decision rights, and the founder-loop for the first 50 people.",
    href: "#",
  },
]

const MEMORY_FACTS = [
  "Northwind, B2B platform, 38 FTE, $9.2m ARR",
  "Founder-led GTM with two AEs ramping",
  "Q4 priority: hire 2 senior engineers, close $1.2m",
  "Constraint: 14 months runway, hold burn flat",
]

export function InsightRail({ className }: InsightRailProps) {
  const [proactive, setProactive] = React.useState(true)

  return (
    <aside
      className={cn(
        "flex h-full w-full flex-col gap-4 overflow-y-auto p-4 sm:p-5",
        className
      )}
    >
      {/* Memory summary */}
      <Card className="bg-primary-soft/60 ring-1 ring-primary/10">
        <div className="px-5 pb-2 pt-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                aria-hidden
                className="grid h-7 w-7 place-items-center rounded-2xl bg-primary text-primary-foreground"
              >
                <Brain className="h-3.5 w-3.5" />
              </span>
              <h3 className="text-sm font-semibold text-foreground">
                Rolling memory
              </h3>
            </div>
            <Badge tone="primary">Live</Badge>
          </div>
          <p className="mt-2 font-serif text-[15px] italic leading-relaxed text-foreground/80">
            What Stephen is holding for you right now.
          </p>
        </div>
        <div className="px-5 pb-5">
          <ul className="flex flex-col gap-2">
            {MEMORY_FACTS.map((fact) => (
              <li
                key={fact}
                className="flex items-start gap-2 text-[13px] leading-relaxed text-foreground/80"
              >
                <span
                  aria-hidden
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                />
                {fact}
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
          >
            View full memory <ArrowUpRight className="h-3 w-3" />
          </button>
        </div>
      </Card>

      {/* Resource Stack */}
      <section className="flex flex-col gap-2.5">
        <header className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <Cloud className="h-3.5 w-3.5 text-muted-foreground" />
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Resource stack
            </h3>
          </div>
          <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
            {DRIVE_DOCS.length} pulled
          </span>
        </header>
        <div className="flex flex-col gap-2.5">
          {DRIVE_DOCS.map((doc) => (
            <DriveCard key={doc.id} doc={doc} />
          ))}
        </div>
      </section>

      {/* Active mission */}
      <Card className="border border-border/70">
        <div className="flex items-center justify-between px-5 pt-5">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">
              Active mission
            </h3>
          </div>
          <Badge tone="success">Tracking</Badge>
        </div>
        <div className="px-5 pb-5 pt-3">
          <p className="text-[13px] font-medium text-foreground">
            Land Q4 pipeline coverage at 3x by Friday
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            5 deliverables · 2 due this week
          </p>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-surface">
            <div
              className="h-full rounded-full bg-primary"
              style={{ width: "40%" }}
              aria-label="40% complete"
            />
          </div>
          <div className="mt-1.5 flex items-center justify-between text-[11px] text-muted-foreground">
            <span>2 of 5 complete</span>
            <span>Due Fri</span>
          </div>
        </div>
      </Card>

      {/* Proactive notifications */}
      <Card className="border border-border/70">
        <div className="flex items-start justify-between gap-3 px-5 py-4">
          <div className="flex items-start gap-2.5">
            <span
              aria-hidden
              className="grid h-7 w-7 place-items-center rounded-2xl bg-surface text-primary"
            >
              <BellRing className="h-3.5 w-3.5" />
            </span>
            <div>
              <p className="text-[13px] font-semibold text-foreground">
                Proactive nudges
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Stephen will surface decisions before they slip.
              </p>
            </div>
          </div>
          <Toggle checked={proactive} onChange={setProactive} label="Toggle proactive nudges" />
        </div>
      </Card>

      {/* Health status */}
      <div className="mt-auto flex items-center justify-between rounded-2xl bg-surface px-4 py-3 text-[11px] text-muted-foreground">
        <div className="flex items-center gap-2">
          <Activity className="h-3.5 w-3.5 text-emerald-600" />
          <span>
            <span className="font-medium text-foreground">All systems healthy</span>{" "}
            · /api/health
          </span>
        </div>
        <span className="font-mono text-[10px]">200 · 38ms</span>
      </div>
    </aside>
  )
}

function DriveCard({ doc }: { doc: DriveDoc }) {
  const Icon =
    doc.type === "sheet"
      ? FileSpreadsheet
      : doc.type === "slide"
      ? Sparkles
      : FileText
  return (
    <a
      href={doc.href}
      className="group block rounded-3xl border border-border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex items-start gap-3">
        <span
          aria-hidden
          className={cn(
            "grid h-9 w-9 shrink-0 place-items-center rounded-2xl",
            doc.type === "sheet"
              ? "bg-emerald-50 text-emerald-700"
              : doc.type === "slide"
              ? "bg-amber-50 text-amber-700"
              : "bg-primary-soft text-primary"
          )}
        >
          <Icon className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <p className="line-clamp-1 text-sm font-semibold text-foreground">
              {doc.title}
            </p>
            <ExternalLink className="mt-0.5 h-3.5 w-3.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
          </div>
          <p className="mt-0.5 text-[11px] uppercase tracking-wider text-muted-foreground">
            {doc.source}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground line-clamp-2">
            {doc.excerpt}
          </p>
        </div>
      </div>
    </a>
  )
}

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  label: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors",
        checked ? "bg-primary" : "bg-border"
      )}
    >
      <span
        className={cn(
          "inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform",
          checked ? "translate-x-4" : "translate-x-0.5"
        )}
      />
    </button>
  )
}
