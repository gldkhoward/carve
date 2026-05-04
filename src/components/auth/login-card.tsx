"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRight, CheckCircle2, Mail } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export function LoginCard() {
  const [email, setEmail] = React.useState("")
  const [state, setState] = React.useState<"idle" | "loading" | "sent">("idle")

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setState("loading")
    // Stub for demonstration — wire to NextAuth magic link in production.
    setTimeout(() => setState("sent"), 900)
  }

  return (
    <Card className="w-full rounded-[2rem] p-2">
      {state === "sent" ? (
        <div className="flex flex-col items-center px-6 py-8 text-center">
          <div className="mb-4 grid h-12 w-12 place-items-center rounded-full bg-primary-soft text-primary">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <h2 className="text-base font-semibold text-foreground">
            Check your inbox
          </h2>
          <p className="mt-1 max-w-xs text-sm text-muted-foreground">
            We sent a secure magic link to{" "}
            <span className="font-medium text-foreground">{email}</span>. It
            expires in 10 minutes.
          </p>
          <Link
            href="/chat"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            Continue to demo studio <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <form onSubmit={submit} className="px-6 py-6">
          <label
            htmlFor="email"
            className="mb-2 block text-xs font-medium uppercase tracking-wider text-muted-foreground"
          >
            Work email
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="email"
              type="email"
              required
              autoComplete="email"
              placeholder="alex@northwind.co"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button
            type="submit"
            size="lg"
            className="mt-3 w-full"
            disabled={state === "loading"}
          >
            {state === "loading" ? "Sending magic link…" : "Send magic link"}
            <ArrowRight className="h-4 w-4" />
          </Button>

          <div className="my-5 flex items-center gap-3">
            <span className="h-px flex-1 bg-border" />
            <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
              Or
            </span>
            <span className="h-px flex-1 bg-border" />
          </div>

          <Link
            href="/chat"
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-border bg-card text-sm font-medium text-foreground transition-colors hover:bg-surface"
          >
            Explore the demo studio
          </Link>
        </form>
      )}
    </Card>
  )
}
