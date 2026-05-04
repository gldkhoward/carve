import { cn } from "@/lib/utils"

interface CarveLogoProps {
  className?: string
  showWordmark?: boolean
}

export function CarveLogo({ className, showWordmark = true }: CarveLogoProps) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div
        aria-hidden
        className="relative grid h-8 w-8 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-sm"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-4 w-4"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M19 6.5C16.8 4.5 14.4 4 12 4C7 4 4 7.5 4 12s3 8 8 8c2.4 0 4.8-.5 7-2.5" />
        </svg>
      </div>
      {showWordmark && (
        <span className="text-base font-semibold tracking-tight text-foreground">
          Carve<span className="text-primary">.ai</span>
        </span>
      )}
    </div>
  )
}
