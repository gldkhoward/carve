"use client"

import * as React from "react"
import {
  Compass,
  ListChecks,
  MoreHorizontal,
  Pencil,
  Pin,
  Plus,
  Search,
  Settings,
  Sparkles,
  Trash2,
} from "lucide-react"
import { CarveLogo } from "@/components/carve-logo"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { SAMPLE_THREADS, type ChatThread } from "@/lib/chat-data"

interface ChatSidebarProps {
  activeThreadId?: string
  onSelectThread?: (id: string) => void
  className?: string
}

export function ChatSidebar({
  activeThreadId = "thread-1",
  onSelectThread,
  className,
}: ChatSidebarProps) {
  const [query, setQuery] = React.useState("")
  const [openMenu, setOpenMenu] = React.useState<string | null>(null)

  const threads = React.useMemo(() => {
    if (!query) return SAMPLE_THREADS
    const q = query.toLowerCase()
    return SAMPLE_THREADS.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.preview.toLowerCase().includes(q)
    )
  }, [query])

  const pinned = threads.filter((t) => t.pinned)
  const recent = threads.filter((t) => !t.pinned)

  return (
    <aside
      className={cn(
        "flex h-full w-full flex-col bg-surface",
        className
      )}
    >
      {/* Brand */}
      <div className="flex items-center justify-between px-5 pt-5 pb-4">
        <CarveLogo />
        <Button variant="ghost" size="icon-sm" aria-label="Settings">
          <Settings className="h-4 w-4" />
        </Button>
      </div>

      {/* New chat */}
      <div className="px-3">
        <Button
          variant="primary"
          size="md"
          className="w-full justify-start gap-2 px-4"
        >
          <Plus className="h-4 w-4" />
          New conversation
        </Button>
      </div>

      {/* Search */}
      <div className="px-3 pt-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search conversations"
            className="h-10 pl-10 text-sm bg-card"
          />
        </div>
      </div>

      {/* Quick links */}
      <nav className="px-3 pt-3">
        <ul className="flex flex-col gap-0.5">
          <SideLink icon={<Sparkles className="h-4 w-4" />} label="Studio" active />
          <SideLink
            icon={<ListChecks className="h-4 w-4" />}
            label="Action plans"
            badge="3"
          />
          <SideLink icon={<Compass className="h-4 w-4" />} label="Memory" />
        </ul>
      </nav>

      {/* Threads */}
      <div className="mt-4 flex min-h-0 flex-1 flex-col">
        {pinned.length > 0 && (
          <ThreadGroup
            label="Pinned"
            threads={pinned}
            activeId={activeThreadId}
            onSelect={onSelectThread}
            openMenu={openMenu}
            setOpenMenu={setOpenMenu}
          />
        )}
        <ThreadGroup
          label="Recent"
          threads={recent}
          activeId={activeThreadId}
          onSelect={onSelectThread}
          openMenu={openMenu}
          setOpenMenu={setOpenMenu}
          scroll
        />
      </div>

      {/* User profile */}
      <div className="mt-auto border-t border-border/60 p-3">
        <div className="flex items-center gap-3 rounded-2xl px-3 py-2.5 hover:bg-card transition-colors">
          <div
            aria-hidden
            className="grid h-9 w-9 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-foreground"
          >
            AM
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-foreground">
              Alex Morgan
            </p>
            <p className="truncate text-xs text-muted-foreground">
              Northwind Industries · Founder
            </p>
          </div>
          <span
            className="h-2 w-2 rounded-full bg-emerald-500"
            aria-label="System healthy"
            title="All systems healthy"
          />
        </div>
      </div>
    </aside>
  )
}

function SideLink({
  icon,
  label,
  active,
  badge,
}: {
  icon: React.ReactNode
  label: string
  active?: boolean
  badge?: string
}) {
  return (
    <li>
      <button
        type="button"
        className={cn(
          "flex w-full items-center gap-3 rounded-full px-4 py-2 text-sm transition-colors",
          active
            ? "bg-card text-foreground shadow-sm"
            : "text-muted-foreground hover:bg-card hover:text-foreground"
        )}
      >
        <span className={cn(active && "text-primary")}>{icon}</span>
        <span className="flex-1 text-left">{label}</span>
        {badge && (
          <span className="rounded-full bg-primary-soft px-2 py-0.5 text-[10px] font-semibold text-primary">
            {badge}
          </span>
        )}
      </button>
    </li>
  )
}

