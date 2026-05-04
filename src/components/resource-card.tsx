import {
  FileText,
  FileSpreadsheet,
  Presentation,
  FileType,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type ResourceKind = "doc" | "sheet" | "slides" | "pdf";

export interface ResourceCardProps {
  title: string;
  kind: ResourceKind;
  source?: string;
  excerpt?: string;
  updatedAt?: string;
  href?: string;
  /** Visual density — "compact" used inside the Insight Rail */
  density?: "compact" | "full";
  /** Highlight as freshly retrieved by Stephen */
  retrieved?: boolean;
  className?: string;
}

const KIND_META: Record<
  ResourceKind,
  { label: string; icon: React.ComponentType<{ className?: string }>; tone: string }
> = {
  doc: {
    label: "Doc",
    icon: FileText,
    tone: "bg-[#e6f1f1] text-primary",
  },
  sheet: {
    label: "Sheet",
    icon: FileSpreadsheet,
    tone: "bg-[#ecf3e9] text-[#3f6b2a]",
  },
  slides: {
    label: "Slides",
    icon: Presentation,
    tone: "bg-[#f4ecdb] text-[#7a5a1f]",
  },
  pdf: {
    label: "PDF",
    icon: FileType,
    tone: "bg-[#f3e6e6] text-[#8a3a3a]",
  },
};

export function ResourceCard({
  title,
  kind,
  source = "Google Drive",
  excerpt,
  updatedAt,
  href,
  density = "full",
  retrieved,
  className,
}: ResourceCardProps) {
  const meta = KIND_META[kind];
  const Icon = meta.icon;
  const Tag: React.ElementType = href ? "a" : "div";
  const tagProps = href
    ? { href, target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Tag
      {...tagProps}
      className={cn(
        "group block rounded-2xl bg-canvas border border-border/80",
        "transition-all duration-200",
        "hover:border-border hover:shadow-float",
        density === "compact" ? "p-3" : "p-4",
        href && "cursor-pointer",
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <span
          className={cn(
            "flex shrink-0 items-center justify-center rounded-xl",
            density === "compact" ? "h-9 w-9" : "h-11 w-11",
            meta.tone,
          )}
          aria-hidden="true"
        >
          <Icon
            className={cn(density === "compact" ? "h-4 w-4" : "h-[18px] w-[18px]")}
          />
        </span>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              {meta.label} · {source}
            </span>
            {retrieved && (
              <span className="inline-flex items-center gap-1 rounded-full bg-primary-soft px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-primary">
                <span className="h-1 w-1 rounded-full bg-primary" />
                Retrieved
              </span>
            )}
          </div>
          <h3
            className={cn(
              "mt-0.5 font-medium tracking-tight text-foreground truncate",
              density === "compact" ? "text-[13px]" : "text-sm",
            )}
          >
            {title}
          </h3>

          {density === "full" && excerpt && (
            <p className="mt-2 text-[13px] leading-5 text-muted-foreground line-clamp-2">
              {excerpt}
            </p>
          )}

          {(updatedAt || href) && (
            <div className="mt-2 flex items-center justify-between gap-2">
              {updatedAt && (
                <span className="text-[11px] text-muted-foreground/80">
                  {updatedAt}
                </span>
              )}
              {href && (
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  Open
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </Tag>
  );
}
