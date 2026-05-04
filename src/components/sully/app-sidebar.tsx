"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  ChevronsLeft,
  ChevronsRight,
  ListChecks,
  MessageSquarePlus,
  Search,
  Sparkles,
  BookOpen,
  ChevronUp,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { conversations, type Conversation } from "@/lib/sully-data"

type NavItem = {
  href: string
  label: string
  icon: React.ComponentType<{ className?: string }>
  badge?: string
  matchPath?: (path: string) => boolean
}

const navItems: NavItem[] = [
  {
    href: "/",
    label: "Coach",
    icon: Sparkles,
    matchPath: (p) => p === "/",
  },
  {
    href: "/action-plans",
    label: "Action Plans",
    icon: ListChecks,
    badge: "4",
    matchPath: (p) => p.startsWith("/action-plans"),
  },
  { href: "#", label: "Resources", icon: BookOpen },
  { href: "#", label: "Search", icon: Search },
]

export function AppSidebar() {
  const [collapsed, setCollapsed] = React.useState(false)
  const pathname = usePathname() || "/"

  return (
    <aside
      data-collapsed={collapsed}
      className={cn(
        "group/sidebar relative flex h-screen shrink-0 flex-col border-r border-sidebar-border bg-sidebar transition-[width] duration-300 ease-out",
        collapsed ? "w-[72px]" : "w-[280px]"
      )}
    >
      {/* Brand */}
      <div className="flex items-center gap-2.5 px-4 pt-5 pb-4">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-xs">
          <span className="font-serif text-base font-semibold leading-none">
            S
          </span>
        </div>
        {!collapsed && (
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-sm font-semibold tracking-tight text-sidebar-foreground">
              Sully
            </span>
            <span className="truncate text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              Digital Coach · BGB
            </span>
          </div>
        )}
        <button
          type="button"
          onClick={() => setCollapsed((v) => !v)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="ml-auto inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
        >
          {collapsed ? (
            <ChevronsRight className="size-4" />
          ) : (
            <ChevronsLeft className="size-4" />
          )}
        </button>
      </div>

      {/* New Chat */}
      <div className="px-3 pb-3">
        {collapsed ? (
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="icon"
                className="w-full"
                aria-label="New conversation"
              >
                <MessageSquarePlus className="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">New conversation</TooltipContent>
          </Tooltip>
        ) : (
          <Button className="w-full justify-start gap-2 font-medium">
            <MessageSquarePlus className="size-4" />
            New conversation
          </Button>
        )}
      </div>

      {/* Primary nav */}
      <nav className="px-3">
        <ul className="flex flex-col gap-0.5">
          {navItems.map((item) => (
            <li key={item.label}>
              <SidebarNavLink
                item={item}
                collapsed={collapsed}
                active={item.matchPath?.(pathname) ?? false}
              />
            </li>
          ))}
        </ul>
      </nav>

      {/* Recent conversations */}
      <div className="mt-4 flex min-h-0 flex-1 flex-col">
        {!collapsed && (
          <div className="flex items-center justify-between px-5 pb-2">
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Conversations
            </span>
          </div>
        )}
        <ScrollArea className="flex-1 px-2">
          {!collapsed ? (
            <div className="flex flex-col gap-4 pb-4">
              <ConversationGroup
                label="Today"
                items={conversations.filter((c) => c.bucket === "today")}
              />
              <ConversationGroup
                label="Previous 7 days"
                items={conversations.filter((c) => c.bucket === "previous-7")}
              />
            </div>
          ) : (
            <div className="flex flex-col items-center gap-1 py-2">
              {conversations.slice(0, 5).map((c) => (
                <Tooltip key={c.id}>
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      className="size-9 rounded-md text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                      aria-label={c.title}
                    >
                      <span className="font-serif text-sm">
                        {c.title.charAt(0)}
                      </span>
                    </button>
                  </TooltipTrigger>
                  <TooltipContent side="right">{c.title}</TooltipContent>
                </Tooltip>
              ))}
            </div>
          )}
        </ScrollArea>
      </div>

      {/* User profile */}
      <UserProfile collapsed={collapsed} />
    </aside>
  )
}

function SidebarNavLink({
  item,
  collapsed,
  active,
}: {
  item: NavItem
  collapsed: boolean
  active: boolean
}) {
  const Icon = item.icon
  const className = cn(
    "group/nav flex h-9 items-center gap-2.5 rounded-md px-2.5 text-sm font-medium transition-colors",
    active
      ? "bg-sidebar-accent text-sidebar-accent-foreground"
      : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
    collapsed && "justify-center px-0"
  )

  const content = (
    <>
      <Icon
        className={cn(
          "size-4 shrink-0 transition-colors",
          active && "text-primary"
        )}
      />
      {!collapsed && (
        <>
          <span className="truncate">{item.label}</span>
          {item.badge ? (
            <span className="ml-auto rounded-full bg-primary/10 px-1.5 py-px text-[10px] font-semibold text-primary">
              {item.badge}
            </span>
          ) : null}
        </>
      )}
    </>
  )

  if (collapsed) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>
          <Link href={item.href} className={className} aria-label={item.label}>
            {content}
          </Link>
        </TooltipTrigger>
        <TooltipContent side="right">{item.label}</TooltipContent>
      </Tooltip>
    )
  }

  return (
    <Link href={item.href} className={className}>
      {content}
    </Link>
  )
}

function ConversationGroup({
  label,
  items,
}: {
  label: string
  items: Conversation[]
}) {
  if (items.length === 0) return null
  return (
    <div className="flex flex-col gap-0.5">
      <div className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground/70">
        {label}
      </div>
      {items.map((c) => (
        <button
          key={c.id}
          type="button"
          className="group/conv flex flex-col gap-0.5 rounded-md px-3 py-2 text-left transition-colors hover:bg-sidebar-accent"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-[13px] font-medium text-sidebar-foreground">
              {c.title}
            </span>
            <span className="shrink-0 text-[10.5px] tabular-nums text-muted-foreground/70 opacity-0 transition-opacity group-hover/conv:opacity-100">
              {c.timestamp}
            </span>
          </div>
          <span className="truncate text-[11.5px] text-muted-foreground">
            {c.preview}
          </span>
        </button>
      ))}
    </div>
  )
}

function UserProfile({ collapsed }: { collapsed: boolean }) {
  return (
    <div className="border-t border-sidebar-border p-3">
      <button
        type="button"
        className={cn(
          "flex w-full items-center gap-3 rounded-md p-2 text-left transition-colors hover:bg-sidebar-accent",
          collapsed && "justify-center p-1.5"
        )}
      >
        <Avatar className="size-8 ring-1 ring-border">
          <AvatarFallback className="bg-primary/10 text-primary font-semibold">
            JM
          </AvatarFallback>
        </Avatar>
        {!collapsed && (
          <>
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-[13px] font-semibold text-sidebar-foreground">
                James Marlow
              </span>
              <span className="truncate text-[11px] text-muted-foreground">
                Black Diamond · Newport
              </span>
            </div>
            <ChevronUp className="ml-auto size-4 text-muted-foreground" />
          </>
        )}
      </button>
    </div>
  )
}
