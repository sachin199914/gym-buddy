import type {
  DailyPlanPreview,
  FeatureCard,
  LaunchDay,
  MetricCard,
  OnboardingInput,
} from "@/lib/types";

export const productPillars: FeatureCard[] = [
  {
    kicker: "Plan generation",
    title: "Weekly routines with real constraints",
    description:
      "Use goals, available equipment, session length, and training experience to shape a plan that feels realistic.",
  },
  {
    kicker: "Feedback loop",
    title: "Adjust intensity after each workout",
    description:
      "Session feedback and missed workouts feed a lighter or harder next cycle instead of leaving the plan frozen.",
  },
  {
    kicker: "Progress signal",
    title: "Track streaks, volume, and consistency",
    description:
      "The MVP keeps analytics tight so users can see adherence, momentum, and progress at a glance.",
  },
];

export const onboardingInputs: OnboardingInput[] = [
  {
    label: "Goal and training level",
    helpText:
      "Muscle gain, fat loss, strength, or general fitness paired with beginner, intermediate, or advanced experience.",
  },
  {
    label: "Equipment and schedule",
    helpText:
      "Available gear, days per week, and session duration let the planner fit real constraints before suggesting workouts.",
  },
  {
    label: "Recovery and limitations",
    helpText:
      "Injuries, soreness, and recovery notes keep the plan safe and useful instead of overly aggressive.",
  },
];

export const dashboardPreview: MetricCard[] = [
  {
    label: "Current streak",
    value: "8 days",
    caption: "Consistency is the lead metric for adaptation.",
  },
  {
    label: "Weekly completion",
    value: "4 / 5",
    caption: "One missed session automatically softens next week.",
  },
  {
    label: "Training load",
    value: "211 pts",
    caption: "Volume estimate based on workout duration and difficulty.",
  },
];

export const launchPlan: LaunchDay[] = [
  {
    day: "Day 1",
    title: "Scaffold the app and free deployment path",
    summary:
      "Set up Next.js, Supabase, Vercel, and environment variables so the project can ship without paid infra.",
  },
  {
    day: "Day 2",
    title: "Create auth and database foundations",
    summary:
      "Build schema, row-level security, and email auth so users can own their plans and logs securely.",
  },
  {
    day: "Day 3",
    title: "Ship onboarding and profile persistence",
    summary:
      "Collect goals, schedule, equipment, and injuries, then save them into the profile model.",
  },
  {
    day: "Day 4",
    title: "Generate the first weekly workout plan",
    summary:
      "Use a rules-based planner to produce a seven-day cycle from profile inputs and a seeded exercise library.",
  },
  {
    day: "Day 5",
    title: "Log sessions and calculate progress",
    summary:
      "Track workout completion, body metrics, and simple XP or streak logic for momentum.",
  },
  {
    day: "Day 6",
    title: "Make the plan adaptive",
    summary:
      "Use soreness and completion data to reduce intensity, swap exercises, or add recovery sessions.",
  },
  {
    day: "Day 7",
    title: "Polish, test, and deploy",
    summary:
      "Fix UX gaps, add a clean README, and leave the project portfolio-ready with a working live demo.",
  },
];

export const todayPlan: DailyPlanPreview = {
  name: "Push + Core Builder",
  duration: "47 min",
  exercises: [
    {
      name: "Dumbbell bench press",
      target: "4 sets x 8 reps",
      focus: "Chest",
    },
    {
      name: "Standing shoulder press",
      target: "3 sets x 10 reps",
      focus: "Shoulders",
    },
    {
      name: "Assisted dips",
      target: "3 sets x 12 reps",
      focus: "Triceps",
    },
    {
      name: "Dead bug hold",
      target: "3 rounds x 40 sec",
      focus: "Core",
    },
  ],
  adjustments: [
    {
      title: "If user misses two sessions",
      description:
        "Reduce next week to four total workouts and replace one strength day with recovery mobility work.",
    },
    {
      title: "If effort score is too high",
      description:
        "Lower set volume by 15 percent and swap the hardest compound movement for a machine-based alternative.",
    },
    {
      title: "If streak reaches ten days",
      description:
        "Unlock a new XP milestone and suggest a slightly more challenging progression for the main lift.",
    },
  ],
};
