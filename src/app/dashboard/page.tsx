import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { createWeeklyPlan } from "@/app/actions/plan-actions";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  // Check if profile exists
  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, goal, experience_level")
    .eq("id", user.id)
    .single();

  // Get active plan
  const { data: activePlan } = await supabase
    .from("workout_plans")
    .select("*")
    .eq("user_id", user.id)
    .eq("status", "active")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  // Get streak
  const { data: streak } = await supabase
    .from("streaks")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle();

  // Get today's workout
  const today = new Date().toISOString().split("T")[0];

  let todayWorkout = null;
  let todayExercises: Array<{
    id: string;
    exercise_name: string;
    sets: number | null;
    reps: string | null;
    sort_order: number;
  }> = [];
  let weeklyCompleted = 0;
  let weeklyTotal = 0;

  if (activePlan) {
    const { data: todayDay } = await supabase
      .from("workout_days")
      .select("*")
      .eq("plan_id", activePlan.id)
      .eq("workout_date", today)
      .maybeSingle();

    todayWorkout = todayDay;

    if (todayDay) {
      const { data: exercises } = await supabase
        .from("workout_day_exercises")
        .select("id, exercise_name, sets, reps, sort_order")
        .eq("workout_day_id", todayDay.id)
        .order("sort_order");

      todayExercises = exercises ?? [];
    }

    // Weekly stats
    const { data: allDays } = await supabase
      .from("workout_days")
      .select("status")
      .eq("plan_id", activePlan.id);

    weeklyTotal = allDays?.length ?? 0;
    weeklyCompleted = allDays?.filter((d) => d.status === "completed").length ?? 0;
  }

  const greeting = profile?.full_name
    ? `Hey, ${profile.full_name.split(" ")[0]} 👋`
    : "Your dashboard";

  return (
    <main className="shell flex flex-1 flex-col gap-6 py-8 md:py-10">
      {/* Header */}
      <header className="glass-panel flex flex-col gap-6 rounded-[32px] p-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.08em] md:text-5xl">
            {greeting}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-[var(--muted)]">
            {activePlan
              ? `Active plan: ${activePlan.title} · ${activePlan.start_date} to ${activePlan.end_date}`
              : "No active plan yet. Generate one to get started."}
          </p>
        </div>
        {!activePlan && (
          <form action={createWeeklyPlan}>
            <button type="submit" className="btn-primary whitespace-nowrap">
              Generate Plan 🚀
            </button>
          </form>
        )}
      </header>

      {/* Metrics */}
      <section className="grid gap-4 md:grid-cols-3">
        <article className="glass-panel rounded-[28px] p-5 md:p-6">
          <p className="text-sm text-[var(--muted)]">Current streak</p>
          <p className="mt-4 text-4xl font-semibold tracking-[-0.06em]">
            {streak?.current_streak ?? 0} days
          </p>
          <p className="mt-2 text-sm text-[var(--ink-soft)]">
            Longest: {streak?.longest_streak ?? 0} days
          </p>
        </article>
        <article className="glass-panel rounded-[28px] p-5 md:p-6">
          <p className="text-sm text-[var(--muted)]">Weekly completion</p>
          <p className="mt-4 text-4xl font-semibold tracking-[-0.06em]">
            {weeklyCompleted} / {weeklyTotal}
          </p>
          <p className="mt-2 text-sm text-[var(--ink-soft)]">
            {weeklyTotal > 0
              ? `${Math.round((weeklyCompleted / weeklyTotal) * 100)}% done`
              : "No workouts scheduled"}
          </p>
        </article>
        <article className="glass-panel rounded-[28px] p-5 md:p-6">
          <p className="text-sm text-[var(--muted)]">XP &amp; Level</p>
          <p className="mt-4 text-4xl font-semibold tracking-[-0.06em]">
            Lvl {streak?.level ?? 1}
          </p>
          <p className="mt-2 text-sm text-[var(--ink-soft)]">
            {streak?.xp ?? 0} XP earned
          </p>
        </article>
      </section>

      {/* Today's Workout + Quick Actions */}
      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <article className="glass-panel rounded-[32px] p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="eyebrow">Today&apos;s workout</p>
              <h2 className="mt-3 text-2xl font-semibold">
                {todayWorkout
                  ? `${capitalize(todayWorkout.focus_area ?? "Rest")} Day`
                  : "Rest day"}
              </h2>
            </div>
            {todayWorkout && (
              <div className="rounded-full bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs text-[var(--accent-strong)]">
                {todayWorkout.estimated_minutes ?? "—"} min
              </div>
            )}
          </div>

          {todayWorkout && todayExercises.length > 0 ? (
            <>
              <div className="mt-6 space-y-3">
                {todayExercises.map((exercise) => (
                  <div
                    key={exercise.id}
                    className="flex items-start justify-between gap-4 rounded-[24px] border border-[var(--line)] bg-white/70 p-4"
                  >
                    <div>
                      <p className="text-base font-semibold">
                        {exercise.exercise_name}
                      </p>
                      <p className="mt-2 text-sm text-[var(--muted)]">
                        {exercise.sets} sets × {exercise.reps}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {todayWorkout.status !== "completed" && (
                <Link
                  href="/dashboard/workout"
                  className="btn-primary mt-6 inline-block text-center"
                >
                  Start workout →
                </Link>
              )}
              {todayWorkout.status === "completed" && (
                <div className="mt-6 rounded-[20px] bg-green-50 border border-green-100 p-4 text-center">
                  <p className="text-sm font-semibold text-green-700">
                    ✅ Workout completed! Great job.
                  </p>
                </div>
              )}
            </>
          ) : (
            <p className="mt-6 text-sm text-[var(--muted)]">
              {activePlan
                ? "No workout scheduled for today. Enjoy your rest!"
                : "Generate a plan to see your workouts here."}
            </p>
          )}
        </article>

        <aside className="glass-panel rounded-[32px] p-6">
          <p className="eyebrow">Quick stats</p>
          <h2 className="mt-3 text-2xl font-semibold">Plan overview</h2>

          <div className="mt-6 space-y-3">
            <div className="rounded-[24px] border border-[var(--line)] bg-white/70 p-4">
              <p className="text-sm font-semibold">Goal</p>
              <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                {profile?.goal?.replace(/_/g, " ") ?? "Not set"}
              </p>
            </div>
            <div className="rounded-[24px] border border-[var(--line)] bg-white/70 p-4">
              <p className="text-sm font-semibold">Experience</p>
              <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                {profile?.experience_level ?? "Not set"}
              </p>
            </div>
            <div className="rounded-[24px] border border-[var(--line)] bg-white/70 p-4">
              <p className="text-sm font-semibold">Plan status</p>
              <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                {activePlan
                  ? `${activePlan.status} · ${activePlan.start_date} → ${activePlan.end_date}`
                  : "No active plan"}
              </p>
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
