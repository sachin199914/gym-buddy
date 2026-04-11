"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { generateWeeklyPlan } from "@/lib/workout/generate-plan";
import type { Profile } from "@/lib/types";

export async function createWeeklyPlan() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Read profile
  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (profileError || !profile) {
    redirect("/onboarding");
  }

  const plan = generateWeeklyPlan(profile as Profile);

  // Calculate dates (start = today so user sees workouts immediately)
  const today = new Date();
  const startDate = new Date(today);
  const endDate = new Date(startDate);
  endDate.setDate(startDate.getDate() + 6);

  const formatDate = (d: Date) => d.toISOString().split("T")[0];

  // Deactivate any existing active plan
  await supabase
    .from("workout_plans")
    .update({ status: "archived" })
    .eq("user_id", user.id)
    .eq("status", "active");

  // Insert the new plan
  const { data: newPlan, error: planError } = await supabase
    .from("workout_plans")
    .insert({
      user_id: user.id,
      title: plan.title,
      plan_type: "weekly",
      start_date: formatDate(startDate),
      end_date: formatDate(endDate),
      status: "active",
      generation_source: "rules",
    })
    .select("id")
    .single();

  if (planError || !newPlan) {
    redirect("/dashboard");
  }

  // Insert workout days + exercises
  for (let i = 0; i < plan.days.length; i++) {
    const day = plan.days[i];
    const workoutDate = new Date(startDate);
    workoutDate.setDate(startDate.getDate() + i);

    const { data: dayRow, error: dayError } = await supabase
      .from("workout_days")
      .insert({
        plan_id: newPlan.id,
        user_id: user.id,
        workout_date: formatDate(workoutDate),
        focus_area: day.focusArea,
        estimated_minutes: day.estimatedMinutes,
        difficulty: day.difficulty,
        status: "planned",
      })
      .select("id")
      .single();

    if (dayError || !dayRow) continue;

    const exerciseRows = day.exercises.map((ex) => ({
      workout_day_id: dayRow.id,
      exercise_name: ex.exerciseName,
      sets: ex.sets,
      reps: ex.reps,
      duration_sec: ex.durationSec ?? null,
      rest_sec: ex.restSec,
      sort_order: ex.sortOrder,
    }));

    await supabase.from("workout_day_exercises").insert(exerciseRows);
  }

  redirect("/dashboard");
}

export async function logWorkout(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const workoutDayId = formData.get("workout_day_id") as string;
  const perceivedDifficulty = Number(formData.get("perceived_difficulty")) || null;
  const energyLevel = Number(formData.get("energy_level")) || null;
  const mood = (formData.get("mood") as string) || null;
  const feedback = (formData.get("feedback") as string) || null;
  const durationMin = Number(formData.get("actual_duration_min")) || null;

  // Insert log
  const { error: logError } = await supabase.from("workout_logs").insert({
    user_id: user.id,
    workout_day_id: workoutDayId,
    completed: true,
    actual_duration_min: durationMin,
    perceived_difficulty: perceivedDifficulty,
    energy_level: energyLevel,
    mood,
    feedback,
    completed_at: new Date().toISOString(),
  });

  if (logError) redirect("/dashboard");

  // Mark workout day as completed
  await supabase
    .from("workout_days")
    .update({ status: "completed" })
    .eq("id", workoutDayId);

  // Update streak
  const { data: streak } = await supabase
    .from("streaks")
    .select("*")
    .eq("user_id", user.id)
    .single();

  if (streak) {
    const newStreak = streak.current_streak + 1;
    const newXp = streak.xp + 50;
    const newLevel = Math.floor(newXp / 200) + 1;

    await supabase
      .from("streaks")
      .update({
        current_streak: newStreak,
        longest_streak: Math.max(newStreak, streak.longest_streak),
        xp: newXp,
        level: newLevel,
        updated_at: new Date().toISOString(),
      })
      .eq("user_id", user.id);
  }

  redirect("/dashboard");
}