function ThreadGroup({
  label,
  threads,
  activeId,
  onSelect,
  openMenu,
  setOpenMenu,
  scroll,
}: {
  label: string
  threads: ChatThread[]
  activeId?: string
  onSelect?: (id: string) => void
  openMenu: string | null
  setOpenMenu: (id: string | null) => void
  scroll?: boolean
}) {
  return (
    <div className={cn("flex flex-col", scroll && "min-h-0 flex-1")}>
      <div className="flex items-center justify-between px-5 pt-4 pb-2">
        <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          {label}
        </span>
      </div>
      <div className={cn("px-3", scroll && "min-h-0 flex-1 overflow-y-auto")}>
        <ul className="flex flex-col gap-0.5 pb-4">
          {threads.map((t) => {
            const isActive = t.id === activeId
            const isOpen = openMenu === t.id
            return (
              <li key={t.id} className="group relative">
                <button
                  type="button"
                  onClick={() => onSelect?.(t.id)}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors",
                    isActive
                      ? "bg-card shadow-sm"
                      : "hover:bg-card/70"
                  )}
                >
                  {t.pinned ? (
                    <Pin className="mt-1 h-3.5 w-3.5 shrink-0 text-primary" />
                  ) : (
                    <span
                      aria-hidden
                      className={cn(
                        "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full",
                        isActive ? "bg-primary" : "bg-border"
                      )}
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <p
                      className={cn(
                        "truncate text-sm",
                        isActive
                          ? "font-medium text-foreground"
                          : "text-foreground/90"
                      )}
                    >
                      {t.title}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                      {t.preview}
                    </p>
                  </div>
                  <span className="mt-0.5 shrink-0 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                    {t.updatedAt}
                  </span>
                </button>

                <button
                  type="button"
                  aria-label="Conversation actions"
                  onClick={(e) => {
                    e.stopPropagation()
                    setOpenMenu(isOpen ? null : t.id)
                  }}
                  className={cn(
                    "absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full text-muted-foreground transition-opacity",
                    "opacity-0 group-hover:opacity-100 hover:bg-surface focus-visible:opacity-100",
                    isOpen && "opacity-100 bg-surface"
                  )}
                >
                  <MoreHorizontal className="h-4 w-4" />
                </button>

                {isOpen && (
                  <div
                    role="menu"
                    className="absolute right-2 top-10 z-20 w-44 overflow-hidden rounded-2xl border border-border bg-card p-1 shadow-lg"
                    onMouseLeave={() => setOpenMenu(null)}
                  >
                    <MenuItem icon={<Pencil className="h-3.5 w-3.5" />}>
                      Rename
                    </MenuItem>
                    <MenuItem icon={<Pin className="h-3.5 w-3.5" />}>
                      {t.pinned ? "Unpin" : "Pin"}
                    </MenuItem>
                    <div className="my-1 h-px bg-border" />
                    <MenuItem
                      icon={<Trash2 className="h-3.5 w-3.5" />}
                      destructive
                    >
                      Delete
                    </MenuItem>
                  </div>
                )}
              </li>
            )
          })}
          {threads.length === 0 && (
            <li className="px-3 py-6 text-center text-xs text-muted-foreground">
              No conversations match your search.
            </li>
          )}
        </ul>
      </div>
    </div>
  )
}

function MenuItem({
  icon,
  children,
  destructive,
}: {
  icon: React.ReactNode
  children: React.ReactNode
  destructive?: boolean
}) {
  return (
    <button
      type="button"
      role="menuitem"
      className={cn(
        "flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-xs",
        destructive
          ? "text-destructive hover:bg-red-50"
          : "text-foreground hover:bg-surface"
      )}
    >
      {icon}
      {children}
    </button>
  )
}
