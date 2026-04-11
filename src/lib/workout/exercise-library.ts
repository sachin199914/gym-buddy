import type { ExerciseTemplate } from "@/lib/types";

/**
 * Seeded exercise library for the MVP workout generator.
 * Every exercise maps equipment + muscle group + difficulty so
 * the plan builder can filter based on user profile.
 */
export const exerciseLibrary: ExerciseTemplate[] = [
  /* ── CHEST ── */
  { name: "Push-ups", category: "compound", muscleGroup: "chest", equipment: "bodyweight", difficulty: "beginner", defaultSets: 3, defaultReps: "12-15", defaultRestSec: 60 },
  { name: "Incline push-ups", category: "compound", muscleGroup: "chest", equipment: "bodyweight", difficulty: "beginner", defaultSets: 3, defaultReps: "12-15", defaultRestSec: 60 },
  { name: "Dumbbell bench press", category: "compound", muscleGroup: "chest", equipment: "dumbbell", difficulty: "intermediate", defaultSets: 4, defaultReps: "8-10", defaultRestSec: 90 },
  { name: "Dumbbell flyes", category: "isolation", muscleGroup: "chest", equipment: "dumbbell", difficulty: "intermediate", defaultSets: 3, defaultReps: "10-12", defaultRestSec: 60 },
  { name: "Barbell bench press", category: "compound", muscleGroup: "chest", equipment: "barbell", difficulty: "intermediate", defaultSets: 4, defaultReps: "6-8", defaultRestSec: 120 },
  { name: "Cable chest fly", category: "isolation", muscleGroup: "chest", equipment: "machine", difficulty: "beginner", defaultSets: 3, defaultReps: "12-15", defaultRestSec: 60 },

  /* ── BACK ── */
  { name: "Superman holds", category: "isolation", muscleGroup: "back", equipment: "bodyweight", difficulty: "beginner", defaultSets: 3, defaultReps: "30 sec", defaultDurationSec: 30, defaultRestSec: 45 },
  { name: "Dumbbell rows", category: "compound", muscleGroup: "back", equipment: "dumbbell", difficulty: "beginner", defaultSets: 3, defaultReps: "10-12", defaultRestSec: 60 },
  { name: "Barbell rows", category: "compound", muscleGroup: "back", equipment: "barbell", difficulty: "intermediate", defaultSets: 4, defaultReps: "8-10", defaultRestSec: 90 },
  { name: "Pull-ups", category: "compound", muscleGroup: "back", equipment: "bodyweight", difficulty: "advanced", defaultSets: 3, defaultReps: "6-10", defaultRestSec: 90 },
  { name: "Lat pulldown", category: "compound", muscleGroup: "back", equipment: "machine", difficulty: "beginner", defaultSets: 3, defaultReps: "10-12", defaultRestSec: 60 },
  { name: "Resistance band rows", category: "compound", muscleGroup: "back", equipment: "band", difficulty: "beginner", defaultSets: 3, defaultReps: "12-15", defaultRestSec: 60 },

  /* ── SHOULDERS ── */
  { name: "Pike push-ups", category: "compound", muscleGroup: "shoulders", equipment: "bodyweight", difficulty: "intermediate", defaultSets: 3, defaultReps: "8-12", defaultRestSec: 60 },
  { name: "Dumbbell shoulder press", category: "compound", muscleGroup: "shoulders", equipment: "dumbbell", difficulty: "intermediate", defaultSets: 3, defaultReps: "8-10", defaultRestSec: 90 },
  { name: "Lateral raises", category: "isolation", muscleGroup: "shoulders", equipment: "dumbbell", difficulty: "beginner", defaultSets: 3, defaultReps: "12-15", defaultRestSec: 45 },
  { name: "Band pull-aparts", category: "isolation", muscleGroup: "shoulders", equipment: "band", difficulty: "beginner", defaultSets: 3, defaultReps: "15-20", defaultRestSec: 30 },
  { name: "Barbell overhead press", category: "compound", muscleGroup: "shoulders", equipment: "barbell", difficulty: "intermediate", defaultSets: 4, defaultReps: "6-8", defaultRestSec: 120 },

  /* ── ARMS ── */
  { name: "Diamond push-ups", category: "compound", muscleGroup: "arms", equipment: "bodyweight", difficulty: "intermediate", defaultSets: 3, defaultReps: "8-12", defaultRestSec: 60 },
  { name: "Dumbbell bicep curls", category: "isolation", muscleGroup: "arms", equipment: "dumbbell", difficulty: "beginner", defaultSets: 3, defaultReps: "10-12", defaultRestSec: 45 },
  { name: "Tricep dips (bench)", category: "compound", muscleGroup: "arms", equipment: "bodyweight", difficulty: "beginner", defaultSets: 3, defaultReps: "10-15", defaultRestSec: 60 },
  { name: "Hammer curls", category: "isolation", muscleGroup: "arms", equipment: "dumbbell", difficulty: "beginner", defaultSets: 3, defaultReps: "10-12", defaultRestSec: 45 },
  { name: "Overhead tricep extension", category: "isolation", muscleGroup: "arms", equipment: "dumbbell", difficulty: "beginner", defaultSets: 3, defaultReps: "10-12", defaultRestSec: 45 },
  { name: "Band bicep curls", category: "isolation", muscleGroup: "arms", equipment: "band", difficulty: "beginner", defaultSets: 3, defaultReps: "12-15", defaultRestSec: 45 },

  /* ── LEGS ── */
  { name: "Bodyweight squats", category: "compound", muscleGroup: "legs", equipment: "bodyweight", difficulty: "beginner", defaultSets: 3, defaultReps: "15-20", defaultRestSec: 60 },
  { name: "Lunges", category: "compound", muscleGroup: "legs", equipment: "bodyweight", difficulty: "beginner", defaultSets: 3, defaultReps: "12 each", defaultRestSec: 60 },
  { name: "Glute bridges", category: "isolation", muscleGroup: "legs", equipment: "bodyweight", difficulty: "beginner", defaultSets: 3, defaultReps: "15-20", defaultRestSec: 45 },
  { name: "Goblet squats", category: "compound", muscleGroup: "legs", equipment: "dumbbell", difficulty: "beginner", defaultSets: 3, defaultReps: "10-12", defaultRestSec: 90 },
  { name: "Romanian deadlifts", category: "compound", muscleGroup: "legs", equipment: "dumbbell", difficulty: "intermediate", defaultSets: 3, defaultReps: "8-10", defaultRestSec: 90 },
  { name: "Barbell squats", category: "compound", muscleGroup: "legs", equipment: "barbell", difficulty: "intermediate", defaultSets: 4, defaultReps: "6-8", defaultRestSec: 120 },
  { name: "Barbell deadlifts", category: "compound", muscleGroup: "legs", equipment: "barbell", difficulty: "advanced", defaultSets: 4, defaultReps: "5-6", defaultRestSec: 150 },
  { name: "Leg press", category: "compound", muscleGroup: "legs", equipment: "machine", difficulty: "beginner", defaultSets: 3, defaultReps: "10-12", defaultRestSec: 90 },
  { name: "Leg curl machine", category: "isolation", muscleGroup: "legs", equipment: "machine", difficulty: "beginner", defaultSets: 3, defaultReps: "12-15", defaultRestSec: 60 },
  { name: "Banded squats", category: "compound", muscleGroup: "legs", equipment: "band", difficulty: "beginner", defaultSets: 3, defaultReps: "15-20", defaultRestSec: 60 },

  /* ── CORE ── */
  { name: "Plank", category: "isometric", muscleGroup: "core", equipment: "bodyweight", difficulty: "beginner", defaultSets: 3, defaultReps: "30-45 sec", defaultDurationSec: 40, defaultRestSec: 30 },
  { name: "Dead bug", category: "isolation", muscleGroup: "core", equipment: "bodyweight", difficulty: "beginner", defaultSets: 3, defaultReps: "10 each", defaultRestSec: 30 },
  { name: "Bicycle crunches", category: "isolation", muscleGroup: "core", equipment: "bodyweight", difficulty: "beginner", defaultSets: 3, defaultReps: "20", defaultRestSec: 30 },
  { name: "Mountain climbers", category: "compound", muscleGroup: "core", equipment: "bodyweight", difficulty: "beginner", defaultSets: 3, defaultReps: "30 sec", defaultDurationSec: 30, defaultRestSec: 30 },
  { name: "Russian twists", category: "isolation", muscleGroup: "core", equipment: "bodyweight", difficulty: "beginner", defaultSets: 3, defaultReps: "20", defaultRestSec: 30 },
  { name: "Hanging leg raises", category: "isolation", muscleGroup: "core", equipment: "bodyweight", difficulty: "advanced", defaultSets: 3, defaultReps: "8-12", defaultRestSec: 45 },
  { name: "Ab wheel rollout", category: "compound", muscleGroup: "core", equipment: "bodyweight", difficulty: "advanced", defaultSets: 3, defaultReps: "8-10", defaultRestSec: 60 },

  /* ── CARDIO ── */
  { name: "Jumping jacks", category: "cardio", muscleGroup: "cardio", equipment: "bodyweight", difficulty: "beginner", defaultSets: 3, defaultReps: "45 sec", defaultDurationSec: 45, defaultRestSec: 15 },
  { name: "High knees", category: "cardio", muscleGroup: "cardio", equipment: "bodyweight", difficulty: "beginner", defaultSets: 3, defaultReps: "30 sec", defaultDurationSec: 30, defaultRestSec: 15 },
  { name: "Burpees", category: "cardio", muscleGroup: "cardio", equipment: "bodyweight", difficulty: "intermediate", defaultSets: 3, defaultReps: "10-12", defaultRestSec: 30 },
  { name: "Jump squats", category: "cardio", muscleGroup: "cardio", equipment: "bodyweight", difficulty: "intermediate", defaultSets: 3, defaultReps: "12-15", defaultRestSec: 30 },
  { name: "Shadow boxing", category: "cardio", muscleGroup: "cardio", equipment: "bodyweight", difficulty: "beginner", defaultSets: 3, defaultReps: "60 sec", defaultDurationSec: 60, defaultRestSec: 15 },
];

/** Equipment labels used in the onboarding UI. */
export const EQUIPMENT_OPTIONS = [
  "bodyweight",
  "dumbbell",
  "barbell",
  "machine",
  "band",
  "kettlebell",
] as const;

/** Fitness goal labels. */
export const GOAL_OPTIONS = [
  "muscle_gain",
  "fat_loss",
  "strength",
  "general_fitness",
] as const;

/** Experience level labels. */
export const LEVEL_OPTIONS = [
  "beginner",
  "intermediate",
  "advanced",
] as const;
