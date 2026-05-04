"use client"

import { MoreHorizontal, Share2, Star } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function ChatHeader() {
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-3 border-b border-border bg-background/85 px-6 backdrop-blur-md">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <h1 className="truncate text-[14.5px] font-semibold tracking-tight text-foreground">
          Stepping out of operations
        </h1>
        <Badge variant="soft" className="gap-1 font-medium">
          <span className="size-1.5 rounded-full bg-primary" />
          Black Diamond track
        </Badge>
      </div>

      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon" aria-label="Star conversation">
          <Star className="size-4" />
        </Button>
        <Button variant="ghost" size="icon" aria-label="Share">
          <Share2 className="size-4" />
        </Button>
        <Button variant="ghost" size="icon" aria-label="More">
          <MoreHorizontal className="size-4" />
        </Button>
      </div>
    </header>
  )
}
