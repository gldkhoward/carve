"use client"

import * as React from "react"
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  Compass,
  Flame,
  TrendingUp,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

type WizardData = {
  businessName: string
  industry: string
  revenue: string
  constraint: string
}

const industries = [
  "Trades & Construction",
  "Professional Services",
  "Health & Wellness",
  "Hospitality",
  "Retail / E-com",
  "Marine & Lifestyle",
  "Other",
]

const revenueBands = [
  { value: "under-500k", label: "Under $500K", subtitle: "Building the engine" },
  { value: "500k-1m", label: "$500K – $1M", subtitle: "Founder-led" },
  { value: "1m-3m", label: "$1M – $3M", subtitle: "Growing the team" },
  { value: "3m-10m", label: "$3M – $10M", subtitle: "Black Diamond" },
  { value: "10m-plus", label: "$10M+", subtitle: "Scaling the empire" },
]

const constraints = [
  {
    value: "in-the-business",
    title: "I'm stuck in the business",
    description: "Working 60+ hour weeks, no time to lead.",
    icon: Compass,
  },
  {
    value: "team",
    title: "My team can't operate without me",
    description: "Every decision still flows through the founder.",
    icon: Building2,
  },
  {
    value: "profit",
    title: "Revenue is up, profit isn't",
    description: "Growing top-line without keeping the margin.",
    icon: TrendingUp,
  },
  {
    value: "growth",
    title: "I've hit a ceiling",
    description: "I know what got me here won't get me there.",
    icon: Flame,
  },
]

const steps = [
  { id: 1, label: "The business" },
  { id: 2, label: "The numbers" },
  { id: 3, label: "The constraint" },
  { id: 4, label: "Ready" },
] as const

export function OnboardingWizard() {
  const [step, setStep] = React.useState(1)
  const [data, setData] = React.useState<WizardData>({
    businessName: "",
    industry: "",
    revenue: "",
    constraint: "",
  })

  const canContinue =
    (step === 1 && data.businessName.trim() && data.industry) ||
    (step === 2 && data.revenue) ||
    (step === 3 && data.constraint) ||
    step === 4

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      {/* Top bar */}
      <header className="flex items-center justify-between border-b border-border px-6 py-4 sm:px-10">
        <div className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <span className="font-serif text-base font-semibold leading-none">
              S
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight">Sully</span>
            <span className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              Digital Coach · BGB
            </span>
          </div>
        </div>
        <span className="text-[12px] text-muted-foreground">
          Step {Math.min(step, 3)} of 3
        </span>
      </header>

      {/* Step indicator */}
      <div className="mx-auto w-full max-w-2xl px-6 pt-10 sm:px-10">
        <ol className="flex items-center gap-3">
          {steps.slice(0, 3).map((s, i) => {
            const isComplete = step > s.id
            const isCurrent = step === s.id
            return (
              <li
                key={s.id}
                className="flex flex-1 items-center gap-3 last:flex-none"
              >
                <div
                  className={cn(
                    "flex size-7 items-center justify-center rounded-full border text-[12px] font-semibold transition-colors",
                    isComplete &&
                      "border-primary bg-primary text-primary-foreground",
                    isCurrent &&
                      "border-primary bg-background text-primary",
                    !isComplete &&
                      !isCurrent &&
                      "border-border bg-background text-muted-foreground"
                  )}
                >
                  {isComplete ? <Check className="size-3.5" /> : s.id}
                </div>
                <span
                  className={cn(
                    "hidden text-[12.5px] font-medium sm:inline",
                    (isCurrent || isComplete)
                      ? "text-foreground"
                      : "text-muted-foreground"
                  )}
                >
                  {s.label}
                </span>
                {i < 2 && (
                  <span
                    className={cn(
                      "ml-1 hidden h-px flex-1 sm:block",
                      isComplete ? "bg-primary" : "bg-border"
                    )}
                  />
                )}
              </li>
            )
          })}
        </ol>
      </div>

      {/* Content */}
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-6 pt-10 sm:px-10">
        {step === 1 && <StepBusiness data={data} setData={setData} />}
        {step === 2 && <StepRevenue data={data} setData={setData} />}
        {step === 3 && <StepConstraint data={data} setData={setData} />}
        {step === 4 && <StepReady data={data} />}
      </div>

      {/* Footer / Actions */}
      <div className="mx-auto flex w-full max-w-2xl items-center justify-between gap-3 px-6 py-8 sm:px-10">
        <Button
          variant="ghost"
          onClick={() => setStep((s) => Math.max(1, s - 1))}
          disabled={step === 1}
          className="gap-2"
        >
          <ArrowLeft className="size-4" />
          Back
        </Button>

        {step < 4 ? (
          <Button
            onClick={() => setStep((s) => Math.min(4, s + 1))}
            disabled={!canContinue}
            className="gap-2"
          >
            Continue
            <ArrowRight className="size-4" />
          </Button>
        ) : (
          <Button className="gap-2">
            Enter Sully
            <ArrowRight className="size-4" />
          </Button>
        )}
      </div>
    </div>
  )
}

function StepHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <div className="flex flex-col gap-2 pb-8">
      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
        {eyebrow}
      </span>
      <h1 className="font-serif text-[28px] font-medium leading-tight tracking-tight text-balance sm:text-[32px]">
        {title}
      </h1>
      <p className="max-w-lg text-[14.5px] leading-relaxed text-muted-foreground text-pretty">
        {description}
      </p>
    </div>
  )
}

function StepBusiness({
  data,
  setData,
}: {
  data: WizardData
  setData: React.Dispatch<React.SetStateAction<WizardData>>
}) {
  return (
    <div className="flex flex-col">
      <StepHeader
        eyebrow="The business"
        title="Tell Stephen who he's coaching."
        description="Stephen tailors every conversation to your operation. The more honest the inputs, the sharper the coaching."
      />

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <Label htmlFor="business-name">Business name</Label>
          <Input
            id="business-name"
            value={data.businessName}
            placeholder="e.g. Newport Boatworks"
            onChange={(e) =>
              setData((d) => ({ ...d, businessName: e.target.value }))
            }
            className="h-11"
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label>Industry</Label>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {industries.map((i) => {
              const active = data.industry === i
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => setData((d) => ({ ...d, industry: i }))}
                  className={cn(
                    "rounded-md border px-3 py-2.5 text-left text-[13px] font-medium transition-colors",
                    active
                      ? "border-primary bg-primary/8 text-foreground"
                      : "border-border bg-card text-foreground/80 hover:border-primary/30 hover:bg-accent"
                  )}
                >
                  {i}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

function StepRevenue({
  data,
  setData,
}: {
  data: WizardData
  setData: React.Dispatch<React.SetStateAction<WizardData>>
}) {
  return (
    <div className="flex flex-col">
      <StepHeader
        eyebrow="The numbers"
        title="Where are you on the climb?"
        description="Revenue band tells Stephen what season of the business you're in — and what playbook to pull off the shelf."
      />

      <RadioGroup
        value={data.revenue}
        onValueChange={(v) => setData((d) => ({ ...d, revenue: v }))}
        className="flex flex-col gap-2"
      >
        {revenueBands.map((band) => {
          const active = data.revenue === band.value
          return (
            <Label
              key={band.value}
              htmlFor={band.value}
              className={cn(
                "flex cursor-pointer items-center gap-4 rounded-md border px-4 py-3.5 transition-colors",
                active
                  ? "border-primary bg-primary/8"
                  : "border-border bg-card hover:border-primary/30 hover:bg-accent"
              )}
            >
              <RadioGroupItem id={band.value} value={band.value} />
              <div className="flex flex-1 items-baseline justify-between gap-3">
                <span className="text-[14px] font-semibold text-foreground">
                  {band.label}
                </span>
                <span className="text-[12px] text-muted-foreground">
                  {band.subtitle}
                </span>
              </div>
            </Label>
          )
        })}
      </RadioGroup>
    </div>
  )
}

function StepConstraint({
  data,
  setData,
}: {
  data: WizardData
  setData: React.Dispatch<React.SetStateAction<WizardData>>
}) {
  return (
    <div className="flex flex-col">
      <StepHeader
        eyebrow="The constraint"
        title="What's the biggest thing in your way?"
        description="Pick the one that costs you the most sleep. Stephen will start there."
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {constraints.map((c) => {
          const active = data.constraint === c.value
          const Icon = c.icon
          return (
            <button
              key={c.value}
              type="button"
              onClick={() => setData((d) => ({ ...d, constraint: c.value }))}
              className={cn(
                "group relative flex flex-col gap-3 rounded-lg border p-4 text-left transition-colors",
                active
                  ? "border-primary bg-primary/8"
                  : "border-border bg-card hover:border-primary/30 hover:bg-accent"
              )}
            >
              <div
                className={cn(
                  "flex size-9 items-center justify-center rounded-md border transition-colors",
                  active
                    ? "border-primary/40 bg-primary text-primary-foreground"
                    : "border-border bg-secondary text-primary"
                )}
              >
                <Icon className="size-4" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-[14px] font-semibold leading-tight text-foreground">
                  {c.title}
                </h3>
                <p className="text-[12.5px] leading-relaxed text-muted-foreground">
                  {c.description}
                </p>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function StepReady({ data }: { data: WizardData }) {
  return (
    <div className="flex flex-col">
      <StepHeader
        eyebrow="Ready"
        title="Stephen has what he needs."
        description="Your first session is calibrated. From here on, every conversation compounds — Sully remembers what matters."
      />

      <div className="flex flex-col gap-2 rounded-lg border border-border bg-card p-5">
        <SummaryRow label="Business" value={data.businessName || "—"} />
        <SummaryRow label="Industry" value={data.industry || "—"} />
        <SummaryRow
          label="Revenue band"
          value={
            revenueBands.find((b) => b.value === data.revenue)?.label || "—"
          }
        />
        <SummaryRow
          label="Biggest constraint"
          value={
            constraints.find((c) => c.value === data.constraint)?.title || "—"
          }
        />
      </div>
    </div>
  )
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-border/60 py-2.5 last:border-b-0 last:pb-0 first:pt-0">
      <span className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </span>
      <span className="text-right text-[14px] font-semibold text-foreground">
        {value}
      </span>
    </div>
  )
}
