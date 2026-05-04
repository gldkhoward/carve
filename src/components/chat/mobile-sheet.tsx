"use client"

import * as React from "react"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

interface MobileSheetProps {
  open: boolean
  onClose: () => void
  side?: "left" | "right"
  children: React.ReactNode
  ariaLabel: string
}

export function MobileSheet({
  open,
  onClose,
  side = "left",
  children,
  ariaLabel,
}: MobileSheetProps) {
  React.useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [open, onClose])

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 transition-opacity",
        open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      )}
      aria-hidden={!open}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close panel"
        className={cn(
          "absolute inset-0 bg-foreground/30 backdrop-blur-sm transition-opacity",
          open ? "opacity-100" : "opacity-0"
        )}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        className={cn(
          "absolute top-2 bottom-2 flex w-[88vw] max-w-md flex-col overflow-hidden rounded-[2rem] bg-card shadow-xl transition-transform duration-300",
          side === "left" ? "left-2" : "right-2",
          open
            ? "translate-x-0"
            : side === "left"
            ? "-translate-x-[110%]"
            : "translate-x-[110%]"
        )}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close panel"
          className="absolute right-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full bg-surface text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
        <div className="h-full min-h-0 overflow-hidden">{children}</div>
      </div>
    </div>
  )
}
