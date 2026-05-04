"use client";

import { useState } from "react";
import {
  MessageSquareText,
  ListChecks,
  FolderOpen,
  UserCircle2,
  Plus,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

type NavKey = "chat" | "plans" | "vault" | "profile";

const NAV: Array<{
  key: NavKey;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  hint?: string;
}> = [
  { key: "chat", label: "Chat", icon: MessageSquareText, hint: "Active session" },
  { key: "plans", label: "Action Plans", icon: ListChecks, hint: "3 open" },
  { key: "vault", label: "Resource Vault", icon: FolderOpen },
  { key: "profile", label: "Member Profile", icon: UserCircle2 },
];

export function VantageSidebar() {
  const [active, setActive] = useState<NavKey>("chat");

  return (
    <aside
      aria-label="Primary navigation"
      className="hidden md:flex h-full w-[84px] lg:w-[260px] shrink-0 flex-col gap-6 px-3 lg:px-5 py-6"
    >
      {/* Brand mark */}
      <div className="flex items-center gap-3 px-2 lg:px-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-foreground text-canvas">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
        </div>
        <div className="hidden lg:flex flex-col leading-tight">
          <span className="text-[15px] font-semibold tracking-tight">
            Carve
          </span>
          <span className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            BGB · Studio
          </span>
        </div>
      </div>

      {/* Floating "New Session" pill */}
      <button
        type="button"
        className={cn(
          "group flex items-center justify-center lg:justify-between gap-2",
          "rounded-full bg-primary text-primary-foreground",
          "h-12 px-3 lg:px-5",
          "shadow-float hover:shadow-float-lg",
          "transition-all duration-200",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        )}
      >
        <span className="hidden lg:inline text-sm font-medium tracking-tight">
          New Session
        </span>
        <span
          className={cn(
            "flex h-7 w-7 items-center justify-center rounded-full",
            "bg-canvas/15 group-hover:bg-canvas/25 transition-colors",
          )}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
        </span>
      </button>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col gap-1" aria-label="Workspace">
        {NAV.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.key;
          return (
            <button
              key={item.key}
              onClick={() => setActive(item.key)}
              type="button"
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "group relative flex items-center gap-3 rounded-2xl px-3 py-2.5 text-left",
                "transition-colors duration-150",
                isActive
                  ? "bg-canvas text-foreground shadow-float"
                  : "text-muted-foreground hover:text-foreground hover:bg-canvas/60",
              )}
            >
              <span
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl",
                  isActive
                    ? "bg-primary-soft text-primary"
                    : "bg-transparent",
                )}
              >
                <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <span className="hidden lg:flex flex-1 items-center justify-between min-w-0">
                <span className="text-sm font-medium tracking-tight truncate">
                  {item.label}
                </span>
                {item.hint && (
                  <span
                    className={cn(
                      "text-[10px] uppercase tracking-[0.16em]",
                      isActive ? "text-primary" : "text-muted-foreground/70",
                    )}
                  >
                    {item.hint}
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Footer — member chip */}
      <div className="hidden lg:flex items-center gap-3 rounded-2xl bg-canvas px-3 py-2.5 shadow-float">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-foreground text-canvas text-sm font-medium">
          AT
        </div>
        <div className="flex flex-col leading-tight min-w-0">
          <span className="text-sm font-medium tracking-tight truncate">
            Alex Tate
          </span>
          <span className="text-[11px] text-muted-foreground truncate">
            Founders Tier · BGB
          </span>
        </div>
      </div>
    </aside>
  );
}
