/* ── Landing-page display types (unchanged) ── */

export type FeatureCard = {
  kicker: string;
  title: string;
  description: string;
};

export type OnboardingInput = {
  label: string;
  helpText: string;
};

export type MetricCard = {
  label: string;
  value: string;
  caption: string;
};

export type LaunchDay = {
  day: string;
  title: string;
  summary: string;
};

export type ExercisePreview = {
  name: string;
  target: string;
  focus: string;
};

export type AdjustmentPreview = {
  title: string;
  description: string;
};

export type DailyPlanPreview = {
  name: string;
  duration: string;
  exercises: ExercisePreview[];
  adjustments: AdjustmentPreview[];
};

/* ── Database-aligned types ── */

export type Profile = {
  id: string;
  full_name: string | null;
  age: number | null;
  gender: string | null;
  height_cm: number | null;
  weight_kg: number | null;
  experience_level: string;
  goal: string;
  days_per_week: number;
  session_length_min: number;
  equipment: string[];
  injuries: string[];
  created_at: string;
  updated_at: string;
};

export type WorkoutPlan = {
  id: string;
  user_id: string;
  title: string;
  plan_type: string;
  start_date: string;
  end_date: string;
  status: string;
  generation_source: string;
  created_at: string;
};

export type WorkoutDay = {
  id: string;
  plan_id: string;
  user_id: string;
  workout_date: string;
  focus_area: string | null;
  estimated_minutes: number | null;
  difficulty: string | null;
  status: string;
  notes: string | null;
  created_at: string;
};

export type WorkoutDayExercise = {
  id: string;
  workout_day_id: string;
  exercise_id: string | null;
  exercise_name: string;
  sets: number | null;
  reps: string | null;
  duration_sec: number | null;
  rest_sec: number | null;
  sort_order: number;
  target_weight: string | null;
  notes: string | null;
};

export type Exercise = {
  id: string;
  name: string;
  category: string | null;
  muscle_group: string | null;
  equipment: string | null;
  difficulty: string | null;
  instructions: string | null;
  video_url: string | null;
  created_at: string;
};

export type WorkoutLog = {
  id: string;
  user_id: string;
  workout_day_id: string | null;
  completed: boolean;
  actual_duration_min: number | null;
  calories_burned: number | null;
  perceived_difficulty: number | null;
  energy_level: number | null;
  mood: string | null;
  feedback: string | null;
  completed_at: string | null;
  created_at: string;
};

export type Streak = {
  id: string;
  user_id: string;
  current_streak: number;
  longest_streak: number;
  xp: number;
  level: number;
  updated_at: string;
};

/* ── Workout generation helpers ── */

export type ExerciseTemplate = {
  name: string;
  category: string;
  muscleGroup: string;
  equipment: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  defaultSets: number;
  defaultReps: string;
  defaultDurationSec?: number;
  defaultRestSec: number;
};

export type FocusArea =
  | "push"
  | "pull"
  | "legs"
  | "core"
  | "full-body"
  | "upper"
  | "lower"
  | "cardio"
  | "recovery";

export type GeneratedDay = {
  focusArea: FocusArea;
  exercises: {
    exerciseName: string;
    sets: number;
    reps: string;
    durationSec?: number;
    restSec: number;
    sortOrder: number;
  }[];
  estimatedMinutes: number;
  difficulty: string;
};

export type GeneratedPlan = {
  title: string;
  days: GeneratedDay[];
};
