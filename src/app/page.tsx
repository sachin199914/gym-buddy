import Link from "next/link";
import {
  dashboardPreview,
  launchPlan,
  onboardingInputs,
  productPillars,
} from "@/lib/mock-data";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col pb-16">
      <section className="shell hero-glow flex flex-col gap-10 py-8 md:py-14">
        <nav className="glass-panel flex items-center justify-between rounded-full px-5 py-3">
          <div>
            <p className="text-sm font-semibold tracking-[0.28em] text-[var(--ink-soft)] uppercase">
              Gym Buddy AI
            </p>
          </div>
          <div className="flex items-center gap-3 text-sm font-medium">
            <Link
              href="/dashboard"
              className="rounded-full border border-[var(--line)] px-4 py-2 transition hover:bg-white/60"
            >
              Open Dashboard
            </Link>
          </div>
        </nav>

        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="flex flex-col gap-8">
            <div className="space-y-5">
              <p className="eyebrow">Adaptive fitness system for busy people</p>
              <h1 className="max-w-3xl text-5xl font-semibold tracking-[-0.08em] text-balance sm:text-6xl lg:text-7xl">
                A workout planner that changes with your real life.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-[var(--muted)]">
                Gym Buddy turns goals, schedule, equipment, and workout feedback
                into a weekly plan that adapts as your consistency changes.
                This starter build is designed for a free deployment path with
                Next.js, Supabase, and Vercel.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/dashboard"
                className="rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-strong)]"
              >
                View MVP Dashboard
              </Link>
              <a
                href="#launch-plan"
                className="rounded-full border border-[var(--line)] bg-white/55 px-5 py-3 text-sm font-semibold transition hover:bg-white/85"
              >
                See the build path
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {productPillars.map((pillar) => (
                <article
                  key={pillar.title}
                  className="glass-panel rounded-[28px] p-5"
                >
                  <p className="eyebrow">{pillar.kicker}</p>
                  <h2 className="mt-4 text-xl font-semibold">{pillar.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                    {pillar.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <section className="glass-panel rounded-[32px] p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="eyebrow">Onboarding signal</p>
                <h2 className="mt-3 text-2xl font-semibold">
                  Inputs that shape every plan
                </h2>
              </div>
              <div className="rounded-full bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs text-[var(--accent-strong)]">
                Free-stack MVP
              </div>
            </div>
            <div className="mt-6 grid gap-3">
              {onboardingInputs.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[24px] border border-[var(--line)] bg-white/65 p-4"
                >
                  <p className="text-sm font-semibold">{item.label}</p>
                  <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                    {item.helpText}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>

      <section className="shell grid gap-6 py-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="glass-panel rounded-[32px] p-6">
          <p className="eyebrow">System preview</p>
          <h2 className="section-title mt-3">
            Shape a week, then refine it after every session.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-8 text-[var(--muted)]">
            The dashboard is centered around one live training cycle. Users see
            today&apos;s workout, current streak, weekly volume, and quick
            progress signals without needing a complicated admin panel.
          </p>
        </div>

        <div className="glass-panel rounded-[32px] p-6">
          <div className="grid gap-4 md:grid-cols-3">
            {dashboardPreview.map((card) => (
              <article
                key={card.label}
                className="rounded-[24px] border border-[var(--line)] bg-white/70 p-4"
              >
                <p className="text-sm text-[var(--muted)]">{card.label}</p>
                <p className="mt-4 text-3xl font-semibold tracking-[-0.06em]">
                  {card.value}
                </p>
                <p className="mt-2 text-sm text-[var(--ink-soft)]">
                  {card.caption}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="launch-plan" className="shell py-8">
        <div className="glass-panel rounded-[32px] p-6 md:p-8">
          <div className="max-w-2xl">
            <p className="eyebrow">Launch plan</p>
            <h2 className="section-title mt-3">
              Seven focused days to a live, free-deployed MVP
            </h2>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {launchPlan.map((day) => (
              <article
                key={day.day}
                className="rounded-[28px] border border-[var(--line)] bg-white/70 p-5"
              >
                <p className="font-mono text-xs tracking-[0.18em] text-[var(--ink-soft)] uppercase">
                  {day.day}
                </p>
                <h3 className="mt-4 text-lg font-semibold">{day.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {day.summary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
