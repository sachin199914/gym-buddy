"use client";

import { useState, useActionState } from "react";
import { saveProfile, type OnboardingState } from "@/app/actions/onboarding";
import {
  EQUIPMENT_OPTIONS,
  GOAL_OPTIONS,
  LEVEL_OPTIONS,
} from "@/lib/workout/exercise-library";

const GOAL_LABELS: Record<string, string> = {
  muscle_gain: "💪 Muscle Gain",
  fat_loss: "🔥 Fat Loss",
  strength: "🏋️ Strength",
  general_fitness: "🎯 General Fitness",
};

const LEVEL_LABELS: Record<string, string> = {
  beginner: "🌱 Beginner",
  intermediate: "⚡ Intermediate",
  advanced: "🚀 Advanced",
};

const EQUIPMENT_LABELS: Record<string, string> = {
  bodyweight: "🤸 Bodyweight",
  dumbbell: "🏋️ Dumbbells",
  barbell: "🏋️‍♂️ Barbell",
  machine: "⚙️ Machines",
  band: "🔗 Resistance bands",
  kettlebell: "🔔 Kettlebell",
};

const TOTAL_STEPS = 4;

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [state, action, pending] = useActionState<OnboardingState, FormData>(
    saveProfile,
    undefined,
  );

  // Local form state for multi-step
  const [formValues, setFormValues] = useState({
    full_name: "",
    age: "",
    gender: "",
    goal: "",
    experience_level: "",
    days_per_week: "3",
    session_length_min: "45",
    equipment: [] as string[],
    injuries: "",
  });

  function update(field: string, value: string | string[]) {
    setFormValues((prev) => ({ ...prev, [field]: value }));
  }

  function toggleEquipment(eq: string) {
    setFormValues((prev) => ({
      ...prev,
      equipment: prev.equipment.includes(eq)
        ? prev.equipment.filter((e) => e !== eq)
        : [...prev.equipment, eq],
    }));
  }

  const canAdvance = (): boolean => {
    switch (step) {
      case 1:
        return formValues.full_name.trim().length > 0;
      case 2:
        return formValues.goal !== "" && formValues.experience_level !== "";
      case 3:
        return true;
      case 4:
        return true;
      default:
        return true;
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="auth-card" style={{ maxWidth: 520 }}>
        {/* Step indicator */}
        <div className="mb-8 flex items-center gap-2">
          {Array.from({ length: TOTAL_STEPS }, (_, i) => (
            <div
              key={i}
              className="step-dot"
              data-active={i + 1 <= step}
            />
          ))}
          <span className="ml-auto font-mono text-xs text-[var(--muted)]">
            {step} / {TOTAL_STEPS}
          </span>
        </div>

        <form action={action}>
          {/* Hidden fields for all values so the form always submits everything */}
          <input type="hidden" name="full_name" value={formValues.full_name} />
          <input type="hidden" name="age" value={formValues.age} />
          <input type="hidden" name="gender" value={formValues.gender} />
          <input type="hidden" name="goal" value={formValues.goal} />
          <input type="hidden" name="experience_level" value={formValues.experience_level} />
          <input type="hidden" name="days_per_week" value={formValues.days_per_week} />
          <input type="hidden" name="session_length_min" value={formValues.session_length_min} />
          {formValues.equipment.map((eq) => (
            <input key={eq} type="hidden" name="equipment" value={eq} />
          ))}
          <input type="hidden" name="injuries" value={formValues.injuries} />

          {/* ── Step 1: About you ── */}
          {step === 1 && (
            <div className="step-content">
              <h2 className="step-title">About you</h2>
              <p className="step-subtitle">Let&apos;s start with the basics.</p>

              <div className="form-group">
                <label htmlFor="full_name" className="form-label">Full name</label>
                <input
                  id="full_name"
                  type="text"
                  value={formValues.full_name}
                  onChange={(e) => update("full_name", e.target.value)}
                  placeholder="Your name"
                  className="form-input"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-group">
                  <label htmlFor="age" className="form-label">Age</label>
                  <input
                    id="age"
                    type="number"
                    value={formValues.age}
                    onChange={(e) => update("age", e.target.value)}
                    placeholder="25"
                    min={13}
                    max={120}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="gender" className="form-label">Gender</label>
                  <select
                    id="gender"
                    value={formValues.gender}
                    onChange={(e) => update("gender", e.target.value)}
                    className="form-input"
                  >
                    <option value="">Prefer not to say</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* ── Step 2: Goals ── */}
          {step === 2 && (
            <div className="step-content">
              <h2 className="step-title">Your fitness goal</h2>
              <p className="step-subtitle">Pick one primary goal and your current level.</p>

              <div className="form-group">
                <label className="form-label">Goal</label>
                <div className="option-grid">
                  {GOAL_OPTIONS.map((g) => (
                    <button
                      key={g}
                      type="button"
                      className="option-chip"
                      data-selected={formValues.goal === g}
                      onClick={() => update("goal", g)}
                    >
                      {GOAL_LABELS[g]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Experience level</label>
                <div className="option-grid" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
                  {LEVEL_OPTIONS.map((l) => (
                    <button
                      key={l}
                      type="button"
                      className="option-chip"
                      data-selected={formValues.experience_level === l}
                      onClick={() => update("experience_level", l)}
                    >
                      {LEVEL_LABELS[l]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── Step 3: Schedule & Equipment ── */}
          {step === 3 && (
            <div className="step-content">
              <h2 className="step-title">Schedule & equipment</h2>
              <p className="step-subtitle">How often and with what?</p>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-group">
                  <label htmlFor="days_per_week" className="form-label">Days per week</label>
                  <select
                    id="days_per_week"
                    value={formValues.days_per_week}
                    onChange={(e) => update("days_per_week", e.target.value)}
                    className="form-input"
                  >
                    {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                      <option key={n} value={n}>
                        {n} day{n > 1 ? "s" : ""}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="session_length_min" className="form-label">Session length</label>
                  <select
                    id="session_length_min"
                    value={formValues.session_length_min}
                    onChange={(e) => update("session_length_min", e.target.value)}
                    className="form-input"
                  >
                    <option value="15">15 min</option>
                    <option value="20">20 min</option>
                    <option value="30">30 min</option>
                    <option value="45">45 min</option>
                    <option value="60">60 min</option>
                    <option value="90">90 min</option>
                    <option value="120">120 min</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Available equipment</label>
                <div className="option-grid" style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
                  {EQUIPMENT_OPTIONS.map((eq) => (
                    <button
                      key={eq}
                      type="button"
                      className="option-chip"
                      data-selected={formValues.equipment.includes(eq)}
                      onClick={() => toggleEquipment(eq)}
                    >
                      {EQUIPMENT_LABELS[eq]}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-xs text-[var(--muted)]">
                  Select all that apply. Bodyweight is always included.
                </p>
              </div>
            </div>
          )}

          {/* ── Step 4: Recovery ── */}
          {step === 4 && (
            <div className="step-content">
              <h2 className="step-title">Recovery & limitations</h2>
              <p className="step-subtitle">
                Anything we should know to keep your plan safe?
              </p>

              <div className="form-group">
                <label htmlFor="injuries_input" className="form-label">
                  Injuries or limitations
                </label>
                <textarea
                  id="injuries_input"
                  rows={3}
                  value={formValues.injuries}
                  onChange={(e) => update("injuries", e.target.value)}
                  placeholder="e.g. bad left knee, lower back tightness"
                  className="form-input"
                />
                <p className="mt-2 text-xs text-[var(--muted)]">
                  Separate multiple items with commas. Leave blank if none.
                </p>
              </div>
            </div>
          )}

          {/* Errors */}
          {state?.message && (
            <div className="form-message mt-4">{state.message}</div>
          )}
          {state?.errors && (
            <div className="form-message mt-4">
              {Object.values(state.errors).flat().join(", ")}
            </div>
          )}

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-between gap-4">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="btn-ghost"
              >
                ← Back
              </button>
            ) : (
              <div />
            )}

            {step < TOTAL_STEPS ? (
              <button
                type="button"
                disabled={!canAdvance()}
                onClick={() => setStep((s) => s + 1)}
                className="btn-primary"
              >
                Continue →
              </button>
            ) : (
              <button
                id="finish-onboarding"
                type="submit"
                disabled={pending}
                className="btn-primary"
              >
                {pending ? "Saving…" : "Generate my plan 🚀"}
              </button>
            )}
          </div>
        </form>
      </div>
    </main>
  );
}
