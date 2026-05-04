"use client";

import { useState } from "react";
import { Check, CalendarDays } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SkiPassTaskProps {
  title: string;
  due: string;
  category?: string;
  defaultChecked?: boolean;
  className?: string;
}

/**
 * "Ski Pass" task card — clean, vertical, single teal checkbox + due date.
 * Used in the Action Plans view.
 */
export function SkiPassTask({
  title,
  due,
  category,
  defaultChecked = false,
  className,
}: SkiPassTaskProps) {
  const [done, setDone] = useState(defaultChecked);

  return (
    <button
      type="button"
      onClick={() => setDone((d) => !d)}
      aria-pressed={done}
      className={cn(
        "group w-full text-left",
        "flex items-center gap-3 rounded-2xl bg-canvas",
        "border border-border/80 px-3.5 py-3",
        "transition-all duration-150",
        "hover:border-border hover:shadow-float",
        done && "bg-muted/60",
        className,
      )}
    >
      <span
        className={cn(
          "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all",
          done
            ? "border-primary bg-primary text-primary-foreground"
            : "border-border bg-canvas group-hover:border-primary/60",
        )}
        aria-hidden="true"
      >
        {done && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
      </span>

      <span className="flex-1 min-w-0 flex flex-col">
        {category && (
          <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            {category}
          </span>
        )}
        <span
          className={cn(
            "text-[13px] font-medium tracking-tight truncate",
            done && "line-through text-muted-foreground",
          )}
        >
          {title}
        </span>
      </span>

      <span className="flex shrink-0 items-center gap-1 text-[11px] text-muted-foreground">
        <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
        {due}
      </span>
    </button>
  );
}
