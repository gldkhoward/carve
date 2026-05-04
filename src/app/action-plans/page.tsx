"use client"

import * as React from "react"
import { Filter, Plus, Search } from "lucide-react"

import { AppSidebar } from "@/components/sully/app-sidebar"
import { ActionPlanList } from "@/components/sully/action-plan-list"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TooltipProvider } from "@/components/ui/tooltip"
import { ScrollArea } from "@/components/ui/scroll-area"
import { actionPlans, type ActionPlan } from "@/lib/action-plans-data"

export default function ActionPlansPage() {
  const [tab, setTab] = React.useState<"all" | "open" | "done">("all")

  const filtered: ActionPlan[] =
    tab === "all"
      ? actionPlans
      : tab === "open"
        ? actionPlans.filter((p) => !p.completed)
        : actionPlans.filter((p) => p.completed)

  const counts = {
    all: actionPlans.length,
    open: actionPlans.filter((p) => !p.completed).length,
    done: actionPlans.filter((p) => p.completed).length,
  }

  return (
    <TooltipProvider>
      <div className="flex h-screen w-full overflow-hidden bg-background">
        <AppSidebar />

        <main className="flex min-w-0 flex-1 flex-col">
          <header className="border-b border-border bg-background px-8 pb-6 pt-8">
            <div className="mx-auto flex w-full max-w-4xl flex-col gap-5">
              <div className="flex items-end justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Black Diamond Track
                  </span>
                  <h1 className="font-serif text-[30px] font-medium leading-tight tracking-tight text-balance">
                    Action Plan
                  </h1>
                  <p className="max-w-xl text-[14px] leading-relaxed text-muted-foreground">
                    Every commitment Stephen helped you carve out of a
                    conversation. More profit. More freedom. One move at a
                    time.
                  </p>
                </div>
                <Button className="hidden gap-2 sm:inline-flex">
                  <Plus className="size-4" />
                  New action
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <div className="relative flex-1 min-w-[220px] max-w-md">
                  <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search actions"
                    className="h-9 pl-9"
                  />
                </div>
                <Button variant="outline" size="sm" className="gap-2 h-9">
                  <Filter className="size-3.5" />
                  Filter
                </Button>
              </div>
            </div>
          </header>

          <ScrollArea className="flex-1">
            <div className="mx-auto w-full max-w-4xl px-8 py-8">
              <Tabs
                value={tab}
                onValueChange={(v) => setTab(v as typeof tab)}
                className="gap-6"
              >
                <TabsList className="bg-secondary">
                  <TabsTrigger value="all" className="gap-1.5">
                    All
                    <span className="rounded bg-background px-1.5 py-0.5 text-[10.5px] font-mono text-muted-foreground">
                      {counts.all}
                    </span>
                  </TabsTrigger>
                  <TabsTrigger value="open" className="gap-1.5">
                    Open
                    <span className="rounded bg-background px-1.5 py-0.5 text-[10.5px] font-mono text-muted-foreground">
                      {counts.open}
                    </span>
                  </TabsTrigger>
                  <TabsTrigger value="done" className="gap-1.5">
                    Completed
                    <span className="rounded bg-background px-1.5 py-0.5 text-[10.5px] font-mono text-muted-foreground">
                      {counts.done}
                    </span>
                  </TabsTrigger>
                </TabsList>
              </Tabs>

              <div className="mt-6">
                <ActionPlanList items={filtered} />
              </div>
            </div>
          </ScrollArea>
        </main>
      </div>
    </TooltipProvider>
  )
}
