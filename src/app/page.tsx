import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

const FEATURES = [
  {
    icon: "⚡",
    title: "Smart Plan Generation",
    desc: "Your goal, equipment, and schedule become a personalized weekly routine in seconds.",
  },
  {
    icon: "🔄",
    title: "Adaptive Feedback Loop",
    desc: "Rate every session. The system adjusts intensity, volume, and rest based on how you feel.",
  },
  {
    icon: "📊",
    title: "Progress Tracking",
    desc: "Streaks, XP, weekly completion — see your consistency turn into measurable results.",
  },
  {
    icon: "🎯",
    title: "Goal Aware",
    desc: "Muscle gain, fat loss, strength, or general fitness — every rep serves your primary goal.",
  },
  {
    icon: "🤸",
    title: "Any Equipment",
    desc: "Bodyweight only? Full gym? Dumbbells in your garage? We build around what you have.",
  },
  {
    icon: "🧠",
    title: "Rules-Based Engine",
    desc: "No black-box AI. A transparent system you can trust, built with proven exercise science.",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Tell us about you",
    desc: "Goals, experience, equipment, schedule, and any limitations.",
  },
  {
    num: "02",
    title: "Get your plan",
    desc: "A custom weekly split generated instantly — push, pull, legs, and more.",
  },
  {
    num: "03",
    title: "Train & log",
    desc: "Follow today's workout, then rate how it felt. Done in 30 seconds.",
  },
  {
    num: "04",
    title: "Watch it adapt",
    desc: "Your plan evolves week over week based on your real performance data.",
  },
];

const STATS = [
  { value: "45+", label: "Exercises" },
  { value: "7", label: "Muscle groups" },
  { value: "5", label: "Equipment types" },
  { value: "∞", label: "Possible plans" },
];

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const ctaHref = user ? "/dashboard" : "/signup";
  const ctaLabel = user ? "Go to Dashboard →" : "Start Free →";
  const navHref = user ? "/dashboard" : "/login";
  const navLabel = user ? "Dashboard" : "Log In";

  return (
    <main className="landing" data-scroll-behavior="smooth">
      {/* ─── Navbar ─── */}
      <nav className="landing-nav">
        <div className="shell flex items-center justify-between py-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="landing-logo-icon">💪</span>
            <span className="text-sm font-bold tracking-[0.22em] uppercase">
              Gym Buddy
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href={navHref} className="landing-nav-link">
              {navLabel}
            </Link>
            <Link href={ctaHref} className="landing-nav-cta">
              {ctaLabel}
            </Link>
          </div>
        </div>
      </nav>

      {/* ─── Hero ─── */}
      <section className="landing-hero">
        <div className="shell landing-hero-inner">
          <div className="landing-badge">
            <span className="landing-badge-dot" />
            Adaptive fitness — built for real life
          </div>

          <h1 className="landing-h1">
            Your workouts should
            <br />
            <span className="landing-h1-accent">adapt to you.</span>
          </h1>

          <p className="landing-hero-sub">
            Tell Gym Buddy your goal, schedule, and equipment.
            Get a weekly plan that adjusts after every session
            based on how you actually feel.
          </p>

          <div className="landing-hero-actions">
            <Link href={ctaHref} className="landing-cta-primary">
              {ctaLabel}
            </Link>
            <a href="#how-it-works" className="landing-cta-secondary">
              See how it works
            </a>
          </div>

          {/* Stats row */}
          <div className="landing-stats-row">
            {STATS.map((s) => (
              <div key={s.label} className="landing-stat">
                <span className="landing-stat-value">{s.value}</span>
                <span className="landing-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative glow orbs */}
        <div className="landing-orb landing-orb-1" />
        <div className="landing-orb landing-orb-2" />
        <div className="landing-orb landing-orb-3" />
      </section>

      {/* ─── Features grid ─── */}
      <section className="landing-section">
        <div className="shell">
          <div className="text-center">
            <p className="eyebrow">Why Gym Buddy?</p>
            <h2 className="landing-h2 mt-4">
              Everything you need.
              <br />
              Nothing you don&apos;t.
            </h2>
          </div>

          <div className="landing-features-grid">
            {FEATURES.map((f) => (
              <article key={f.title} className="landing-feature-card">
                <div className="landing-feature-icon">{f.icon}</div>
                <h3 className="landing-feature-title">{f.title}</h3>
                <p className="landing-feature-desc">{f.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── How it works ─── */}
      <section id="how-it-works" className="landing-section landing-section-alt">
        <div className="shell">
          <div className="text-center">
            <p className="eyebrow">How it works</p>
            <h2 className="landing-h2 mt-4">
              From zero to training
              <br />
              in 2 minutes.
            </h2>
          </div>

          <div className="landing-steps">
            {STEPS.map((step, i) => (
              <div key={step.num} className="landing-step">
                <div className="landing-step-num">{step.num}</div>
                <div className="landing-step-content">
                  <h3 className="landing-step-title">{step.title}</h3>
                  <p className="landing-step-desc">{step.desc}</p>
                </div>
                {i < STEPS.length - 1 && (
                  <div className="landing-step-connector" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Social proof / trust ─── */}
      <section className="landing-section">
        <div className="shell">
          <div className="landing-trust-card">
            <div className="landing-trust-inner">
              <p className="eyebrow">Built for real athletes</p>
              <h2 className="landing-h2 mt-4">
                No subscriptions. No gimmicks.
                <br />
                Just smarter training.
              </h2>
              <p className="landing-trust-desc">
                Gym Buddy is 100% free and open source. Built with Next.js,
                Supabase, and a transparent rules-based engine — not a
                black-box model that guesses your needs.
              </p>
              <div className="landing-trust-pills">
                <span className="landing-pill">✓ Free forever</span>
                <span className="landing-pill">✓ Open source</span>
                <span className="landing-pill">✓ No ads</span>
                <span className="landing-pill">✓ Data stays yours</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Final CTA ─── */}
      <section className="landing-section landing-final-cta">
        <div className="shell text-center">
          <h2 className="landing-h2">
            Ready to train smarter?
          </h2>
          <p className="landing-hero-sub mt-4" style={{ maxWidth: 480, margin: "1rem auto 0" }}>
            Create your account in 10 seconds. Complete onboarding
            in under 2 minutes. Start your first workout today.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link href={ctaHref} className="landing-cta-primary landing-cta-lg">
              {ctaLabel}
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="landing-footer">
        <div className="shell flex flex-col items-center gap-2 py-8">
          <p className="text-sm font-bold tracking-[0.22em] uppercase">
            💪 Gym Buddy AI
          </p>
          <p className="text-xs text-[var(--muted)]">
            Built with Next.js · Supabase · Vercel — Free forever.
          </p>
        </div>
      </footer>
    </main>
  );
}
