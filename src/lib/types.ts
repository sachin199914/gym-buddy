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
