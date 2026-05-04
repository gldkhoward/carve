import { LoginCard } from "@/components/auth/login-card"
import { CarveLogo } from "@/components/carve-logo"

export default function HomePage() {
  return (
    <div className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden bg-surface px-5 py-10">
      {/* Soft brand glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-[50%] opacity-70"
        style={{
          background:
            "radial-gradient(ellipse at center, color-mix(in srgb, var(--color-primary) 18%, transparent) 0%, transparent 70%)",
        }}
      />

      <main className="relative z-10 flex w-full max-w-md flex-col items-center">
        <div className="mb-8">
          <CarveLogo />
        </div>

        <h1 className="mb-2 text-balance text-center text-[28px] font-semibold leading-tight tracking-tight text-foreground">
          A private workspace for{" "}
          <span className="font-serif italic text-primary">building great businesses.</span>
        </h1>
        <p className="mb-10 max-w-sm text-pretty text-center text-sm leading-relaxed text-muted-foreground">
          Sign in with a magic link. Your memory, your decisions, your team —
          all in one curated place.
        </p>

        <LoginCard />

        <p className="mt-8 text-center text-[11px] text-muted-foreground">
          By continuing you agree to the Carve.ai{" "}
          <a href="#" className="underline hover:text-foreground">
            Terms
          </a>{" "}
          and{" "}
          <a href="#" className="underline hover:text-foreground">
            Privacy Policy
          </a>
          .
        </p>
      </main>
    </div>
  )
}
