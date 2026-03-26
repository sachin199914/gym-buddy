import Link from "next/link";
import { dashboardPreview, todayPlan } from "@/lib/mock-data";

export default function DashboardPage() {
  return (
    <main className="shell flex flex-1 flex-col gap-6 py-8 md:py-10">
      <header className="glass-panel flex flex-col gap-6 rounded-[32px] p-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">Dashboard preview</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.08em] md:text-5xl">
            Today&apos;s training pulse
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-[var(--muted)]">
            This route is our first product shell. Next we&apos;ll connect it to
            Supabase auth, live plans, and workout logs.
          </p>
        </div>
        <Link
          href="/"
          className="rounded-full border border-[var(--line)] bg-white/70 px-4 py-2 text-sm font-semibold transition hover:bg-white"
        >
          Back home
        </Link>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        {dashboardPreview.map((card) => (
          <article
            key={card.label}
            className="glass-panel rounded-[28px] p-5 md:p-6"
          >
            <p className="text-sm text-[var(--muted)]">{card.label}</p>
            <p className="mt-4 text-4xl font-semibold tracking-[-0.06em]">
              {card.value}
            </p>
            <p className="mt-2 text-sm text-[var(--ink-soft)]">{card.caption}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <article className="glass-panel rounded-[32px] p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="eyebrow">Today&apos;s workout</p>
              <h2 className="mt-3 text-2xl font-semibold">{todayPlan.name}</h2>
            </div>
            <div className="rounded-full bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs text-[var(--accent-strong)]">
              {todayPlan.duration}
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {todayPlan.exercises.map((exercise, index) => (
              <div
                key={`${exercise.name}-${index}`}
                className="flex items-start justify-between gap-4 rounded-[24px] border border-[var(--line)] bg-white/70 p-4"
              >
                <div>
                  <p className="text-base font-semibold">{exercise.name}</p>
                  <p className="mt-2 text-sm text-[var(--muted)]">
                    {exercise.target}
                  </p>
                </div>
                <span className="rounded-full border border-[var(--line)] px-3 py-1 font-mono text-xs text-[var(--ink-soft)]">
                  {exercise.focus}
                </span>
              </div>
            ))}
          </div>
        </article>

        <aside className="glass-panel rounded-[32px] p-6">
          <p className="eyebrow">Adaptation logic</p>
          <h2 className="mt-3 text-2xl font-semibold">
            What changes next week
          </h2>
          <div className="mt-6 space-y-3">
            {todayPlan.adjustments.map((item) => (
              <div
                key={item.title}
                className="rounded-[24px] border border-[var(--line)] bg-white/70 p-4"
              >
                <p className="text-sm font-semibold">{item.title}</p>
                <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </aside>
      </section>
    </main>
  );
}
