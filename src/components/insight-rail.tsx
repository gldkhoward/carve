import { Compass, Lightbulb, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { ResourceCard } from "@/components/resource-card";
import { SkiPassTask } from "@/components/ski-pass-task";

export function InsightRail() {
  return (
    <aside
      aria-label="Active context"
      className="hidden xl:flex h-full w-[340px] shrink-0 flex-col gap-4 py-6 pr-6"
    >
      {/* Widget 1 — The Current Play */}
      <section
        className={cn(
          "rounded-[2rem] bg-canvas shadow-float",
          "p-5 flex flex-col gap-3",
        )}
      >
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            The Current Play
          </div>
          <span className="text-[10px] uppercase tracking-[0.16em] text-primary font-semibold">
            Priority 01
          </span>
        </header>

        <p className="font-serif text-xl leading-snug text-foreground text-pretty">
          Lift Q3 close rate from 17% back to 28% by re-architecting the
          proposal call.
        </p>

        <div className="flex items-center gap-3 pt-1">
          <div className="flex-1">
            <div className="flex items-center justify-between text-[11px] text-muted-foreground mb-1.5">
              <span>Progress</span>
              <span className="font-medium text-foreground">42%</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-subtle overflow-hidden">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: "42%" }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-1">
          <SkiPassTask
            title="Audit last 12 lost deals"
            due="Wed"
            category="Diagnostic"
          />
          <SkiPassTask
            title="Shadow 3 proposal calls"
            due="Thu"
            category="Field work"
          />
          <SkiPassTask
            title="Bring findings to session"
            due="Fri"
            category="Review"
            defaultChecked={false}
          />
        </div>
      </section>

      {/* Widget 2 — Retrieved Resources */}
      <section
        className={cn(
          "rounded-[2rem] bg-canvas shadow-float",
          "p-5 flex flex-col gap-3",
        )}
      >
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            Retrieved Resources
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Vault
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </button>
        </header>

        <div className="flex flex-col gap-2">
          <ResourceCard
            title="Q2 Pipeline Review · Master"
            kind="sheet"
            density="compact"
            updatedAt="Updated 2h ago"
            retrieved
            href="#"
          />
          <ResourceCard
            title="Proposal Playbook v3"
            kind="doc"
            density="compact"
            updatedAt="Updated yesterday"
            retrieved
            href="#"
          />
          <ResourceCard
            title="BGB · Closing Frameworks"
            kind="slides"
            density="compact"
            updatedAt="Cited in this session"
            href="#"
          />
        </div>
      </section>

      {/* Widget 3 — Sully's Proactive Tip */}
      <section
        className={cn(
          "rounded-[2rem] p-5",
          "bg-primary text-primary-foreground",
          "shadow-float",
          "flex flex-col gap-3",
        )}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-primary-foreground/70">
            <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
            Sully&rsquo;s Proactive Tip
          </div>
          <span className="text-[10px] uppercase tracking-[0.16em] text-primary-foreground/70">
            Just for you
          </span>
        </div>

        <p className="font-serif text-[19px] leading-snug text-pretty">
          &ldquo;Don&rsquo;t fix the price until you&rsquo;ve fixed the
          room.&rdquo;
        </p>

        <p className="text-[13px] leading-6 text-primary-foreground/85">
          Three of your last five lost deals were Friday-afternoon proposals.
          Move them. Energy beats discount.
        </p>

        <button
          type="button"
          className={cn(
            "mt-1 inline-flex items-center justify-between gap-2",
            "rounded-full bg-canvas/15 hover:bg-canvas/25",
            "px-4 py-2 text-[12px] font-medium tracking-tight",
            "transition-colors",
          )}
        >
          Add to this week&rsquo;s plan
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </section>
    </aside>
  );
}
