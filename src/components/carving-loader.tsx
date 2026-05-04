import { cn } from "@/lib/utils";

interface CarvingLoaderProps {
  label?: string;
  className?: string;
}

/**
 * The "Carving" loader — a subtle horizontal teal pulse meant to evoke
 * a chisel passing across stone. Used during streamed coach responses.
 */
export function CarvingLoader({
  label = "Carving response",
  className,
}: CarvingLoaderProps) {
  return (
    <div
      className={cn("flex items-center gap-3", className)}
      role="status"
      aria-live="polite"
    >
      <div className="teal-pulse-dot" aria-hidden="true" />
      <div className="flex-1 max-w-[160px]">
        <div className="carve-line" aria-hidden="true" />
      </div>
      <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
        {label}
      </span>
    </div>
  );
}
