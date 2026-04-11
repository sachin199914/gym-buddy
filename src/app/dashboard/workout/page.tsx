import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { logWorkout } from "@/app/actions/plan-actions";

export default async function WorkoutPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const today = new Date().toISOString().split("T")[0];

  // Get active plan
  const { data: activePlan } = await supabase
    .from("workout_plans")
    .select("id")
    .eq("user_id", user.id)
    .eq("status", "active")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (!activePlan) {
    redirect("/dashboard");
  }

  // Get today's workout day
  const { data: todayDay } = await supabase
    .from("workout_days")
    .select("*")
    .eq("plan_id", activePlan.id)
    .eq("workout_date", today)
    .maybeSingle();

  if (!todayDay) {
    return (
      <main className="shell flex flex-1 flex-col items-center justify-center gap-6 py-12">
        <div className="glass-panel rounded-[32px] p-8 text-center">
          <h1 className="text-3xl font-semibold tracking-[-0.06em]">
            Rest day 🧘
          </h1>
          <p className="mt-4 text-[var(--muted)]">
            No workout scheduled for today. Come back tomorrow or check your
            dashboard.
          </p>
          <Link href="/dashboard" className="btn-primary mt-6 inline-block">
            ← Back to dashboard
          </Link>
        </div>
      </main>
    );
  }

  // Get exercises
  const { data: exercises } = await supabase
    .from("workout_day_exercises")
    .select("*")
    .eq("workout_day_id", todayDay.id)
    .order("sort_order");

  const isCompleted = todayDay.status === "completed";

  return (
    <main className="shell flex flex-1 flex-col gap-6 py-8 md:py-10">
      <header className="glass-panel flex flex-col gap-4 rounded-[32px] p-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">Today&apos;s workout</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.08em]">
            {capitalize(todayDay.focus_area ?? "Workout")} Day
          </h1>
          <p className="mt-3 text-[var(--muted)]">
            {todayDay.estimated_minutes} minutes · {todayDay.difficulty} difficulty
          </p>
        </div>
        <div className="flex items-center gap-3">
          {isCompleted && (
            <span className="rounded-full bg-green-50 border border-green-100 px-4 py-2 text-sm font-semibold text-green-700">
              ✅ Completed
            </span>
          )}
          <Link href="/dashboard" className="btn-ghost">
            ← Dashboard
          </Link>
        </div>
      </header>

      {/* Exercise list */}
      <section className="glass-panel rounded-[32px] p-6">
        <p className="eyebrow">Exercises</p>
        <div className="mt-6 space-y-3">
          {(exercises ?? []).map((ex, i) => (
            <div
              key={ex.id}
              className="flex items-center gap-4 rounded-[24px] border border-[var(--line)] bg-white/70 p-4"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] font-mono text-sm font-bold text-[var(--accent-strong)]">
                {i + 1}
              </div>
              <div className="flex-1">
                <p className="text-base font-semibold">{ex.exercise_name}</p>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  {ex.sets} sets × {ex.reps}
                  {ex.rest_sec ? ` · ${ex.rest_sec}s rest` : ""}
                </p>
              </div>
              {ex.notes && (
                <span className="rounded-full border border-[var(--line)] px-3 py-1 text-xs text-[var(--muted)]">
                  {ex.notes}
                </span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Post-workout feedback */}
      {!isCompleted && (
        <section className="glass-panel rounded-[32px] p-6">
          <p className="eyebrow">Complete workout</p>
          <h2 className="mt-3 text-2xl font-semibold">
            How did it go?
          </h2>

          <form action={logWorkout} className="mt-6 flex flex-col gap-5">
            <input type="hidden" name="workout_day_id" value={todayDay.id} />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="form-group">
                <label htmlFor="actual_duration_min" className="form-label">
                  Actual duration (min)
                </label>
                <input
                  id="actual_duration_min"
                  name="actual_duration_min"
                  type="number"
                  min={1}
                  max={300}
                  defaultValue={todayDay.estimated_minutes ?? 30}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="perceived_difficulty" className="form-label">
                  Difficulty (1-10)
                </label>
                <input
                  id="perceived_difficulty"
                  name="perceived_difficulty"
                  type="number"
                  min={1}
                  max={10}
                  defaultValue={5}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="energy_level" className="form-label">
                  Energy level (1-10)
                </label>
                <input
                  id="energy_level"
                  name="energy_level"
                  type="number"
                  min={1}
                  max={10}
                  defaultValue={5}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="mood" className="form-label">
                  Mood
                </label>
                <select id="mood" name="mood" className="form-input">
                  <option value="great">😄 Great</option>
                  <option value="good" selected>😊 Good</option>
                  <option value="neutral">😐 Neutral</option>
                  <option value="tired">😴 Tired</option>
                  <option value="struggling">😓 Struggling</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="feedback" className="form-label">
                Notes (optional)
              </label>
              <textarea
                id="feedback"
                name="feedback"
                rows={2}
                placeholder="Any comments about the session?"
                className="form-input"
              />
            </div>

            <button
              id="complete-workout"
              type="submit"
              className="btn-primary"
            >
              Complete workout ✓
            </button>
          </form>
        </section>
      )}
    </main>
  );
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
