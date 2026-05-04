import Link from "next/link"
import { ArrowUpRight, BookOpen, FileText, Calculator, Layers } from "lucide-react"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { ResourceCardData } from "@/lib/sully-data"

const typeIcon = {
  Framework: Layers,
  Worksheet: FileText,
  Playbook: BookOpen,
  Calculator,
} as const

export function ResourceCard({ resource }: { resource: ResourceCardData }) {
  const Icon = typeIcon[resource.type]

  return (
    <Card className="group flex flex-row items-start gap-4 p-4 transition-colors hover:border-primary/40 hover:bg-card">
      <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-md border border-border bg-secondary">
        <Icon className="size-4 text-primary" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="font-normal text-[10.5px] uppercase tracking-wider">
            {resource.type}
          </Badge>
        </div>
        <div className="flex flex-col gap-1">
          <h4 className="text-sm font-semibold leading-tight text-foreground">
            {resource.title}
          </h4>
          <p className="text-[13px] leading-relaxed text-muted-foreground">
            {resource.description}
          </p>
        </div>
        <Link
          href={resource.href}
          className="mt-1 inline-flex items-center gap-1 text-[12.5px] font-semibold text-primary transition-colors hover:text-primary/80"
        >
          View resource
          <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-px group-hover:-translate-y-px" />
        </Link>
      </div>
    </Card>
  )
}
