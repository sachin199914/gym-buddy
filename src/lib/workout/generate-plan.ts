import type {
  Profile,
  FocusArea,
  GeneratedDay,
  GeneratedPlan,
  ExerciseTemplate,
} from "@/lib/types";
import { exerciseLibrary } from "./exercise-library";

/* ─────────── helpers ─────────── */

const FOCUS_SPLITS: Record<number, FocusArea[]> = {
  1: ["full-body"],
  2: ["upper", "lower"],
  3: ["push", "pull", "legs"],
  4: ["push", "pull", "legs", "full-body"],
  5: ["push", "pull", "legs", "upper", "core"],
  6: ["push", "pull", "legs", "push", "pull", "legs"],
  7: ["push", "pull", "legs", "upper", "lower", "core", "cardio"],
};

const MUSCLE_MAP: Record<FocusArea, string[]> = {
  push: ["chest", "shoulders", "arms"],
  pull: ["back", "arms"],
  legs: ["legs"],
  core: ["core"],
  "full-body": ["chest", "back", "legs", "shoulders", "core"],
  upper: ["chest", "back", "shoulders", "arms"],
  lower: ["legs", "core"],
  cardio: ["cardio", "core"],
  recovery: ["core"],
};

/** Difficulty tiers an exercise can qualify for based on user level. */
const LEVEL_FILTER: Record<string, string[]> = {
  beginner: ["beginner"],
  intermediate: ["beginner", "intermediate"],
  advanced: ["beginner", "intermediate", "advanced"],
};

function pickRandom<T>(arr: T[], count: number): T[] {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

function exercisesPerDay(sessionMinutes: number): number {
  if (sessionMinutes <= 20) return 3;
  if (sessionMinutes <= 35) return 4;
  if (sessionMinutes <= 50) return 5;
  return 6;
}

function modifySetsForGoal(
  base: ExerciseTemplate,
  goal: string,
): { sets: number; reps: string } {
  switch (goal) {
    case "strength":
      return { sets: Math.min(base.defaultSets + 1, 5), reps: shrinkReps(base.defaultReps) };
    case "fat_loss":
      return { sets: base.defaultSets, reps: growReps(base.defaultReps) };
    case "muscle_gain":
      return { sets: base.defaultSets + 1, reps: base.defaultReps };
    default:
      return { sets: base.defaultSets, reps: base.defaultReps };
  }
}

function shrinkReps(reps: string): string {
  const m = reps.match(/^(\d+)/);
  if (!m) return reps;
  const n = Math.max(3, parseInt(m[1]) - 2);
  return reps.replace(/^\d+/, String(n));
}

function growReps(reps: string): string {
  const m = reps.match(/^(\d+)/);
  if (!m) return reps;
  const n = parseInt(m[1]) + 3;
  return reps.replace(/^\d+/, String(n));
}

function estimateMinutes(
  exercises: { sets: number; reps: string; restSec: number; durationSec?: number }[],
): number {
  let totalSec = 0;
  for (const ex of exercises) {
    const workSec = ex.durationSec ?? ex.sets * 35; // ~35 sec set average
    totalSec += workSec + ex.sets * ex.restSec;
  }
  return Math.round(totalSec / 60);
}

/* ─────────── main generator ─────────── */

export function generateWeeklyPlan(profile: Profile): GeneratedPlan {
  const { goal, experience_level, equipment, days_per_week, session_length_min } = profile;

  const splitDays = days_per_week;
  const focusAreas = FOCUS_SPLITS[splitDays] ?? FOCUS_SPLITS[3]!;
  const allowedDifficulties = LEVEL_FILTER[experience_level] ?? ["beginner"];
  const userEquipment = equipment.length > 0 ? equipment : ["bodyweight"];

  // Always include bodyweight exercises
  const availableEquipment = new Set([...userEquipment, "bodyweight"]);
  const targetExercises = exercisesPerDay(session_length_min);

  const days: GeneratedDay[] = focusAreas.map((focus) => {
    const muscleGroups = MUSCLE_MAP[focus] ?? ["full-body"];

    // Filter exercises by equipment, difficulty, and muscle group
    const pool = exerciseLibrary.filter(
      (ex) =>
        availableEquipment.has(ex.equipment) &&
        allowedDifficulties.includes(ex.difficulty) &&
        muscleGroups.includes(ex.muscleGroup),
    );

    const selected = pickRandom(pool, targetExercises);

    const exercises = selected.map((ex, i) => {
      const { sets, reps } = modifySetsForGoal(ex, goal);
      return {
        exerciseName: ex.name,
        sets,
        reps,
        durationSec: ex.defaultDurationSec,
        restSec: ex.defaultRestSec,
        sortOrder: i,
      };
    });

    return {
      focusArea: focus,
      exercises,
      estimatedMinutes: Math.min(estimateMinutes(exercises), session_length_min),
      difficulty: experience_level,
    };
  });

  const goalLabel = goal.replace(/_/g, " ");
  const title = `${capitalize(goalLabel)} · ${splitDays}-day plan`;

  return { title, days };
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
