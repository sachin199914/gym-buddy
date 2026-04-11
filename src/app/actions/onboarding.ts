"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const ProfileSchema = z.object({
  full_name: z.string().min(1, "Name is required.").max(100),
  age: z.coerce.number().int().min(13).max(120).optional(),
  gender: z.string().optional(),
  goal: z.string().min(1, "Please select a fitness goal."),
  experience_level: z.string().min(1, "Please select your experience level."),
  days_per_week: z.coerce.number().int().min(1).max(7),
  session_length_min: z.coerce.number().int().min(15).max(180),
  equipment: z.array(z.string()).default([]),
  injuries: z.array(z.string()).default([]),
});

export type OnboardingState = {
  errors?: Record<string, string[]>;
  message?: string;
} | undefined;

export async function saveProfile(
  _prevState: OnboardingState,
  formData: FormData,
): Promise<OnboardingState> {
  const equipmentRaw = formData.getAll("equipment");
  const injuriesRaw = formData.get("injuries");

  const validated = ProfileSchema.safeParse({
    full_name: formData.get("full_name"),
    age: formData.get("age") || undefined,
    gender: formData.get("gender") || undefined,
    goal: formData.get("goal"),
    experience_level: formData.get("experience_level"),
    days_per_week: formData.get("days_per_week"),
    session_length_min: formData.get("session_length_min"),
    equipment: equipmentRaw.map(String),
    injuries: injuriesRaw
      ? String(injuriesRaw)
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      : [],
  });

  if (!validated.success) {
    return { errors: validated.error.flatten().fieldErrors };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { message: "You must be logged in." };
  }

  // Upsert profile
  const { error: profileError } = await supabase.from("profiles").upsert(
    {
      id: user.id,
      ...validated.data,
    },
    { onConflict: "id" },
  );

  if (profileError) {
    return { message: profileError.message };
  }

  // Initialize streak row
  await supabase.from("streaks").upsert(
    {
      user_id: user.id,
      current_streak: 0,
      longest_streak: 0,
      xp: 0,
      level: 1,
    },
    { onConflict: "user_id" },
  );

  redirect("/dashboard");
}
